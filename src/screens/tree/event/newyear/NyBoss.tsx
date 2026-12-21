/**
 * お正月のボス戦（束 G3・ボード M05 入口 → K03c 戦闘〈M08 出題・M08b 3 回目〉→ M09 撃破 → M06 結果）。vault ボス戦画面_お正月
 *   1 手ずつ Proxy（src/newyear_boss.js）へ送り、返ってきた記録（log）を動かす。手には ver を付け、古ければ 409 の本文（いまの状態）に合わせる
 *   画面を離れたら leave（5 秒で「離れた」で終わる）・戻ったら back（seq は戦闘ごとの連番）
 * Claude の仮: 行動の枠の 60 秒が過ぎたら TIME OVER を出して Proxy が終えるのを待つ（Proxy は 75 秒）・ダメージの数字は 1 回の行動の合計を表のコインの威力で分けて出す
 */
import { NyBas } from './NyBas';
import { useCallback, useEffect, useRef, useState } from 'react';
import { TreeApiError, choiceText, treeImage } from '../../../../lib/treeApi';
import type { AbyssPart, PlayQuestion } from '../../../../lib/treeApi';
import { AbyssAnswer, AbyssKeypad, emptyRaw, toValue, type RawVal } from '../../AbyssAnswer';
import type { NyBossAnswer, NyBossInfo, NyBossLog, NyBossMove, NyBossNeed, NyBossQ, NyBossSt, NyBossView, NyPart } from './nyApi';
import { nyAt, nyBossAway, nyBossGet, nyBossInfo, nyBossStart, nyBossStep, nyParts } from './nyApi';
import { NY_BASIC, NY_BOSS_SKILL, NY_PART, NY_STATE } from './nyPartText';
import { NY_SLOTS, PartRow, SeriesBox } from './NyPartsScreen';
import { NY_ASSET, hm } from './nyTeams';
import { nyCoinSfx } from './nySfx';
import { NY_BATTLE_SFX, NY_BOSS_ATK_SFX, NY_T, fxSec, nyBattlePreload, nyBattleSfx, nyMoveFx } from './nyBattleFx';
import { subjectJa } from './NyPlay';
import { NyStTags, NyTipCard, nyPassives, nyStatusTag, type NyStTag, type NyTip } from './nyStatusFx';
import { nyBgm } from './nyBgm';
import '../../../../styles/tree-newyear-play.css';
import '../../../../styles/tree-newyear-duel.css';
import '../../../../styles/tree-newyear-boss.css';

const A = NY_ASSET + 'duel/', B = NY_ASSET + 'boss/';
/** Proxy の k の順（NY_BOSS_KEY）。攻撃 = [ふつう, 強い]（fx = fxb_<名前>.png）*/
const BOSSES: { name: string; atk: [{ name: string; fx: string; dmg: string }, { name: string; fx: string; dmg: string }] }[] = [
  { name: 'ダイオウイカ', atk: [{ name: '二本の腕', fx: 'nihon', dmg: '20×2' }, { name: '締めつけ', fx: 'shimetsuke', dmg: '60' }] },
  { name: 'ミツクリザメ', atk: [{ name: '噛みつき', fx: 'kamitsuki', dmg: '30' }, { name: '突き出す顎', fx: 'tsukidasu', dmg: '60' }] },
  { name: 'リュウグウノツカイ', atk: [{ name: '波打つ体', fx: 'namiutsu', dmg: '40' }, { name: '地震の予兆', fx: 'yochou', dmg: '70' }] },
  { name: 'ダイオウグソクムシ', atk: [{ name: '這い寄り', fx: 'haiyori', dmg: '30' }, { name: 'のしかかり', fx: 'noshikakari', dmg: '60' }] },
  { name: 'チョウチンアンコウ', atk: [{ name: '誘いの灯', fx: 'sasoi', dmg: '30' }, { name: '牙の檻', fx: 'kiba', dmg: '60' }] },
  { name: 'デメニギス', atk: [{ name: '上目の一閃', fx: 'uwame', dmg: '30' }, { name: '緑の閃光', fx: 'midori', dmg: '60' }] },
  { name: 'フクロウナギ', atk: [{ name: '尾の灯', fx: 'onohi', dmg: '30' }, { name: 'ひと呑み', fx: 'hitonomi', dmg: '60' }] },
];
const bossOf = (k: number) => BOSSES[k] ?? BOSSES[0];
const skillDesc = (k: number, name: string) => NY_BOSS_SKILL[bossOf(k).name]?.find((s) => s.name === name)?.desc ?? '';
const WHY: Record<string, string> = {
  used: '今日はもう挑戦した · ボス戦は 1 日 1 回', busy: 'ほかの子が戦っている · 順番待ち', not_surrounded: 'まだ包囲していない', own: '自分のチームが占領している',
  closed: 'いまは挑戦できません', not_member: 'チームに入っていません', no_sets: '問題の準備中です', bad_cell: 'このマスでは戦えません', in_battle: '終わっていないボス戦があります',
  event_not_ready: '準備中です', not_found: 'このボス戦は見つかりません', bad_op: 'いまはできません',
};
const whyOf = (e: unknown) => (e instanceof TreeApiError ? WHY[e.code.toLowerCase()] : null) ?? '読み込めませんでした';
const END_JA: Record<string, string> = { kill: '撃破', down: '倒れた', tide: '潮が引いた', retreat: '撤退', left: '離れた', closed: '時間切れ', lost: '中断' };
/** 古い画面からの手は 409 で、本文がいまの状態（ver・need）*/
const staleView = (e: unknown): NyBossView | null => (e instanceof TreeApiError && e.status === 409 && e.detail && (e.detail as { why?: string }).why === 'stale' && typeof (e.detail as { id?: unknown }).id === 'string' ? nyAt(e.detail as unknown as NyBossView) : null);

/* ── わざの絵と名前 ── */
const MV_NAME: Record<string, string> = { tackle: '体当たり', guard: '防御' };
const mvName = (mv: string) => MV_NAME[mv] ?? mv;
const mvShort = (mv: string) => { const n = mvName(mv); return n === 'チェインライトニング' ? 'チェイン' : n.length > 6 ? n.slice(0, 5) + '…' : n; };
const mvIcon = (mv: string) => (mv === 'tackle' ? A + 'sk_tackle.png' : mv === 'guard' ? A + 'sk_guard.png' : NY_PART[mv]?.icon ? NY_ASSET + 'parts/' + NY_PART[mv].icon + '.png' : A + 'sk_tackle.png');
const mvEff = (mv: string) => (mv === 'tackle' ? NY_BASIC['体当たり'] : mv === 'guard' ? NY_BASIC['防御（1 回）'] : NY_PART[mv]?.desc ?? '') ?? '';

/* ── 状態のチップ（ボスの側・自分の側）。icon = [絵, 何番目] ── */
const CHIP: { k: string; side: 'b' | 'm'; name: string; c: string; icon?: [string, number] }[] = [
  { k: 'poison', side: 'b', name: '毒', c: '#C77DFF', icon: ['debuff', 1] }, { k: 'yoshin', side: 'b', name: '余震', c: '#E6B65C', icon: ['debuff', 2] },
  { k: 'kasei', side: 'b', name: '火勢', c: '#FF7A5C', icon: ['debuff', 3] }, { k: 'ne', side: 'b', name: '根', c: '#3DDC97', icon: ['debuff', 4] },
  { k: 'du', side: 'b', name: '脆弱', c: '#FF5068', icon: ['debuff', 5] }, { k: 'frag', side: 'b', name: '腐蝕', c: '#FF5068' },
  { k: 'suki', side: 'b', name: '隙', c: '#FFD86B', icon: ['debuff', 6] }, { k: 'seal', side: 'b', name: 'スキル封印', c: '#8FA3FF', icon: ['debuff', 7] },
  { k: 'kyomei', side: 'm', name: '共鳴', c: '#00E5FF', icon: ['buff', 0] }, { k: 'jika', side: 'm', name: '磁化', c: '#00E5FF', icon: ['buff', 1] },
  { k: 'kata', side: 'm', name: '型', c: '#3DDC97', icon: ['buff', 2] }, { k: 'koh', side: 'm', name: '甲', c: '#C9D6EA', icon: ['buff', 3] },
  { k: 'narabi', side: 'm', name: '並び', c: '#FFD86B' },
];
const chipVal = (v: unknown): string | null => (typeof v === 'number' ? (v > 0 ? String(Math.round(v * 10) / 10) : null) : v === true ? '' : Array.isArray(v) ? (v.length ? v.map((x) => x + '型').join('・') : null) : null);
const stateDesc = (name: string, val: string) => NY_STATE[name] ?? NY_STATE[val.split('・')[0]] ?? NY_STATE['形質'] ?? '';

