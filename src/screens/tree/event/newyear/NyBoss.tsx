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
import type { NyBossAnswer, NyBossEv, NyBossInfo, NyBossLog, NyBossMark, NyBossMove, NyBossNeed, NyBossQ, NyBossSt, NyBossView, NyPart } from './nyApi';
import { nyAt, nyBoard, nyBossAway, nyBossGet, nyBossInfo, nyBossStart, nyBossStep, nyParts } from './nyApi';
import { NY_BASIC, NY_BOSS_SKILL, NY_PART, NY_STATE } from './nyPartText';
import { NY_SLOTS, PartRow, SeriesBox } from './NyPartsScreen';
import { NY_ASSET, hm, teamColor } from './nyTeams';
import { nyCoinSfx } from './nySfx';
import { NY_BATTLE_SFX, NY_BOSS_ATK_SFX, NY_T, fxSec, nyBattlePreload, nyBattleSfx, nyBattleWarm, nyMoveFx } from './nyBattleFx';
import { SEAC, TINC, chromeOf } from './NyPlay';
import { NyStTags, NyTipCard, nyPassives, nyNote, nyStatusTag, nyTraitAdds, nyTraitTip, nyTraits, type NyStTag, type NyTip } from './nyStatusFx';
import { nyBgm } from './nyBgm';
import { NY_POS, nyFxAt, nyPopAt, nyTagAt, useNyWide } from './nyWide';
import { NySnow, WideBg, WideHp, WideSlot, WideTop, WideMoves, WidePick, nyWideAnim, nyWideStage, wideBody } from './NyWideBattle';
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
/** side b = ボス（相手）の側に出す・m = 自分の側。flip = 向きが逆（ボスの強化・自分が受けた弱体）。src = 説明の元（part: パーツのスキル・boss: ボスのスキル）*/
export const CHIP: { k: string; side: 'b' | 'm'; name: string; c: string; icon?: [string, number]; flip?: boolean; src?: string; /** 説明文の鍵（名前と違うとき）*/ dk?: string }[] = [
  // 名前・色・絵は試作 14c の ST（絵 = debuff14.png 19 個・buff14.png 43 個）。試作に無いものは字だけ
  { k: 'poison', side: 'b', name: '毒', c: '#C77DFF', icon: ['debuff', 1] }, { k: 'yoshin', side: 'b', name: '余震', c: '#E0A458', icon: ['debuff', 2] },
  { k: 'kasei', side: 'b', name: '火勢', c: '#FF7A2E', icon: ['debuff', 3] }, { k: 'ne', side: 'b', name: '根', c: '#7BD86A', icon: ['debuff', 4] },
  { k: 'du', side: 'b', name: '脆弱', c: '#B98CFF', icon: ['debuff', 5] }, { k: 'frag', side: 'b', name: '腐蝕', c: '#FF5068' },
  { k: 'suki', side: 'b', name: '隙', c: '#FF5068', icon: ['debuff', 6] }, { k: 'seal', side: 'b', name: 'スキル封印', c: '#C9D6EA', icon: ['debuff', 7] },
  { k: 'kyomei', side: 'm', name: '共鳴', c: '#7DF9FF', icon: ['buff', 0] }, { k: 'jika', side: 'm', name: '磁化', c: '#6FA8FF', icon: ['buff', 1] },
  { k: 'kata', side: 'm', name: '型', c: '#3DF29A', icon: ['buff', 2] }, { k: 'koh', side: 'm', name: '甲', c: '#C9D6EA', icon: ['buff', 3] },
  { k: 'narabi', side: 'm', name: '並び', c: '#9B7BFF', icon: ['buff', 8] },
  // 12-21 先生「全てのバフ・デバフをチップに」
  { k: 'mahi', side: 'b', name: '麻痺', c: '#FFE14A', icon: ['debuff', 0] }, { k: 'skip', side: 'b', name: 'スキップ', c: '#7DF9FF', icon: ['debuff', 8], dk: 'とばす' }, { k: 'nostrong', side: 'b', name: '牽制', c: '#8FA3FF' }, { k: 'cap', side: 'm', name: '牽制', c: '#8FA3FF', flip: true },
  { k: 'grav', side: 'm', name: '重力', c: '#FFD86B' }, { k: 'np', side: 'm', name: '次の威力', c: '#00E5FF' }, { k: 'nm', side: 'm', name: '次のスキル 2 倍', c: '#00E5FF', icon: ['buff', 9], dk: '倍化' },
  { k: 'pend', side: 'm', name: '追加コイン', c: '#00E5FF' }, { k: 'pf', side: 'm', name: '1 枚目強化', c: '#00E5FF' },
  { k: 'kamae', side: 'm', name: '構え', c: '#FFB347', icon: ['buff', 10], src: 'part:反作用' }, { k: 'anchor', side: 'm', name: 'アンカー', c: '#7DF9FF', icon: ['buff', 15], src: 'part:アンカー' },
  { k: 'autodef', side: 'm', name: '必ず防ぐ', c: '#C9D6EA' }, { k: 'def2', side: 'm', name: '防御 2 枚', c: '#C9D6EA' }, { k: 'delim', side: 'm', name: '浮力', c: '#5FE0B0', icon: ['buff', 13], src: 'part:浮力', dk: '防御強化' },
  { k: 'yaku', side: 'm', name: '厄払い', c: '#C9D6EA', src: 'part:厄払い' }, { k: 'kaso', side: 'm', name: '仮装', c: '#C9D6EA', src: 'part:仮装' },
  // ボスの強化（ボスの側）と、ボスから受けた弱体（自分の側）。名前と説明はボスのスキル・色と絵は試作
  ...['maru:丸まる:#B8B0C8:24', 'fukura:膨らむ:#9B7BFF:30', 'sumi:墨幕:#8A7AA8:26', 'avoid:上目の一閃:#6CF06C:25', 'fixminus:波打つ体:#DDE6F0:23', 'suction:吸盤:#E05A8A:27', 'bite:噛みつき:#D8A0A8:29', 'jaw:顎を構える:#E8323C:28'].map((x) => { const [k, name, c, i] = x.split(':'); return { k, side: 'b' as const, name, c, flip: true, src: 'boss:' + name, ...(i ? { icon: ['buff', Number(i)] as [string, number] } : {}) }; }),
  ...['half:のしかかり:#B8B0C8:11', 'noheal:尾の灯:#FF5A9A:17', 'one:惑わしの灯:#FFE14A:12', 'stun:牙の檻:#7DF9FF:8', 'shime:締めつけ:#E05A8A:15', 'm1:誘いの灯:#FFE14A:13', 'mall:地震の予兆:#E8323C:16', 'mcoin:ひと呑み:#C9B8FF:18'].map((x) => { const [k, name, c, i] = x.split(':'); return { k, side: 'm' as const, name, c, flip: true, src: 'boss:' + name, icon: ['debuff', Number(i)] as [string, number] }; }),
];
export const chipVal = (v: unknown): string | null => (typeof v === 'number' ? (v > 0 ? String(Math.round(v * 10) / 10) : null) : v === true ? '' : Array.isArray(v) ? (v.length ? v.map((x) => x + '型').join('・') : null) : null);
const stateDesc = (name: string, val: string) => NY_STATE[name] ?? NY_STATE[val.split('・')[0]] ?? NY_STATE['形質'] ?? '';
/** チップの説明: 状態の説明があればそれ・無ければ元のパーツのスキル・ボスのスキルの説明 */
const chipDesc = (c: (typeof CHIP)[number], val: string, bossK: number) => NY_STATE[c.dk ?? c.name] ?? (c.src?.startsWith('part:') ? NY_PART[c.src.slice(5)]?.desc : c.src?.startsWith('boss:') ? skillDesc(bossK, c.src.slice(5)) : null) ?? stateDesc(c.name, val);

