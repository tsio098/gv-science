/**
 * ツリーのイベントノード（ボード E01・E01b・Nodes）。根の分野の右・ほかのノードと線でつながない。
 * 状態: SOON（予告・シルエット）/ LOCK（参加条件 未達・鍵つき・条件の文は出さない）/ NEW（開催中・未挑戦）/ n%（進行中・下から 8 段で満ちる）/
 *       TEST（100%・テスト待ち・クロームで満タン）/ CLEAR（100% ＋ テスト済み・★）。下に 10 マスのバー・ドット文字・「あと n 日」
 * 角は分野の立方体と同じドットの角（ev-pxc）。押し出し・発光は外側の drop-shadow（clip-path で box-shadow が切れるため）
 * Message in a Bottle（mode 'bottle'・ボード Nodes・2026-10-25）: 同じ場所に同じ大きさ。状態は SOON / NEW（0 pt）/ 未読の本数（オレンジ）/
 *   {pt}PT（下から 8 段で満ちる・100 pt で満タン）/ ???（シアン・50 pt で招待状が未開封）/ CLEAR ★。ノード名は BottleLogo・下に「{pt} pt · あと n 日」
 */
import { useRef, useState } from 'react';
import type { SeasonEventState } from '../../../lib/treeApi';
import { reducedMotion } from '../trophy/sfx';
import { xmasSfx } from './xmas/xmasSfx';
import { nodeTap } from './xmas/xmasToastSeq';
import { EV_ASSET, evColor, evLeftText, evMd, evPct, useEvNow } from './evTheme';
import { PxLock } from './EvParts';
import { BottleLogo, PxBottle } from './BottleParts';
import '../../../styles/tree-event.css';

export type EventNodeState = 'soon' | 'lock' | 'open' | 'prog' | 'test' | 'clear' | 'mail' | 'invite' | 'todo' | 'done';

/** Message in a Bottle のイベントか（古い Proxy は mode が無い）*/
export const isBottleEvent = (s: SeasonEventState | null | undefined) => !!s?.event && (s.event.mode === 'bottle' || s.event.kind === 'bottle');

/** クリスマス「LET THERE BE LIGHT」（mode 'xmas'・2026-12-05〜・ボード T01）*/
export const isXmasEvent = (s: SeasonEventState | null | undefined) => !!s?.event && (s.event.mode === 'xmas' || s.event.kind === 'xmas');

/** お正月「RULE THE WAVES」（mode 'newyear'・2026-12-18 から先生用アカウントにだけ・?c=9）*/
export const isNewyearEvent = (s: SeasonEventState | null | undefined) => !!s?.event && (s.event.mode === 'newyear' || s.event.kind === 'newyear');

export function eventNodeState(s: SeasonEventState): EventNodeState | null {
  const ev = s.event;
  // お正月: いつも出す（申請の前・受付中・開催中・終わりは画面の中で分ける）
  if (ev && isNewyearEvent(s)) return 'open';
  // クリスマス: 予告（押すと遊び方）/ 開催中（今日まだ挑戦していないときは赤い「!」）/ 終了（12/25 まで完成したツリー・頂上の星）
  if (ev && isXmasEvent(s)) {
    if (ev.phase === 'soon') return 'soon';
    if (ev.phase === 'closed') return 'done';
    const left = s.xmas?.todayLeft ?? {};
    return Object.values(left).some((n) => n > 0) ? 'todo' : 'open';
  }
  if (!ev || ev.phase === 'closed') return null;
  if (ev.phase === 'soon') return 'soon';
  if (isBottleEvent(s)) {
    const b = s.bottle;
    if (!b) return 'open';
    if (b.mystery) return 'invite';
    if (b.unread > 0) return 'mail';
    if (b.cleared || b.points >= b.clearAt) return 'clear';
    return b.points > 0 ? 'prog' : 'open';
  }
  if (!s.eligible?.met) return 'lock';
  if (!s.progress) return 'lock';
  if (s.cleared) return s.test?.status === 'done' ? 'clear' : 'test';
  return s.progress.untouched === s.progress.total ? 'open' : 'prog';
}

interface Props {
  state: SeasonEventState;
  /** いま開いている科目のツリー（クリスマスの金のおすそわけのしるし・12-12）*/
  subject?: string;
  /** ツリーの座標（ノードの左上）*/
  x: number;
  y: number;
  onOpen: () => void;
}