/* ───────── M05 入口 ───────── */
export function NyBossEntry({ cell, onBack, onStarted }: { cell: number; onBack: () => void; onStarted: (v: NyBossView) => void }) {
  const [info, setInfo] = useState<NyBossInfo | null>(null);
  const [parts, setParts] = useState<NyPart[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    let dead = false;
    nyBossInfo(cell).then((x) => !dead && setInfo(x)).catch((e) => !dead && setErr(whyOf(e)));
    nyParts(true).then((r) => !dead && setParts(r.parts)).catch(() => !dead && setParts([]));
    return () => { dead = true; };
  }, [cell]);
  const start = () => {
    if (busy || !info) return;
    setBusy(true); setErr(null);
    const resume = (id: string) => nyBossGet(id).then(onStarted).catch((x) => { setErr(whyOf(x)); setBusy(false); });
    if (info.id) { resume(info.id); return; }
    nyBossStart(cell).then(onStarted).catch((e) => {
      if (e instanceof TreeApiError && e.code === 'IN_BATTLE' && typeof e.detail?.id === 'string') resume(e.detail.id);
      else { setErr(whyOf(e)); setBusy(false); nyBossInfo(cell).then(setInfo).catch(() => {}); }
    });
  };
  const worn = (parts ?? []).filter((p) => p.worn);
  const k = info?.boss.k ?? 0, bo = bossOf(k);
  const left = info?.boss.left ?? 0, hpB = info?.boss.hp || 1;
  const why = info && !info.can && !info.id ? (WHY[info.why ?? ''] ?? 'いまは挑戦できません') + (info.why === 'busy' && info.until ? `（${hm(info.until)} ごろまで）` : '') : null;
  return (
    <div className="nyp">
      <div className="nyp-in">
        <div className="nyp-head">
          <span style={{ flex: 1, minWidth: 0, height: 16, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
            <span className="arc" style={{ fontSize: 9, lineHeight: '16px' }}>BOSS BATTLE</span>
            <span className="dot" style={{ fontSize: 13, lineHeight: '16px', color: '#9FC3DA' }}>· {bo.name}</span>
          </span>
          <button type="button" className="nyp-icon px2" aria-label="盤面へ戻る" onClick={onBack}>
            <span className="px2"><svg viewBox="0 0 7 7" width="12" height="12" aria-hidden="true"><path shapeRendering="crispEdges" d="M4 0h1v1H4zM3 1h1v1H3zM2 2h1v1H2zM1 3h1v1H1zM2 4h1v1H2zM3 5h1v1H3zM4 6h1v1H4z" fill="#EAF6FF" /></svg></span>
          </button>
        </div>
        <div className="nyp-body" style={{ padding: '4px 16px 16px' }}>
          {!info && !err && <div className="tr-center"><div className="tr-spinner" /></div>}
          {info && (
            <>
              <div className="px box" style={{ background: '#A0142C' }}>
                <div className="px" style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 132, height: 132, flex: 'none', overflow: 'hidden', position: 'relative', filter: 'drop-shadow(0 0 12px rgba(255,80,104,.45))' }}>
                    <div style={{ position: 'absolute', left: -14, top: -18, width: 160, height: 160, overflow: 'hidden', transform: 'scale(.825)', transformOrigin: '0 0' }}>
                      <img className="nyd-pix" src={`${B}b${k}.png`} alt={bo.name} style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 480, height: 160 }} />
                    </div>
                  </div>
                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span className="dot" style={{ fontSize: 17, lineHeight: 1.2 }}>{bo.name}</span>
                    <div role="img" aria-label={`チームのゲージ 残り ${left} / ${hpB}`} style={{ height: 8, background: 'rgba(234,246,255,.14)', overflow: 'hidden', position: 'relative' }}>
                      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg,#FF5068 0 6px,#C8243C 6px 8px)', transformOrigin: 'left', transform: `scaleX(${Math.max(0, left / hpB).toFixed(4)})` }} />
                    </div>
                    <span style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><span style={{ fontSize: 11, color: '#9FC3DA' }}>残り</span><span className="arc" style={{ fontSize: 14 }}>{left}</span><span className="arc" style={{ fontSize: 8, color: '#9FC3DA' }}>/{hpB}</span></span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[['自分の HP', String(info.hpMax), ''], ['航跡', info.wake > 0 ? '+' + info.wake : 'なし', info.wake > 0 ? '最初の攻撃' : '']].map(([kk, vv, ss]) => (
                  <div key={kk} className="px2 box"><div className="px2" style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ fontSize: 11, color: '#9FC3DA' }}>{kk}</span>
                    <span style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><span className="arc" style={{ fontSize: 14 }}>{vv}</span><span style={{ fontSize: 11, color: '#9FC3DA' }}>{ss}</span></span>
                  </div></div>
                ))}
              </div>
              <SeriesBox worn={worn.map((p) => p.skill)} />
              <div className="px2 box"><div className="px2" style={{ padding: '10px 12px 4px' }}>
                <span style={{ fontSize: 12, color: '#9FC3DA' }}>パーツ（付け替えは盤面の「パーツ」から）</span>
                <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column' }}>
                  {worn.length === 0 && <span style={{ padding: '10px 0', fontSize: 12, lineHeight: 1.6, color: '#C4DDEC' }}>パーツなし · 体当たりと防御で戦う</span>}
                  {NY_SLOTS.map((s) => worn.filter((p) => p.slot === s).map((p) => <PartRow key={p.skill} skill={p.skill} slot={s} open={open === p.skill} onTap={() => setOpen(open === p.skill ? null : p.skill)} />))}
                </div>
              </div></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {['1 日 1 回', '最大 8 ラウンド'].map((t) => (
                  <div key={t} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}><span aria-hidden="true" style={{ flex: 'none', width: 6, height: 6, marginTop: 6, background: '#FF5068' }} /><span style={{ fontSize: 12, lineHeight: 1.5, color: '#C4DDEC' }}>{t}</span></div>
                ))}
              </div>
            </>
          )}
          {err && <span className="ny-msg">{err}</span>}
        </div>
        <div className="nyp-foot">
          <div className="pxtop" style={{ padding: '2px 2px 0', background: '#3D74B8' }}>
            <div className="pxtop" style={{ padding: '16px 16px calc(26px + env(safe-area-inset-bottom, 0px))', background: '#06142C', display: 'flex' }}>
              {info && (info.can || info.id) ? (
                <button type="button" className="nyp-cta px2 dot" disabled={busy} style={{ flex: 1, background: '#FF5068', color: '#140A05' }} onClick={start}>{info.id ? '続きから' : '挑戦する'}</button>
              ) : (
                <button type="button" className="nyp-cta px2 dot" disabled style={{ flex: 1, background: '#1C2C58', color: '#8A9AC8' }}>{why ?? '読み込み中'}</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── M08 出題（コインの数だけ続けて解く）───────── */
function QImg({ path, alt }: { path: string; alt: string }) {
  const [url, setUrl] = useState<string | null>(null);
  const [bad, setBad] = useState(false);
  useEffect(() => {
    let alive = true;
    treeImage(path).then((u) => alive && setUrl(u)).catch(() => alive && setBad(true));
    return () => { alive = false; };
  }, [path]);
  if (bad) return <div style={{ padding: 12, fontSize: 12, color: '#5A4410' }}>画像を読み込めませんでした</div>;
  if (!url) return <div style={{ padding: 12, fontSize: 12, color: '#5A6888' }}>読み込み中…</div>;
  return <img src={url} alt={alt} draggable={false} onContextMenu={(e) => e.preventDefault()} />;
}
type Ans = { picks: string[]; raws: RawVal[] };
const emptyAns = (q: NyBossQ): Ans => ({ picks: [], raws: q.answer && (q.answer as { kind?: string }).kind === 'parts' ? (q.answer as { parts: AbyssPart[] }).parts.map(emptyRaw) : [] });
function valueOf(q: NyBossQ, a: Ans | undefined): unknown {
  const pq = q as unknown as PlayQuestion;
  if (pq.answer.kind === 'parts') return pq.answer.parts.map((p, i) => toValue(p, a?.raws[i]));
  return (a?.picks ?? []).filter((v) => v !== '');
}
function QuestionPanel({ need, bossName, round, gauge, retry, onDone }: {
  need: Extract<NyBossNeed, { k: 'atk' | 'def' }>;
  bossName: string;
  round: number;
  /** ボスの残りの割合（上のゲージ）*/
  gauge: number;
  /** 送れなかった（同じ ver のまま）→ 答えはそのまま、もう一度送れるようにする */
  retry: number;
  onDone: (answers: NyBossAnswer[]) => void;
}) {
  const qs = need.questions;
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<Record<string, Ans>>({});
  const [numFocus, setNumFocus] = useState<number | null>(null);
  const [left, setLeft] = useState(qs[0]?.limitSec ?? 60);
  const t0 = useRef(Date.now());
  const times = useRef<Record<string, number>>({});
  const sent = useRef(false);
  const snap = useRef<NyBossAnswer[] | null>(null);   // 送った答え（時間切れの時点で固める・送り直しも同じもの）
  const [locked, setLocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const retry0 = useRef(retry);
  useEffect(() => { if (retry !== retry0.current) setFailed(true); }, [retry]);   // 自動では送り直さない（通信が切れたままの連打を避ける）
  const q = qs[i];
  const def = need.k === 'def', line = def ? '#FF5068' : '#E6B65C';
  const a = q ? ans[q.id] ?? emptyAns(q) : null;
  const decide = useCallback(() => {
    if (!q || sent.current) return;
    times.current[q.id] = Date.now() - t0.current;
    setNumFocus(null);
    if (i + 1 < qs.length) { setI(i + 1); t0.current = Date.now(); setLeft(qs[i + 1].limitSec ?? 60); return; }
    sent.current = true;
    setLocked(true);
    snap.current = qs.map((x) => ({ qid: x.id, value: valueOf(x, ans[x.id]), timeMs: Math.round(times.current[x.id] ?? 0) }));
    onDone(snap.current);
  }, [q, i, qs, ans, onDone]);
  // 問題ごとの時間（60 秒）。過ぎたら、いまの答えのまま次へ
  const decideRef = useRef(decide);
  decideRef.current = decide;
  useEffect(() => {
    const id = window.setInterval(() => {
      const lim = qs[i]?.limitSec ?? 60, l = Math.max(0, lim - Math.floor((Date.now() - t0.current) / 1000));
      setLeft(l);
      if (l <= 0) decideRef.current();
    }, 250);
    return () => clearInterval(id);
  }, [i, qs]);
  if (!q || !a) return null;
  const pq = q as unknown as PlayQuestion;
  const setA = (x: Ans) => setAns((m) => ({ ...m, [q.id]: x }));
  const boxes = pq.answer.kind === 'choice' ? pq.answer.boxes : [];
  const multi = pq.answer.kind === 'choice' && pq.answer.group === 'unordered' && boxes.length > 1 && boxes.every((b) => (b.choices || 10) === (boxes[0].choices || 10) && (b.min ?? 1) === (boxes[0].min ?? 1));
  const filled = pq.answer.kind === 'parts' ? true : multi ? a.picks.filter(Boolean).length === boxes.length : boxes.every((_, k) => !!a.picks[k]);
  const twice = need.twice?.[i] || need.again;
  const parts = pq.answer.kind === 'parts' ? pq.answer.parts : [];
  const kp = numFocus != null && parts[numFocus]?.kind === 'numeric' ? (parts[numFocus] as AbyssPart & { kind: 'numeric' }) : null;
  const keyRow = (b: { n: number; choices: number; min?: number; labels?: string[] }, on: (n: number) => boolean, tap: (n: number) => void) => {
    const ns = Array.from({ length: b.choices || 10 }, (_, j) => j + (b.min ?? 1));
    return (
      <div className="nyb-keys" style={{ gridTemplateColumns: `repeat(${Math.min(5, ns.length)},minmax(0,1fr))` }}>
        {ns.map((n) => <button key={n} type="button" className="nyb-key" aria-pressed={on(n)} aria-label={`解答番号 ${b.n} 選択肢 ${choiceText(b, n)}`} onClick={() => tap(n)}>{choiceText(b, n)}</button>)}
      </div>
    );
  };
  const mm = Math.floor(left / 60), ss = String(left % 60).padStart(2, '0');
  return (
    <div className="nyb-q" style={{ ['--line' as string]: line }}>
      <div style={{ position: 'relative', height: 78, flex: 'none' }}>
        <span style={{ position: 'absolute', left: 20, top: 26, fontSize: 13, lineHeight: 1, letterSpacing: '.12em', color: '#C8D2F0' }}>{bossName}</span>
        <span className="rj nyd-round" style={{ top: 20 }}>ROUND <span style={{ color: '#FFD86B' }}>{round}</span>/8</span>
        <div aria-hidden="true" style={{ position: 'absolute', left: 20, top: 58, width: 288, height: 6, borderRadius: 3, background: 'rgba(232,238,255,.16)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: '#FF5068', transformOrigin: 'left', transform: `scaleX(${Math.max(0, Math.min(1, gauge)).toFixed(4)})` }} />
        </div>
      </div>
      <div style={{ flex: 'none', height: 56, boxSizing: 'border-box', borderTop: `1.5px solid ${line}`, borderBottom: '1px solid rgba(232,238,255,.12)', background: 'rgba(2,5,14,.55)', padding: '0 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <img className="nyd-pix" src={def ? A + 'sk_guard.png' : mvIcon(need.mv ?? 'tackle')} alt="" style={{ width: 39, height: 39, flex: 'none' }} />
        <span style={{ flex: 1, minWidth: 0, fontSize: 13, color: def ? '#FF8A98' : '#FFD86B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{def ? '防御' : mvName(need.mv ?? 'tackle')}</span>
        {qs.length > 1 && <span className="px" style={{ fontSize: 12, flex: 'none', fontFamily: "'Press Start 2P', monospace" }}>{i + 1}/{qs.length}</span>}
        <span role="timer" aria-label={`残り ${left} 秒`} style={{ fontSize: 12, flex: 'none', fontFamily: "'Press Start 2P', monospace", color: left <= 10 ? '#FF5068' : '#FFD86B' }}>{mm}:{ss}</span>
      </div>
      <div aria-hidden="true" style={{ flex: 'none', height: 3, background: 'rgba(232,238,255,.1)' }}><div style={{ height: '100%', background: left <= 10 ? '#FF5068' : '#FFD86B', transformOrigin: 'left', transform: `scaleX(${(left / (q.limitSec || 60)).toFixed(3)})` }} /></div>
      <div className="nyb-q-paper" key={q.id}>
        <div style={{ marginBottom: 10, display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, color: '#FFFFFF', background: '#14161C', padding: '2px 6px' }}>{def ? '防御の問題' : '攻撃の問題'}</span>
          {twice && <span style={{ fontSize: 11, color: '#140A05', background: line, padding: '2px 6px' }}>2 回チャンス</span>}
        </div>
        {need.again && <p style={{ margin: '0 0 10px', fontSize: 12, lineHeight: 1.5, color: '#5A4410' }}>1 回目は不正解でした。選択肢はそのままで、もう 1 回答えられます。</p>}
        {q.lead && <QImg key={q.lead} path={q.lead} alt="リード文" />}
        {q.img.body && <QImg key={q.img.body} path={q.img.body} alt="設問" />}
        {q.text && <p style={{ margin: '0 0 10px', fontSize: 15, lineHeight: 1.75 }}>{q.text}</p>}
        {q.given.length > 0 && <p style={{ margin: 0, fontSize: 12, color: '#5A6888' }}>{q.given.join(' · ')}</p>}
      </div>
      <fieldset className="nyb-q-foot" disabled={locked} style={{ border: 0, borderTop: '1.5px solid var(--line)', margin: 0, minWidth: 0 }}>
        {pq.answer.kind === 'parts' ? (
          <>
            <AbyssAnswer q={pq} values={a.raws} onChange={(k, v) => setA({ ...a, raws: a.raws.map((x, j) => (j === k ? v : x)) })} numFocus={numFocus} onNumFocus={setNumFocus} />
            {kp && numFocus != null && (
              <AbyssKeypad part={kp} value={(a.raws[numFocus] as { m: string; e: string }) ?? { m: '', e: '' }} onChange={(v) => setA({ ...a, raws: a.raws.map((x, j) => (j === numFocus ? v : x)) })} onClose={() => setNumFocus(null)} />
            )}
          </>
        ) : multi ? (
          <>
            <span style={{ fontSize: 11, color: '#A9B6DC' }}>解答番号 {boxes.map((b) => b.n).join('・')}（{boxes.length} つ選ぶ・順不同）</span>
            {keyRow(boxes[0], (n) => a.picks.includes(String(n)), (n) => {
              const s = String(n), cur = a.picks.filter(Boolean);
              const next = cur.includes(s) ? cur.filter((x) => x !== s) : cur.length < boxes.length ? [...cur, s] : cur;
              setA({ ...a, picks: next.sort((x, y) => Number(x) - Number(y)) });
            })}
          </>
        ) : (
          boxes.map((b, k) => (
            <div key={b.n} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {boxes.length > 1 && <span style={{ fontSize: 11, color: '#A9B6DC' }}>解答番号 {b.n}</span>}
              {keyRow(b, (n) => a.picks[k] === String(n), (n) => { const p = [...a.picks]; while (p.length < boxes.length) p.push(''); p[k] = p[k] === String(n) ? '' : String(n); setA({ ...a, picks: p }); })}
            </div>
          ))
        )}
        {!locked && <button type="button" className="nyb-go" disabled={!filled} onClick={decide}>決定</button>}
      </fieldset>
      {locked && (
        <div style={{ flex: 'none', padding: '0 16px 20px', background: '#0A1328' }}>
          {failed && snap.current ? <button type="button" className="nyb-go" style={{ width: '100%' }} onClick={() => { setFailed(false); onDone(snap.current!); }}>送り直す</button>
            : <span role="status" style={{ display: 'block', textAlign: 'center', fontSize: 13, color: '#A9B6DC' }}>送っています…</span>}
        </div>
      )}
    </div>
  );
}

/** 行動を選ぶ残り時間（ボード K03c・I04・M08b: ROUND の左・時計の絵と数字・10 秒から赤）*/
export function TimerChip({ left, label, rm = false }: { left: number; label: string; rm?: boolean }) {
  const red = left <= 10;
  return (
    <span className="rj nyb-tm" role="timer" aria-label={`${label} ${left} 秒`} style={{ color: red ? '#FF5068' : '#FFD86B', borderColor: red ? '#FF5068' : 'rgba(232,238,255,.35)', animation: red && !rm ? 'nyb-tmBlink 1s steps(2,end) infinite' : 'none' }}>
      <svg viewBox="0 0 12 12" width="13" height="13" aria-hidden="true"><circle cx="6" cy="6.6" r="4.4" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M6 4.2V6.8L7.6 7.9M4.6 1H7.4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
      <b>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</b>
    </span>
  );
}

/* ───────── K03c 戦闘 ───────── */
type Coin = { st: 'idle' | 'spin' | 'h' | 't' };
interface Fx { id: number; src: string; l: number; t: number; size: number; d: number; f: number }
interface Pop { id: number; t: string; x: number; y: number; c: string; size: number }
interface Scene { hp: number; left: number; cs: Record<string, Coin[]>; pw: Record<string, number>; act: string; fxs: Fx[]; pops: Pop[]; an: Record<string, string>; total: { id: number; n: number } | null; banner: string | null; st: NyBossSt; hid: Record<string, boolean>; tags: NyStTag[] }

/** 選ぶ 60 秒の締め切り: いまから 60 秒と、Proxy の手の期限 until の 15 秒前の早い方（一騎打ちの dueOf と同じ）*/
const dueOf = (v: NyBossView) => Math.min(Date.now() + 60_000, v.untilAt ? v.untilAt - 15_000 : Infinity);

export function NyBossBattle({ init, onEnd }: { init: NyBossView; onEnd: (v: NyBossView) => void }) {
  const [v, setV] = useState<NyBossView>(init);
  const [picks, setPicks] = useState<string[]>(['tackle', 'guard']);
  const [open, setOpen] = useState(0);
  const [tip, setTip] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [fast, setFast] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [askRetreat, setAskRetreat] = useState(false);
  const [over, setOver] = useState(false);
  const [qk, setQk] = useState(0);   // 送れなかった答えをもう一度送れるようにする合図
  const [replaying, setReplaying] = useState(false);   // 返ってきた記録を動かしている間は出題を隠す
  const usedSlots = useRef(new Set<number>());   // このラウンドで動かした枠（同じわざ 2 つ・防御 2 枠を順に）
  const [scale, setScale] = useState(1);
  const [due, setDue] = useState(() => dueOf(init));
  const [tl, setTl] = useState(60);
  const endCb = useRef(onEnd);
  endCb.current = onEnd;
  const S = useRef<Scene>({ hp: init.me.hp, left: init.boss.left, cs: {}, pw: {}, act: '', fxs: [], pops: [], an: {}, total: null, banner: null, st: init.me.st, hid: {}, tags: [] });
  const stageRef = useRef<HTMLDivElement>(null);
  const [, setTick] = useState(0);
  const paint = useCallback(() => setTick((x) => x + 1), []);
  const timers = useRef(new Set<number>());
  const dead = useRef(false);
  const fastRef = useRef(false);
  const verRef = useRef(init.ver);
  const seq = useRef(init.awaySeq);
  const rm = useRef(typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const pid = useRef(0);
  useEffect(() => { fastRef.current = fast; }, [fast]);
  useEffect(() => { verRef.current = v.ver; seq.current = Math.max(seq.current, v.awaySeq); S.current.st = v.me.st; paint(); }, [v, paint]);   // チップは S.st（記録を動かす間は行動ごとに進める）
  useEffect(() => nyBgm('boss'), []);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 390, window.innerHeight / 844));
    fit();
    window.addEventListener('resize', fit);
    const T = timers.current;
    dead.current = false;
    nyBattlePreload(NY_BATTLE_SFX);
    return () => { dead.current = true; window.removeEventListener('resize', fit); T.forEach((t) => clearTimeout(t)); };
  }, []);
  const done = v.done;
  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => endCb.current(v), rm.current ? 200 : 900);   // 板 K03c の toResult と同じ 0.9 秒
    return () => clearTimeout(t);
  }, [done, v]);

  // 画面を離れたら leave・戻ったら back（Proxy は 5 秒で「離れた」で終える）
  useEffect(() => {
    if (done) return;
    let away = false;
    const send = (op: 'leave' | 'back') => {
      seq.current += 1;
      nyBossAway(v.id, op, seq.current).then((r) => { if (op === 'back' && !dead.current && r.done) setV(r); }).catch(() => {});
    };
    if (!document.hidden) send('back');   // 開き直して「続きから」: 前の画面の leave の 5 秒を止める（Proxy は away が切れる前だけ消す）
    const hide = () => { if (!away) { away = true; send('leave'); } };
    const check = () => { if (document.hidden) hide(); else if (away) { away = false; send('back'); } };
    window.addEventListener('pagehide', hide);
    document.addEventListener('visibilitychange', check);
    return () => { window.removeEventListener('pagehide', hide); document.removeEventListener('visibilitychange', check); };
  }, [v.id, done]);

  // 行動を選ぶ時間（60 秒・枠と 3 回目を選ぶとき）。過ぎたら TIME OVER を出し、Proxy が終えたら結果へ
  const need = v.need;
  const choosing = !done && !busy && !!need && (need.k === 'plan' || need.k === 'pick');
  // 選ぶ 60 秒は記録を動かし終えてから数える。ただし Proxy の手の期限 until の 15 秒前には切る（演出が長いとき・開き直したとき・12-21）
  useEffect(() => { setDue(dueOf(v)); setOver(false); }, [v.ver]);   // eslint-disable-line react-hooks/exhaustive-deps -- 送れなかったときは数え直さない
  useEffect(() => {
    if (!choosing) return;
    const id = window.setInterval(() => {
      const l = Math.max(0, Math.ceil((due - Date.now()) / 1000));
      setTl(l);
      if (l <= 0) { setOver(true); setOpen(0); clearInterval(id); }
    }, 250);
    return () => clearInterval(id);
  }, [choosing, due]);
  useEffect(() => {
    if (!over || done) return;
    // 時間切れを Proxy に伝えてすぐ終える（前は Proxy の期限まで「確認中…」で何も押せなかった・12-21 先生）。受けられなければ下の GET で待つ
    // 通信が切れた・端末の時計が早くて early のときは 5 秒ごとに送り直す。受けられないあいだは GET でほかの端末の進みに追いつく
    const got = (r: NyBossView) => { if (!dead.current && (r.done || r.ver > verRef.current)) { setV(r); S.current.hp = r.me.hp; S.current.left = r.boss.left; paint(); } };
    const tick = () => nyBossStep(v.id, verRef.current, { op: 'timeout' }).then(got).catch(() => nyBossGet(v.id).then(got).catch(() => {}));
    tick();
    const id = window.setInterval(tick, 5000);
    return () => clearInterval(id);
  }, [over, done, v.id]);

  // 枠の選び直し（プランが変わったら持っていないわざを体当たりへ）
  const planMoves = need?.k === 'plan' ? need.moves : [];
  const nSlots = need?.k === 'plan' ? need.slots : 2;
  useEffect(() => {
    if (need?.k !== 'plan') return;
    const ok = new Set([...need.moves.map((m) => m.mv), ...(need.guard ? ['guard'] : [])]);
    setPicks((p) => noMega(p.slice(0, 2).map((m, i) => (!need.atk ? 'guard' : ok.has(m) ? m : i === 1 && need.guard ? 'guard' : 'tackle'))));
  }, [need]);   // eslint-disable-line react-hooks/exhaustive-deps
  const noMega = (p: string[]) => (need?.k === 'plan' && need.guard && p.slice(0, nSlots).includes('guard') ? p.map((x) => (x === 'メガツナミ' ? 'tackle' : x)) : p);

  const later = (ms: number, f: () => void) => { if (dead.current) return; const t = window.setTimeout(() => { timers.current.delete(t); f(); }, ms); timers.current.add(t); };
  const wait = (ms: number) => (rm.current ? Promise.resolve() : new Promise<void>((r) => later(fastRef.current ? Math.round(ms * 0.2) : ms, r)));
  const anim = (k: string, val: string) => { S.current.an[k] = 'none'; paint(); if (rm.current) return; later(20, () => { S.current.an[k] = val; paint(); }); };
  /** 1 回 100 以上の数字で画面が揺れる＋音 heavy（決定 12-14 18:34・試作 14 の quake）*/
  const quake = (n: number) => { if (n < 100) return false; anim('wAnim', n >= 200 ? 'nyb-quakeBig .48s steps(6,end)' : 'nyb-quake .36s steps(6,end)'); nyBattleSfx('heavy'); return true; };
  const pop = (t: string, x: number, y: number, c: string, size: number) => {
    if (rm.current) return;
    const id = ++pid.current;
    S.current.pops = [...S.current.pops, { id, t, x, y, c, size }]; paint();
    later(900, () => { S.current.pops = S.current.pops.filter((p) => p.id !== id); paint(); });
  };
  const fx = (src: string, cx: number, cy: number, k: number, d: number, n = 60, f = 6) => {
    if (rm.current) return;
    const id = ++pid.current, size = n * k;
    S.current.fxs = [...S.current.fxs, { id, src, l: Math.round(cx - size / 2), t: Math.round(cy - size / 2), size, d, f }]; paint();
    later(d * 1000 + 80, () => { S.current.fxs = S.current.fxs.filter((e) => e.id !== id); paint(); });
  };

  const hop = (mf: ReturnType<typeof nyMoveFx>) => {
    anim('pMove', 'nyb-bigMove 1.2s ease-in-out'); anim('pPose', 'nyb-bigPose 1.2s step-end'); anim('pSpin', 'nyb-bigSpin 1.2s step-end');
    nyBattleSfx('jump', NY_T.lift - 10);
    if (mf.elec) { later(NY_T.air, () => anim('pFlash', 'nyb-elec .45s steps(9,end)')); nyBattleSfx('charge', NY_T.air); }
  };
  /** 状態を次の形へ: 増えた・新しく付いたものは札（▼ 毒 +2）→ チップへ（試作 14c の status）。減った・消えたものはそのまま */
  const applySt = async (next: NyBossSt | undefined) => {
    if (!next) return;
    const sc = S.current, prev = sc.st;
    let n = 0;
    for (const c of CHIP) {
      const a = prev[c.k as keyof NyBossSt], b = next[c.k as keyof NyBossSt];
      const add = typeof b === 'number' ? (b > (typeof a === 'number' ? a : 0) ? '+' + Math.round((b - (typeof a === 'number' ? a : 0)) * 10) / 10 : null)
        : b === true ? (a === true ? null : '')
        : Array.isArray(b) ? (b.filter((x) => !(Array.isArray(a) && a.includes(x))).length ? '' : null) : null;
      if (add == null || rm.current || fastRef.current) continue;
      const name = Array.isArray(b) ? b.filter((x) => !(Array.isArray(a) && a.includes(x))).map((x) => x + '型').join('・') : c.name;
      if (chipVal(a) == null) sc.hid[c.k] = true;   // 新しいチップは札が着くまで見せない
      const up = c.side === 'm', i = n++;
      nyStatusTag({
        stage: stageRef.current, get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later,
        tag: { id: ++pid.current, up, name, add, c: c.c, x: up ? 122 : 256, y: (up ? 548 : 214) + i * 50 }, target: 'st-' + c.k, row: c.side,
        land: () => { delete S.current.hid[c.k]; anim('chip-' + c.k, 'nyst-bump .3s steps(2,end)'); },
      });
    }
    sc.st = next; paint();
    if (n) await wait(950);
  };
  /** 1 手の記録を動かす（K03c の attack / defend / endRound と同じ順）*/
  const replay = async (log: NyBossLog[], mine: string[]) => {
    const sc = S.current, k = v.boss.k;
    const used = usedSlots.current;
    for (const L of log) {
      if (L.k === 'act') {
        let si = mine.findIndex((m, i) => m === L.mv && !used.has(i));
        if (si < 0) si = 0;
        used.add(si);
        const id = 's' + (si + 1);
        for (const e of L.ev) {
          if (e.k === 'wake') { pop('航跡 +' + Math.round(Number(e.n) * 10), 220, 300, '#00E5FF', 12); await wait(500); continue; }
          if (e.k !== 'act') continue;
          const coins = (e.coins as number[]) ?? [], res = (e.res as boolean[]) ?? [], D = Math.round(Number(e.d) * 10);
          sc.cs[id] = coins.map(() => ({ st: 'spin' })); sc.pw[id] = 0; sc.act = id; paint();
          await wait(560);
          let cum = 0;
          const hits: number[] = [];
          for (let i = 0; i < coins.length; i++) {
            if (i >= res.length) { sc.cs[id][i] = { st: 't' }; continue; }
            if (res[i]) { cum += coins[i]; hits.push(cum); anim('pw' + id, 'nyb-punch .22s ease-out'); }
            sc.cs[id][i] = { st: res[i] ? 'h' : 't' }; sc.pw[id] = cum; paint();
            if (res[i]) nyCoinSfx();
            anim('cl' + id + '_' + i, 'nyd-cland .3s ease-out');
            await wait(300);
          }
          await wait(180);
          const mf = nyMoveFx(L.mv);
          if (e.void) { pop('回避', 236, 200, '#B8F6FF', 14); await wait(700); }
          else if (mf.self && hits.length) {
            // 自分に効くスキル（号令・かき集め・浮力・粘り腰・アンカー）= 大ジャンプ → 着地でバスピスの上に絵（試作 12 の selfCast）
            hop(mf);
            await wait(NY_T.land);
            fx(A + 'fx_' + mf.fx + '.png', 122, 537, 3, fxSec(mf)); nyBattleSfx(mf.s);
            if (mf.after) nyBattleSfx(mf.after, mf.d0);
            await wait(mf.d0 + 300);
            sc.an.pPose = sc.an.pMove = sc.an.pSpin = sc.an.pFlash = 'none';
          }
          else if (!hits.length || D <= 0) { pop('0', 246, 200, '#8A9AC8', 14); await wait(600); }
          else {
            hop(mf);
            await wait(NY_T.land);
            const sum = hits.reduce((x, y) => x + y, 0);
            let given = 0, t = 0;
            const hit = (j: number) => {
              const last = j === hits.length - 1, n = last ? D - given : Math.round((D * hits[j]) / sum);
              given += n;
              // とどめ（最後の当たり）は大きい当たり（K03c の hitBoss big = fx_hit_big 80 × 12 コマ・強い揺れ）
              if (last) fx(A + 'fx_big.png', 256, 232, 4, 0.8, 80, 12);
              anim('bFlash', 'nyd-flashWK .2s step-end'); anim('bShake', last ? 'nyb-bshakeBig .42s steps(4,end)' : 'nyb-shake .3s steps(4,end)');
              if (!quake(n) && last) anim('wAnim', 'nyb-wshakeBig .4s steps(4,end)');
              sc.left = Math.max(0, sc.left - n); paint();
              pop(String(n), 176 + Math.round(Math.random() * 120), 190 + Math.round(Math.random() * 60), '#FFF3C4', 16);
            };
            if (mf.zap) {
              // チェイン: 当たりごとに 4 か所へ稲妻（0.17 秒ずつ）・音 zap1〜4（試作 5）
              const P = [[-60, -70], [-20, 10], [30, -60], [60, 20]];
              for (let j = 0; j < hits.length; j++) {
                const [x, y] = P[j % 4];
                fx(A + 'fx_zap.png', 256 + x, 232 + y, 4, fxSec(mf));
                nyBattleSfx('zap' + ((j % 4) + 1), 60);
                await wait(60); hit(j); await wait(110);
              }
              t = 80;
            } else {
              // 着地で絵と音 → d0 後から 1 枚ごとに数字（2 枚目からは音 tap）
              fx(A + 'fx_' + mf.fx + '.png', 256, 232, 4, fxSec(mf)); nyBattleSfx(mf.s);
              await wait(mf.d0);
              for (let j = 0; j < hits.length; j++) { if (j) { nyBattleSfx('tap'); } hit(j); if (j < hits.length - 1) await wait(mf.dt); }
              t = 80;
            }
            if (mf.after) nyBattleSfx(mf.after, t + 20);
            if (hits.length > 1) { await wait(380); sc.total = { id: ++pid.current, n: D }; paint(); later(150, () => { if (!quake(D)) anim('wAnim', 'nyb-wshakeBig .4s steps(4,end)'); }); await wait(1100); sc.total = null; }
            else await wait(760);
            sc.an.pPose = sc.an.pMove = sc.an.pSpin = sc.an.pFlash = 'none';
          }
          sc.act = ''; paint();
        }
        sc.hp = L.hp; paint();
        await applySt(L.st);
        await wait(300);
        continue;
      }
      // ボスの攻撃 → 防御 → ラウンドの終わり
      const atk = bossOf(k).atk[L.strong ? 1 : 0];
      anim('telAnim', 'nyb-blink .52s steps(4,end)');
      await wait(560);
      for (const e of L.ev) {
        if (e.k !== 'def') continue;
        const ok = !!e.ok, taken = Math.round(Number(e.taken) * 10);
        // 1 回の攻撃を防御 2 枠で受けると def は 1 件（n = 2）→ 防御の枠を n 個まとめて動かす（表裏は 1 つしか記録にない）
        const gs: number[] = [];
        const nDef = Number(e.n) || 0;   // 0 = この攻撃は防御していない（ダイオウイカの 2 本目など）→ 防御のコインは回さない
        // n = 防御の枠の数＋避型の 1 枚（Proxy battle.js の n）。shortcut: 引き波・def2 の +1 は記録に無いので枠が 1 つ多く回ることがある（演出だけ）
        const kata = v.me.st.kata, nSlot = Array.isArray(kata) && kata.includes('避') && nDef > 1 ? nDef - 1 : nDef;
        for (let i = 0; i < mine.length && gs.length < nSlot; i++) if (mine[i] === 'guard' && !used.has(i)) gs.push(i);
        if (!gs.length && nDef > 0 && mine.includes('guard')) gs.push(mine.indexOf('guard'));   // 避型などで 1 枠に 2 枚のとき
        gs.forEach((i) => used.add(i));
        if (gs.length) {
          for (const i of gs) sc.cs['g' + (i + 1)] = [{ st: 'spin' }];
          sc.act = 'g' + (gs[0] + 1); paint(); await wait(420);
          for (const i of gs) { sc.cs['g' + (i + 1)] = [{ st: ok ? 'h' : 't' }]; anim('clg' + (i + 1) + '_0', 'nyd-cland .3s ease-out'); }
          if (ok) nyCoinSfx();   // 防御の枠が 2 つでも同時に止まるので 1 回
          paint(); await wait(320);
        }
        const ba = NY_BOSS_ATK_SFX[atk.fx] ?? { s: 'lunge', lead: 220, fr: 110 }, safe = ok || taken <= 0;
        anim('bMove', 'nyb-lunge .56s ease-in'); nyBattleSfx('lunge');
        later(NY_T.impact - ba.lead, () => fx(B + 'fxb_' + atk.fx + '.png', 122, 537, 3, (ba.fr * 6) / 1000)); nyBattleSfx(ba.s, NY_T.impact - ba.lead);
        if (safe) { later(NY_T.impact - 280, () => fx(A + 'fx_guard.png', 208, 537, 3, 0.8)); nyBattleSfx('shield', NY_T.impact - 280); }
        await wait(NY_T.impact);
        if (safe) { anim('pPose', 'nyb-bumpPose .4s step-end'); nyBattleSfx('clang'); }
        else {
          anim('pMove', 'nyd-hurtMove .52s ease-out'); anim('pPose', 'nyd-hurtPose .52s step-end'); anim('pFlash', 'nyd-flashWK .28s step-end'); nyBattleSfx('hurt');
          if (!quake(taken)) anim('wAnim', 'nyd-wshake .3s steps(4,end)');
          sc.hp = Math.max(0, sc.hp - taken); pop(String(taken), 98, 454, '#FF5068', 20);
        }
        paint();
        await wait(700);
        sc.act = ''; sc.an.pPose = sc.an.pMove = sc.an.pFlash = sc.an.bMove = 'none'; paint();
      }
      await applySt(L.st0);   // 防御で付いた分は、ラウンドの終わりに減る前に札を出す
      if (L.end && L.end.dmg > 0) { anim('bFlash', 'nyd-flashWK .2s step-end'); sc.left = Math.max(0, sc.left - L.end.dmg); pop(String(L.end.dmg), 300, 176, '#C77DFF', 16); paint(); await wait(700); }
      if (L.end && L.end.heal > 0) { pop('+' + L.end.heal, 98, 470, '#3DDC97', 14); await wait(600); }
      await applySt(L.st);
    }
  };

  const reload = () => nyBossGet(v.id).then((g) => { if (dead.current) return; setV(g); S.current.hp = g.me.hp; S.current.left = g.boss.left; paint(); }).catch((e) => setErr(whyOf(e)));
  /** 手を送る → 記録を動かす。古い画面（409）は本文の状態に合わせる */
  const step = async (o: Parameters<typeof nyBossStep>[2], mine: string[]) => {
    if (busy || done) return;
    if ((o.op === 'plan' || o.op === 'pick') && Date.now() >= due) { setOver(true); setOpen(0); return; }   // タイマーの次の刻みより先に押されても締め切りを過ぎたら送らない（一騎打ちと同じ）
    setBusy(true); setErr(null); setOpen(0); setTip(null);
    let r: NyBossView;
    try { r = await nyBossStep(v.id, verRef.current, o); }
    catch (e) {
      const st = staleView(e);
      if (st) { setV(st); S.current.hp = st.me.hp; S.current.left = st.boss.left; paint(); }
      else { setErr(whyOf(e)); await reload(); }
      setQk((x) => x + 1);
      setBusy(false);
      return;
    }
    if (dead.current) return;
    verRef.current = r.ver;
    setReplaying(true);
    await replay(r.log, mine);
    await applySt(r.me.st);   // 古い Proxy（記録に st が無い）でもここで札を出す
    const sc = S.current;
    sc.hp = r.me.hp; sc.left = r.boss.left; sc.cs = {}; sc.pw = {}; sc.act = '';
    setV(r);
    setReplaying(false);
    setBusy(false);
  };
  const plan = useRef<string[]>(['tackle', 'guard']);
  const engage = () => {
    if (need?.k !== 'plan' || over) return;
    const mine = picks.slice(0, nSlots);
    plan.current = mine;
    usedSlots.current = new Set();
    void step({ op: 'plan', slots: mine }, mine);
  };

  const sc = S.current;
  const bo = bossOf(v.boss.k), round = Math.max(1, v.me.rnd), hpMax = v.me.hpMax || 120;
  const strong = v.me.strong, tel = strong == null ? null : bo.atk[strong ? 1 : 0];
  const an = (k: string) => (sc.an[k] && sc.an[k] !== 'none' ? sc.an[k] : undefined);
  const coinStyle = (c: Coin, i: number, land?: string) => {
    const w = 20, spin = c.st === 'spin' && !rm.current;
    return {
      box: { position: 'relative' as const, flex: 'none' as const, width: w, height: w, overflow: 'hidden' as const, opacity: c.st === 'idle' ? 0.6 : 1, animation: land ?? 'none' },
      img: { position: 'absolute' as const, left: 0, top: 0, maxWidth: 'none', width: w * 7, height: w, transform: spin ? 'none' : c.st === 't' ? `translateX(-${w * 6}px)` : 'translateX(0)', animation: spin ? `nyd-cspinS .24s step-end ${(-0.07 * i).toFixed(2)}s infinite` : 'none' },
      alt: c.st === 'h' ? '表' : c.st === 't' ? '裏' : c.st === 'spin' ? '回っている' : 'コイン',
    };
  };
  const moveOf = (mv: string): NyBossMove | undefined => planMoves.find((m) => m.mv === mv);
  const slotEl = (no: number) => {
    const key = picks[no - 1] ?? 'tackle', gk = key === 'guard', mvv = moveOf(key);
    const id = gk ? 'g' + no : 's' + no, live = sc.pw[id] != null;
    const coins = gk ? [0] : mvv?.coins ?? NY_PART[key]?.coins ?? [2, 2];
    const list = sc.cs[id] ?? coins.map(() => ({ st: 'idle' as const }));
    const frame = open === no || sc.act === id ? 'fr_cyan' : no === 1 ? 'fr_gold' : 'fr_steel', ink = no === 1 ? '#FFD86B' : '#A9B6DC';
    const can = need?.k === 'plan' && !busy && !over && !done;
    return (
      <div key={no} style={{ position: 'absolute', left: no === 1 ? 265 : 177, top: no === 1 ? 495 : 647, width: 98, height: 136 }}>
        <div style={{ position: 'absolute', left: -10, top: 0, width: 118, height: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          {!gk && <span className="rj" style={{ fontSize: 30, fontWeight: 700, lineHeight: '20px', color: live ? '#FFF3C4' : '#8A9AC8', textShadow: live ? '0 0 10px rgba(255,216,107,.6)' : 'none', display: 'inline-block', animation: an('pw' + id) }}>{live ? sc.pw[id] : coins.reduce((x, y) => x + y, 0) || ''}</span>}
          <div style={{ display: 'flex', flex: 'none', gap: 3 }}>
            {list.map((c, i) => { const s = coinStyle(c, i, sc.an['cl' + id + '_' + i]); return <div key={i} style={s.box}><img className="nyd-pix" src={A + 'coin.png'} alt={s.alt} style={s.img} /></div>; })}
          </div>
        </div>
        <button type="button" disabled={!can} onClick={() => { setOpen(open === no ? 0 : no); setTip(null); }} aria-label={`行動 ${no}・${mvName(key)}（押して選ぶ）`} aria-expanded={open === no} style={{ position: 'absolute', left: 10, top: 26, width: 78, height: 78, padding: 0, border: 0, margin: 0, background: 'transparent', cursor: can ? 'pointer' : 'default' }}>
          <img className="nyd-pix" src={mvIcon(key)} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 78, height: 78 }} />
          <img className="nyd-pix" src={A + frame + '.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 78, height: 78 }} />
        </button>
        <div aria-hidden="true" style={{ position: 'absolute', left: 2, top: 112, width: 94, height: 24, background: ink, clipPath: 'polygon(10px 0,100% 0,84px 100%,0 100%)' }} />
        <span aria-hidden="true" style={{ position: 'absolute', left: 3, top: 113, width: 92, height: 22, background: '#0A0A0C', clipPath: 'polygon(10px 0,100% 0,82px 100%,0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12, lineHeight: 1, whiteSpace: 'nowrap', color: '#E8EEFF' }}>
          <span className="rj" style={{ fontSize: 15, fontWeight: 700, color: ink }}>{no}</span>{mvShort(key)}
        </span>
      </div>
    );
  };
  /** 札を出す・閉じる（ほかの場所を押すと舞台の onClick で閉じる）*/
  const tog = (k: string) => (e: { stopPropagation: () => void }) => { e.stopPropagation(); setTip(tip === k ? null : k); };
  const chips = (side: 'b' | 'm') => CHIP.filter((c) => c.side === side).map((c) => ({ ...c, val: chipVal(sc.st[c.k as keyof NyBossSt]) })).filter((c) => c.val != null).map((c) => {
    const key = 'st-' + c.k, name = c.k === 'kata' ? c.val! : c.name + (c.val ? ' ' + c.val : '');
    return (
      <button key={c.k} type="button" data-st={key} onClick={tog(key)} aria-label={`${name}（押すと効果）`} aria-expanded={tip === key} style={{ height: 44, margin: '-10px 0', padding: '0 6px', border: 0, background: 'transparent', color: 'inherit', display: 'flex', alignItems: 'center', cursor: 'pointer', opacity: sc.hid[c.k] ? 0 : 1 }}>
        <span className="nyb-chip" style={{ ['--c' as string]: c.c, animation: an('chip-' + c.k) }}>
          {c.icon ? <span className="nyd-icD" aria-hidden="true" style={{ backgroundImage: `url(${c.icon[0] === 'buff' ? B + 'buff.png' : A + 'debuff.png'})`, backgroundSize: `${c.icon[0] === 'buff' ? 144 : 192}px 24px`, backgroundPosition: `-${c.icon[1] * 24}px 0` }} /> : <span className="t">{c.name}</span>}
          <span className="px" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 16, lineHeight: 1, padding: '0 6px 0 3px' }}>{c.k === 'kata' ? c.val!.replace(/型/g, '') : c.val}</span>
        </span>
      </button>
    );
  });
  const tipOf = (): NyTip | null => {
    if (!tip) return null;
    // ボス・自分を押すとパッシブスキル（ボスは攻撃のほかのスキルと得意・苦手）
    if (tip === 'pv-boss') return { top: 356, ink: '#FF5068', name: bo.name + ' のスキル', eff: '', list: (NY_BOSS_SKILL[bo.name] ?? []).filter((x) => !bo.atk.some((a) => a.name === x.name)) };
    if (tip === 'pv-me') { const l = nyPassives(wear?.all ?? wear?.parts ?? []); return { top: 250, ink: '#00E5FF', name: 'あなたのパッシブスキル', eff: l.length ? '' : 'パッシブスキルはありません', list: l }; }
    if (tip === 'tel') return tel ? { top: 214, ink: '#FF5068', name: `${tel.name} ${tel.dmg}${strong ? '（強い）' : ''}`, eff: skillDesc(v.boss.k, tel.name) } : { top: 214, ink: '#FF5068', name: 'ボスの次の攻撃', eff: 'ふつうか強いかは見えない（オクテット・光周性などで見える）。' + (NY_BASIC['ボスの攻撃'] ?? '') };
    const c = CHIP.find((x) => 'st-' + x.k === tip);
    if (!c) return null;
    const val = chipVal(sc.st[c.k as keyof NyBossSt]) ?? '';
    return { top: c.side === 'b' ? 398 : 572, ink: c.c, name: c.k === 'kata' ? val : c.name + (val ? ' ' + val : ''), eff: c.k === 'kata' ? stateDesc(val.split('・')[0], val) : stateDesc(c.name, val) };
  };
  const wear = v.wear ?? init.wear;
  const T = tipOf();
  // 防御の枠があるラウンドはメガツナミを使えない（Proxy は体当たりにする）→ もう一方が防御なら出さない
  const otherGuard = need?.k === 'plan' && need.guard && picks.slice(0, nSlots).some((x, i) => i !== open - 1 && x === 'guard');
  const menuKeys = need?.k === 'plan' ? [...(need.atk ? need.moves.map((m) => m.mv).filter((m) => !(otherGuard && m === 'メガツナミ')) : []), ...(need.guard ? ['guard'] : [])] : [];
  const cur = picks[(open || 1) - 1] ?? 'tackle';
  const endEn = v.why === 'kill' ? 'BOSS DOWN' : v.why === 'down' ? 'OUT' : v.why === 'retreat' ? 'RETREAT' : v.why === 'left' || over ? 'TIME OVER' : 'TIME UP';
  const qNeed = !replaying && !done && need && (need.k === 'atk' || need.k === 'def') ? need : null;   // 送っている間も出したまま（送れなければ答えを残して送り直す）
  const pickNeed = !busy && !done && !over && need?.k === 'pick' ? need : null;
  // 先生の練習（mock）: 問題を出さずに送る（Proxy が 1 問 80% で正解にする）・送れなければ下の「送り直す」
  const mockKey = v.mock && qNeed && !busy ? `${v.ver}-${qNeed.k}-${qNeed.again}` : '';
  const mockSent = useRef('');
  useEffect(() => { if (mockKey && mockSent.current !== mockKey) { mockSent.current = mockKey; void step({ op: 'answer', answers: [] }, plan.current); } });
  const canPlan = need?.k === 'plan' && !busy && !done && !over;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#02050E', overflow: 'hidden' }}>
      <div ref={stageRef} className="nyd-stage" onClick={() => { if (tip) setTip(null); }} style={{ transform: `translateX(-50%) scale(${scale})` }}>
        <div style={{ position: 'absolute', inset: 0, animation: an('wAnim') }}>
          <img className="nyd-pix" src={A + 'bg.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 798 }} />
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(4,8,22,.28)' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 150, background: 'linear-gradient(180deg,rgba(2,5,14,.9),rgba(2,5,14,0))', pointerEvents: 'none' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 640, width: 390, height: 204, background: 'linear-gradient(0deg,rgba(2,5,14,.92),rgba(2,5,14,0))', pointerEvents: 'none' }} />
          {/* ボス（240 角・もにゅもにゅ）。押すとスキル */}
          <div role="button" tabIndex={0} aria-label={`${bo.name}（押すとスキル）`} aria-expanded={tip === 'pv-boss'} onClick={tog('pv-boss')} onKeyDown={(e) => { if (e.key === 'Enter') tog('pv-boss')(e); }} style={{ position: 'absolute', left: 136, top: 112, width: 240, height: 240, cursor: 'pointer', animation: an('bMove') }}>
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', animation: an('bShake') }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: 720, height: 240, animation: rm.current ? 'none' : 'nyb-idle .9s step-end infinite' }}>
                <img className="nyd-pix" src={`${B}b${v.boss.k}.png`} alt={bo.name} style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 720, height: 240, animation: an('bFlash') }} />
              </div>
            </div>
          </div>
          {/* 自分のバスピス */}
          <div role="button" tabIndex={0} aria-label="あなたのバスピス（押すとパッシブスキル）" aria-expanded={tip === 'pv-me'} onClick={tog('pv-me')} onKeyDown={(e) => { if (e.key === 'Enter') tog('pv-me')(e); }} style={{ position: 'absolute', left: 8, top: 450, width: 228, height: 168, cursor: 'pointer', animation: an('pMove') }}>
            <div style={{ position: 'absolute', inset: 0, transformOrigin: '114px 110px', animation: an('pSpin') }}>
            <NyBas skills={wear?.parts ?? []} five={!!wear?.five} alt="あなたのバスピス" stripAnim={an('pPose') ?? (rm.current ? 'none' : 'nyd-mochi 1.8s step-end infinite')} imgAnim={an('pFlash')} />
            </div>
          </div>
          {[1, 2].slice(0, nSlots).map(slotEl)}
          {sc.fxs.map((e) => (
            <div key={e.id} aria-hidden="true" style={{ position: 'absolute', left: e.l, top: e.t, width: e.size, height: e.size, overflow: 'hidden', pointerEvents: 'none' }}>
              <img className="nyd-pix" src={e.src} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: e.size * e.f, height: e.size, animation: `nyd-fxrun ${e.d}s steps(${e.f},end) forwards` }} />
            </div>
          ))}
          {sc.pops.map((p) => <span key={p.id} className="nyd-pop" style={{ left: p.x, top: p.y, color: p.c, fontSize: Math.round(p.size * 1.5) }}>{p.t}</span>)}
          <NyStTags tags={sc.tags} />
          {sc.total && !rm.current && <div key={sc.total.id} className="nyb-total" style={{ animation: 'nyb-total 1.4s ease-out forwards' }}><span>TOTAL</span><b>{sc.total.n}</b></div>}
        </div>

        {/* 上: 名前・ゲージ・ROUND・時間 */}
        <span style={{ position: 'absolute', left: 20, top: 26, fontSize: 13, lineHeight: 1, letterSpacing: '.12em', color: '#C8D2F0' }}>{bo.name}</span>
        <div style={{ position: 'absolute', right: 16, top: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
          {choosing && !over && <TimerChip left={tl} label="行動を選ぶ残り時間" rm={rm.current} />}
          <span className="rj nyd-round" role="img" aria-label={`ラウンド ${round} / ${v.me.rmax || 8}`} style={{ position: 'static' }}>ROUND <span style={{ color: '#FFD86B' }}>{round}</span>/{v.me.rmax || 8}</span>
        </div>
        <div role="img" aria-label={`${bo.name}の残り ${sc.left} / ${v.boss.hp}`} style={{ position: 'absolute', left: 20, top: 58, width: 288, height: 6, borderRadius: 3, background: 'rgba(232,238,255,.16)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: '#FFF3C4', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.left / (v.boss.hp || 1)).toFixed(4)})`, transition: 'transform .5s ease-out .35s' }} />
          <div style={{ position: 'absolute', inset: 0, background: '#FF5068', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.left / (v.boss.hp || 1)).toFixed(4)})`, transition: 'transform .15s steps(2,end)' }} />
        </div>
        <span className="rj" aria-hidden="true" style={{ position: 'absolute', right: 16, top: 48, fontSize: 22, fontWeight: 700, lineHeight: 1 }}>{sc.left}</span>
        {/* ボスの次の攻撃（予告）*/}
        {/* 板 K03c: 枠 52（60・154）の中に 46 の八角の絵・数字は枠の左に 34px（押せる広さは 44 以上に広げる）*/}
        <button type="button" onClick={tog('tel')} aria-expanded={tip === 'tel'} aria-label={`ボスの次の攻撃 ${tel ? tel.name + ' ' + tel.dmg : '見えない'}（押すと効果）`} style={{ position: 'absolute', left: 10, top: 150, width: 106, height: 60, padding: 0, border: 0, background: 'transparent', cursor: 'pointer' }}>
          <span style={{ position: 'absolute', left: 50, top: 4, width: 52, height: 52, animation: an('telAnim') }}>
            <span style={{ position: 'absolute', left: 3, top: 3, width: 46, height: 46, overflow: 'hidden', background: '#2A0A12', clipPath: 'polygon(28% 0,72% 0,100% 28%,100% 72%,72% 100%,28% 100%,0 72%,0 28%)' }}>
              {tel ? <img className="nyd-pix" src={B + 'fxb_' + tel.fx + '.png'} alt="" style={{ position: 'absolute', left: -127, top: -6, maxWidth: 'none', width: 360, height: 60 }} />
                : <span className="rj" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, color: '#F0B4BE' }}>?</span>}
            </span>
            <img className="nyd-pix" src={B + 'tel.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 52, height: 52 }} />
          </span>
          {/* 20×2（ダイオウイカ）は 48 の幅に入らないので小さく（Claude の仮・板は 2 桁だけ）*/}
          <span className="rj" style={{ position: 'absolute', left: 0, top: 12, width: 48, textAlign: 'right', fontSize: tel && tel.dmg.length > 2 ? 17 : 34, fontWeight: 700, lineHeight: tel && tel.dmg.length > 2 ? '34px' : 1, color: strong ? '#FF5068' : '#F0B4BE', textShadow: '0 0 12px rgba(255,80,104,.6)' }}>{tel ? tel.dmg : '？'}</span>
        </button>
        <div data-strow="b" style={{ position: 'absolute', left: 142, top: 364, width: 236, minHeight: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '15px 3px' }}>{chips('b')}</div>
        <div data-strow="m" style={{ position: 'absolute', left: 12, top: 636, width: 162, minHeight: 24, display: 'flex', flexWrap: 'wrap', gap: '15px 3px' }}>{chips('m')}</div>
        {T && <NyTipCard tip={T} onClose={() => setTip(null)} />}

        {/* 下: 自分の HP・撤退・早送り・ENGAGE */}
        <span style={{ position: 'absolute', left: 20, top: 706, fontSize: 13, lineHeight: 1, letterSpacing: '.12em', color: '#C8D2F0' }}>あなた</span>
        <div aria-hidden="true" style={{ position: 'absolute', left: 20, top: 726, width: 150, height: 6, borderRadius: 3, background: 'rgba(232,238,255,.16)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: '#FFF3C4', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.hp / hpMax).toFixed(4)})`, transition: 'transform .5s ease-out .35s' }} />
          <div style={{ position: 'absolute', inset: 0, background: sc.hp > hpMax / 2 ? '#3DDC97' : sc.hp > hpMax / 5 ? '#FFD86B' : '#FF5068', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.hp / hpMax).toFixed(4)})`, transition: 'transform .15s steps(2,end)' }} />
        </div>
        <span className="rj" role="img" aria-label={`自分の HP ${sc.hp} / ${hpMax}`} style={{ position: 'absolute', left: 20, top: 740, fontSize: 26, fontWeight: 700, lineHeight: 1 }}>{sc.hp}<span style={{ fontSize: 15, color: '#8A9AC8' }}>/{hpMax}</span></span>
        <button type="button" className="nyd-btn" onClick={() => setAskRetreat(true)} disabled={!canPlan} style={{ left: 14, background: 'rgba(2,5,14,.6)', color: '#C8D2F0', opacity: canPlan ? 1 : 0.35 }}>撤退</button>
        <button type="button" className="nyd-btn" onClick={() => setFast((f) => !f)} aria-pressed={fast} style={{ left: 90, background: fast ? '#FFD86B' : 'rgba(2,5,14,.6)', color: fast ? '#2A1A00' : '#C8D2F0' }}>早送り</button>
        <div style={{ position: 'absolute', left: 278, top: 648, width: 100, height: 100, opacity: canPlan ? 1 : 0.3 }}>
          <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50px 50px', animation: rm.current || !canPlan ? 'none' : 'nyd-engPulse 1.8s ease-out infinite' }}><polygon points="30.9,4.0 69.1,4.0 96.0,30.9 96.0,69.1 69.1,96.0 30.9,96.0 4.0,69.1 4.0,30.9" fill="none" stroke="#FFD86B" strokeWidth="2" /></svg>
          <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50px 50px', animation: rm.current || busy ? 'none' : 'nyd-engSpin 14s linear infinite' }}><polygon points="29.7,1.0 70.3,1.0 99.0,29.7 99.0,70.3 70.3,99.0 29.7,99.0 1.0,70.3 1.0,29.7" fill="none" stroke="rgba(255,216,107,.55)" strokeWidth="1" /><path d="M50 0V7M50 93V100M0 50H7M93 50H100" stroke="#FFD86B" strokeWidth="2" /></svg>
          <button type="button" onClick={engage} disabled={!canPlan} aria-label="ENGAGE" style={{ position: 'absolute', left: 8, top: 8, width: 84, height: 84, border: 0, padding: 0, background: '#FFD86B', clipPath: 'polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%)', overflow: 'hidden', cursor: 'pointer' }}>
            <span aria-hidden="true" style={{ position: 'absolute', left: 3, top: 3, width: 78, height: 78, background: '#0A0A0C', clipPath: 'polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%)' }} />
            <span aria-hidden="true" style={{ position: 'absolute', left: -40, top: 0, width: 20, height: 84, background: 'rgba(255,216,107,.22)', animation: rm.current || busy ? 'none' : 'nyb-engSheen 2.8s ease-in-out infinite' }} />
            <span className="rj" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 31, width: 84, textAlign: 'center', fontSize: 19, fontWeight: 700, letterSpacing: '.1em', textIndent: '.1em', lineHeight: 1, color: '#FFD86B' }}>ENGAGE</span>
          </button>
        </div>
        {err && <span className="ny-msg" style={{ position: 'absolute', left: 180, right: 16, top: 760 }}>{err}</span>}

        {/* 行動の枠のわざを選ぶ */}
        {open > 0 && canPlan && (
          <div role="dialog" aria-label={`行動 ${open} のスキル`} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 204, boxSizing: 'border-box', borderTop: '1.5px solid #E6B65C', background: '#0A1328', padding: '10px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10, animation: rm.current ? 'none' : 'nyd-sheetIn .22s ease-out', zIndex: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 36 }}>
              <span style={{ fontSize: 13, color: '#A9B6DC' }}>行動 {open} のスキル</span>
              <button type="button" onClick={() => setOpen(0)} aria-label="閉じる" style={{ width: 44, height: 36, border: 0, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="#E8EEFF" strokeWidth="1.6" fill="none" /></svg></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 8 }}>
              {menuKeys.map((k) => {
                const on = k === cur;
                return (
                  <button key={k} type="button" aria-pressed={on} onClick={() => setPicks((p) => noMega(p.map((x, i) => (i === open - 1 ? k : x))))} style={{ height: 66, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, padding: '0 4px', border: `1.5px solid ${on ? '#E6B65C' : '#1C2C58'}`, background: on ? '#0C1B3A' : '#050B1C', color: '#E8EEFF', fontSize: 11, cursor: 'pointer', minWidth: 0 }}>
                    <img className="nyd-pix" src={mvIcon(k)} alt="" style={{ width: 39, height: 39 }} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>{mvShort(k)}</span>
                  </button>
                );
              })}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid #1C2C58', paddingTop: 10 }}>
              <span style={{ fontSize: 15, lineHeight: 1.2 }}>{mvName(cur)}{moveOf(cur)?.coins?.length ? <span style={{ fontSize: 12, color: '#A9B6DC' }}> · コイン {moveOf(cur)!.coins!.join('・')}</span> : null}</span>
              <span style={{ fontSize: 12, lineHeight: 1.5, color: '#C8D2F0' }}>{mvEff(cur)}</span>
            </div>
          </div>
        )}

        {/* M08b: 3 回目の行動（今選べるわざから）*/}
        {pickNeed && (
          <div role="dialog" aria-label="もう 1 回の行動" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, boxSizing: 'border-box', borderTop: '1.5px solid #00E5FF', background: '#0A1328', padding: '12px 16px 20px', display: 'flex', flexDirection: 'column', gap: 10, zIndex: 4 }}>
            <span style={{ fontSize: 13, color: '#B8F6FF' }}>もう 1 回の行動 · スキルを選ぶ </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {pickNeed.moves.map((m) => (
                <button key={m.mv} type="button" onClick={() => void step({ op: 'pick', mv: m.mv }, [m.mv])} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 56, padding: '0 10px', border: '1.5px solid #1C2C58', background: '#050B1C', color: '#E8EEFF', cursor: 'pointer', textAlign: 'left' }}>
                  <img className="nyd-pix" src={mvIcon(m.mv)} alt="" style={{ width: 39, height: 39, flex: 'none' }} />
                  <span style={{ flex: 1, minWidth: 0, fontSize: 14 }}>{mvName(m.mv)}</span>
                  <span style={{ fontSize: 12, color: '#A9B6DC' }}>コイン {(m.coins ?? []).join('・')}{m.again?.some(Boolean) ? ' · 2 回チャンス' : ''}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {askRetreat && canPlan && (
          <div role="dialog" aria-label="撤退の確認" style={{ position: 'absolute', inset: 0, background: 'rgba(2,5,14,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5 }}>
            <div style={{ width: 320, boxSizing: 'border-box', padding: 18, border: '1.5px solid #FF5068', background: '#0A1328', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ fontSize: 15 }}>撤退しますか？</span>
              <span style={{ fontSize: 12, lineHeight: 1.6, color: '#C8D2F0' }}>{NY_BASIC['撤退'] ?? 'ここで戦闘が終わります。'}</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="nyd-btn" style={{ position: 'static', flex: 1, background: '#FF5068', color: '#140A05', border: 0 }} onClick={() => { setAskRetreat(false); void step({ op: 'retreat' }, []); }}>撤退する</button>
                <button type="button" className="nyd-btn" style={{ position: 'static', flex: 1, background: 'transparent', color: '#E8EEFF' }} onClick={() => setAskRetreat(false)}>続ける</button>
              </div>
            </div>
          </div>
        )}

        {qNeed && v.mock && err && !busy && <button type="button" className="nyd-btn" style={{ left: 16, top: 752, width: 150 }} onClick={() => void step({ op: 'answer', answers: [] }, plan.current)}>送り直す</button>}
        {qNeed && !v.mock && <QuestionPanel key={`${v.ver}-${qNeed.k}-${qNeed.again}`} need={qNeed} bossName={bo.name} round={round} gauge={sc.left / (v.boss.hp || 1)} retry={qk} onDone={(answers) => void step({ op: 'answer', answers }, plan.current)} />}

        {(done || over) && (
          <button type="button" onClick={() => done && onEnd(v)} style={{ position: 'absolute', left: 0, top: 384, width: 390, height: 68, boxSizing: 'border-box', background: 'rgba(2,5,14,.9)', border: 0, borderTop: `1px solid ${v.why === 'kill' ? '#FFD86B' : '#A9B6DC'}`, borderBottom: `1px solid ${v.why === 'kill' ? '#FFD86B' : '#A9B6DC'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, cursor: done ? 'pointer' : 'default', zIndex: 6 }}>
            <span className="px" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 16, letterSpacing: '.1em', color: v.why === 'kill' ? '#FFD86B' : '#A9B6DC' }}>{endEn}</span>
            <span style={{ fontSize: 15, color: '#E8EEFF' }}>{done ? '結果へ ▶' : '確認中…'}</span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ───────── M09 撃破 → M06 結果 ───────── */
