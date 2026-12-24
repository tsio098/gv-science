/**
 * お正月の航海記（束 H・ボード ⑨ Y01・Y04〜Y06／⑨b Y11〜Y26・版 1797640679-d147）
 *   筋・試練・効果は Proxy（GET /tree/newyear/story）。本文と挿絵は public/tree/newyear/story/（scripts/ny_story_assets.py が書き出す）
 *   決定 12-19: 印は紅白金とも朱／場面の道具のチップに「翌朝」を書かない（使える時は、選んだ日の画面に「明日の朝から使える」・翌朝の画面に「今日から使える」＝12-24 先生）／出航の朝は旗の説明を出さない
 *   Claude の仮（12-19・やること.md の判断待ち）: 入口は盤面の下の段「航海記」／vary の文は 1 段落目の終わりに足す／抽選の選択肢はヒントの文だけ（チップなし）
 *   ／翌朝の画面は 1 日 1 回（この端末で「読む」を押すまで）／明朝は端末の字（Shippori Mincho は読み込まない）
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { TreeApiError } from '../../../../lib/treeApi';
import { NY_ASSET } from './nyTeams';
import { NY_PART } from './nyPartText';
import { SLOT_JA } from './NyPartsScreen';
import type { NyItemGot, NyRoute, NyStoryChoice, NyStoryStep, NyStoryView } from './nyApi';
import { nyParts, nyStory, nyStoryPick } from './nyApi';
import { useNyWide } from './nyWide';

const S = NY_ASSET + 'story/';
const RED = '#A8231B';
interface TxtC { l: string; h: string; a?: string; oa?: string; na?: string; tr?: string; ft?: [string, string]; fa?: string; fr?: string }
interface TxtN { d: number; t: string; x: string; c: TxtC[]; v?: [string, string][]; nm?: string }
interface Txt { n: Record<string, TxtN>; e: Record<string, { n: string; t: string; x: string }> }
let txtP: Promise<Txt> | null = null;
const loadTxt = () =>
  (txtP ||= fetch(S + 'text.json').then((r) => {
    if (!r.ok) throw new Error('text');
    return r.json() as Promise<Txt>;
  }).catch((e) => {
    txtP = null;
    throw e;
  }));

/* ── 日付と漢数字 ── */
const KN = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
export const kan = (n: number) => (n < 10 ? KN[n] : (n >= 20 ? KN[Math.floor(n / 10)] : '') + '十' + KN[n % 10]);
const dt = (day: number) => new Date(2026, 11, 25 + day);
const WD = '日月火水木金土';
const md = (day: number) => { const d = dt(day); return `${d.getMonth() + 1}/${d.getDate()}（${WD[d.getDay()]}）`; };
const mdShort = (day: number) => { const d = dt(day); return `${d.getMonth() + 1}/${d.getDate()}`; };
const kdate = (day: number) => { const d = dt(day); return `${kan(d.getMonth() + 1)}月${kan(d.getDate())}日`; };
const fill = (s: string, fish: string) => s.split('{魚}').join(fish);
/** 翌朝の画面を読んだ日（この端末だけ・保存できない端末では毎回出る）*/
let amMemo: string | null = null;
const amRead = () => { if (amMemo) return amMemo; try { return localStorage.getItem('nyStoryAm'); } catch { return null; } };
const amSave = (d: string) => { amMemo = d; try { localStorage.setItem('nyStoryAm', d); } catch { /* プライベートモード */ } };

/* ── 効果・道具・試練 ── */
const TOOL: Record<string, NyItemGot> = { 要塞化: 'fortress', 艦砲射撃: 'bombard', 砦化: 'toride', 魚雷: 'torpedo', 機雷: 'mine' };
const TOOL_JA = Object.fromEntries(Object.entries(TOOL).map(([k, v]) => [v, k])) as Record<NyItemGot, string>;
/** 「今日: …」→ { k: '今日', t }・「翌朝: 魚雷」→ { tool } */
function effOf(e: string | null | undefined): { tool: string } | { k: string; t: string } | null {
  if (!e) return null;
  const i = e.indexOf(': ');
  if (i < 0) return null;
  const k = e.slice(0, i), t = e.slice(i + 2);
  return k === '翌朝' ? { tool: t } : { k, t };
}
/** 試練の文 → 目盛り（Proxy nyTrialOf と同じ読み方・1 回の挑戦は 10 問）*/
function trialOf(t: string) {
  const n = Number((t.match(/\d+/) || ['0'])[0]);
  const k = t.startsWith('次の挑戦') ? 'next' : t.startsWith('今日の挑戦で合計') ? 'sum' : t.startsWith('今日') ? 'plays' : t.startsWith('敵マス') ? 'atk' : t.startsWith('補強') ? 'rei' : 'sup';
  const cells = k === 'sum' ? 0 : k === 'plays' || k === 'rei' ? n : 10;
  const label = (got: number) => (k === 'plays' ? `挑戦 ${got} / ${n} 回` : k === 'rei' ? `補強の成功 ${got} / ${n} 回` : k === 'sum' ? `正解 合計 ${got} / ${n} 問` : `正解 ${got} / 10`);
  return { k, n, cells, label };
}
export const WEAR: Record<string, string> = {
  雷雲の頭巾: 'raikumo', 富士の雪冠: 'fuji', 初日の鉢巻: 'hachi', 空読みの目: 'sora', 雷の欠片: 'kakera', 嵐の帆柱: 'hobashira',
  古い羅針盤: 'rashin', 黒旗の結び紐: 'musubi', 帆綱の輪: 'hozuna', 貝殻の輪: 'kaigara', 漂着板: 'plank', 割れた鉄兜: 'kabuto',
};
export const partName = (skill: string) => NY_PART[skill]?.part ?? skill;
const NUMS = ['一', '二', '三', '四', '五', '六'];
const FLAG_C: Record<NyRoute, string> = { 紅: RED, 白: '#FFFFFF', 金: '#C9962E' };
/** 日の並びの「???」（ボードどおり: 12/29・12/31・1/1・1/2・1/4）*/
const MARK = new Set([4, 6, 7, 8, 10]);