export function EventNode({ state, subject, x, y, onOpen }: Props) {
  const now = useEvNow();
  const st = eventNodeState(state);
  if (!st || !state.event) return null;
  if (isBottleEvent(state)) return <BottleNode state={state} st={st} x={x} y={y} onOpen={onOpen} />;
  if (isXmasEvent(state)) return <XmasNode state={state} st={st} subject={subject} x={x} y={y} onOpen={onOpen} />;
  if (isNewyearEvent(state)) return <NewyearNode x={x} y={y} onOpen={onOpen} />;
  const ev = state.event;
  const a = EV_ASSET(ev.kind);
  const c = evColor(ev.kind);
  const pct = st === 'test' || st === 'clear' ? 100 : state.progress ? evPct(state.progress.mastery) : 0;
  const full = pct >= 100;
  const dim = st === 'soon' || st === 'lock';
  const fill = full ? '100%' : `${Math.floor(pct / 12.5) * 12.5}%`;
  const badge = ({ soon: 'SOON', lock: 'LOCK', open: 'NEW', prog: `${pct}%`, test: 'TEST', clear: 'CLEAR', mail: '', invite: '', todo: '', done: '' } as Record<EventNodeState, string>)[st];
  const label = st === 'soon' ? `${evMd(ev.startAt)} から` : st === 'lock' ? '' : evLeftText(ev.endAt, now);
  const name = ev.name;
  const aria =
    st === 'soon'
      ? `${name}（${evMd(ev.startAt)} から）`
      : st === 'lock'
        ? `${name}（鍵つき）`
        : `${name}（${st === 'test' ? 'MASTER 100%・テストを受けられます' : st === 'clear' ? 'クリア' : `${pct}%`}・${evLeftText(ev.endAt, now)}）を開く`;

  const body = (
    <>
      <div className={`ev-node-cube is-${st}`} style={{ filter: dim ? 'drop-shadow(5px 5px 0 #1A0C2C)' : `drop-shadow(5px 5px 0 ${c.side}) drop-shadow(0 0 ${full ? 14 : 7}px rgba(${c.rgb},${full ? 0.75 : 0.55}))` }}>
        <div className="ev-pxc ev-node-edge" style={{ background: st === 'soon' ? 'rgba(234,251,255,.35)' : st === 'lock' ? `rgba(${c.rgb},.4)` : full ? '#FFFFFF' : c.main }}>
          <div className="ev-pxc ev-node-face" style={{ background: st === 'soon' ? '#053640' : 'linear-gradient(180deg,#3A1A5A,#0A0418)' }}>
            {!dim && <div className="ev-node-fill" style={{ height: fill, backgroundImage: full ? c.chrome : undefined, backgroundColor: full ? undefined : `rgba(${c.rgb},.45)` }} />}
            <img
              src={a.icon2x}
              alt=""
              className="ev-node-icon"
              style={{ filter: st === 'soon' ? 'grayscale(1) brightness(.6)' : st === 'lock' ? 'grayscale(.7) brightness(.45)' : undefined }}
            />
            {st === 'lock' && <PxLock size={24} fill="#FFE6C2" style={{ position: 'absolute', left: '50%', top: '50%', margin: '-12px 0 0 -12px' }} />}
            {st === 'clear' && (
              <svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true" style={{ position: 'absolute', left: 6, bottom: 6 }}>
                <path d="M3 0h1v2h3v1H6v1H5v3H4V6H3v1H2V4H1V3H0V2h3z" fill="#FFFFFF" />
              </svg>
            )}
          </div>
        </div>
      </div>
      <span className={`ev-node-badge is-${st}`}>
        <span className="ev-arc">{badge}</span>
      </span>
      <div className="ev-node-pips" aria-hidden="true">
        {Array.from({ length: 10 }, (_, j) => (
          <span key={j} style={{ background: dim ? 'rgba(234,251,255,.12)' : j < Math.floor(pct / 10) ? c.main : 'rgba(234,251,255,.16)' }} />
        ))}
      </div>
      <img src={a.text2} alt={name} className="ev-node-text" style={{ opacity: dim ? 0.55 : 1 }} />
      {label && <span className="ev-dot ev-node-days" style={{ color: st === 'soon' ? 'rgba(234,251,255,.6)' : '#FFE6C2' }}>{label}</span>}
    </>
  );

  // 予告・鍵つきは押せない（鍵つきに条件の文は出さない＝押しても何も出さない・先生の回答 3）
  return dim ? (
    <div className="ev-node" role="img" aria-label={aria} style={{ left: x, top: y }}>
      {body}
    </div>
  ) : (
    <button type="button" className="ev-node nd" aria-label={aria} style={{ left: x, top: y }} onClick={onOpen}>
      {body}
    </button>
  );
}