/* ───────── M05 入口 ───────── */
export function NyBossEntry({ cell, onBack, onStarted }: { cell: number; onBack: () => void; onStarted: (v: NyBossView) => void }) {
  const [info, setInfo] = useState<NyBossInfo | null>(null);
  const [parts, setParts] = useState<NyPart[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const wide = useNyWide();
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    let dead = false;
    nyBossInfo(cell).then((x) => !dead && setInfo(x)).catch((e) => !dead && setErr(whyOf(e)));
    nyParts(true).then((r) => !dead && setParts(r.parts)).catch(() => !dead && setParts([]));
    nyBattleWarm(['boss/tel']);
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
    <div className={wide ? 'nyp is-split is-headl nyw-bump' : 'nyp'}>
      {wide && <WideBg shade="linear-gradient(180deg,rgba(2,5,14,.85),rgba(2,5,14,0) 130px,rgba(2,5,14,0) calc(100% - 280px),rgba(2,5,14,.94)),rgba(4,8,22,.34)" />}
      {wide && info && (
        <div className="nyd-stage is-wide" style={{ ...nyWideStage(), pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', left: 187, top: 150, width: 420, height: 420 }}>
            <div aria-hidden="true" style={{ position: 'absolute', inset: -60, background: 'radial-gradient(circle at 50% 56%,rgba(255,80,104,.34) 0,rgba(0,0,0,0) 62%)' }} />
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}><div className="nyw-mochi" style={{ position: 'absolute', left: 0, top: 0, width: 1260, height: 420 }}><img className="nyd-pix" src={`${B}b${k}.png`} alt={bo.name} style={{ maxWidth: 'none', width: 1260, height: 420 }} /></div></div>
          </div>
          <div style={{ position: 'absolute', left: 40, right: 40, bottom: 40, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}><h1 style={{ margin: 0, fontSize: 46, lineHeight: 1.1, fontWeight: 400, color: '#FFFFFF', textShadow: '3px 3px 0 #02101E' }}>{bo.name}</h1><span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'baseline', gap: 10, whiteSpace: 'nowrap' }}><span className="arc" style={{ fontSize: 30, color: '#FFFFFF' }}>{f3(left)}</span><span className="arc" style={{ fontSize: 14, color: '#C4DDEC' }}>/{f3(hpB)}</span></span></div>
            <span role="img" aria-label={`チームのゲージ 残り ${left} / ${hpB}`} style={{ position: 'relative', height: 18, background: 'rgba(234,246,255,.14)', overflow: 'hidden' }}><span style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg,#FF5068 0 10px,rgba(255,80,104,.55) 10px 13px)', transformOrigin: 'left', transform: `scaleX(${Math.max(0, left / hpB).toFixed(4)})` }} /></span>
          </div>
        </div>
      )}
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
          <div className="nyp-r">
          {!info && !err && <div className="tr-center"><div className="tr-spinner" /></div>}
          {info && (
            <>
              {!wide && <div className="px box" style={{ background: '#A0142C' }}>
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
              </div>}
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
function QuestionPanel({ need, bossName, round, gauge, hp, wide, retry, onDone }: {
  need: Extract<NyBossNeed, { k: 'atk' | 'def' }>;
  bossName: string;
  round: number;
  /** ボスの残りの割合（上のゲージ）*/
  gauge: number;
  hp: number;
  /** iPad 横（iP23・iP27）: 並びは tree-newyear-ipad.css の grid */
  wide: boolean;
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
      <div className={wide && boxes.length === 1 && ns.length <= 6 ? 'nyb-keys is-big' : 'nyb-keys'} style={{ gridTemplateColumns: `repeat(${wide && boxes.length === 1 && ns.length <= 6 ? 2 : Math.min(5, ns.length)},minmax(0,1fr))` }}>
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
        {wide && <span className="rj" aria-hidden="true" style={{ position: 'absolute', right: 28, top: 63, fontSize: 32, fontWeight: 700, lineHeight: 1 }}>{hp}</span>}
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
            <AbyssAnswer key={q.id} q={pq} values={a.raws} onChange={(k, v) => setA({ ...a, raws: a.raws.map((x, j) => (j === k ? v : x)) })} numFocus={numFocus} onNumFocus={setNumFocus} />
            {kp && numFocus != null && (
              <AbyssKeypad key={`${q.id}:${numFocus}`} part={kp} value={(a.raws[numFocus] as { m: string; e: string }) ?? { m: '', e: '' }} onChange={(v) => setA({ ...a, raws: a.raws.map((x, j) => (j === numFocus ? v : x)) })} onClose={() => setNumFocus(null)} />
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
      </fieldset>
      {/* 決定は解答欄のスクロールの外（スマホ幅で画像の選択肢・キーパッドの下に隠れる・12-25 先生）*/}
      {!locked && (
        <div style={{ flex: 'none', padding: '0 16px 20px', background: '#0A1328' }}>
          <button type="button" className="nyb-go" style={{ width: '100%' }} disabled={!filled} onClick={decide}>決定</button>
        </div>
      )}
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

/* ───────── M08b 3 回目の行動のスキルを選ぶ（別の画面・プルダウン）───────── */
export type PickRow = { no: number; name: string; note: string; ink: string; noteInk: string };
export function ThirdPick({ need, bossName, round, rmax, gauge, gaugeC = '#FF5068', left, rm, rows, onGo, wide, eff = mvEff, foot }: {
  /** 一騎打ち・模擬戦: スキルの説明・決定の上の字（問題が出ないので「n 問が出ます」を出さない）・ゲージの色 */
  eff?: (mv: string) => string; foot?: React.ReactNode; gaugeC?: string;
  /** iPad 横（iP25）: プルダウンでなくパネルの一覧・左の場面は残す */
  wide: boolean;
  need: Pick<Extract<NyBossNeed, { k: 'pick' }>, 'moves'>; bossName: string; round: number; rmax?: number; gauge: number; left: number; rm: boolean;
  /** このラウンドの行動 1・2（開き直したあとは分からないので空）*/
  rows: PickRow[];
  onGo: (mv: string) => void;
}) {
  const [pick, setPick] = useState(need.moves[0]?.mv ?? 'tackle');
  const [open, setOpen] = useState(false);
  const m = need.moves.find((x) => x.mv === pick) ?? need.moves[0];
  if (!m) return null;
  if (wide) return (
    <div className="nyw-dock" role="dialog" aria-label="3 回目の行動のスキルを選ぶ">
      <div style={{ flex: 'none', padding: '20px 20px 18px', borderBottom: '1px solid #1C2C58', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rows.map((d) => (
          <div key={d.no} style={{ height: 44, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', background: 'rgba(2,5,14,.55)', borderLeft: `3px solid ${d.ink}` }}>
            <span className="rj" style={{ flex: 'none', fontSize: 20, fontWeight: 700, color: d.ink }}>{d.no}</span>
            <span style={{ flex: 1, minWidth: 0, fontSize: 16, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.name}</span>
            <span style={{ flex: 'none', fontSize: 14, lineHeight: 1, color: d.noteInk }}>{d.note}</span>
          </div>
        ))}
        <h1 style={{ margin: '14px 0 0', display: 'flex', alignItems: 'center', gap: 12, fontSize: 20, fontWeight: 400, lineHeight: 1.3, color: '#FFE3A0' }}><span className="rj" style={{ fontSize: 28, fontWeight: 700, lineHeight: 1, color: '#E6B65C' }}>3</span>3 回目の行動</h1>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', WebkitOverflowScrolling: 'touch', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <WideMoves moves={need.moves.map((o) => ({ k: o.mv, name: mvName(o.mv), icon: mvIcon(o.mv), coins: o.coins ?? [], eff: eff(o.mv) }))} cur={m.mv} onPick={setPick} />
      </div>
      <div style={{ flex: 'none', borderTop: '1px solid #E6B65C', padding: '18px 20px calc(24px + env(safe-area-inset-bottom, 0px))', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {foot !== undefined ? foot : <span style={{ fontSize: 14, lineHeight: 1, color: '#A9B6DC', textAlign: 'center' }}>決定すると {m.n} 問が出ます</span>}
        <button type="button" className="nyb-go" style={{ width: '100%', height: 60, fontSize: 18 }} onClick={() => onGo(m.mv)}>決定</button>
      </div>
    </div>
  );
  const coins = (cs: number[] | null, w: number, num: (p: number) => React.ReactNode) => (cs ?? []).map((p, i) => (
    <span key={i} style={{ display: 'flex', alignItems: 'center', gap: w >= 20 ? 2 : 1 }}>
      <span style={{ position: 'relative', width: w, height: w, overflow: 'hidden' }}><img className="nyd-pix" src={A + 'coin.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: w * 7, height: w }} /></span>{num(p)}
    </span>
  ));
  const pxNum = (fs: number) => (p: number) => <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: fs, color: '#FFF3C4' }}>{p}</span>;
  return (
    <div role="dialog" aria-label="3 回目の行動のスキルを選ぶ" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#0A1E44 0%,#071838 30%,#040C20 100%)', zIndex: 4 }}>
      <span style={{ position: 'absolute', left: 20, top: 26, fontSize: 13, lineHeight: 1, letterSpacing: '.12em', color: '#C8D2F0' }}>{bossName}</span>
      <div style={{ position: 'absolute', right: 16, top: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
        <TimerChip left={left} label="行動を選ぶ残り時間" rm={rm} />
        <span className="rj nyd-round" role="img" aria-label={`ラウンド ${round}${rmax ? ' / ' + rmax : ''}`} style={{ position: 'static' }}>ROUND <span style={{ color: '#FFD86B' }}>{round}</span>{rmax ? '/' + rmax : ''}</span>
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', left: 20, top: 58, width: 288, height: 6, borderRadius: 3, background: 'rgba(232,238,255,.16)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: gaugeC, transformOrigin: 'left', transform: `scaleX(${Math.max(0, Math.min(1, gauge)).toFixed(4)})` }} />
      </div>
      {rows.length > 0 && (
        <div style={{ position: 'absolute', left: 16, right: 16, top: 90, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: 12, lineHeight: 1, color: '#A9B6DC', letterSpacing: '.08em' }}>このラウンド</span>
          {rows.map((d) => (
            <div key={d.no} style={{ height: 44, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', background: 'rgba(2,5,14,.55)', borderLeft: `3px solid ${d.ink}` }}>
              <span className="rj" style={{ flex: 'none', fontSize: 18, fontWeight: 700, color: d.ink }}>{d.no}</span>
              <span style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.name}</span>
              <span style={{ flex: 'none', fontSize: 12, lineHeight: 1, color: d.noteInk }}>{d.note}</span>
            </div>
          ))}
        </div>
      )}
      <div style={{ position: 'absolute', left: 14, right: 14, top: 222 }}>
        <div className="nyb-cut" style={{ boxSizing: 'border-box', padding: 1.5, background: '#E6B65C' }}><div className="nyb-cut" style={{ boxSizing: 'border-box', background: '#0A1328', padding: '16px 16px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="rj" style={{ flex: 'none', fontSize: 22, fontWeight: 700, lineHeight: 1, color: '#E6B65C' }}>3</span>
            <h1 style={{ margin: 0, flex: 1, minWidth: 0, fontSize: 16, fontWeight: 400, lineHeight: 1.3, color: '#FFE3A0' }}>3 回目の行動</h1>
          </div>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span id="m08b-lbl" style={{ fontSize: 12, lineHeight: 1, color: '#A9B6DC' }}>使うスキル（いま使えるものだけ）</span>
            <button type="button" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open} aria-labelledby="m08b-lbl m08b-cur" className="nyb-cut" style={{ position: 'relative', height: 64, border: 0, margin: 0, padding: 1.5, background: '#E6B65C', cursor: 'pointer', textAlign: 'left', color: 'inherit', font: 'inherit' }}>
              <span className="nyb-cut" style={{ height: '100%', boxSizing: 'border-box', background: '#050B1C', display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px 0 10px' }}>
                <img className="nyd-pix" src={mvIcon(m.mv)} alt="" style={{ width: 39, height: 39, flex: 'none' }} />
                <span id="m08b-cur" style={{ flex: 1, minWidth: 0, fontSize: 16, lineHeight: 1.2, color: '#FFE3A0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{mvName(m.mv)}</span>
                <span aria-hidden="true" style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 3 }}>{coins(m.coins, 16, pxNum(9))}</span>
                <svg aria-hidden="true" viewBox="0 0 12 8" width="14" height="10" style={{ flex: 'none', transform: open ? 'rotate(180deg)' : 'none' }}><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="#E6B65C" strokeWidth="2" strokeLinecap="square" /></svg>
              </span>
            </button>
            {open && (
              <div role="listbox" aria-labelledby="m08b-lbl" className="nyb-m08b-list" style={{ maxHeight: 300, overflowY: 'auto', overscrollBehavior: 'contain', display: 'flex', flexDirection: 'column', gap: 6, padding: '2px 2px 2px 0' }}>
                {need.moves.map((o) => {
                  const sel = o.mv === m.mv;
                  return (
                    <button key={o.mv} type="button" role="option" aria-selected={sel} aria-label={`${mvName(o.mv)}・コイン ${(o.coins ?? []).length} 枚・威力 ${(o.coins ?? []).join('・')}`} onClick={() => { setPick(o.mv); setOpen(false); }} className="nyb-cut" style={{ flex: 'none', height: 56, border: 0, margin: 0, padding: 1.5, background: sel ? '#E6B65C' : 'rgba(232,238,255,.35)', cursor: 'pointer', textAlign: 'left', color: 'inherit', font: 'inherit' }}>
                      <span className="nyb-cut" style={{ height: '100%', boxSizing: 'border-box', background: sel ? '#2A2312' : '#050B1C', display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px 0 8px' }}>
                        <img className="nyd-pix" src={mvIcon(o.mv)} alt="" style={{ width: 32, height: 32, flex: 'none' }} />
                        <span style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: 1.2, color: sel ? '#FFE3A0' : '#E8EEFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{mvName(o.mv)}</span>
                        <span aria-hidden="true" style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 3 }}>{coins(o.coins, 14, pxNum(8))}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {!open && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 12, borderTop: '1px dashed rgba(232,238,255,.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ flex: 1, minWidth: 0, fontSize: 15, lineHeight: 1.3, color: '#FFE3A0' }}>{mvName(m.mv)}</span>
                <div role="img" aria-label={`コイン ${(m.coins ?? []).length} 枚・威力 ${(m.coins ?? []).join('・')}`} style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                  {coins(m.coins, 20, (p) => <span className="rj" style={{ fontSize: 15, fontWeight: 700, lineHeight: 1, color: '#E8EEFF' }}>{p}</span>)}
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.75, color: '#C8D2F0' }}>{eff(m.mv)}</p>
            </div>
          )}
        </div></div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, boxSizing: 'border-box', borderTop: '1.5px solid #E6B65C', background: '#0A1328', padding: '14px 16px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {foot !== undefined ? foot : <span style={{ fontSize: 12, lineHeight: 1, color: '#A9B6DC', textAlign: 'center' }}>決定すると {m.n} 問が出ます</span>}
        <button type="button" className="nyb-go" style={{ width: '100%', height: 52 }} onClick={() => onGo(m.mv)}>決定</button>
      </div>
    </div>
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
  const acts = useRef<Record<number, { n: number; hits: number }> | null>(null);   // このラウンドの行動の結果（M08b の「このラウンド」・開き直したら null）
  const menuRef = useRef<string[]>([]);
  const [scale, setScale] = useState(1);
  const wide = useNyWide();   // iPad 横: 同じ部品の中で置き場所だけ変える（回しても戦闘・答え・選んだスキルが残る）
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
    const fit = () => { setScale(Math.min(window.innerWidth / 390, window.innerHeight / 844)); paint(); };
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
  useEffect(() => { const d = dueOf(v); setDue(d); setTl(Math.max(0, Math.ceil((d - Date.now()) / 1000))); setOver(false); }, [v.ver]);   // eslint-disable-line react-hooks/exhaustive-deps -- 送れなかったときは数え直さない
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
  /** 状態が付いたとき、体（b ボス・p 自分）がその色に 2 回光る（試作 14c の tint）*/
  const tintC = useRef<Record<string, string>>({});
  const tintOn = (who: 'b' | 'p', c: string) => { tintC.current[who] = c; anim(who + 'Tint', 'nyst-tint .28s step-end'); };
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
      if (add == null || rm.current) continue;
      const name = Array.isArray(b) ? b.filter((x) => !(Array.isArray(a) && a.includes(x))).map((x) => x + '型').join('・') : c.name;
      if (chipVal(a) == null) sc.hid[c.k] = true;   // 新しいチップは札が着くまで見せない
      const up = (c.side === 'm') !== !!c.flip, me = c.side === 'm', i = n++;   // up = ▲▼ だけ。出す場所と光る体はチップのある側
      nyStatusTag({
        stage: stageRef.current, get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later,
        tag: { id: ++pid.current, up, name, add, c: c.c, x: me ? 122 : 256, y: (me ? 548 : 214) + i * 50 }, target: 'st-' + c.k, row: c.side, tint: (col) => tintOn(me ? 'p' : 'b', col),
        land: () => { delete S.current.hid[c.k]; anim('chip-' + c.k, 'nyst-bump .3s steps(2,end)'); },
      });
    }
    for (const x of rm.current ? [] : nyTraitAdds(prev, next)) {
      const key = 'tr' + x.t;
      if (x.fresh) sc.hid[key] = true;
      nyStatusTag({
        stage: stageRef.current, get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later,
        tag: { id: ++pid.current, up: true, name: x.name, add: x.add, c: x.c, x: 122, y: 548 + n++ * 50 }, target: 'st-' + key, row: 'm', tint: (c) => tintOn('p', c),
        land: () => { delete S.current.hid[key]; anim('chip-' + key, 'nyst-bump .3s steps(2,end)'); },
      });
    }
    sc.st = next; paint();
    if (n) await wait(950);
  };
  /** 1 手の記録を動かす（K03c の attack / defend / endRound と同じ順）*/
  const replay = async (log: NyBossLog[], mine: string[]) => {
    const sc = S.current, k = v.boss.k;
    const used = usedSlots.current;
    /** その場の知らせ（Proxy の note・試作 14c の note／pop）。パッシブスキルは体が白く 1 回光る */
    const showNote = async (ev: NyBossEv) => {
      const e = ev as { side?: unknown; t?: unknown; c?: unknown; p?: unknown };
      if (rm.current || typeof e.t !== 'string') return;
      const side = e.side === 'boss' ? 'boss' : e.side === 'basd' ? 'basd' : 'bas';
      nyNote({ get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later, id: ++pid.current, side, text: e.t, c: String(e.c ?? '#EAF0FF') });
      if (e.p) { tintOn('p', '#FFFFFF'); nyBattleSfx('buff'); }
      if (e.t === 'スキップ') nyBattleSfx('skip');
      await wait(e.t === 'スキップ' ? 900 : 520);
    };
    for (const L of log) {
      if (L.k === 'act') {
        let si = mine.findIndex((m, i) => m === L.mv && !used.has(i));
        const own = si >= 0;   // 枠の行動（3 回目などは枠に無い）
        if (si < 0) si = 0;
        used.add(si);
        const id = 's' + (si + 1);
        for (const e of L.ev) {
          if (e.k === 'wake') { pop('航跡 +' + Math.round(Number(e.n) * 10), 220, 300, '#00E5FF', 12); await wait(500); continue; }
          if (e.k === 'note') { await showNote(e); continue; }
          if (e.k !== 'act') continue;
          const coins = (e.coins as number[]) ?? [], res = (e.res as boolean[]) ?? [], D = Math.round(Number(e.d) * 10);
          sc.cs[id] = coins.map(() => ({ st: 'spin' })); sc.pw[id] = 0; sc.act = id; paint();
          await wait(560);
          let cum = 0;
          const hits: number[] = [];
          if (acts.current && own) acts.current[si] = { n: coins.length, hits: res.filter(Boolean).length };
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
            void applySt(L.st);   // 札は当たったところで（試作の status）。あとの applySt は差が無いので何も出ない
            if (hits.length > 1) {
              await wait(380);
              // 合計は板 K03c の total(): 早送り中は出さない・1.6 秒で消す（待ちは 1.1 秒＝次の動きに重なって消える）
              if (!fastRef.current) { const tid = ++pid.current; sc.total = { id: tid, n: D }; paint(); later(1600, () => { if (S.current.total?.id === tid) { S.current.total = null; paint(); } }); }
              later(150, () => { if (!quake(D)) anim('wAnim', 'nyb-wshakeBig .4s steps(4,end)'); }); await wait(1100);
            }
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
      // その場の知らせ（試作の note）: スキップでボスの攻撃が来なかった・強い攻撃
      const hasDef = L.ev.some((e) => e.k === 'def');
      const note = (text: string, c: string) => { if (!rm.current) nyNote({ get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later, id: ++pid.current, side: 'boss', text, c }); };
      // 古い Proxy（知らせの記録なし）だけ状態から推す。厄払いで攻撃が来なかったときは スキップ ではない
      if (!L.ev.length && sc.st.skip === true && sc.st.yaku !== true) { note('スキップ', '#7DF9FF'); nyBattleSfx('skip'); await wait(900); }
      else if (hasDef && L.strong) note('強力なスキル', '#FF5068');
      anim('telAnim', 'nyb-blink .52s steps(4,end)');
      await wait(560);
      for (const e of L.ev) {
        if (e.k === 'note') { await showNote(e); continue; }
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
      for (const e of L.endEv ?? []) if (e.k === 'note') await showNote(e);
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
    acts.current = {};
    void step({ op: 'plan', slots: mine }, mine);
  };

  const sc = S.current;
  const bo = bossOf(v.boss.k), round = Math.max(1, v.me.rnd), hpMax = v.me.hpMax || 120;
  const strong = v.me.strong, tel = strong == null ? null : bo.atk[strong ? 1 : 0];
  const an = (k: string) => (sc.an[k] && sc.an[k] !== 'none' ? (wide ? nyWideAnim(sc.an[k]) : sc.an[k]) : undefined);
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
    const coinEls = list.map((c, i) => { const s = coinStyle(c, i, sc.an['cl' + id + '_' + i]); return <div key={i} style={s.box}><img className="nyd-pix" src={A + 'coin.png'} alt={s.alt} style={s.img} /></div>; });
    if (wide) return (
      <WideSlot key={no} no={no} num={gk ? null : live ? sc.pw[id] : coins.reduce((x, y) => x + y, 0) || ''} live={live} numAnim={an('pw' + id)} coins={coinEls} n={list.length} icon={mvIcon(key)}
        frame={(can && sel === no) || sc.act === id ? 'fr_cyan' : no === 1 ? 'fr_gold' : 'fr_steel'} label={mvShort(key)} aria={`行動 ${no}・${mvName(key)}（押して選ぶ）`} sel={sel === no} disabled={!can} onTap={() => { setOpen(no); setTip(null); }} />
    );
    return (
      <div key={no} style={{ position: 'absolute', left: no === 1 ? 265 : 177, top: no === 1 ? 495 : 647, width: 98, height: 136 }}>
        <div style={{ position: 'absolute', left: -10, top: 0, width: 118, height: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          {!gk && <span className="rj" style={{ fontSize: 30, fontWeight: 700, lineHeight: '20px', color: live ? '#FFF3C4' : '#8A9AC8', textShadow: live ? '0 0 10px rgba(255,216,107,.6)' : 'none', display: 'inline-block', animation: an('pw' + id) }}>{live ? sc.pw[id] : coins.reduce((x, y) => x + y, 0) || ''}</span>}
          <div style={{ display: 'flex', flex: 'none', gap: 3 }}>
            {coinEls}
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
  /** 形質（守・避・攻）は 1 つずつ別のチップ・数を入れる（試作の 形質 攻・形質 避）。型のチップは別 */
  const trChips = (): { k: string; name: string; c: string; val: string | null; icon?: [string, number] }[] => nyTraits(sc.st).map((x) => ({ k: 'tr' + x.t, name: x.name, c: x.c, val: String(x.n), ...(x.ib != null ? { icon: ['buff', x.ib] as [string, number] } : {}) }));
  const chips = (side: 'b' | 'm') => [...CHIP.filter((c) => c.side === side).map((c) => ({ ...c, val: chipVal(sc.st[c.k as keyof NyBossSt]) })).filter((c) => c.val != null), ...(side === 'm' ? trChips() : [])].map((c) => {
    const key = 'st-' + c.k, name = c.k === 'kata' ? c.val! : c.name + (c.val ? ' ' + c.val : '');
    return (
      <button key={c.k} type="button" data-st={key} onClick={tog(key)} aria-label={`${name}（押すと効果）`} aria-expanded={tip === key} style={{ height: 44, margin: '-10px 0', padding: '0 6px', border: 0, background: 'transparent', color: 'inherit', display: 'flex', alignItems: 'center', cursor: 'pointer', opacity: sc.hid[c.k] ? 0 : 1 }}>
        <span className="nyb-chip" style={{ ['--c' as string]: c.c, animation: an('chip-' + c.k) }}>
          {c.icon ? <span className="nyd-icD" aria-hidden="true" style={{ backgroundImage: `url(${c.icon[0] === 'buff' ? B + 'buff14.png' : A + 'debuff14.png'})`, backgroundSize: 'auto 24px', backgroundPosition: `-${c.icon[1] * 24}px 0` }} /> : <span className="t">{c.name}</span>}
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
    if (tip === 'tel') return tel ? { top: 214, wide: { left: 40, top: 330 }, ink: '#FF5068', name: `${tel.name} ${tel.dmg}${strong ? '（強力なスキル）' : ''}`, eff: skillDesc(v.boss.k, tel.name) } : { top: 214, wide: { left: 40, top: 330 }, ink: '#FF5068', name: 'ボスの次の攻撃', eff: 'ふつうの攻撃か強力なスキルかは見えない（オクテット・光周性などで見える）。' + (NY_BASIC['ボスの攻撃'] ?? '') };
    if (tip.startsWith('st-tr')) { const x = nyTraits(sc.st).find((y) => 'st-tr' + y.t === tip); return x ? { top: 572, wide: { left: 28, bottom: 148 }, ink: x.c, ...nyTraitTip(x, NY_STATE) } : null; }
    const c = CHIP.find((x) => 'st-' + x.k === tip);
    if (!c) return null;
    const val = chipVal(sc.st[c.k as keyof NyBossSt]) ?? '';
    return { top: c.side === 'b' ? 398 : 572, wide: c.side === 'b' ? { left: 410, top: 512 } : { left: 28, bottom: 148 }, ink: c.c, name: c.k === 'kata' ? val : c.name + (val ? ' ' + val : ''), eff: c.k === 'kata' ? stateDesc(val.split('・')[0], val) : chipDesc(c, val, v.boss.k) };
  };
  const wear = v.wear ?? init.wear;
  const T = tipOf();
  const sel = Math.min(open || 1, nSlots);   // いま選んでいる枠。iPad 横は一覧が出たまま（open 0 = 1 つ目）
  // 防御の枠があるラウンドはメガツナミを使えない（Proxy は体当たりにする）→ もう一方が防御なら出さない
  const otherGuard = need?.k === 'plan' && need.guard && picks.slice(0, nSlots).some((x, i) => i !== sel - 1 && x === 'guard');
  if (need?.k === 'plan') menuRef.current = [...(need.atk ? need.moves.map((m) => m.mv).filter((m) => !(otherGuard && m === 'メガツナミ')) : []), ...(need.guard ? ['guard'] : [])];
  const menuKeys = menuRef.current;   // 動いている間は前の一覧を薄く出したまま（iPad 横のパネル）
  const cur = picks[sel - 1] ?? 'tackle';
  const endEn = v.why === 'kill' ? 'BOSS DOWN' : v.why === 'down' ? 'OUT' : v.why === 'retreat' ? 'RETREAT' : v.why === 'left' || over ? 'TIME OVER' : v.why === 'tide' ? 'TIDE OUT' : 'TIME UP';
  const qNeed = !replaying && !done && need && (need.k === 'atk' || need.k === 'def') ? need : null;   // 送っている間も出したまま（送れなければ答えを残して送り直す）
  const pickNeed = !busy && !done && !over && need?.k === 'pick' ? need : null;
  // 先生の練習（mock）: 問題を出さずに送る（Proxy が 1 問 80% で正解にする）・送れなければ下の「送り直す」
  const mockKey = v.mock && qNeed && !busy ? `${v.ver}-${qNeed.k}-${qNeed.again}` : '';
  const mockSent = useRef('');
  useEffect(() => { if (mockKey && mockSent.current !== mockKey) { mockSent.current = mockKey; void step({ op: 'answer', answers: [] }, plan.current); } });
  const canPlan = need?.k === 'plan' && !busy && !done && !over;
  const onTop = !!pickNeed || (!!qNeed && !v.mock);   // 3 回目・出題（舞台の上の層）
  /** ENGAGE の絵とボタン（100 角。iPad 横は 1.5 倍で右のパネルに）*/
  const eng = (
    <>
      <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50px 50px', animation: rm.current || !canPlan ? 'none' : 'nyd-engPulse 1.8s ease-out infinite' }}><polygon points="30.9,4.0 69.1,4.0 96.0,30.9 96.0,69.1 69.1,96.0 30.9,96.0 4.0,69.1 4.0,30.9" fill="none" stroke="#FFD86B" strokeWidth="2" /></svg>
      <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50px 50px', animation: rm.current || busy ? 'none' : 'nyd-engSpin 14s linear infinite' }}><polygon points="29.7,1.0 70.3,1.0 99.0,29.7 99.0,70.3 70.3,99.0 29.7,99.0 1.0,70.3 1.0,29.7" fill="none" stroke="rgba(255,216,107,.55)" strokeWidth="1" /><path d="M50 0V7M50 93V100M0 50H7M93 50H100" stroke="#FFD86B" strokeWidth="2" /></svg>
      <button type="button" onClick={engage} disabled={!canPlan} aria-label="ENGAGE" style={{ position: 'absolute', left: 8, top: 8, width: 84, height: 84, border: 0, padding: 0, background: '#FFD86B', clipPath: 'polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%)', overflow: 'hidden', cursor: 'pointer' }}>
        <span aria-hidden="true" style={{ position: 'absolute', left: 3, top: 3, width: 78, height: 78, background: '#0A0A0C', clipPath: 'polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%)' }} />
        <span aria-hidden="true" style={{ position: 'absolute', left: -40, top: 0, width: 20, height: 84, background: 'rgba(255,216,107,.22)', animation: rm.current || busy ? 'none' : 'nyb-engSheen 2.8s ease-in-out infinite' }} />
        <span className="rj" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 31, width: 84, textAlign: 'center', fontSize: 19, fontWeight: 700, letterSpacing: '.1em', textIndent: '.1em', lineHeight: 1, color: '#FFD86B' }}>ENGAGE</span>
      </button>
    </>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#02050E', overflow: 'hidden' }}>
      {wide && <WideBg anim={an('wAnim')} />}
      <div ref={stageRef} className={wide ? 'nyd-stage is-wide' : 'nyd-stage'} onClick={() => { if (tip) setTip(null); }} style={wide ? nyWideStage() : { transform: `translateX(-50%) scale(${scale})` }}>
        <div style={{ position: 'absolute', inset: 0, animation: an('wAnim') }}>
          {!wide && <>
          <img className="nyd-pix" src={A + 'bg.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 798 }} />
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(4,8,22,.28)' }} />
          {!rm.current && <NySnow />}
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 150, background: 'linear-gradient(180deg,rgba(2,5,14,.9),rgba(2,5,14,0))', pointerEvents: 'none' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 640, width: 390, height: 204, background: 'linear-gradient(0deg,rgba(2,5,14,.92),rgba(2,5,14,0))', pointerEvents: 'none' }} />
          </>}
          {wide && !rm.current && <NySnow wide />}
          {/* ボス（240 角・もにゅもにゅ）。押すとスキル */}
          <div className={wide ? 'nyw-body0' : undefined} style={wide ? wideBody('boss') : undefined}>
          <div role="button" tabIndex={0} aria-label={`${bo.name}（押すとスキル）`} aria-expanded={tip === 'pv-boss'} onClick={tog('pv-boss')} onKeyDown={(e) => { if (e.key === 'Enter') tog('pv-boss')(e); }} style={{ position: 'absolute', ...(wide ? { left: 0, top: 0 } : { left: 136, top: 112 }), width: 240, height: 240, cursor: 'pointer', animation: an('bMove') }}>
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', animation: an('bShake') }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: 720, height: 240, animation: rm.current ? 'none' : 'nyb-idle .9s step-end infinite' }}>
                <img className="nyd-pix" src={`${B}b${v.boss.k}.png`} alt={bo.name} style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 720, height: 240, animation: an('bFlash') }} />
                {an('bTint') && <div aria-hidden="true" className="nyst-tint" style={{ width: 720, height: 240, background: tintC.current.b, WebkitMaskImage: `url(${B}b${v.boss.k}.png)`, maskImage: `url(${B}b${v.boss.k}.png)`, animation: an('bTint') }} />}
              </div>
            </div>
          </div>
          </div>
          <div className={wide ? 'nyw-body0' : undefined} style={wide ? wideBody('me') : undefined}>
          {/* 自分のバスピス */}
          <div role="button" tabIndex={0} aria-label="あなたのバスピス（押すとパッシブスキル）" aria-expanded={tip === 'pv-me'} onClick={tog('pv-me')} onKeyDown={(e) => { if (e.key === 'Enter') tog('pv-me')(e); }} style={{ position: 'absolute', ...(wide ? { left: 0, top: 0 } : { left: 8, top: 450 }), width: 228, height: 168, cursor: 'pointer', animation: an('pMove') }}>
            <div style={{ position: 'absolute', inset: 0, transformOrigin: '114px 110px', animation: an('pSpin') }}>
            <NyBas skills={wear?.parts ?? []} five={!!wear?.five} alt="あなたのバスピス" stripAnim={an('pPose') ?? (rm.current ? 'none' : 'nyd-mochi 1.8s step-end infinite')} imgAnim={an('pFlash')} tint={[tintC.current.p ?? '', an('pTint')]} />
            </div>
          </div>
          </div>
          {[1, 2].slice(0, nSlots).map(slotEl)}
          {(wide ? sc.fxs.map((e) => ({ ...e, ...nyFxAt('boss', e) })) : sc.fxs).map((e) => (
            <div key={e.id} aria-hidden="true" style={{ position: 'absolute', left: e.l, top: e.t, width: e.size, height: e.size, overflow: 'hidden', pointerEvents: 'none' }}>
              <img className="nyd-pix" src={e.src} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: e.size * e.f, height: e.size, animation: `nyd-fxrun ${e.d}s steps(${e.f},end) forwards` }} />
            </div>
          ))}
          {sc.pops.map((p) => { const q = wide ? nyPopAt('boss', p) : p; return <span key={p.id} className="nyd-pop" style={{ left: q.x, top: q.y, color: p.c, fontSize: Math.round(q.size * 1.5) }}>{p.t}</span>; })}
          <NyStTags tags={sc.tags} at={wide ? (t) => nyTagAt('boss', t) : undefined} />
          {sc.total && !rm.current && <div key={sc.total.id} className="nyb-total" style={{ animation: 'nyb-total 1.5s ease-out forwards' }}><span>TOTAL</span><b>{sc.total.n}</b></div>}
        </div>

        {/* 上: 名前・ゲージ・ROUND・時間 */}
        {wide ? (
          <WideTop name={<span style={{ fontSize: 20, lineHeight: 1, letterSpacing: '.1em', color: '#E8EEFF' }}>{bo.name}</span>}
            right={<>{choosing && !over && <TimerChip left={tl} label="行動を選ぶ残り時間" rm={rm.current} />}<span className="rj nyd-round" role="img" aria-label={`ラウンド ${round} / ${v.me.rmax || 8}`} style={{ position: 'static' }}>ROUND <span style={{ color: '#FFD86B' }}>{round}</span>/{v.me.rmax || 8}</span></>}
            frac={sc.left / (v.boss.hp || 1)} col="#FF5068" val={sc.left} aria={`${bo.name}の残り ${sc.left} / ${v.boss.hp}`} />
        ) : (
          <>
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
          </>
        )}
        {/* ボスの次の攻撃（予告）*/}
        {/* 板 K03c: 枠 52（60・154）の中に 46 の八角の絵・数字は枠の左に 34px（押せる広さは 44 以上に広げる）*/}
        <button type="button" onClick={tog('tel')} aria-expanded={tip === 'tel'} aria-label={`ボスの次の攻撃 ${tel ? tel.name + ' ' + tel.dmg : '見えない'}（押すと効果）`} style={{ position: 'absolute', ...(wide ? { left: NY_POS.tel.left, top: NY_POS.tel.top, width: NY_POS.tel.width, height: 160 } : { left: 10, top: 150, width: 106, height: 60 }), padding: 0, border: 0, background: 'transparent', cursor: 'pointer' }}>
          <span style={{ position: 'absolute', ...(wide ? { left: 23, top: 54, transform: 'scale(2)', transformOrigin: '0 0' } : { left: 50, top: 4 }), width: 52, height: 52, animation: an('telAnim') }}>
            <span style={{ position: 'absolute', left: 3, top: 3, width: 46, height: 46, overflow: 'hidden', background: '#2A0A12', clipPath: 'polygon(28% 0,72% 0,100% 28%,100% 72%,72% 100%,28% 100%,0 72%,0 28%)' }}>
              {tel ? <img className="nyd-pix" src={B + 'fxb_' + tel.fx + '.png'} alt="" style={{ position: 'absolute', left: -127, top: -6, maxWidth: 'none', width: 360, height: 60 }} />
                : <span className="rj" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, color: '#F0B4BE' }}>?</span>}
            </span>
            <img className="nyd-pix" src={B + 'tel.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 52, height: 52 }} />
          </span>
          {/* 20×2（ダイオウイカ）は 48 の幅に入らないので小さく（Claude の仮・板は 2 桁だけ）*/}
          <span className="rj" style={{ position: 'absolute', ...(wide ? { left: 0, top: 0, width: 150, textAlign: 'center' as const, fontSize: 52, lineHeight: '44px' } : { left: 0, top: 12, width: 48, textAlign: 'right' as const, fontSize: tel && tel.dmg.length > 2 ? 17 : 34, lineHeight: tel && tel.dmg.length > 2 ? '34px' : 1 }), fontWeight: 700, color: strong ? '#FF5068' : '#F0B4BE', textShadow: '0 0 12px rgba(255,80,104,.6)' }}>{tel ? tel.dmg : '？'}</span>
        </button>
        <div data-strow="b" style={{ position: 'absolute', ...(wide ? NY_POS.chipsBoss : { left: 142, top: 364, width: 236 }), minHeight: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '15px 3px' }}>{chips('b')}</div>
        <div data-strow="m" style={{ position: 'absolute', ...(wide ? NY_POS.chipsMe : { left: 12, top: 660, transform: 'translateY(-100%)', width: 176 }), minHeight: 24, display: 'flex', flexWrap: 'wrap-reverse', gap: '15px 3px' }}>{chips('m')}</div>
        {T && <NyTipCard tip={T} wide={wide} onClose={() => setTip(null)} />}

        {/* 下: 自分の HP・撤退・早送り・ENGAGE */}
        {wide ? <WideHp hp={sc.hp} max={hpMax} aria={`自分の HP ${sc.hp} / ${hpMax}`} /> : (
          <>
        <span style={{ position: 'absolute', left: 20, top: 706, fontSize: 13, lineHeight: 1, letterSpacing: '.12em', color: '#C8D2F0' }}>あなた</span>
        <div aria-hidden="true" style={{ position: 'absolute', left: 20, top: 726, width: 150, height: 6, borderRadius: 3, background: 'rgba(232,238,255,.16)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: '#FFF3C4', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.hp / hpMax).toFixed(4)})`, transition: 'transform .5s ease-out .35s' }} />
          <div style={{ position: 'absolute', inset: 0, background: sc.hp > hpMax / 2 ? '#3DDC97' : sc.hp > hpMax / 5 ? '#FFD86B' : '#FF5068', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.hp / hpMax).toFixed(4)})`, transition: 'transform .15s steps(2,end)' }} />
        </div>
        <span className="rj" role="img" aria-label={`自分の HP ${sc.hp} / ${hpMax}`} style={{ position: 'absolute', left: 20, top: 740, fontSize: 26, fontWeight: 700, lineHeight: 1 }}>{sc.hp}<span style={{ fontSize: 15, color: '#8A9AC8' }}>/{hpMax}</span></span>
        <button type="button" className="nyd-btn" onClick={() => setAskRetreat(true)} disabled={!canPlan} style={{ left: 14, background: 'rgba(2,5,14,.6)', color: '#C8D2F0', opacity: canPlan ? 1 : 0.35 }}>撤退</button>
        <button type="button" className="nyd-btn" onClick={() => setFast((f) => !f)} aria-pressed={fast} style={{ left: 90, background: fast ? '#FFD86B' : 'rgba(2,5,14,.6)', color: fast ? '#2A1A00' : '#C8D2F0' }}>早送り</button>
          </>
        )}
        {!wide && <div style={{ position: 'absolute', left: 278, top: 648, width: 100, height: 100, opacity: canPlan ? 1 : 0.3 }}>
          {eng}
        </div>}
        {!wide && err && <span className="ny-msg" style={{ position: 'absolute', left: 180, right: 16, top: 760 }}>{err}</span>}

        {/* 行動の枠のわざを選ぶ */}
        {!wide && open > 0 && canPlan && (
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

        {!wide && askRetreat && canPlan && (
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

        {qNeed && v.mock && err && !busy && <button type="button" className="nyd-btn" style={wide ? { left: 322, top: 420, width: 150 } : { left: 16, top: 752, width: 150 }} onClick={() => void step({ op: 'answer', answers: [] }, plan.current)}>送り直す</button>}

        {(done || over) && (
          <button type="button" onClick={() => done && onEnd(v)} style={{ position: 'absolute', ...(wide ? { left: -60, width: 914, ...NY_POS.end } : { left: 0, top: 384, width: 390, height: 68 }), boxSizing: 'border-box', background: 'rgba(2,5,14,.9)', border: 0, borderTop: `1px solid ${v.why === 'kill' ? '#FFD86B' : '#A9B6DC'}`, borderBottom: `1px solid ${v.why === 'kill' ? '#FFD86B' : '#A9B6DC'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, cursor: done ? 'pointer' : 'default', zIndex: 6 }}>
            <span className="px" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: wide ? 26 : 16, letterSpacing: '.1em', color: v.why === 'kill' ? '#FFD86B' : '#A9B6DC' }}>{endEn}</span>
            <span style={{ fontSize: wide ? 19 : 15, color: '#E8EEFF' }}>{done ? '結果へ ▶' : '確認中…'}</span>
          </button>
        )}
      </div>
      {wide && !onTop && (askRetreat && canPlan ? (
        <div className="nyw-dock" role="dialog" aria-label="撤退の確認" style={{ boxSizing: 'border-box', padding: '28px 24px calc(24px + env(safe-area-inset-bottom, 0px))', gap: 18, borderTop: '3px solid #FF5068' }}>
          <span style={{ fontSize: 24, lineHeight: 1.3 }}>撤退しますか？</span>
          <span style={{ fontSize: 15, lineHeight: 1.8, color: '#C8D2F0' }}>{NY_BASIC['撤退'] ?? 'ここで戦闘が終わります。'}</span>
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button type="button" style={{ height: 60, border: '1.5px solid rgba(232,238,255,.35)', margin: 0, background: 'transparent', color: '#E8EEFF', fontSize: 18, cursor: 'pointer' }} onClick={() => setAskRetreat(false)}>続ける</button>
            <button type="button" style={{ height: 60, border: 0, margin: 0, background: '#FF5068', color: '#140A05', fontSize: 18, cursor: 'pointer' }} onClick={() => { setAskRetreat(false); void step({ op: 'retreat' }, []); }}>撤退する</button>
          </div>
        </div>
      ) : (
        <WidePick tabs={[1, 2].slice(0, nSlots).map((n) => mvShort(picks[n - 1] ?? 'tackle'))} sel={sel} onTab={(n) => { setOpen(n); setTip(null); }} moves={menuKeys.map((k) => ({ k, name: mvName(k), icon: mvIcon(k), coins: k === 'guard' ? [] : moveOf(k)?.coins ?? NY_PART[k]?.coins ?? [], eff: mvEff(k) }))} cur={cur}
          onPick={(k) => setPicks((p) => noMega(p.map((x, i) => (i === sel - 1 ? k : x))))} can={canPlan} err={err} fast={fast} onFast={() => setFast((f) => !f)} quit={{ t: '撤退', on: canPlan, tap: () => setAskRetreat(true) }} eng={eng} />
      ))}
      {onTop && (
        <div className={wide ? undefined : 'nyd-stage nyb-over'} style={wide ? { display: 'contents' } : { transform: `translateX(-50%) scale(${scale})` }}>
          {/* M08b: 3 回目の行動のスキルを選ぶ（板のとおり別の画面）。二の矢・紫電で体当たりに決まるときは Proxy がすぐ問題を出すので、この画面は出ない（板の「体当たりに決まる」の場面は出題の期限を削るので作らない）*/}
          {pickNeed && (
            <ThirdPick key={v.ver} wide={wide} need={pickNeed} bossName={bo.name} round={round} rmax={v.me.rmax || 8} gauge={sc.left / (v.boss.hp || 1)} left={tl} rm={rm.current}
              rows={acts.current ? plan.current.map((mv, i): PickRow => {
                const a = acts.current?.[i], more = !!a && ((mv === '霹靂' && a.hits > 0) || (mv === 'インパルス' && a.hits === a.n));
                return mv === 'guard' ? { no: i + 1, name: '防御', note: 'ボスの攻撃のときに出題', ink: '#7FB2FF', noteInk: '#A9B6DC' }
                  : { no: i + 1, name: mvName(mv), note: !a ? '' : (a.n === 1 ? (a.hits ? '当たった' : '外れた') : `${a.n} 枚中 ${a.hits} 枚`) + (more ? ' · もう 1 回行動' : ''), ink: '#E6B65C', noteInk: more ? '#FFE3A0' : '#A9B6DC' };
              }) : []}
              onGo={(mv) => void step({ op: 'pick', mv }, [mv])} />
          )}
          {qNeed && !v.mock && <QuestionPanel wide={wide} hp={sc.left} key={`${v.ver}-${qNeed.k}-${qNeed.again}`} need={qNeed} bossName={bo.name} round={round} gauge={sc.left / (v.boss.hp || 1)} retry={qk} onDone={(answers) => void step({ op: 'answer', answers }, plan.current)} />}
        </div>
      )}
    </div>
  );
}

/* ───────── M09 撃破（立体の盤面）→ M06 結果 ───────── */
/** 板 M09 の TEAM の中・暗い色（BOSS DOWN! の影・札の縁）*/
const TEAM_MD = [['#C8304A', '#8E2238'], ['#C6CEDF', '#6E7896'], ['#C9952E', '#8A6A1C'], ['#3460C0', '#24407A'], ['#22B070', '#1A7A52'], ['#7A44B0', '#3A1F5C']];
/** 占領の効果の札。板はダイオウイカの「挑戦数 +1」だけ → ほかのボスは Claude の仮の短い言い方 */
const BUFF_CHIP = ['挑戦数 +1', '解答時間 −2 秒', '毎朝アイテム', '要塞化 +1', '守りの支援 +3 秒', '支援 ×1.3', '挟撃・鶴翼 +15%'];
const PXF = "'Press Start 2P', monospace";
function BossDown({ view, team, onNext }: { view: NyBossView; team: { slot: number; name: string }; onNext: () => void }) {
  const stage = useRef<HTMLDivElement>(null), flash = useRef<HTMLDivElement>(null);
  const wide = useNyWide();
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);
  const bo = bossOf(view.boss.k), tCol = teamColor(team.slot), [tMid, tDark] = TEAM_MD[team.slot] ?? TEAM_MD[0];
  useEffect(() => {
    nyBattleSfx('boom'); nyBattleSfx('defeat', 340);
    let dead = false, w: { dispose: () => void } | null = null;
    // 盤面（three.js）は lazy（NyBoard と同じかたまり）。描けない・読めないときは札と「結果へ」だけ出す
    Promise.all([import('./board/nyWorld'), nyBoard(), import('./board/nyGl')]).then(([m, b, { nyGl }]) => {
      if (dead || !stage.current) return;
      if (!b.ready || !b.cells) throw new Error('no board');
      const i = view.boss.cell, names = new Map(b.teams.map((t) => [t.slot, t.name]));
      const world = m.bootWorld(stage.current, NY_ASSET, { onSelect: () => {}, teamName: (x) => names.get(x) ?? '' });
      w = world;
      // 途中で描画が失われたら演出をやめて「結果へ」を出す（閉じたときの dispose でも来るので dead は無視）
      stage.current.querySelector('canvas')?.addEventListener('webglcontextlost', (e) => {
        if (dead) return;
        e.stopImmediatePropagation();
        nyGl.lite = true;
        try { world.dispose(); } catch { /* 片づけに失敗しても「結果へ」は出す */ }
        w = null;
        if (flash.current) flash.current.style.opacity = '0';
        setDone(true);
      }, { capture: true, once: true });
      // 板 M09 はボスがいる盤面から始まる → もう占領になっているボスのマスを、始めだけ持ち主なしにして描く。slot = null で挑めるマスの点線を出さない
      world.update({ map: b.map, day: b.day, cells: world.flat ? b.cells : b.cells.slice(0, i * 6) + '-' + b.cells.slice(i * 6 + 1) /* 平面は演出がないので占領した後の形のまま */, slot: null, isolated: b.isolated ?? [], marks: b.marks ?? [], koma: b.koma ?? [] });
      world.bossDown(i, team.slot, () => flash.current, () => { if (!dead) setDone(true); });
      setLoading(false);
    }).catch(() => { if (!dead) { setLoading(false); setDone(true); } });
    return () => { dead = true; w?.dispose(); };
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps -- 開いたときに 1 回だけ流す
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 30, overflow: 'hidden', background: '#050B1E', color: '#E8EEFF', fontFamily: "'DotGothic16','Hiragino Sans',sans-serif" }}>
      <div ref={stage} role="img" aria-label={`盤面: ${bo.name}が渦に沈み、ボスのマスが持ち上がって裏返り、自チームの色で着地して水柱が上がる`} style={{ position: 'absolute', inset: 0, touchAction: 'none' }} />
      {loading && <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#8A9AC8', pointerEvents: 'none' }}>海を描いています…</div>}
      <div ref={flash} aria-hidden="true" style={{ position: 'absolute', inset: 0, background: '#FFFFFF', opacity: 0, pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 120, background: 'linear-gradient(180deg,rgba(2,5,14,.85),rgba(2,5,14,0))', pointerEvents: 'none' }} />
      {/* 板の右上の「もう一度」は見本だけなので出さない */}
      <h1 aria-label="RULE THE WAVES 紅白お年玉チャレンジ" style={{ position: 'absolute', left: wide ? 20 : 16, top: wide ? 16 : 10, height: 44, margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 7, fontWeight: 400, pointerEvents: 'none' }}>
        <span style={{ fontFamily: PXF, fontSize: wide ? 13 : 10, lineHeight: 1, letterSpacing: '.14em' }}>RULE THE WAVES</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: wide ? 12 : 10, lineHeight: 1, color: wide ? '#A9B6DC' : '#8A9AC8' }}><span aria-hidden="true" style={{ display: 'flex' }}><span style={{ display: 'block', width: 6, height: 6, background: '#FF5068' }} /><span style={{ display: 'block', width: 6, height: 6, background: '#E8EEFF' }} /></span>紅白お年玉チャレンジ</span>
      </h1>
      {done && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: wide ? 82 : 118, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: wide ? 16 : 12, pointerEvents: 'none' }}>
          <span className="nyb-st" style={{ fontFamily: PXF, fontSize: wide ? 52 : 27, lineHeight: 1, color: '#FFFFFF', textShadow: `${wide ? '5px 5px' : '3px 3px'} 0 ${tDark},0 0 18px ${tCol}` }}>BOSS DOWN!</span>
          <span className="nyb-sb" style={{ fontSize: wide ? 24 : 16, lineHeight: 1, color: '#FFFFFF', textShadow: '2px 2px 0 #02050F' }}>{bo.name}を撃破</span>
        </div>
      )}
      {done && (
        <div className="nyb-sb2" style={{ position: 'absolute', ...(wide ? { right: 20, width: 400, boxSizing: 'border-box' as const, bottom: 'calc(20px + env(safe-area-inset-bottom, 0px))' } : { left: 12, right: 12, bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))' }), border: '1.5px solid rgba(0,229,255,.5)', background: 'rgba(10,19,40,.94)', boxShadow: '0 0 20px rgba(0,229,255,.14)', padding: wide ? 18 : 12, display: 'flex', flexDirection: 'column', gap: wide ? 16 : 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 30 }}>
            <svg viewBox="0 0 7 7" width="12" height="12" aria-hidden="true" style={{ flex: 'none' }}><path shapeRendering="crispEdges" d="M1 0h5v1H1zM0 1h7v4H0zM1 5h5v1H1zM2 6h1v1H2zM4 6h1v1H4z" fill={tCol} /></svg>
            <h2 style={{ margin: 0, fontSize: wide ? 20 : 15, lineHeight: 1.25, fontWeight: 400 }}>{team.name} が占領</h2>
            <span style={{ marginLeft: 'auto', height: wide ? 30 : 24, boxSizing: 'border-box', padding: '0 8px', border: `1px solid ${tMid}`, background: '#1E0E22', display: 'flex', alignItems: 'center', gap: 5, fontSize: wide ? 13 : 11, color: tCol, whiteSpace: 'nowrap' }}>
              <svg viewBox="0 0 7 7" width="9" height="9" aria-hidden="true"><path shapeRendering="crispEdges" d="M3 0h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM2 2h3v3H2zM3 5h1v2H3z" fill={tCol} /></svg>{BUFF_CHIP[view.boss.k] ?? ''}
            </span>
          </div>
          <button type="button" onClick={onNext} style={{ height: wide ? 60 : 48, border: 0, margin: 0, background: '#00E5FF', color: '#031B24', boxShadow: '0 0 12px rgba(0,229,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: wide ? 18 : 15, fontFamily: 'inherit', cursor: 'pointer' }}>結果へ</button>
        </div>
      )}
    </div>
  );
}

/** M06 TIDE OUT: 潮が引く（板の tideGo をそのまま）。118×40 のドットで描いて 3 倍に・15 コマ/秒・時間だけで決まる（止まっても最後は水なし）*/
function TideCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current, x = cv?.getContext('2d');
    if (!cv || !x) return;
    const W = 118, H = 40, img = x.createImageData(W, H), d = img.data;
    const hx = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const FOAM = hx('#EAF6FF'), LITE = hx('#9FE6F2'), CY = hx('#55BDCE'), MID = hx('#2F8FD2'), DEEP = hx('#1E5AA8'), ABY = hx('#163F80'), GL = hx('#62CCF2'), SHD = hx('#123468');
    const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const hash = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
    const put = (px: number, py: number, c: number[]) => { if (px < 0 || px >= W || py < 0 || py >= H) return; const i = (py * W + px) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
    const T0 = 0.9, DUR = 1.25, LAG = 0.75, TOP = 14, GONE = H + 6;   // 岸（右・バスピスの側）から先に引き、沖（左）へ退いていく
    const reduce = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const drops: { x: number; y: number; v: number }[] = [];
    let lastSurf: number[] | null = null, last = 0, raf = 0;
    const t0 = performance.now();
    const ez = (f: number) => (f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2);
    const fAt = (s: number, px: number) => Math.max(0, Math.min(1, (s - T0 - (1 - px / (W - 1)) * LAG) / DUR));
    const frame = (now: number) => {
      const s = reduce ? 9 : (now - t0) / 1000;
      if (s < 4 && !reduce) raf = requestAnimationFrame(frame);
      if (now - last < 66 && s < 4 && !reduce) return;
      last = now;
      d.fill(0);
      const surf: number[] = [], ebbing = fAt(s, W - 1) > 0 && fAt(s, 0) < 1;
      for (let px = 0; px < W; px++) {
        const f = fAt(s, px), amp = 1.8 * (1 - f * 0.4);
        const w = Math.sin(px * 0.17 + s * 3.4) * amp + Math.sin(px * 0.071 - s * 1.9 + 1.3) * amp * 0.7 + Math.sin(px * 0.33 + s * 5.1) * 0.5;
        const swash = Math.sin(s * 5.2 - px * 0.05) * 1.6 * Math.sin(Math.PI * f);   // 引きながら寄せ返す
        surf.push(Math.round(TOP + (GONE - TOP) * ez(f) + w + swash));
      }
      for (let px = 0; px < W; px++) {
        const y0 = surf[px], crest = (surf[px - 1] === undefined || surf[px - 1] > y0) && (surf[px + 1] === undefined || surf[px + 1] >= y0);
        for (let py = Math.max(0, y0); py < H; py++) {
          const dep = py - y0, b = BAY[(py & 3) * 4 + (px & 3)] / 16;
          let c: number[];
          if (dep === 0) c = crest || hash(px, Math.floor(s * 6)) > 0.8 ? FOAM : LITE;
          else if (dep === 1) c = LITE;
          else if (dep < 4) c = dep - 2 + b > 1.4 ? MID : CY;
          else if (dep < 11) c = (dep - 4) / 7 > b ? DEEP : MID;
          else c = (dep - 11) / 10 > b ? ABY : DEEP;
          if (dep >= 3 && dep < 16) { const lane = Math.floor(py / 3); if (py % 3 === 0 && ((px + s * (9 + (lane % 3) * 5) + hash(lane, 7) * 60) % 26) < 4 && hash(lane, 3) > 0.35) c = GL; }   // 沖へ流れる光の線
          if (dep === 2 && crest) c = SHD;
          put(px, py, c);
        }
      }
      // 引いていくとき、前の縁にしずくが残って落ちる
      if (lastSurf && ebbing) for (let px = 1; px < W - 1; px += 1) if (lastSurf[px] < surf[px] - 1 && hash(px, Math.floor(s * 15)) > 0.975) drops.push({ x: px, y: lastSurf[px], v: 0 });
      lastSurf = surf;
      for (let i = drops.length - 1; i >= 0; i--) { const p = drops[i]; p.v += 0.35; p.y += p.v; if (p.y >= surf[p.x] || p.y >= H) { drops.splice(i, 1); put(p.x - 1, surf[p.x] - 1, FOAM); put(p.x + 1, surf[p.x] - 1, FOAM); continue; } put(p.x, Math.round(p.y), LITE); put(p.x, Math.round(p.y) - 1, FOAM); }
      x.putImageData(img, 0, 0);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} width={118} height={40} aria-hidden="true" className="pix" style={{ position: 'absolute', left: 0, bottom: 0, width: 354, height: 120, pointerEvents: 'none' }} />;
}

const MK_O = 'M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2z';
const MK_X = 'M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z';
const Mk = ({ ok, s = 12 }: { ok: boolean; s?: number }) => <svg viewBox="0 0 7 7" width={s} height={s} aria-hidden="true"><path shapeRendering="crispEdges" d={ok ? MK_O : MK_X} fill={ok ? '#55BDCE' : '#FF8A98'} /></svg>;
/** 問題の表・裏をラウンド → 行動ごとに（2 回チャンスは 2 回目の結果）。古い戦闘（r・a なし）は 1 行にまとめる */
function markRows(marks: NyBossMark[]) {
  const fin: NyBossMark[] = [];
  // 2 回目の答えは、いちばん新しい同じ問題に当てる（番号の無い古い記録でもずれない）
  for (const m of marks) { const p = m.again ? [...fin].reverse().find((y) => y.qid === m.qid && y.a === m.a) : null; if (p) p.ok = m.ok; else fin.push({ ...m }); }
  const rows = new Map<number | undefined, { acts: Map<number | undefined, boolean[]>; defs: boolean[] }>();
  for (const m of fin) {
    const row = rows.get(m.r) ?? { acts: new Map<number | undefined, boolean[]>(), defs: [] as boolean[] };
    rows.set(m.r, row);
    if (m.k === 'def') row.defs.push(m.ok); else row.acts.set(m.a, [...(row.acts.get(m.a) ?? []), m.ok]);
  }
  return { rows: [...rows].map(([r, x]) => ({ r, acts: [...x.acts.values()], defs: x.defs })), ok: fin.filter((m) => m.ok).length, n: fin.length };
}
const f3 = (n: number) => n.toLocaleString('en-US');
const REDC = 'linear-gradient(180deg,#FFFFFF 0%,#FFE0E4 30%,#FF8A98 52%,#A0142C 52%,#E0405A 74%,#FFC4CC 100%)';

export function NyBossResult({ view, team, onBoard }: { view: NyBossView; team?: { slot: number; name: string } | null; onBoard: () => void }) {
  // 占領できた撃破だけ M09（包囲が解けていて占領しなかった撃破は、そのまま M06 の BOSS DOWN! の帯へ）
  const [down, setDown] = useState(view.why === 'kill' && !!view.end?.took && !!team);
  const wide = useNyWide();
  const e = view.end, bo = bossOf(view.boss.k);
  const rm = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (down && team) return <BossDown view={view} team={team} onNext={() => setDown(false)} />;
  const why = e?.why ?? view.why ?? '', rounds = e?.rounds ?? view.me.rnd, hp = view.me.hp, myC = team ? teamColor(team.slot) : '#FF5068';
  const lit = { sky: 'rgba(159,230,242,.2)', glow: 'rgba(85,189,206,.45)', frame: '#55BDCE', chrome: SEAC, btnBg: '#55BDCE', btnSh: '#1F5A7A' };
  const sea = { sky: 'rgba(61,116,184,.18)', glow: 'rgba(61,116,184,.3)', frame: '#3D74B8', chrome: SEAC, btnBg: '#55BDCE', btnSh: '#1F5A7A' };
  const tin = { sky: 'rgba(169,176,154,.12)', glow: 'rgba(169,176,154,.3)', frame: '#A9B09A', chrome: TINC, btnBg: '#A9B09A', btnSh: '#4C523F' };
  // 帯（板 M06 の BANDS）。scene = flag 旗が立つ＋バスピスが歩く／tide 潮が引く／bass バスピスだけ／oops 旗が倒れる。closed・lost は板に無い（Claude の仮）
  const B = ({
    tide: { look: sea, scene: 'tide', n: 'TIDE OUT', head: 'TIDE OUT', msg: ['潮が引いた', `${rounds} ラウンド`], sub: `HP ${hp} で帰還` },
    down: { look: tin, scene: 'oops', n: 'DOWN', head: 'KNOCKED OUT', msg: [`${rounds} ラウンド目で`, '倒れた'], sub: '削った分は残る' },
    retreat: { look: sea, scene: 'bass', n: 'RETREAT', head: 'RETREAT', msg: [`${rounds} ラウンド目で`, '撤退した'], sub: '削った分は残る' },
    left: { look: tin, scene: 'oops', n: 'LOST', head: 'SIGNAL LOST', msg: ['画面を離れて', '終わった'], sub: '削った分は残る' },
    kill: { look: lit, scene: 'flag', n: 'BOSS DOWN', head: 'BOSS DOWN!', msg: [`${bo.name}を`, '撃破した'], sub: e?.took ? '5 マス分を占領' : '' },
    closed: { look: sea, scene: 'bass', n: 'END', head: 'TIME UP', msg: ['海戦が', '終わった'], sub: '削った分は残る' },
    lost: { look: tin, scene: 'oops', n: 'LOST', head: 'SIGNAL LOST', msg: ['中断して', '終わった'], sub: '' },
  } as Record<string, { look: typeof lit; scene: string; n: string; head: string; msg: string[]; sub: string }>)[why];
  const b = B ?? { look: tin, scene: 'oops', n: 'END', head: 'END', msg: [END_JA[why] ?? '終わった'], sub: '' };
  const L = b.look, kill = why === 'kill';
  const mk = markRows(e?.marks ?? []);
  const FULL = view.boss.hp || 1, before = e?.before ?? view.boss.left, after = kill ? 0 : view.boss.left;
  // MVP スコア（Proxy newyear_final.js と同じ割合）: 削った量・航跡に残した量 ÷ ボスの最大 HP × 500
  const toPt = (n: number) => Math.round((n / FULL) * 500);
  const mvpRows = [{ t: 'ボスへの貢献', v: e?.dealt ?? 0 }, ...(e && e.wake > 0 ? [{ t: '航跡に残した', v: e.wake }] : [])].map((m) => ({ ...m, p: toPt(m.v) }));
  const sparks = [{ x: -20, y: -6, d: 1.3 }, { x: 34, y: -8, d: 1.42 }, { x: 10, y: -26, d: 1.36 }, { x: 12, y: 40, d: 1.5 }];
  const bubs = [{ x: 196, y: 140, s: 6, d: 1.3 }, { x: 214, y: 132, s: 4, d: 1.5 }, { x: 232, y: 146, s: 6, d: 1.7 }, { x: 300, y: 150, s: 5, d: 2.0 }, { x: 320, y: 138, s: 4, d: 2.3 }];
  return (
    <div className={wide ? 'nyp is-split nyw-bump' : 'nyp'}>
      {wide && <WideBg shade="rgba(4,11,26,.62)" />}
      <div className="nyp-in">
        <div aria-hidden="true" className="nyp-sky" style={{ background: `radial-gradient(ellipse 60% 70% at 50% 0%,${L.sky},rgba(0,0,0,0) 70%)` }} />
        <div className="nyp-head">
          <span style={{ flex: 1, minWidth: 0, height: 16, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
            <span className="arc" style={{ fontSize: 9, lineHeight: '16px' }}>RULE THE WAVES</span>
            <span className="dot" style={{ fontSize: 13, lineHeight: '16px', color: '#9FC3DA' }}>· ボス戦 · 結果</span>
          </span>
          <button type="button" className="nyp-icon px2" aria-label="盤面へ戻る" onClick={onBoard}>
            <span className="px2"><svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true"><path shapeRendering="crispEdges" d={MK_X} fill="#EAF6FF" /></svg></span>
          </button>
        </div>
        <div className="nyp-body">
          <div className="nyp-l" style={wide ? nyWideStage() : undefined}>
          <div className="r-in" style={{ filter: `drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 14px ${L.glow})` }}>
            <div className="px box" style={{ background: L.frame }}>
              <div className="px" style={{ padding: '14px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span className="dot" style={{ fontSize: 12, color: '#9FC3DA' }}>ボス戦 · {bo.name}</span><span className="arc" style={{ fontSize: 7, color: '#9FC3DA' }}>DAMAGE</span></div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <span className="arc chrome r-pct" style={{ fontSize: 40, lineHeight: 1, backgroundImage: team ? chromeOf(myC) : REDC }}>{f3(e?.dealt ?? 0)}</span>
                  <span className="arc" style={{ fontSize: 9, color: '#9FC3DA' }}>{b.n}</span>
                </div>
                <div className="dot" style={{ display: 'flex', gap: 16, fontSize: 12, color: '#9FC3DA' }}>
                  <span>ラウンド <span className="arc" style={{ fontSize: 9, color: '#EAF6FF' }}>{rounds}/{view.me.rmax || 8}</span></span>
                  <span>正解 <span className="arc" style={{ fontSize: 9, color: '#EAF6FF' }}>{mk.ok}/{mk.n}</span></span>
                  <span>HP <span className="arc" style={{ fontSize: 9, color: '#EAF6FF' }}>{hp}</span></span>
                </div>
                <div className="scan" style={{ opacity: 0.4 }} />
              </div>
            </div>
          </div>

          <div className="r-in2" style={{ filter: 'drop-shadow(4px 4px 0 #02101E)' }}>
            <div className="px box" style={{ background: L.frame }}>
              <div className="px" style={{ height: 176, boxSizing: 'border-box', padding: '14px 16px' }}><div className="nyp-band">
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 200 }}>
                  <span className="arc chrome r-txt" style={{ fontSize: 10, lineHeight: 1.4, backgroundImage: L.chrome }}>{b.head}</span>
                  <span className="dot r-txt" style={{ fontSize: 16, lineHeight: 1.4, color: '#FFFFFF', textShadow: '2px 2px 0 #02101E' }}>{b.msg.map((w) => <span key={w} style={{ display: 'block' }}>{w}</span>)}</span>
                  <span className="dot r-txt" style={{ fontSize: 12, lineHeight: 1.5, color: '#C4DDEC' }}>{b.sub}</span>
                </div>
                {b.scene === 'flag' && (
                  <span aria-hidden="true" style={{ position: 'absolute', left: 222, top: 52, width: 28, height: 36 }}>
                    <span className="r-glow" style={{ position: 'absolute', left: -18, top: -14, width: 64, height: 64, borderRadius: '50%', background: `radial-gradient(circle,${myC} 0,rgba(0,0,0,0) 66%)` }} />
                    <span className="r-ring" style={{ position: 'absolute', left: -16, top: -12, width: 60, height: 60, borderRadius: '50%', boxShadow: `0 0 0 3px ${myC},0 0 14px ${myC}` }} />
                    <svg className="r-drop" viewBox="0 0 7 9" width="28" height="36" shapeRendering="crispEdges" style={{ position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(2px 0 0 #FFFFFF) drop-shadow(-2px 0 0 #FFFFFF) drop-shadow(0 2px 0 #FFFFFF) drop-shadow(0 -2px 0 #FFFFFF)' }}>
                      <path d="M1 0h1v9H1z" fill="#C6CEDF" /><path d="M2 0h4v1H2zM2 1h5v1H2zM2 2h4v1H2zM2 3h3v1H2z" fill={myC} /><path d="M0 8h3v1H0z" fill="#8A6A40" />
                    </svg>
                    {sparks.map((s) => <span key={s.d} className="r-spark" style={{ position: 'absolute', left: s.x, top: s.y, width: 4, height: 4, background: '#FFFFFF', boxShadow: `0 0 6px ${myC}`, animationDelay: `${s.d}s` }} />)}
                  </span>
                )}
                {b.scene === 'tide' && (
                  <>
                    {/* 潮が引いたあとバスピスがその場で跳ね続ける（板 r-flop 1.32 秒・2.5 秒から）。板の hop シートの代わりに M07 と同じ nyp-hopX／hopY（228 幅のコマ）を半分に縮める */}
                    <span aria-hidden="true" style={{ position: 'absolute', right: -4, bottom: 6, width: 114, height: 84, transform: 'scaleX(-1)' }}>
                      <span style={{ position: 'absolute', left: 0, top: 0, width: 228, height: 168, transform: 'scale(.5)', transformOrigin: '0 0' }}>
                        <span style={{ position: 'absolute', inset: 0, overflow: 'hidden', animation: rm ? 'none' : 'nyp-hopY 1.32s step-end 2.5s infinite' }}>
                          <img className="pix" src={NY_ASSET + 'duel/bas_sheet.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 2052, height: 168, animation: rm ? 'none' : 'nyp-hopX 1.32s step-end 2.5s infinite' }} />
                        </span>
                      </span>
                    </span>
                    <TideCanvas />
                  </>
                )}
                {(b.scene === 'flag' || b.scene === 'bass') && (
                  <span className={b.scene === 'flag' ? 'r-walk' : undefined} aria-hidden="true" style={{ position: 'absolute', right: -4, bottom: 6, width: 114, height: 84 }}>
                    <span className="r-bob" style={{ position: 'absolute', inset: 0 }}>
                      <span style={{ position: 'absolute', inset: 0, overflow: 'hidden', transform: 'scaleX(-1)' }}>
                        <NyBas skills={view.wear?.parts ?? []} five={false} s={1.5} alt="" />
                      </span>
                    </span>
                  </span>
                )}
                {b.scene === 'oops' && (
                  <svg className="r-sink" viewBox="0 0 7 9" width="56" height="72" aria-hidden="true" shapeRendering="crispEdges" style={{ position: 'absolute', right: 44, top: 56, overflow: 'visible' }}>
                    <path d="M1 0h1v9H1z" fill="#8A96BC" /><path d="M2 0h4v1H2zM2 1h5v1H2zM2 2h4v1H2z" fill="#6E7896" /><path d="M0 8h3v1H0z" fill="#4C523F" />
                  </svg>
                )}
                {bubs.map((u) => <span key={u.d} className="r-bub" aria-hidden="true" style={{ position: 'absolute', left: u.x, top: u.y, width: u.s, height: u.s, boxSizing: 'border-box', border: '1px solid #D8FAFF', background: 'rgba(159,230,242,.25)', animationDelay: `${u.d}s` }} />)}
                <div className="scan" style={{ opacity: 0.35 }} />
              </div></div>
            </div>
          </div>

          <div className="r-in3 px2 box"><div className="px2" style={{ padding: '11px 14px 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span role="img" aria-label={`ボスのゲージ ${before} から ${after}（最大 ${FULL}）`} style={{ marginLeft: 'auto', display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
                <span className="arc" style={{ fontSize: 8, color: '#9FC3DA' }}>{f3(before)} →</span><span className="arc" style={{ fontSize: 13, color: '#FFFFFF' }}>{f3(after)}</span><span className="arc" style={{ fontSize: 8, color: '#9FC3DA' }}>/{f3(FULL)}</span>
              </span>
            </div>
            <div style={{ position: 'relative', height: 8, marginTop: 9, background: 'rgba(234,246,255,.1)' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${((after / FULL) * 100).toFixed(2)}%`, background: 'repeating-linear-gradient(90deg,#FF5068 0 6px,rgba(0,0,0,0) 6px 8px)' }} />
              <div className="r-bar" style={{ position: 'absolute', left: `${((after / FULL) * 100).toFixed(2)}%`, top: 0, bottom: 0, width: `max(4px, ${((Math.max(0, before - after) / FULL) * 100).toFixed(2)}%)`, background: '#FFFFFF', boxShadow: '0 0 6px #FFB4C0' }} />
            </div>
            {kill && <div className="dot" style={{ marginTop: 8, fontSize: 11, color: '#9FC3DA' }}>全チームのゲージは満タンに戻る</div>}
          </div></div>

          </div>
          <div className="nyp-r">
          <div className="r-in3 px2 box"><div className="px2" style={{ padding: '11px 14px 6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span className="dot" style={{ fontSize: 12, color: '#9FC3DA' }}>MVP スコア</span><span className="arc" style={{ marginLeft: 'auto', fontSize: 13, color: '#FFFFFF' }}>+{mvpRows.reduce((t, m) => t + m.p, 0)}</span></div>
            <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column' }}>
              {mvpRows.map((m) => (
                <div key={m.t} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 26, borderTop: '1px solid rgba(234,246,255,.08)' }}><span className="dot" style={{ fontSize: 12, color: '#EAF6FF' }}>{m.t}</span><span className="arc" style={{ fontSize: 8, color: '#9FC3DA' }}>{f3(m.v)}</span><span className="arc" style={{ marginLeft: 'auto', fontSize: 9, color: '#EAF6FF' }}>+{m.p}</span></div>
              ))}
            </div>
          </div></div>

          {/* 板の「間違えた問題」「チェックした問題」は出さない: ボス戦は ○× だけ（正答・解説なし・先生）で、答えた番号も「あとで復習」も Proxy に無い */}
          {mk.n > 0 && (
            <div className="r-in3 px2 box"><div className="px2" style={{ padding: '11px 14px 8px' }}>
              <div className="dot" style={{ display: 'flex', alignItems: 'center', fontSize: 12, color: '#9FC3DA' }}>問題<span style={{ marginLeft: 'auto', display: 'flex', gap: 12, fontSize: 11 }}><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Mk ok s={10} />表</span><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Mk ok={false} s={10} />裏</span></span></div>
              <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column' }}>
                {mk.rows.map((r, i) => {
                  const at = r.acts.flat();
                  return (
                    <div key={i} role="img" aria-label={`${r.r != null ? `ラウンド ${r.r} · ` : ''}攻撃 ${at.length} 問中 ${at.filter(Boolean).length} 問 表${r.defs.length ? ` · 防御 ${r.defs.map((x) => (x ? '表' : '裏')).join('・')}` : ''}`} style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 26, borderTop: '1px solid rgba(234,246,255,.08)' }}>
                      <span className="arc" style={{ width: 22, flex: 'none', fontSize: 7, color: '#9FC3DA' }}>{r.r != null ? 'R' + r.r : ''}</span>
                      <span style={{ flex: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 10px' }}>{r.acts.map((a, j) => <span key={j} style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>{a.map((x, q) => <Mk key={q} ok={x} />)}</span>)}</span>
                      <span className="dot" style={{ minWidth: 46, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 5, fontSize: 11, color: '#9FC3DA' }}>防{r.defs.length ? r.defs.map((x, q) => <Mk key={q} ok={x} />) : <span>—</span>}</span>
                    </div>
                  );
                })}
              </div>
            </div></div>
          )}
          </div>
        </div>
        <div className="nyp-foot">
          <div className="pxtop" style={{ padding: '2px 2px 0', background: '#3D74B8' }}>
            <div className="pxtop" style={{ padding: '16px 16px calc(26px + env(safe-area-inset-bottom, 0px))', background: '#06142C', display: 'flex', gap: 8 }}>
              <span style={{ flex: 1, filter: `drop-shadow(3px 3px 0 ${L.btnSh}) drop-shadow(0 0 10px ${L.glow})` }}><button type="button" className="nyp-cta px2 dot" style={{ background: L.btnBg }} onClick={onBoard}>盤面へ ▶</button></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