/* ── 部品 ── */
function Head({ title, right, onBack }: { title: string; right: [string, string]; onBack: () => void }) {
  return (
    <div className="nys-head" style={{ height: 62, padding: '9px 12px 0', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12 }}>
      <button type="button" className="nys-back" aria-label="盤面へ戻る" onClick={onBack}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="#1F1B16" strokeWidth="1.6" /></svg>
      </button>
      <h1 style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 500 }}>
        <span style={{ fontSize: 11, lineHeight: 1, letterSpacing: '.12em', color: '#6A604F' }}>RULE THE WAVES · 航海記</span>
        <span className="mc" style={{ fontSize: 19, lineHeight: 1.1, fontWeight: 800 }}>{title}</span>
      </h1>
      <span style={{ marginLeft: 'auto', fontSize: 12, lineHeight: 1.4, color: '#6A604F', textAlign: 'right' }}>{right[0]}<br />{right[1]}</span>
    </div>
  );
}
function Dots({ day }: { day: number }) {
  return (
    <div role="img" aria-label={`11 日のうち ${day + 1} 日目`} className="nys-dots" style={{ margin: '8px 16px 0', display: 'grid', gridTemplateColumns: 'repeat(11,minmax(0,1fr))', alignItems: 'start' }}>
      {Array.from({ length: 11 }, (_, i) => {
        const st = i < day ? 'done' : i === day ? 'now' : 'later';
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 14, height: 14, boxSizing: 'border-box', borderRadius: '50%', border: `1.5px solid ${st === 'later' ? '#B9AB90' : RED}`, background: st === 'done' ? RED : st === 'now' ? '#F3ECDC' : 'transparent' }} />
            <span style={{ fontSize: 10, lineHeight: 1, color: st === 'now' ? RED : '#6A604F', fontWeight: st === 'now' ? 700 : 500 }}>{dt(i).getDate()}</span>
            <span style={{ fontSize: 9, lineHeight: 1, color: RED, height: 9, fontWeight: 700 }}>{MARK.has(i) ? '???' : ''}</span>
          </div>
        );
      })}
    </div>
  );
}
function Rule({ t, gap = '.2em', top = 30 }: { t: string; gap?: string; top?: number }) {
  return (
    <div style={{ margin: `${top}px 16px 0`, display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ flex: 1, height: 1, background: '#CDBFA4' }} />
      <span className="mc" style={{ fontSize: 17, fontWeight: 800, letterSpacing: gap }}>{t}</span>
      <span style={{ flex: 1, height: 1, background: '#CDBFA4' }} />
    </div>
  );
}
function Ill({ node, alt, cls = 'nys-ill' }: { node: string; alt: string; cls?: string }) {
  return <img className={cls} src={`${S}ill/${node}.webp`} alt={alt} width={384} height={256} />;
}
function ToolIcon({ name, size = 34 }: { name: string; size?: number }) {
  return (
    <span style={{ width: size, height: size, flex: 'none', boxSizing: 'border-box', borderRadius: '50%', border: '1.5px solid #1F1B16', background: '#1B2A48', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {TOOL[name] && <img src={`${NY_ASSET}items/${TOOL[name]}.png`} alt="" style={{ width: Math.round(size * 0.76), height: Math.round(size * 0.76), imageRendering: 'pixelated' }} />}
    </span>
  );
}
/** 合格の印（ボード Y25 の形）*/
const STAMP_O = 'M40.0 11.0 A8 8 0 0 1 54.5 14.9 A8 8 0 0 1 65.1 25.5 A8 8 0 0 1 69.0 40.0 A8 8 0 0 1 65.1 54.5 A8 8 0 0 1 54.5 65.1 A8 8 0 0 1 40.0 69.0 A8 8 0 0 1 25.5 65.1 A8 8 0 0 1 14.9 54.5 A8 8 0 0 1 11.0 40.0 A8 8 0 0 1 14.9 25.5 A8 8 0 0 1 25.5 14.9 A8 8 0 0 1 40.0 11.0 Z';
const STAMP_I = 'M31.1 23.8 L32.5 23.0 L33.9 22.4 L35.3 21.9 L36.9 21.5 L38.4 21.2 L40.0 21.1 L41.5 21.1 L43.1 21.2 L44.7 21.5 L46.2 21.8 L47.7 22.3 L49.2 23.0 L50.6 23.7 L51.9 24.6 L53.2 25.6 L54.4 26.7 L55.5 27.9 L56.5 29.2 L57.4 30.6 L58.2 32.0 L58.9 33.5 L59.4 35.1 L59.8 36.7 L60.1 38.4 L60.2 40.0 L60.2 41.7 L60.1 43.4 L59.8 45.1 L59.4 46.7 L58.8 48.3 L58.1 49.9 L57.3 51.4 L56.4 52.8 L55.3 54.2 L54.1 55.5 L52.8 56.6 L51.4 57.7 L50.0 58.6 L48.4 59.5 L46.8 60.2 L45.1 60.7 L43.4 61.1 L41.6 61.4 L39.9 61.6 L38.1 61.5 L36.3 61.4 L34.5 61.1 L32.8 60.6 L31.1 60.0 L29.4 59.2 L27.8 58.4 L26.3 57.3 L24.8 56.2 L23.5 54.9 L22.3 53.6 L21.1 52.1 L20.2 50.5 L19.3 48.9 L18.6 47.1 L18.0 45.3 L17.5 43.5 L17.3 41.6 L17.1 39.8 L17.2 37.9 L17.3 36.0 L17.7 34.1 L18.2 32.2 L18.8 30.4 L19.6 28.7 L20.6 27.0 L21.7 25.4 L22.9 23.9';
const BAG = 'M2 0h3v1H2zM3 1h1v1H3zM1 2h5v1H1zM0 3h7v3H0zM1 6h5v1H1z';
function Wear({ skill }: { skill: string }) {
  const n = partName(skill), w = WEAR[n];
  if (w)
    return (
      <span className="nys-wear" role="img" aria-label={`${n}を着けたバスピス`}>
        <span className="run"><img src={`${S}wear/base.png`} alt="" /><img src={`${S}wear/${w}.png`} alt="" /></span>
      </span>
    );
  return (
    <span role="img" aria-label={`${n}（絵なし）`} style={{ width: 64, height: 64, flex: 'none', boxSizing: 'border-box', borderRadius: '50%', border: '1.5px solid #1F1B16', background: '#1B2A48', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 7 7" width="28" height="28" aria-hidden="true"><path shapeRendering="crispEdges" d={BAG} fill="#A9B6DC" /></svg>
    </span>
  );
}
/** 試練の目盛り（cells = 0 なら数だけ）*/
function Meter({ trial, got, w, h, fill = '#1F1B16', gap = 4 }: { trial: string; got: number; w: number; h: number; fill?: string; gap?: number }) {
  const t = trialOf(trial);
  if (!t.cells) return null;
  return (
    <div role="img" aria-label={`${t.label(got)}（${t.n}${t.k === 'plays' || t.k === 'rei' ? ' 回' : ' 問以上'}で越える）`} style={{ display: 'flex', gap, alignItems: 'center' }}>
      {Array.from({ length: t.cells }, (_, i) => (
        <span key={i} style={{ display: 'contents' }}>
          <span style={{ width: w, height: h, boxSizing: 'border-box', border: `1px solid ${i < got ? '#1F1B16' : '#B9AB90'}`, background: i < got ? fill : '#F3ECDC' }} />
          {i === t.n - 1 && t.n < t.cells && <span style={{ width: 2, height: h + 8, background: RED }} />}
        </span>
      ))}
    </div>
  );
}
function Chip({ k, t }: { k: string; t: string }) {
  const today = k === '今日';
  return (
    <span style={{ fontSize: 12, lineHeight: 1.3, padding: '5px 8px', border: `1px ${today ? 'solid' : 'dashed'} ${today ? '#CDBFA4' : '#9C8F78'}`, background: today ? '#EFE6D2' : 'transparent', color: today ? '#1F1B16' : '#5E564B', fontWeight: 700 }}>
      {k}　{t}
    </span>
  );
}
/** 場面の選択肢の「越えたら／もらえるもの」（決定 12-19: 道具に「翌朝」を書かない）*/
function Rewards({ c }: { c: NyStoryChoice }) {
  const e = effOf(c.eff);
  const out = [];
  if (e && 'tool' in e)
    out.push(<span key="t" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 34, marginRight: 4 }}><ToolIcon name={e.tool} /><span style={{ fontSize: 12, fontWeight: 700 }}>{e.tool}</span></span>);
  if (c.part)
    out.push(
      <span key="p" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 34, marginRight: 4 }}>
        <span style={{ width: 34, height: 34, flex: 'none', boxSizing: 'border-box', borderRadius: '50%', border: '1.5px dashed #9C8F78', background: '#EFE6D2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span className="mc" style={{ fontSize: 17, fontWeight: 800, color: '#5E564B' }}>？</span>
        </span>
        <span style={{ fontSize: 12, fontWeight: 700 }}>パーツ</span>
      </span>,
    );
  if (e && 'k' in e) out.push(<Chip key="e" k={e.k} t={e.t} />);
  if (!out.length && !c.lot && !c.ending && !c.trial)
    out.push(<span key="n" style={{ fontSize: 12, lineHeight: 1, padding: '5px 8px', border: '1px dashed #9C8F78', color: '#5E564B' }}>手に入るものなし</span>);
  if (!out.length) return null;
  return (
    <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
      {c.trial && <span style={{ fontSize: 12, color: '#5E564B' }}>越えたら</span>}
      {out}
    </span>
  );
}
function Stamp({ t }: { t: string }) {
  return (
    <span className="mc" aria-hidden="true" style={{ position: 'absolute', right: 14, top: -16, width: 52, height: 52, boxSizing: 'border-box', border: `2.5px solid ${RED}`, borderRadius: '50%', color: RED, background: '#FBF7EE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, transform: 'rotate(-12deg)' }}>{t}</span>
  );
}
function Confirm({ q, note, yes, onNo, onYes, busy }: { q: string; note: string; yes: string; onNo: () => void; onYes: () => void; busy: boolean }) {
  return (
    <div style={{ border: `1.5px solid ${RED}`, background: '#FBF7EE', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <p className="mc" style={{ margin: 0, fontSize: 18, fontWeight: 800, lineHeight: 1.4 }}>{q}</p>
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: '#5E564B' }}>{note}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 10 }}>
        <button type="button" onClick={onNo} disabled={busy} style={{ height: 48, margin: 0, border: '1.5px solid #B9AB90', background: 'transparent', color: '#1F1B16', fontSize: 15, cursor: 'pointer' }}>やめる</button>
        <button type="button" className="mc" onClick={onYes} disabled={busy} style={{ height: 48, margin: 0, border: 0, background: RED, color: '#FFF8EC', fontSize: 17, fontWeight: 800, cursor: 'pointer', opacity: busy ? 0.6 : 1 }}>{yes}</button>
      </div>
    </div>
  );
}
/** 選んだあとの試練（今日の道・揚げた旗）*/
function TrialNow({ p, onBoard, plays }: { p: NonNullable<NyStoryView['picked']>; onBoard: () => void; plays?: boolean }) {
  const t = trialOf(p.trial!), now = p.now ?? { state: 'wait' as const, got: 0 };
  const msg = now.state === 'ok' ? '越えた · 明日の朝 5:00 に受け取る'
    : now.state === 'ng' ? '届かなかった · 航路は先へ続いている'
      : now.got ? `${t.label(now.got)} · 届かなくても先へ進む` : 'まだ挑戦していない · 届かなくても先へ進む';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5 }}><b style={{ color: RED }}>試練</b>　{p.trial}</p>
      {plays ? (
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <Meter trial={p.trial!} got={now.got} w={40} h={14} gap={6} />
          <span style={{ fontSize: 12, color: '#5E564B', marginLeft: 4 }}>{t.label(now.got)}</span>
        </div>
      ) : (
        <Meter trial={p.trial!} got={now.got} w={26} h={14} />
      )}
      <p style={{ margin: 0, fontSize: 13, color: '#5E564B' }}>{plays && now.state === 'wait' ? (now.got ? '届かなくても先へ進む' : 'まだ挑戦していない · 届かなくても先へ進む') : msg}</p>
      {plays && effOf(p.eff) && 'tool' in effOf(p.eff)! && (
        <span style={{ alignSelf: 'flex-start', fontSize: 12, lineHeight: 1.3, padding: '6px 9px', border: '1px solid #1F1B16', background: '#1F1B16', color: '#FBF7EE', fontWeight: 700 }}>{(effOf(p.eff) as { tool: string }).tool}</span>
      )}
      {now.state === 'wait' && <button type="button" className="mc nys-dark" onClick={onBoard}>盤面で挑戦する</button>}
    </div>
  );
}
const paras = (x: string) => x.split('\n').filter(Boolean);
/** 本文の段落（vary はフラグがあれば 1 段落目の終わりに・Claude の仮）*/
function Prose({ n, flags, fish, wide, children }: { n: TxtN; flags: string[]; fish: string; /** iPad 横 = 2 段 */ wide?: boolean; children?: ReactNode }) {
  const ps = paras(fill(n.x, fish));
  const add = (n.v ?? []).filter(([req]) => flags.includes(req)).map(([, t]) => fill(t, fish)).join('');
  if (add && ps.length) ps[0] += add;
  return (
    <div className={wide ? 'mc nys-prose nyw-prose' : 'mc nys-prose'} style={{ margin: wide ? '12px 0 0' : '14px 24px 0' }}>
      {ps.map((p, i) => <p key={i} style={p.startsWith('「') ? { textIndent: 0 } : undefined}>{p}</p>)}
      {children}
    </div>
  );
}
/** 選んだ道の after（フラグでパーツが変わった道は fa）*/
const afterOf = (c: TxtC, alt?: string) => (alt === 'part' && c.fa ? c.fa : c.a ?? '');