/** Message in a Bottle のノード（ボード Nodes）*/
function BottleNode({ state, st, x, y, onOpen }: Props & { st: EventNodeState }) {
  const now = useEvNow();
  const ev = state.event!;
  const b = state.bottle;
  const pt = b?.points ?? 0;
  const max = b?.clearAt ?? 100;
  const c = evColor('bottle');
  const soon = st === 'soon';
  const full = st === 'clear' || pt >= max;
  const fill = full ? '100%' : `${Math.floor(Math.min(1, pt / max) * 8) * 12.5}%`;
  const badge = { soon: 'SOON', open: 'NEW', mail: String(b?.unread ?? 0), prog: `${pt}PT`, invite: '???', clear: 'CLEAR', lock: '', test: '', todo: '', done: '' }[st];
  const badgeStyle =
    st === 'mail' || st === 'open'
      ? { background: '#FF7A45', color: '#140A05', boxShadow: st === 'mail' ? '0 0 10px rgba(255,122,69,.6)' : undefined }
      : st === 'invite'
        ? { background: '#00E5FF', color: '#031B24', boxShadow: '0 0 10px rgba(0,229,255,.6)' }
        : soon
          ? { background: 'rgba(234,251,255,.3)', color: '#EAFBFF' }
          : { background: c.main, color: c.onMain, boxShadow: `0 0 10px rgba(${c.rgb},.6)` };
  const label = soon ? `${evMd(ev.startAt)} から` : full ? 'トロフィー獲得' : `${pt} pt · ${evLeftText(ev.endAt, now)}`;
  const name = 'MESSAGE IN A BOTTLE';
  const aria = soon
    ? `${name}（${evMd(ev.startAt)} から）`
    : `${name}（${pt} pt${st === 'mail' ? `・未読のボトル ${b?.unread ?? 0} 本` : ''}${st === 'invite' ? '・??? が届いた' : ''}・${evLeftText(ev.endAt, now)}）を開く`;
  const body = (
    <>
      <div
        className={`ev-node-cube is-${st}`}
        style={{ filter: soon ? 'drop-shadow(5px 5px 0 #021C20)' : `drop-shadow(5px 5px 0 ${c.side}) drop-shadow(0 0 ${full ? 14 : 8}px rgba(${c.rgb},${full ? 0.75 : 0.45}))`, opacity: soon ? 0.55 : 1 }}
      >
        <div className="ev-pxc ev-node-edge" style={{ background: soon ? 'rgba(234,251,255,.35)' : full ? '#FFFFFF' : c.main }}>
          <div className="ev-pxc ev-node-face" style={{ background: soon ? '#053640' : 'linear-gradient(180deg,#1C3F6E,#06132A)' }}>
            {!soon && <div className="ev-node-fill" style={{ height: fill, backgroundImage: full ? c.chrome : undefined, backgroundColor: full ? undefined : `rgba(${c.rgb},.5)` }} />}
            <PxBottle size={40} style={{ position: 'relative', filter: soon ? 'grayscale(1) brightness(.55)' : undefined }} />
            {full && (
              <svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true" style={{ position: 'absolute', left: 6, bottom: 6 }}>
                <path d="M3 0h1v2h3v1H6v1H5v3H4V6H3v1H2V4H1V3H0V2h3z" fill="#FFFFFF" />
              </svg>
            )}
          </div>
        </div>
      </div>
      <span className="ev-node-badge" style={badgeStyle}>
        <span className="ev-arc">{badge}</span>
      </span>
      <div className="ev-node-pips" aria-hidden="true">
        {Array.from({ length: 10 }, (_, j) => (
          <span key={j} style={{ background: soon ? 'rgba(234,251,255,.12)' : j < Math.floor((pt / max) * 10) ? c.main : 'rgba(234,251,255,.16)' }} />
        ))}
      </div>
      <BottleLogo size="node" style={{ alignItems: 'center', marginTop: 2, opacity: soon ? 0.55 : 1 }} />
      <span className="ev-dot ev-node-days" style={{ color: soon ? 'rgba(234,251,255,.6)' : '#FFF1CF' }}>{label}</span>
    </>
  );
  return soon ? (
    <div className="ev-node" role="img" aria-label={aria} style={{ left: x, top: y }}>
      {body}
    </div>
  ) : (
    <button type="button" className="ev-node nd" aria-label={aria} style={{ left: x, top: y }} onClick={onOpen}>
      {body}
    </button>
  );
}