export function NyBossResult({ view, onBoard }: { view: NyBossView; onBoard: () => void }) {
  const [down, setDown] = useState(view.why === 'kill');
  const e = view.end, bo = bossOf(view.boss.k);
  const rm = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => { if (view.why === 'kill') { nyBattleSfx('boom'); nyBattleSfx('defeat', 340); } }, [view.why]);
  if (down)
    return (
      <div className="nyp">
        <div className="nyp-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
          <div style={{ position: 'relative', width: 240, height: 240 }}>
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.85 }}>
              <img className="nyd-pix" src={`${B}b${view.boss.k}.png`} alt={bo.name} style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 720, height: 240 }} />
            </div>
            {!rm && <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}><img className="nyd-pix" src={B + 'fx_gekiha.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 1440, height: 240, animation: 'nyd-fxrun .9s steps(6,end) forwards' }} /></div>}
          </div>
          <span className="arc chrome" style={{ fontSize: 30, lineHeight: 1, backgroundImage: 'linear-gradient(180deg,#FFFFFF 0%,#FFE0E4 30%,#FF8A98 52%,#A0142C 52%,#E0405A 74%,#FFC4CC 100%)' }}>BOSS DOWN!</span>
          <span className="dot" style={{ fontSize: 15 }}>{bo.name}を撃破した{e?.took ? ' · チームが占領' : ''}</span>
          <button type="button" className="nyp-cta px2 dot" style={{ width: 260, background: '#FFD86B' }} onClick={() => setDown(false)}>結果へ</button>
        </div>
      </div>
    );
  type Row = { k: string; a?: string; v: string; c?: string };
  const rows: Row[] = e ? [
    { k: '削った量', v: String(e.dealt), c: '#FFD86B' },
    { k: 'チームのゲージ', a: String(e.before), v: view.why === 'kill' ? '撃破 → 満タン' : String(view.boss.left) },
    { k: 'ラウンド', v: `${e.rounds}/8` },
    { k: '終わり方', v: END_JA[e.why] ?? e.why },
    ...(e.wake > 0 ? [{ k: '航跡に残した量', v: '+' + e.wake }] : []),
  ] : [];
  const marks = e?.marks ?? [];
  return (
    <div className="nyp">
      <div className="nyp-in">
        <div className="nyp-head">
          <span style={{ flex: 1, minWidth: 0, height: 16, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
            <span className="arc" style={{ fontSize: 9, lineHeight: '16px' }}>RULE THE WAVES</span>
            <span className="dot" style={{ fontSize: 13, lineHeight: '16px', color: '#9FC3DA' }}>· ボス戦の結果</span>
          </span>
          <button type="button" className="nyp-icon px2" aria-label="盤面へ戻る" onClick={onBoard}>
            <span className="px2"><svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true"><path shapeRendering="crispEdges" d="M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z" fill="#EAF6FF" /></svg></span>
          </button>
        </div>
        <div className="nyp-body" style={{ padding: '4px 16px 16px' }}>
          <div className="px box" style={{ background: view.why === 'kill' ? '#55BDCE' : '#A9B09A' }}>
            <div className="px" style={{ padding: '18px 16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="dot" style={{ fontSize: 13, lineHeight: 1, color: '#9FC3DA' }}>{bo.name} · {subjectJa(view.subject)}</span>
              <span className="arc" style={{ fontSize: 28, lineHeight: 1, color: '#FFFFFF' }}>{e?.dealt ?? 0}</span>
              <span className="dot" style={{ fontSize: 15, lineHeight: 1 }}>ボスを削った（{END_JA[e?.why ?? ''] ?? ''}）</span>
            </div>
          </div>
          <div className="px2 box"><div className="px2" style={{ padding: '2px 14px', display: 'flex', flexDirection: 'column' }}>
            {rows.map((r, i) => (
              <div key={r.k} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 42, borderTop: i ? '1px solid rgba(234,246,255,.1)' : 0 }}>
                <span className="dot" style={{ fontSize: 13, whiteSpace: 'nowrap' }}>{r.k}</span>
                <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
                  {r.a && <span className="arc" style={{ fontSize: 8, color: '#9FC3DA' }}>{r.a} →</span>}
                  <span className="dot" style={{ fontSize: 13, color: r.c ?? '#EAF6FF' }}>{r.v}</span>
                </span>
              </div>
            ))}
          </div></div>
          {marks.length > 0 && (
            <div className="px2 box"><div className="px2" style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 12, color: '#9FC3DA' }}>問題の ○×（正答・解説は出しません）</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {marks.map((m, i) => (
                  <span key={i} role="img" aria-label={`${i + 1} 問目 ${m.k === 'def' ? '防御' : '攻撃'}${m.again ? '（2 回目）' : ''} ${m.ok ? '正解' : '不正解'}`} style={{ minWidth: 34, height: 30, boxSizing: 'border-box', padding: '0 6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, border: `1px solid ${m.k === 'def' ? '#FF5068' : '#E6B65C'}`, background: '#071630', fontSize: 13, color: m.ok ? '#3DDC97' : '#FF8A98' }}>
                    {m.ok ? '○' : '×'}{m.again && <span style={{ fontSize: 9, color: '#9FC3DA' }}>2</span>}
                  </span>
                ))}
              </div>
            </div></div>
          )}
        </div>
        <div className="nyp-foot">
          <div className="pxtop" style={{ padding: '2px 2px 0', background: '#3D74B8' }}>
            <div className="pxtop" style={{ padding: '16px 16px calc(26px + env(safe-area-inset-bottom, 0px))', background: '#06142C', display: 'flex' }}>
              <button type="button" className="nyp-cta px2 dot" style={{ flex: 1, background: '#55BDCE' }} onClick={onBoard}>盤面へ</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