/** 前の日の結果をまだ読んでいない（休んだ日を選んだ直後も）*/
const amOf = (r: NyStoryView) => r.day > 0 && !r.pending && !r.over && !r.ending && r.prev?.k != null && amRead() !== `${r.day}`;
/** 入口で盤面より先に開くか（先生 12-21）: きのうの結果をまだ読んでいない・今日の場面をまだ選んでいない */
export const nyStoryUnread = (r: NyStoryView) =>
  amOf(r) || (!r.pending && !r.over && !r.ending && !!r.choices?.length && !r.picked);

/* ── 画面 ── */
export function NyStory({ onBack, onParts }: { onBack: () => void; onParts: () => void }) {
  const [v, setV] = useState<NyStoryView | null>(null);
  const [txt, setTxt] = useState<Txt | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [conf, setConf] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [nameErr, setNameErr] = useState<string | null>(null);
  const [am, setAm] = useState(false);
  const [slot, setSlot] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const top = () => box.current?.scrollTo(0, 0);

  const load = useCallback(() => {
    setErr(null);
    Promise.all([nyStory(), loadTxt()])
      .then(([r, t]) => {
        setV(r);
        setTxt(t);
        setSel(null);
        setConf(false);
        setAm(amOf(r));
      })
      .catch((e) => {
        const c = e instanceof TreeApiError ? e.code : '';
        setErr(c === 'BEFORE' ? '航海記は 12/25 0:00 から' : c === 'NOT_MEMBER' ? 'チームに入ると読めます' : c === 'EVENT_NOT_READY' ? '準備中です' : '読み込めませんでした');
      });
  }, []);
  useEffect(() => load(), [load]);
  // 翌朝の画面: もらったパーツの枠（パーツ一覧から・見ただけでは「新しい」を消さない）
  const gotPart = am ? v?.prev?.got?.part ?? null : null;
  useEffect(() => {
    if (!gotPart) return;
    let dead = false;
    nyParts(true).then((r) => { const p = r.parts.find((x) => x.skill === gotPart); if (!dead && p) setSlot(SLOT_JA[p.slot]); }).catch(() => {});
    return () => { dead = true; };
  }, [gotPart]);

  const wide = useNyWide();
  /** iPad 横（iP11〜iP16）: 左 = 挿絵と本文・右 = 日付の点と選ぶもの。k = 場面が変わったら左右とも上から */
  const page = (k: string, left: ReactNode, head: ReactNode, body: ReactNode, foot?: ReactNode) => (
    <div className="nys">
      <div className="nys-in is-wide" key={k}>
        <div className="nyw-scene">{left}</div>
        <div className="nyw-dock">
          {head}
          <div className="nyw-sbody">{body}</div>
          {foot && <div className="nyw-sfoot">{foot}</div>}
        </div>
      </div>
    </div>
  );
  const wideTitle = (t: ReactNode, sub: string) => (
    <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '6px 18px' }}>
      <h2 className="mc" style={{ margin: 0, fontSize: 34, lineHeight: 1.2, fontWeight: 800 }}>{t}</h2>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1, letterSpacing: '.1em', color: RED, fontWeight: 700 }}>{sub}</p>
    </div>
  );
  const wrap = (body: ReactNode) => (
    <div className="nys" ref={box}>
      <div className="nys-in">{body}</div>
    </div>
  );
  if (err) {
    const head = <Head title="航海記" right={['', '']} onBack={onBack} />;
    const msg = (
        <div style={{ padding: '80px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <p style={{ margin: 0, fontSize: 14, color: '#5E564B' }}>{err}</p>
          <button type="button" className="nys-dark" style={{ width: 200 }} onClick={() => load()}>もう一度</button>
        </div>
    );
    return wide ? page('err', <div className="nyw-smid">{msg}</div>, head, null) : wrap(<>{head}{msg}</>);
  }
  if (!v || !txt) return wrap(<div className="tr-center"><div className="tr-spinner" /></div>);

  const fish = v.fish;
  const routeT = v.route ? `${v.route}の航路` : '航海記';
  const right: [string, string] = [md(v.day), v.late ? '休んだ日の場面' : v.day < v.last ? '次の場面 あす 5:00' : '最後の場面'];

  /* 確かめています（昨日の試練の結果待ち・朝の処理待ち）*/
  if (v.pending) {
    const head = <><Head title={`${routeT}　${kan(v.day + 1)}日目`} right={right} onBack={onBack} /><Dots day={v.day} /></>;
    const msg = (
        <div style={{ margin: '60px 24px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center' }}>
          <p className="mc" style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>確かめています</p>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: '#5E564B' }}>きのうの試練の結果と、けさの海の様子を<br />確かめています（長くて 40 分ほど）</p>
          <button type="button" className="nys-dark" style={{ width: 200 }} onClick={() => load()}>もう一度見る</button>
        </div>
    );
    return wide ? page('wait', <div className="nyw-smid">{msg}</div>, head, null) : wrap(<>{head}{msg}</>);
  }

  /* 航海納め（Y06）*/
  if (v.over || v.ending) {
    const id = v.ending ?? '', e = txt.e[id];
    const path: NyStoryStep[] = v.over || !v.node ? v.path : [...v.path, { day: v.day, node: v.node, k: v.picked?.k ?? null, res: null }];
    const pick = (s: NyStoryStep) => (s.k == null ? '（選ばなかった）' : txt.n[s.node]?.c[s.k]?.l ?? '');
    const last = path[path.length - 1];
    const ss = e ? e.x.match(/[^。]+。?/g) ?? [e.x] : [];
    const ps: string[] = [];
    for (let i = 0; i < ss.length; i += 3) ps.push(ss.slice(i, i + 3).join(''));
    const head = <Head title={`${routeT}　航海納め`} right={[md(10), '十一日目']} onBack={onBack} />;
    const prose = (
      <div className="mc" style={{ fontSize: 17, lineHeight: '34px', letterSpacing: '.05em', fontWeight: 500, background: 'repeating-linear-gradient(180deg,rgba(0,0,0,0) 0 27px,#D9CCB2 27px 28px,rgba(0,0,0,0) 28px 34px)' }}>
        {ps.map((p, i) => <p key={i} style={{ margin: 0, textIndent: '1em' }}>{fill(p, fish)}</p>)}
      </div>
    );
    const route = (
      <ol style={{ margin: '16px 16px 0', padding: 0, listStyle: 'none' }}>
        {path.map((s, i) => {
          const end = i === path.length - 1;
          return (
            <li key={s.day} style={{ display: 'grid', gridTemplateColumns: '40px 18px minmax(0,1fr)', columnGap: 8, alignItems: 'start', minHeight: 40 }}>
              <span style={{ fontSize: 12, lineHeight: '20px', color: '#5E564B', textAlign: 'right' }}>{mdShort(s.day)}</span>
              <span style={{ position: 'relative', height: '100%', display: 'flex', justifyContent: 'center' }}>
                <span style={{ position: 'absolute', top: 0, bottom: 0, width: 0, borderLeft: `1.5px ${end ? 'none' : 'solid'} #CDBFA4` }} />
                <span style={{ position: 'relative', width: 12, height: 12, marginTop: 4, boxSizing: 'border-box', borderRadius: '50%', background: end ? RED : '#F3ECDC', border: `1.5px solid ${RED}` }} />
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2, paddingBottom: 10 }}>
                <span className="mc" style={{ fontSize: 16, lineHeight: '20px', fontWeight: 700 }}>{txt.n[s.node]?.t}</span>
                <span style={{ fontSize: 12, lineHeight: 1.4, color: '#5E564B' }}>→ {pick(s)}</span>
              </span>
            </li>
          );
        })}
      </ol>
    );
    const memo = <p className="nys-memo" style={{ margin: '16px 16px 0', padding: '12px 14px', border: '1px solid #D8CDB6', background: '#FBF7EE', fontSize: 13, lineHeight: 1.6 }}>称号とおまもりはアイコンの装飾に使えるよ</p>;
    if (wide)
      return page('end', (
        <div style={{ minHeight: '100%', boxSizing: 'border-box', padding: '36px 44px', display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><span style={{ flex: 1, height: 1, background: '#CDBFA4' }} /><span className="mc" style={{ fontSize: 22, fontWeight: 800, letterSpacing: '.4em', textIndent: '.4em' }}>結末</span><span style={{ flex: 1, height: 1, background: '#CDBFA4' }} /></div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 48 }}>
            <img className="nyw-om" src={`${S}om/${id.slice(2)}.png`} alt={`${e?.t ?? ''}のお守り`} />
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ margin: 0, fontSize: 14, color: '#5E564B' }}>称号</p>
              <h2 className="mc nyw-omt" style={{ margin: 0, lineHeight: 1.2, fontWeight: 800 }}>{e?.t}</h2>
              {last && <p style={{ margin: '0 0 10px', fontSize: 14, lineHeight: 1.5, color: '#5E564B' }}>{txt.n[last.node]?.t} ― {pick(last)}</p>}
              {prose}
            </div>
          </div>
        </div>
      ), head, <><Rule t="たどった航路" />{route}</>, <>{memo}<button type="button" className="mc nys-go" onClick={onBack}>盤面へ</button></>);
    return wrap(
      <>
        {head}
        <Rule t="結末" gap=".4em" top={24} />
        {last && <p style={{ margin: '8px 16px 0', fontSize: 12, lineHeight: 1.5, color: '#6A604F', textAlign: 'center' }}>{txt.n[last.node]?.t} ― {pick(last)}</p>}
        <div style={{ margin: '22px 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <img src={`${S}om/${id.slice(2)}.png`} alt={`${e?.t ?? ''}のお守り`} style={{ width: 132, height: 252, imageRendering: 'pixelated' }} />
          <p style={{ margin: '6px 0 0', fontSize: 12, color: '#5E564B' }}>称号</p>
          <h2 className="mc" style={{ margin: '-4px 0 0', fontSize: 32, lineHeight: 1.2, fontWeight: 800 }}>{e?.t}</h2>
        </div>
        <div style={{ margin: '24px 16px 0', padding: '22px 22px 24px', background: '#FFFDF8', border: '1.5px solid #D8CDB6' }}>
          {prose}
        </div>
        <Rule t="たどった航路" />
        {route}
        {memo}
        <div style={{ margin: '16px 16px 0' }}>
          <button type="button" className="mc nys-go" onClick={onBack}>盤面へ</button>
        </div>
      </>,
    );
  }

  /* 翌朝（Y05）*/
  if (am && v.prev && v.prev.k != null) {
    const p = v.prev, pn = txt.n[p.node], c = pn?.c[p.k!];
    const trial = p.trial ?? null;   // 選んだときに見えていた試練（Proxy・フラグでやさしくなった試練も）
    const win = p.res === 'ok';
    const after = win ? c?.oa : p.res === 'ng' ? c?.na : c && afterOf(c, c.fr && v.flags.includes(c.fr) ? 'part' : undefined);
    const got = p.got, tool = got?.item ? TOOL_JA[got.item] : null;
    const t = trial ? trialOf(trial) : null, n = got?.n ?? 0;
    const read = () => {
      amSave(`${v.day}`);
      setAm(false);
      top();
    };
    const todayN = v.node ? txt.n[v.node] : null;
    const head = <Head title={`${routeT}　${kan(v.day + 1)}日目`} right={[md(v.day), v.late ? '休んだ日の場面' : '5:00']} onBack={onBack} />;
    const trialEl = trial && t && (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <p style={{ margin: 0, fontSize: wide ? 16 : 13, lineHeight: 1.5 }}><b style={{ color: RED }}>試練</b>　{trial}</p>
          <Meter trial={trial} got={n} w={wide ? (t.cells > 2 ? 36 : 96) : t.cells > 2 ? 18 : 60} h={wide ? 20 : 16} gap={wide ? 5 : 3} fill={win ? '#1F1B16' : '#8A7F6C'} />
          <p style={{ margin: 0, fontSize: wide ? 16 : 13, fontWeight: 700 }}>{t.label(n)}</p>
        </div>
        {win ? (
          <span className="nys-stamp" role="img" aria-label="合格" style={{ flex: 'none', display: 'block' }}>
            <svg viewBox="0 0 80 80" width={wide ? 120 : 84} height={wide ? 120 : 84} aria-hidden="true" style={{ display: 'block' }}>
              <path d={STAMP_O} fill="none" stroke={RED} strokeWidth="2.6" strokeLinejoin="round" />
              <path d={STAMP_I} fill="none" stroke={RED} strokeWidth="2.6" strokeLinecap="round" />
              <text x="40" y="45.5" textAnchor="middle" fontFamily="Hiragino Mincho ProN, Yu Mincho, serif" fontWeight="800" fontSize="15" fill={RED}>合格</text>
            </svg>
          </span>
        ) : (
          <span className="mc nys-stamp" role="img" aria-label="届かず" style={{ width: wide ? 106 : 74, height: wide ? 106 : 74, flex: 'none', boxSizing: 'border-box', border: '3px solid #5E564B', borderRadius: '50%', color: '#5E564B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: wide ? 24 : 17, fontWeight: 800 }}>届かず</span>
        )}
      </div>
    );
    const afterEl = after && <p className="mc" style={{ margin: 0, fontSize: wide ? 17 : 16, lineHeight: '32px', fontWeight: 500, background: 'repeating-linear-gradient(180deg,rgba(0,0,0,0) 0 25px,#D9CCB2 25px 26px,rgba(0,0,0,0) 26px 32px)' }}>{fill(after, fish)}</p>;
    const gotEl = (
      <>
        {tool && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: '#F3ECDC', border: '1px solid #CDBFA4' }}>
            <ToolIcon name={tool} size={48} />
            <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}><b className="mc" style={{ fontSize: 16 }}>{tool}</b><span style={{ fontSize: 12, color: '#5E564B' }}>今日から使える</span></span>
          </div>
        )}
        {got?.part && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: '#E4F0E6', border: '1px solid #1E5631' }}>
            <Wear skill={got.part} />
            <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <b className="mc" style={{ fontSize: 16, color: '#1E5631' }}>パーツ　{partName(got.part)}</b>
              {/* 板 Y05・Y15・Y25 は「頭の枠 · ボス戦のスキルが 1 つ増える」と短い効果も出すが、135 個の短い文の元が無いので枠だけ */}
              {slot && <span style={{ fontSize: 12, color: '#1E5631' }}>{slot}の枠</span>}
            </span>
            <button type="button" onClick={onParts} style={{ minHeight: 44, padding: '0 8px', border: 0, background: 'transparent', fontSize: 13, fontWeight: 700, color: '#1E5631', textDecoration: 'underline', cursor: 'pointer' }}>着ける</button>
          </div>
        )}
        {!tool && !got?.part && <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#5E564B' }}>なし · 航路は先へ続いている</p>}
      </>
    );
    const todayEl = todayN && (
      <button type="button" onClick={read} className="nys-today" style={{ display: 'block', width: 'calc(100% - 6px)', margin: '14px 3px 0', padding: 0, border: 0, background: 'transparent', color: '#1F1B16', textAlign: 'left', cursor: 'pointer' }}>
        <Ill node={v.node!} alt="" />
        <span style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 13px 0' }}>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: 12, letterSpacing: '.1em', color: RED, fontWeight: 700 }}>{kdate(v.day)}</span>
            <span className="mc" style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.2 }}>{todayN.t}</span>
          </span>
          <span className="mc nys-read" style={{ marginLeft: 'auto', height: 48, padding: '0 22px', background: RED, color: '#FFF8EC', display: 'flex', alignItems: 'center', fontSize: 17, fontWeight: 800, letterSpacing: '.1em' }}>読む</span>
        </span>
      </button>
    );
    if (wide)
      return page(`am${v.day}`, (
        <>
          <Ill node={p.node} alt={pn?.t ?? ''} cls="nyw-ill" />
          <div style={{ padding: '18px 30px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {wideTitle(c?.l, `${v.late ? '' : 'きのう · '}${kdate(p.day)}　${pn?.t ?? ''}`)}
            {trialEl}
            {afterEl}
          </div>
        </>
      ), head, <>{!p.late && <><Rule t="手に入れたもの" /><div className="nyw-got">{gotEl}</div></>}{todayEl && <><Rule t={v.late ? '次の場面' : '今日の場面'} />{todayEl}</>}</>);
    return wrap(
      <>
        {head}
        <Rule t={v.late ? '前の日の航海' : 'きのうの航海'} top={24} />
        <div style={{ margin: '14px 16px 0', padding: '18px 16px', background: '#FBF7EE', border: '1.5px solid #D8CDB6', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <p style={{ margin: 0, fontSize: 12, letterSpacing: '.1em', color: RED, fontWeight: 700 }}>{kdate(p.day)}　{pn?.t}</p>
            <h2 className="mc" style={{ margin: 0, fontSize: 24, lineHeight: 1.3, fontWeight: 800 }}>{c?.l}</h2>
          </div>
          {trialEl}
          {afterEl}
          {!p.late && (
            <div style={{ borderTop: '1px solid #DDD2BC', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{ margin: 0, fontSize: 12, color: '#5E564B' }}>手に入れたもの</p>
              {gotEl}
            </div>
          )}
        </div>
        {v.node && txt.n[v.node] && (
          <>
            <Rule t={v.late ? '次の場面' : '今日の場面'} />
            {todayEl}
          </>
        )}
      </>,
    );
  }

  /* 場面（Y01）・出航の朝（Y04）*/
  const n = v.node ? txt.n[v.node] : null;
  if (!n || !v.choices) return wrap(<><Head title={routeT} right={right} onBack={onBack} /><p style={{ margin: 40, fontSize: 14, color: '#5E564B' }}>読み込めませんでした</p></>);
  const picked = v.picked ?? null;
  const first = v.day === 0;
  const done = !!picked;
  const cur = picked ?? (sel != null ? v.choices.find((c) => c.k === sel) ?? null : null);
  const curT = cur ? n.c[cur.k] : null;
  const nm = name.trim();
  const decide = () => {
    if (!cur || !v.node || busy) return;
    if (first && !nm) { setConf(false); setNameErr('名前を入れてください'); return; }
    setBusy(true);
    setNote(null);
    nyStoryPick({ node: v.node, k: cur.k, eff: cur.eff ?? null, ...(first ? { name: nm } : {}), ...(v.late ? { late: true as const } : {}) })
      .then((r) => { setV(r); setConf(false); setSel(null); if (v.late) { setAm(amOf(r)); top(); } })
      .catch((e) => {
        const c = e instanceof TreeApiError ? e.code : '';
        if (c === 'BAD_NAME') { setConf(false); setNameErr('この名前は使えません'); return; }
        if (c === 'STALE' || c === 'ALREADY' || c === 'PENDING' || c === 'CLOSED') { setNote('海の様子が変わったので、読み直しました'); load(); return; }
        setNote('送れませんでした。もう一度押してください');
      })
      .finally(() => setBusy(false));
  };
  // 揚げた旗（板 Y04・Y14）は選ぶ前と同じ「今日　…」・場面の今日の道（板 Y01・Y21）は「…（今日）」
  const effT = (c: NyStoryChoice) => { const e = effOf(c.eff); return e && 'k' in e ? (first ? `${e.k}　${e.t}` : `${e.t}（${e.k}）`) : null; };
  const toolOf = (c: NyStoryChoice) => { const e = effOf(c.eff); return e && 'tool' in e ? e.tool : null; };
  const nextLine = v.day < v.last && <p style={{ margin: 0, fontSize: 13, color: '#5E564B', borderTop: '1px solid #DDD2BC', paddingTop: 10 }}>次の場面　{md(v.day + 1)}5:00</p>;

  const head = <><Head title={first ? '出航の朝' : `${routeT}　${kan(v.day + 1)}日目`} right={right} onBack={onBack} /><Dots day={v.day} />{v.late && (
    <p role="note" style={{ margin: '14px 16px 0', padding: '10px 12px', border: `1.5px solid ${RED}`, background: '#FBF7EE', fontSize: 13, lineHeight: 1.6 }}>
      <b style={{ color: RED }}>休んだ日の場面</b>　選ぶと次の日へ進み{md(v.today ?? v.day)}の場面まで続けて読めます。報酬はありません。
    </p>
  )}</>;
  const nameEl = !done && (
    <div style={{ margin: '20px 16px 0', padding: 14, background: '#FBF7EE', border: '1.5px solid #D8CDB6', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="nys-fish" role="img" aria-label="水桶のサカバンバスピス"><img src={`${S}wear/base.png`} alt="" /></span>
        <label htmlFor="nys-fishname" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span className="mc" style={{ fontSize: 17, fontWeight: 800 }}>この魚の名前</span>
          <span style={{ fontSize: 12, lineHeight: 1.5, color: '#5E564B' }}>全角 8 字まで · 必須</span>
        </label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input id="nys-fishname" type="text" value={name} placeholder="名前を入れる" required aria-required="true" aria-invalid={!!nameErr} aria-describedby="nys-fishname-err"
          onChange={(e) => { setName([...e.target.value].slice(0, 8).join('')); setNameErr(null); }}
          className="mc" style={{ flex: 1, minWidth: 0, height: 46, boxSizing: 'border-box', padding: '0 12px', border: `1.5px solid ${nameErr ? RED : '#1F1B16'}`, background: '#FFFDF7', color: '#1F1B16', fontSize: 18, fontWeight: 700, borderRadius: 0 }} />
        <span style={{ width: 44, fontSize: 12, color: '#5E564B', textAlign: 'right' }}>{[...name].length}/8</span>
      </div>
      {nameErr && <p id="nys-fishname-err" style={{ margin: 0, fontSize: 12, lineHeight: 1.5, color: RED, fontWeight: 700 }}>{nameErr}</p>}
    </div>
  );
  const nmEl = n.nm && (
    <p>
      {n.nm.split('{魚}').map((s, i) => (
        <span key={i}>{i > 0 && <b style={{ color: RED }}>{done ? fish : nm || '［名前］'}</b>}{s}</span>
      ))}
    </p>
  );
  const matesEl = v.mates && (
    <div style={{ margin: '12px 16px 0', padding: '10px 12px', border: '1px solid #D8CDB6', background: '#FBF7EE', display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#5E564B' }}>
      <span>チームメイトの旗</span>
      <span style={{ display: 'flex', gap: 6, marginLeft: 'auto', alignItems: 'center' }}>
        <span style={{ padding: '3px 7px', background: RED, color: '#FFF8EC', fontWeight: 700 }}>紅 {v.mates.紅}</span>
        <span style={{ padding: '3px 7px', background: '#FFFFFF', border: '1px solid #CDBFA4', color: '#1F1B16', fontWeight: 700 }}>白 {v.mates.白}</span>
        <span style={{ padding: '3px 7px', background: '#C9962E', color: '#1F1B16', fontWeight: 700 }}>金 {v.mates.金}</span>
        <span style={{ padding: '3px 7px', border: '1px dashed #9C8F78' }}>まだ {v.mates.wait}</span>
      </span>
    </div>
  );
  const cardsEl = v.choices.map((c0, i) => {
    const c = picked && picked.k === c0.k ? { ...c0, eff: picked.eff } : c0;   // 選んだあとは選んだときの効果（あとでチームが変わっても）
    const t = n.c[c.k], on = cur?.k === c.k, tool = toolOf(c);
    return (
      <button key={c.k} type="button" className={`nys-card${done && !on ? ' off' : ''}`} aria-pressed={on} disabled={done || busy} onClick={() => { setSel(c.k); setConf(false); }}>
        {first ? (
          <svg viewBox="0 0 12 14" width="34" height="40" aria-hidden="true" style={{ flex: 'none' }}>
            <path shapeRendering="crispEdges" d="M1 0h1v14H1z" fill="#5E564B" />
            <path shapeRendering="crispEdges" d="M2 1h8v1H2zM2 2h9v4H2zM2 6h8v1H2z" fill={c.route ? FLAG_C[c.route] : '#FFFFFF'} stroke="#1F1B16" strokeWidth=".3" />
          </svg>
        ) : (
          <span className="mc" aria-hidden="true" style={{ width: 34, height: 34, flex: 'none', boxSizing: 'border-box', borderRadius: '50%', border: `1.5px solid ${RED}`, background: on ? RED : 'transparent', color: on ? '#FFF8EC' : RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, fontWeight: 800 }}>{NUMS[i]}</span>
        )}
        <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
          <span className="mc" style={{ fontSize: 19, lineHeight: 1.3, fontWeight: 800 }}>{t?.l}</span>
          {!first && !c.trial && !c.late && t?.h && <span style={{ fontSize: 13, lineHeight: 1.5, color: '#5E564B' }}>{t.h}</span>}
          {c.trial && <span style={{ fontSize: 13, lineHeight: 1.5 }}><b style={{ color: RED }}>試練</b>　{c.trial}</span>}
          {first ? (
            <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
              {tool ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><ToolIcon name={tool} /><span style={{ fontSize: 12, fontWeight: 700 }}>{tool}</span></span>
              ) : (
                effOf(c.eff) && <span style={{ fontSize: 12, lineHeight: 1.3, padding: '5px 8px', border: '1px solid #CDBFA4', background: '#EFE6D2', fontWeight: 700 }}>{(effOf(c.eff) as { k: string; t: string }).k}　{(effOf(c.eff) as { k: string; t: string }).t}</span>
              )}
            </span>
          ) : (
            <Rewards c={c} />
          )}
        </span>
      </button>
    );
  });
  const noteEl = note && <p role="status" style={{ margin: 0, fontSize: 13, color: RED, fontWeight: 700 }}>{note}</p>;
  const actEl = (
    <>
      {!done && !conf && first && !nm && (
        <button type="button" onClick={() => document.getElementById('nys-fishname')?.focus()} style={{ height: 52, boxSizing: 'border-box', margin: 0, border: `1.5px dashed ${RED}`, background: 'transparent', color: RED, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>先に魚の名前を付ける</button>
      )}
      {!done && !conf && !cur && (!first || !!nm) && <div className="nys-wait">どれを選ぶ？</div>}
      {!done && !conf && cur && (!first || !!nm) && (
        <button type="button" className="mc nys-go" style={first ? { letterSpacing: '.1em' } : undefined} onClick={() => setConf(true)}>{first ? `${curT?.l}を揚げる` : 'この道を選ぶ'}</button>
      )}
      {!done && conf && cur && (
        first
          ? <Confirm q={`${curT?.l}で出航する？`} note="航路は 1/4 まで変わらない · 魚の名前もこのまま" yes="出航する" onNo={() => setConf(false)} onYes={decide} busy={busy} />
          : <Confirm q={`「${curT?.l}」で決める？`} note={v.late ? '決めたらもう変えられない · 報酬はなし' : '決めたら今日はもう変えられない'} yes="決める" onNo={() => setConf(false)} onYes={decide} busy={busy} />
      )}
    </>
  );
  const doneEl = done && picked && curT && (
    <div style={{ border: `1.5px solid ${RED}`, background: '#FBF7EE', padding: '18px 16px 16px', display: 'flex', flexDirection: 'column', gap: first ? 10 : 12, position: 'relative' }}>
      <Stamp t={first ? '発' : '決'} />
      <p style={{ margin: 0, fontSize: 12, color: '#5E564B' }}>{first ? '揚げた旗' : '今日の道'}</p>
      <p className="mc" style={{ margin: 0, fontSize: 20, fontWeight: 800, lineHeight: 1.3 }}>{curT.l}</p>
      {picked.trial ? (
        <TrialNow p={picked} onBoard={onBack} plays={first} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {afterOf(curT, picked.alt) && <p className="mc nys-prose2">{fill(afterOf(curT, picked.alt), fish)}</p>}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            {picked.part && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Wear skill={picked.part} />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#1E5631' }}>パーツ　{partName(picked.part)}</span>
              </span>
            )}
            {effT(picked) && <span style={{ fontSize: 12, lineHeight: 1.3, padding: '6px 9px', border: '1px solid #CDBFA4', background: '#EFE6D2', fontWeight: 700 }}>{effT(picked)}</span>}
            {toolOf(picked) && <span style={{ fontSize: 12, lineHeight: 1.3, padding: '6px 9px', border: '1px solid #1F1B16', background: '#1F1B16', color: '#FBF7EE', fontWeight: 700 }}>{toolOf(picked)}　明日の朝から使える</span>}
            {picked.lot && <span style={{ fontSize: 12, lineHeight: 1.3, padding: '6px 9px', border: '1px dashed #9C8F78', color: '#5E564B', fontWeight: 700 }}>抽選の中身は明日の朝に分かる</span>}
          </div>
        </div>
      )}
      {nextLine}
    </div>
  );
  if (wide)
    return page(`${v.day}`, (
      <>
        <Ill node={v.node!} alt={n.t} cls={first ? 'nyw-ill is-cut' : 'nyw-ill'} />
        <div style={{ padding: '16px 30px 16px' }}>
          {wideTitle(n.t, kdate(v.day))}
          <Prose n={n} flags={v.flags} fish={first ? 'サカバンバスピス' : fish} wide>{first && nmEl}</Prose>
        </div>
      </>
    ), head, done ? <div style={{ margin: '22px 16px 0' }}>{doneEl}</div> : (
      <>
        {first && nameEl}
        <Rule t={first ? '旗を揚げる' : 'どうする'} />
        {first && matesEl}
        <div style={{ margin: `${first ? 10 : 14}px 16px 0`, display: 'flex', flexDirection: 'column', gap: 10 }}>{cardsEl}</div>
      </>
    ), done ? noteEl : <>{noteEl}{actEl}</>);

  return wrap(
    <>
      {head}
      <div style={{ margin: '14px 3px 0' }}><Ill node={v.node!} alt={n.t} /></div>
      <div style={{ padding: '22px 24px 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <p style={{ margin: 0, fontSize: 12, lineHeight: 1, letterSpacing: '.1em', color: RED, fontWeight: 700 }}>{kdate(v.day)}</p>
        <h2 className="mc" style={{ margin: 0, fontSize: 28, lineHeight: 1.3, fontWeight: 800 }}>{n.t}</h2>
      </div>
      <Prose n={n} flags={v.flags} fish={first ? 'サカバンバスピス' : fish} />

      {first && (
        <>
          {nameEl}
          {nmEl && (
            <div className="mc nys-prose" style={{ margin: '16px 24px 0' }}>
              {nmEl}
            </div>
          )}
          <Rule t="旗を揚げる" />
          {matesEl}
        </>
      )}
      {!first && <Rule t="どうする" />}

      <div style={{ margin: `${first ? 10 : 14}px 16px 0`, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {cardsEl}
      </div>

      <div style={{ margin: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {noteEl}
        {actEl}
        {doneEl}
      </div>
    </>,
  );
}