/** 9×9 ドットの星（クリスマスのノード）*/
function XmasStar({ size, dim }: { size: number; dim?: boolean }) {
  return (
    <svg viewBox="0 0 9 9" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', position: 'relative', filter: dim ? undefined : 'drop-shadow(0 0 8px rgba(255,236,170,.9))', opacity: dim ? 0.45 : 1 }}>
      <path fill={dim ? '#C4DDEC' : '#FFD86B'} d="M4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM3 2h3v5H3zM2 3h5v3H2z" />
      {!dim && <path fill="#FFF0B0" d="M1 1h1v1H1zM7 1h1v1H7zM1 7h1v1H1zM7 7h1v1H7z" />}
      {!dim && <path fill="#FFFFFF" d="M4 3h1v3H4zM3 4h3v1H3z" />}
    </svg>
  );
}

/**
 * クリスマスのノード（ボード T01・72×72）: 予告 = 灰色の星と開始日（押すと遊び方）/ 開催中 = 金の縁と光の筋（今日まだのとき右上に赤い「!」）/
 * 終了（12/24 0:00〜12/25）= 頂上の星の絵。下にロゴ「LET THERE BE / LIGHT」と「あと n 日」
 */
function XmasNode({ state, st, subject, x, y, onOpen }: Props & { st: EventNodeState }) {
  const now = useEvNow();
  const ev = state.event!;
  const soon = st === 'soon';
  const done = st === 'done';
  const label = soon ? `${evMd(ev.startAt)} から` : done ? '完成' : evLeftText(ev.endAt, now);
  // 金のおすそわけで選んだ科目のツリーなら、解き始めるまで左上に金のしるし（ボード G01 の 3・12-12）
  const goldPass = !soon && !done && !!subject && state.xmas?.goldPass === subject;
  const aria = soon ? `LET THERE BE LIGHT（${evMd(ev.startAt)} から）の遊び方を開く` : `LET THERE BE LIGHT（${done ? '完成したツリー' : `${st === 'todo' ? '今日まだ挑戦していません・' : ''}${goldPass ? '金のおすそわけ: 次の 1 回は 80% 以上で金・' : ''}${evLeftText(ev.endAt, now)}`}）を開く`;
  const rays = 'repeating-conic-gradient(from 0deg,rgba(255,226,140,.25) 0deg 10deg,rgba(255,226,140,0) 10deg 30deg)';
  // A07-8: 押すとへこんで戻り（0.3 秒）、ツリーの「ピッ」→ 開く。続けて押しても 1 回だけ
  const [press, setPress] = useState(0);
  const opening = useRef(false);
  const tap = () => {
    if (opening.current) return;
    xmasSfx(nodeTap);
    if (reducedMotion()) return onOpen();
    opening.current = true;
    setPress((n) => n + 1);
    window.setTimeout(() => {
      opening.current = false;
      onOpen();
    }, 300);
  };
  return (
    <button type="button" className="ev-node nd is-xmas" aria-label={aria} style={{ left: x, top: y }} onClick={tap}>
      <span key={press} className={`ev-xm-node${press ? ' is-press' : ''}`} style={{ background: soon ? 'rgba(234,246,255,.35)' : done ? '#FFF3C4' : '#FFD86B', filter: soon ? undefined : 'drop-shadow(0 0 8px rgba(255,216,107,.45))' }}>
        <span className="ev-xm-face" style={{ background: done ? '#12305A' : '#0B1D3A' }}>
          {!soon && <span className="ev-xm-rays" aria-hidden="true" style={{ background: done ? 'repeating-conic-gradient(from 0deg,rgba(255,236,170,.4) 0deg 10deg,rgba(255,236,170,0) 10deg 30deg)' : rays }} />}
          {done ? (
            <img src="/tree/brand/ev/xmas/topper_star.png" alt="" style={{ position: 'relative', width: 37, height: 39, imageRendering: 'pixelated', filter: 'drop-shadow(0 0 6px rgba(255,236,170,.95))' }} />
          ) : (
            <XmasStar size={soon ? 30 : 40} dim={soon} />
          )}
          {soon && <span className="ev-arc" style={{ position: 'absolute', bottom: 6, fontSize: 6, color: '#EAF6FF' }}>{evMd(ev.startAt)}</span>}
          {goldPass && (
            <span className="ev-xm-gold" aria-hidden="true">
              <svg viewBox="0 0 3 4" width="12" height="16" shapeRendering="crispEdges" style={{ display: 'block', filter: 'drop-shadow(0 0 4px rgba(255,216,107,.9))' }}>
                <path fill="#96A0AA" d="M1 0h1v1H1z" />
                <path fill="#FFD86B" d="M0 1h3v3H0z" />
                <path fill="#FFFFFF" fillOpacity=".75" d="M0 1h1v1H0z" />
                <path fill="#B07A1E" d="M2 3h1v1H2z" />
              </svg>
            </span>
          )}
          {st === 'todo' && (
            <span className="ev-xm-bang" aria-hidden="true">
              <span className="ev-arc">!</span>
            </span>
          )}
        </span>
      </span>
      {/* ノード名はロゴ（XmasLogo と同じ見た目・別チャンクを本体に入れないよう文字だけここに書く・12-04 先生）*/}
      <span role="img" aria-label="LET THERE BE LIGHT" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, marginTop: 4, opacity: soon ? 0.6 : 1 }}>
        <span className="ev-arc" style={{ fontSize: 5, lineHeight: 1, letterSpacing: '.12em', marginRight: '-.12em', color: '#FFF3C4', textShadow: '1px 1px 0 #02101E', whiteSpace: 'nowrap' }}>LET THERE BE</span>
        <span
          className="ev-arc"
          style={{ fontSize: 12, lineHeight: 1, color: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text', backgroundImage: 'linear-gradient(180deg,#fff 0%,#fff 40%,#fff3c4 52%,#ffd86b 52%,#ffe9a0 74%,#fff 100%)', filter: 'drop-shadow(0 0 6px rgba(255,226,140,.6)) drop-shadow(1px 1px 0 #02101e)' }}
        >
          LIGHT
        </span>
      </span>
      <span className="ev-dot ev-node-days" style={{ color: soon ? 'rgba(234,251,255,.6)' : '#FFF3C4' }}>{label}</span>
    </button>
  );
}

/**
 * お正月のノード（ボード T01b の小さな版: 太陽・水平線・RULE THE WAVES）。
 * shortcut: T01b の作り込み（六角の海・海を制す・状態ごとの札）は束 I（12/26 0:00 の切り替え）で入れる。いまは先生用の入口
 */
function NewyearNode({ x, y, onOpen }: { x: number; y: number; onOpen: () => void }) {
  return (
    <button type="button" className="ev-node nd is-newyear" aria-label="RULE THE WAVES を開く" style={{ left: x, top: y }} onClick={onOpen}>
      <span style={{ display: 'block', width: 72, height: 72, boxSizing: 'border-box', padding: 2, background: '#00E5FF', boxShadow: '0 0 14px rgba(0,229,255,.55)' }}>
        <span style={{ position: 'relative', display: 'block', width: '100%', height: '100%', overflow: 'hidden', background: 'linear-gradient(180deg,#0A1636 0%,#050B1C 55%,#02050E 100%)' }}>
          <span aria-hidden="true" style={{ position: 'absolute', left: 17, top: 12, width: 34, height: 34, borderRadius: '50%', background: '#E8323C', boxShadow: '0 0 12px rgba(255,138,60,.5)' }} />
          <span aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: 36, bottom: 0, background: 'linear-gradient(180deg,#0B2A5A,#02050E)', borderTop: '1px solid #00E5FF' }} />
        </span>
      </span>
      <span role="img" aria-label="RULE THE WAVES" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, marginTop: 4 }}>
        <span className="ev-arc" style={{ fontSize: 5, lineHeight: 1, letterSpacing: '.6em', marginRight: '-.6em', color: '#FFF3C4', whiteSpace: 'nowrap' }}>RULE THE</span>
        <span className="ev-arc" style={{ fontSize: 12, lineHeight: 1, color: '#E8EEFF', textShadow: '0 0 6px rgba(0,229,255,.6)' }}>WAVES</span>
      </span>
    </button>
  );
}
