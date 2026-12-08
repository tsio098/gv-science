/**
 * クリスマス — 謎（vault 実装手順_クリスマス §5・ボード P01 箱と錠前・P03 自分の文字・P04 最後の扉・A04・A07）。
 *   謎 2 箱と錠前: 5 つの鍵穴（箱の順）・金の数 n/need・UNLOCK の錠前に鍵のことば（英語 1 語・1 日 3 回）→ POST /tree/xmas/lock。
 *     開いた鍵穴には頭の 1 文字が残る（L I G H T）。5 つ開くと箱が開き、謎 1 のヒント（だれでも箱を押せば読める）
 *   謎 3 自分の文字: 1 回挑戦したら「n 文字目」と仲間の色（系統の名前は出さない）。金を取った科目の鍵のなぞかけもパネルから
 *   最後の扉: 鐘と箱の両方が解かれたときだけ。3 つの欄（鐘・箱・色）・1 日 3 回 → POST /tree/xmas/door。開いたらボス（B01）へ
 * 答えはクライアントに来ない（Proxy の xmas_config だけ）。どの欄が違うかは出さない
 */
import { useContext, useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import type { TrophyGet, XmasLock, XmasState } from '../../../../lib/treeApi';
import { TreeApiError, XMAS_SUBJECTS, tryXmasDoor, tryXmasLock } from '../../../../lib/treeApi';
import { trophyToast } from '../../trophy/toastItems';
import { PALETTE } from './sceneData';
import { XMAS_ASSET, XMAS_SUBJECT_JA, Phrases, XmasGlowCtx, xmasColor } from './XmasParts';
import type { XmasEntry, XmasSubProps } from './xmasTypes';
import { xmasSfx } from './xmasSfx';
import * as SEQ from './xmasSeqData';
import '../../../../styles/tree-xmas.css';
import '../../../../styles/tree-xmas-puzzles.css';
import '../../../../styles/tree-xmas-puzzles-fx.css';

const SHORT: Record<string, string> = { chemistry: '化学', biology: '生物', 'chemistry-basic': '化基', 'biology-basic': '生基', 'earth-basic': '地基' };
const ERR: Record<string, string> = {
  NO_TRIES: '今日はもう入れられません。また明日。',
  EVENT_CLOSED: 'イベントの期間が終わりました。',
  NOT_READY: 'まだ準備中です。少し待ってから入れてください。',
};
const LETTER_SEEN_KEY = 'gvTree.xmasLetterSeen';
/** 箱を開けた本人はツリー側の「全員の画面で 1 回」の箱の演出を出さない（ツリーの担当との約束）*/
const BOX_SEEN_KEY = 'gvTree.xmasBoxSeen';
const SUB_EN: Record<string, string> = { chemistry: 'CHEMISTRY', biology: 'BIOLOGY', 'chemistry-basic': 'CHEMISTRY BASIC', 'biology-basic': 'BIOLOGY BASIC', 'earth-basic': 'EARTH BASIC' };
/** ボードの見本の乱数（A04・P04 の renderVals と同じ式）*/
const seed = (i: number) => {
  const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return v - Math.floor(v);
};
const px = (n: number) => `${n}px`;
/** A04 1 のきらめき・2 の光の泡・P04 1 の泡と砂・3 の吸い込まれる泡（renderVals のまま）*/
const L_SPARK = [[118, 230, '1.1s'], [212, 230, '1.2s'], [165, 186, '1.15s'], [165, 330, '1.25s']] as const;
const B_BUB = Array.from({ length: 10 }, (_, i) => ({ x: 110 + Math.floor(seed(i + 200) * 200), y: 220 + Math.floor(seed(i + 220) * 60), s: i % 3 ? 5 : 8, dl: `${(1.25 + seed(i + 240) * 1.2).toFixed(2)}s` }));
const A_DUST = Array.from({ length: 8 }, (_, i) => ({ x: 210 + Math.floor(seed(i + 5) * 120), y: 380 + Math.floor(seed(i + 9) * 20), s: i % 3 ? 4 : 7, dl: `${(seed(i + 13) * 0.8).toFixed(2)}s` }));
const O_IN = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return { x: 72 + Math.cos(a) * 110, y: 110 + Math.sin(a) * 110, dx: px(-Math.cos(a) * 100), dy: px(-Math.sin(a) * 100), s: i % 2 ? 4 : 6, dl: `${(1.7 + i * 0.08).toFixed(2)}s` };
});
const RAYS_MASK = (r: number): CSSProperties => ({ WebkitMaskImage: `radial-gradient(circle,#000 0,rgba(0,0,0,0) ${r}%)`, maskImage: `radial-gradient(circle,#000 0,rgba(0,0,0,0) ${r}%)` });
const errText = (e: unknown) => ERR[e instanceof TreeApiError ? e.code : ''] ?? '送れませんでした。通信状況を確かめて、もう一度入れてください。';

function Close({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="xp-close xm-px2" aria-label="閉じる" onClick={onClick}>
      <svg viewBox="0 0 7 7" width="12" height="12" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="#EAF6FF" d="M0 0h1v1H0zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM4 4h1v1H4zM5 5h1v1H5zM6 6h1v1H6zM6 0h1v1H6zM5 1h1v1H5zM4 2h1v1H4zM2 4h1v1H2zM1 5h1v1H1zM0 6h1v1H0z" />
      </svg>
    </button>
  );
}

/* ── パネルの入口（E01 の下のボックス）── */
export const puzzleEntry: XmasEntry = ({ state, open }) => <PuzzleEntry state={state} open={open} />;

function PuzzleEntry({ state, open }: { state: XmasState; open: (s: 'door') => void }) {
  const me = state.me;
  const riddles = Object.entries(me?.riddles ?? {});
  const ph = state.event?.phase;
  if (!me && !state.door?.visible) return null;
  return (
    <>
      {me && ph !== 'soon' && (me.letter ? <LetterRow state={state} /> : <NoLetterRow />)}
      {riddles.map(([s, text]) => (
        <div key={s} className="xm-row" style={{ alignItems: 'flex-start', gap: 10 }}>
          <svg viewBox="0 0 7 4" width="28" height="16" shapeRendering="crispEdges" aria-hidden="true" style={{ flex: 'none', marginTop: 2 }}>
            <path fill="#FFD86B" d="M0 0h3v1H0zM0 1h1v2H0zM2 1h1v2H2zM0 3h3v1H0zM3 1h4v1H3zM5 2h1v1H5zM6 2h1v2H6z" />
          </svg>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
            <span className="xm-arc" style={{ fontSize: 7, color: '#FFD86B' }}>
              KEY · {XMAS_SUBJECT_JA[s] ?? s}
            </span>
            <span className="xm-dot" style={{ fontSize: 13, lineHeight: 1.5 }}>
              {text}
            </span>
          </span>
        </div>
      ))}
      {state.door?.visible && (
        <button type="button" className="xm-btn2 xm-px2" onClick={() => open('door')} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="xm-arc" style={{ fontSize: 7, color: state.door.opened ? '#9FE6F2' : '#FFD86B' }}>
            THE LAST DOOR
          </span>
          <span className="xm-dot" style={{ fontSize: 13 }}>
            最後の扉
          </span>
          <span className="xm-arc" style={{ marginLeft: 'auto', fontSize: 8 }}>
            ▶
          </span>
        </button>
      )}
    </>
  );
}

/** 自分の文字（P03・1 回挑戦したあと）。仲間の色 = 同じ系統の 10 色（系統の名前は出さない）*/
function LetterRow({ state }: { state: XmasState }) {
  const me = state.me!;
  const l = me.letter!;
  const c = xmasColor(me.color);
  const sw = PALETTE.slice(me.group * 10, me.group * 10 + 10);
  const { glow, setGlow } = useContext(XmasGlowCtx);
  const on = glow === 'group';
  // 札が裏返る（A07 4）: 文字が見えてから最初にこの行を見たとき 1 回
  const [flip] = useState(() => {
    try {
      return localStorage.getItem(LETTER_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (!flip) return;
    try {
      localStorage.setItem(LETTER_SEEN_KEY, '1');
    } catch {
      /* 覚えられない端末は出さない（読めないときは flip=false）*/
    }
    xmasSfx(SEQ.letterFlip, 0);
  }, [flip]);
  return (
    <div className="xm-row" style={{ gap: 12 }}>
      <span className="xpf-card">
        <span className={`xp-letter xm-px2${flip ? ' xpf-flipin' : ''}`} style={{ background: c, display: 'block' }}>
          <span className="xm-px2">
            <span className="xm-arc" style={{ fontSize: 28, lineHeight: 1, color: '#FFFFFF', textShadow: `2px 2px 0 ${c}` }}>
              {l.char ?? '?'}
            </span>
          </span>
        </span>
        {flip && (
          <span className="xpf-q xm-px2" aria-hidden="true">
            <span className="xm-arc" style={{ fontSize: 18, color: '#6F93AB' }}>
              ?
            </span>
          </span>
        )}
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
        <span className={`xm-arc${flip ? ' xpf-in' : ''}`} style={{ fontSize: 7, color: c }}>
          LETTER · {l.pos} / {l.of}
        </span>
        <span className="xm-dot" style={{ fontSize: 14, lineHeight: 1.4 }}>
          <Phrases text={`あなたの文字は|${l.of} 文字のうち|${l.pos} 文字目`} />
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span className="xm-dot" style={{ fontSize: 12, color: '#C4DDEC', marginRight: 4 }}>
            仲間の色
          </span>
          {sw.map((s) => (
            <span key={s} aria-hidden="true" style={{ width: 8, height: 10, background: s, boxShadow: on ? `0 0 6px 1px ${s}` : undefined }} />
          ))}
        </span>
        {/* 仲間の色を光らせる（P03・ボード A07）: ツリーの同じ系統 10 色の灯りに白い縁・ほかを薄く */}
        <button type="button" className={`xm-btn2 xm-px2${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => setGlow(on ? null : 'group')} style={{ alignSelf: 'flex-start' }}>
          <span className="xm-dot" style={{ fontSize: 12 }}>
            {on ? '元に戻す' : '仲間の色を光らせる'}
          </span>
        </button>
      </span>
    </div>
  );
}
function NoLetterRow() {
  return (
    <div className="xm-row" style={{ gap: 12 }}>
      <span className="xm-px2" style={{ width: 64, height: 64, flex: 'none', background: 'rgba(234,246,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span className="xm-arc" style={{ fontSize: 18, color: '#6F93AB' }}>
          ?
        </span>
      </span>
      <span className="xm-dot" style={{ fontSize: 13, lineHeight: 1.6, color: '#C4DDEC' }}>
        <Phrases text="マーク演習に 1 回挑戦すると、|あなたの文字が見える" />
      </span>
    </div>
  );
}

/* ── 謎 2 箱と錠前（P01・A04）── */
// box_ledge@4x.png（表示 258×194）の 5 つの錠前の中心
const LOCK_XY = [[131.5, 153], [157.5, 153], [180.5, 150], [207, 141], [235, 126]];
export function XmasBoxScreen({ state, reload, onClose }: XmasSubProps) {
  const [locks, setLocks] = useState<XmasLock[]>(state.locks ?? []);
  const [box, setBox] = useState(state.box ?? { open: false, hint: null });
  const [left, setLeft] = useState(state.me?.lockTriesLeft ?? 3);
  const unlockable = locks.filter((l) => l.state === 'unlock');
  const [sel, setSel] = useState<string | null>(unlockable[0]?.subject ?? null);
  const [word, setWord] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [wrong, setWrong] = useState(0);
  const [justOpened, setJustOpened] = useState<string | null>(null);
  const [boxJust, setBoxJust] = useState(false);
  useEffect(() => {
    setLocks(state.locks ?? []);
    setBox(state.box ?? { open: false, hint: null });
    setLeft(state.me?.lockTriesLeft ?? 3);
  }, [state]);
  const cur = locks.find((l) => l.subject === sel && l.state === 'unlock') ?? null;
  const open = state.event?.phase === 'open';
  // 正解の動き: 'ok'（A07 1・入力欄が金に光り錠前がガタガタ）→ 'lock'（A04 1）→ 'box'（A04 2・5 つ目のときだけ）
  const [fx, setFx] = useState<null | 'ok' | 'lock' | 'box'>(null);
  const [fxSub, setFxSub] = useState('');
  const timers = useRef<number[]>([]);
  const boxPending = useRef(false);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const after = (ms: number, f: () => void) => void timers.current.push(window.setTimeout(f, ms));
  const clearFx = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const showBox = () => {
    clearFx();
    boxPending.current = false;
    setFx('box');
    xmasSfx(SEQ.boxOpen, 0);
    after(5000, () => setFx(null));
  };
  // 大写しを押すと先へ（錠前のあとに箱が残っていれば箱へ）
  const skipFx = () => {
    if (fx === 'lock' && boxPending.current) return showBox();
    clearFx();
    setFx(null);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!cur || busy || fx || !word.trim()) return;
    setBusy(true);
    setMsg(null);
    try {
      const r = await tryXmasLock(cur.subject, word);
      setLeft(r.triesLeft);
      if (!r.correct) {
        setWrong((n) => n + 1);
        xmasSfx(SEQ.keyNg, 0);
        setMsg(r.triesLeft > 0 ? null : ERR.NO_TRIES!);
        return;
      }
      xmasSfx(SEQ.keyOk, 0);
      setFx('ok');
      setFxSub(cur.subject);
      const boxNow = !!r.box?.open;
      if (boxNow) {
        boxPending.current = true;
        try {
          localStorage.setItem(BOX_SEEN_KEY, '1');
        } catch {
          /* 覚えられない端末はツリーでもう 1 回出る */
        }
      }
      // 錠前がガタガタし終わる 1 秒後に開いた形へ（それまでは入力欄と行をそのまま見せる）
      after(1000, () => {
        setWord('');
        if (r.lock) {
          setJustOpened(r.lock.subject);
          setLocks((ls) => ls.map((l) => (l.subject === r.lock!.subject ? r.lock! : l)));
        }
        if (boxNow) {
          setBox({ open: true, hint: r.box!.hint ?? null });
          setBoxJust(true);
        }
        setSel(locks.find((l) => l.state === 'unlock' && l.subject !== cur.subject)?.subject ?? null);
        setFx('lock');
        xmasSfx(SEQ.lockOpen, 0);
        void reload();
        // きらめき（1.1s から 0.4s×5）が終わるまで
        after(3200, () => (boxPending.current ? showBox() : setFx(null)));
      });
    } catch (err) {
      if (err instanceof TreeApiError && (err.code === 'ALREADY_OPEN' || err.code === 'LOCKED')) void reload();
      if (err instanceof TreeApiError && err.code === 'NO_TRIES') setLeft(0);
      setMsg(errText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="xm-root" role="dialog" aria-label="根元のプレゼントの箱">
      <img className="xp-bg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      <div className="xp-dim" aria-hidden="true" />
      <div className="xm-box xp-sheet">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="xm-arc" style={{ fontSize: 8, color: '#FFD86B' }}>
            {box.open ? '5 LOCKS · OPEN' : '5 LOCKS'}
          </span>
          <Close onClick={onClose} />
        </div>
        <div style={{ height: box.open ? 210 : 200, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          {fx === 'ok' ? (
            <span className="xpf-rattle" style={{ position: 'relative', width: 78, height: 120 }}>
              <img className="xm-pix" src={`${XMAS_ASSET}lock_ledge_closed@4x.png`} alt="錠前" style={{ width: 78, height: 120 }} />
            </span>
          ) : box.open ? (
            <img className={`xm-pix${boxJust ? ' xp-rise' : ''}`} src={`${XMAS_ASSET}box_ledge_open@4x.png`} alt="開いた箱" style={{ width: 280, height: 194, filter: 'drop-shadow(0 0 20px rgba(255,236,170,.45))' }} />
          ) : (
            <span style={{ position: 'relative', display: 'block', width: 258, height: 194 }}>
              <img className="xm-pix" src={`${XMAS_ASSET}box_ledge@4x.png`} alt="5 つの錠前が付いた箱" style={{ width: 258, height: 194, display: 'block' }} />
              {/* 開いた錠前は箱の絵の上でも金に光らせる（左から XMAS_SUBJECTS の順＝LIGHT・12-09 先生）*/}
              {XMAS_SUBJECTS.map((s, i) =>
                locks.find((l) => l.subject === s)?.state === 'open' ? <span key={s} className="xp-lockglow" style={{ left: LOCK_XY[i][0], top: LOCK_XY[i][1] }} /> : null,
              )}
            </span>
          )}
        </div>

        {box.open ? (
          <>
            <div role="list" aria-label="5 つの鍵穴に残った文字" style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              {XMAS_SUBJECTS.map((s) => {
                const l = locks.find((x) => x.subject === s);
                return (
                  <span key={s} role="listitem" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <span className="xp-key xm-px2 xm-arc">{l?.letter ?? ''}</span>
                    <span className="xm-dot" style={{ fontSize: 10, color: '#9FC3DA' }}>
                      {SHORT[s]}
                    </span>
                  </span>
                );
              })}
            </div>
            {box.hint && (
              <div className={`xp-gold xm-px2${boxJust ? ' xp-rise' : ''}`} style={{ marginTop: 'auto' }}>
                <div className="xm-px2" style={{ gap: 10 }}>
                  <span className="xm-arc" style={{ fontSize: 8, color: '#FFD86B' }}>
                    HINT · 謎 1
                  </span>
                  <span className="xm-dot" style={{ fontSize: 17, lineHeight: 1.7 }}>
                    <Phrases text={box.hint.replace(/、/g, '、|').replace(/。/g, '。|').replace(/\|$/, '')} />
                  </span>
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {XMAS_SUBJECTS.map((s) => {
                const l = locks.find((x) => x.subject === s);
                if (!l) return null;
                const un = l.state === 'unlock';
                const op = l.state === 'open';
                const fg = un || op ? '#FFD86B' : '#C4DDEC'; // 開いた後も金に光らせる（12-09 先生）
                const label = un ? 'UNLOCK' : op ? 'OPEN' : `あと ${Math.max(0, l.need - l.golds)}`;
                const row = (
                  <>
                    <span className="xm-dot" style={{ width: 68, fontSize: 13, color: fg }}>
                      {XMAS_SUBJECT_JA[s]}
                    </span>
                    <span style={{ display: 'flex', gap: 4 }}>
                      {Array.from({ length: l.need }, (_, i) => (
                        <svg key={i} viewBox="0 0 3 4" className="xp-pip" shapeRendering="crispEdges" aria-hidden="true">
                          <path fill="#96A0AA" d="M1 0h1v1H1z" />
                          <path fill={i < l.golds ? '#FFD86B' : 'rgba(234,246,255,.18)'} d="M0 1h3v3H0z" />
                        </svg>
                      ))}
                    </span>
                    <span className="xm-arc" style={{ marginLeft: 'auto', fontSize: 8, color: fg }}>
                      {label}
                    </span>
                    {op && l.letter && <span className={`xp-ch xm-px2 xm-arc${justOpened === s ? ' xp-pop' : ''}`}>{l.letter}</span>}
                  </>
                );
                const bg = un ? (sel === s ? 'rgba(255,216,107,.32)' : 'rgba(255,216,107,.22)') : op ? 'rgba(255,216,107,.22)' : 'rgba(234,246,255,.05)';
                return un && open ? (
                  <button key={s} type="button" className="xp-lk xm-px2" aria-pressed={sel === s} onClick={() => setSel(s)} style={{ background: bg, boxShadow: sel === s ? 'inset 0 0 0 2px #FFD86B' : undefined }}>
                    {row}
                  </button>
                ) : (
                  <div key={s} className="xp-lk xm-px2" style={{ background: bg }}>
                    {row}
                  </div>
                );
              })}
            </div>
            {cur && open && (
              <form className="xp-gold xm-px2" style={{ marginTop: 'auto' }} onSubmit={submit}>
                <div className="xm-px2">
                  <span className="xm-dot" style={{ fontSize: 14, color: '#FFF0B0' }}>
                    {XMAS_SUBJECT_JA[cur.subject]}の錠前 · 鍵のことば（英語 1 語）
                  </span>
                  <div key={wrong} className={fx === 'ok' ? 'xpf-flashG' : wrong ? 'xp-shake' : undefined} style={{ display: 'flex', gap: 8 }}>
                    <label htmlFor="xp-lockword" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
                      鍵のことば
                    </label>
                    <span className="xm-px2" style={{ flex: 1, minWidth: 0, padding: 2, background: wrong ? '#FF5A6E' : '#B07A1E' }}>
                      <input
                        id="xp-lockword"
                        className="xp-in xm-px2"
                        type="text"
                        placeholder="ENGLISH"
                        autoComplete="off"
                        autoCapitalize="characters"
                        autoCorrect="off"
                        spellCheck={false}
                        maxLength={30}
                        value={word}
                        disabled={busy || !!fx || left <= 0}
                        onChange={(e) => setWord(e.target.value)}
                      />
                    </span>
                    <span style={{ flex: 'none', filter: 'drop-shadow(3px 3px 0 #7A4A00)' }}>
                      <button type="submit" className="xp-btn xm-px2 xm-dot" disabled={busy || !!fx || left <= 0 || !word.trim()}>
                        開ける
                      </button>
                    </span>
                  </div>
                  <span className="xm-dot" style={{ fontSize: 12, color: '#C4B98E' }}>
                    今日あと{' '}
                    <span className="xm-arc" style={{ fontSize: 10, color: left > 0 ? '#FFD86B' : '#FF8A98' }}>
                      {left}
                    </span>{' '}
                    回
                  </span>
                </div>
              </form>
            )}
          </>
        )}
        {msg && (
          <p className="xm-msg xm-dot" role="status" style={{ margin: 0 }}>
            {msg}
          </p>
        )}
      </div>
      {(fx === 'lock' || fx === 'box') && (
        <div className="xp-sheet xpf-ov" role="status" aria-label={fx === 'box' ? '箱が開いた' : '錠前が開いた'} onClick={skipFx}>
          {fx === 'lock' ? <LockFx sub={fxSub} /> : <BoxFx hint={box.hint} />}
        </div>
      )}
    </div>
  );
}

/** A04 1 LOCK: 鍵穴に光がたまる → ガタガタ → カチッと白く光って掛け金が跳ね上がる → 光の輪と筋・きらめき（鍵穴は光ったまま）*/
function LockFx({ sub }: { sub: string }) {
  return (
    <div className="xpf-frame xm-px" style={{ maxWidth: 330 }}>
      <div className="xpf-stage xm-px" style={{ background: 'radial-gradient(circle at 50% 55%,#0F3560 0,#040B1A 70%)' }}>
        <div className="xpf-co" style={{ width: 330, marginLeft: -165 }}>
          <span className="xpf-ab xpf-l-rays" style={{ left: -15, top: 40, width: 360, height: 360, background: 'repeating-conic-gradient(from 6deg,rgba(255,236,170,.32) 0deg 7deg,rgba(255,236,170,0) 7deg 24deg)', ...RAYS_MASK(62) }} />
          <span className="xpf-ab xpf-l-glow" style={{ left: 105, top: 205, width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,240,160,.85) 0,rgba(255,216,107,.3) 35%,rgba(255,216,107,0) 66%)' }} />
          <span className="xpf-ab xpf-l-rat" style={{ left: 87, top: 96, width: 156, height: 264 }}>
            <img className="xm-pix xpf-l-closed" src={`${XMAS_ASSET}lock_ledge_closed@4x.png`} alt="" style={{ position: 'absolute', left: 0, bottom: 0, width: 156, height: 240 }} />
            <img className="xm-pix xpf-l-open" src={`${XMAS_ASSET}lock_ledge_opened@4x.png`} alt="開いた錠前" style={{ position: 'absolute', left: 0, bottom: 0, width: 156, height: 264 }} />
          </span>
          <span className="xpf-ab xpf-l-ring" style={{ left: 135, top: 235, width: 60, height: 60, borderRadius: '50%', boxShadow: '0 0 0 3px #FFF0A0,0 0 14px #FFF0A0' }} />
          {L_SPARK.map(([x, y, dl]) => (
            <span key={dl} className="xpf-ab xpf-l-spark" style={{ left: x, top: y, width: 6, height: 6, background: '#FFF5C8', boxShadow: '0 0 8px #FFD86B', animationDelay: dl }} />
          ))}
        </div>
        <span className="xpf-flash xpf-l-flash" />
        <span className="xm-arc" style={{ position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontSize: 9, color: '#FFD86B' }}>
          {SUB_EN[sub] ?? ''} · UNLOCKED
        </span>
      </div>
    </div>
  );
}

/** A04 2 BOX: 5 つ目の錠前が光る → 箱がガタガタ → 白く光ってふたが開き光の筋と泡 → 謎 1 のヒントの札が下から */
function BoxFx({ hint }: { hint: string | null }) {
  return (
    <div className="xpf-frame xm-px" style={{ maxWidth: 420 }}>
      <div className="xpf-stage xm-px" style={{ background: 'radial-gradient(circle at 50% 60%,#0F3560 0,#040B1A 70%)' }}>
        <div className="xpf-co" style={{ width: 420, marginLeft: -210 }}>
          <span className="xpf-ab xpf-b-rays" style={{ left: 40, top: 20, width: 340, height: 340, background: 'repeating-conic-gradient(from 0deg,rgba(255,236,170,.4) 0deg 8deg,rgba(255,236,170,0) 8deg 26deg)', ...RAYS_MASK(60) }} />
          <span className="xpf-ab xpf-b-shake" style={{ left: 66, top: 150, width: 280, height: 194 }}>
            <img className="xm-pix xpf-b-closed" src={`${XMAS_ASSET}box_ledge@4x.png`} alt="" style={{ position: 'absolute', left: 0, bottom: 0, width: 258, height: 194 }} />
            <img className="xm-pix xpf-b-open" src={`${XMAS_ASSET}box_ledge_open@4x.png`} alt="開いた箱" style={{ position: 'absolute', left: 0, bottom: 0, width: 280, height: 194 }} />
            <span className="xpf-ab xpf-b-glow5" style={{ left: 212, top: 104, width: 40, height: 40, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,240,160,.9) 0,rgba(255,216,107,0) 66%)' }} />
          </span>
          {B_BUB.map((u) => (
            <span key={u.dl + u.x} className="xpf-ab xpf-b-bub" style={{ left: u.x, top: u.y, width: u.s, height: u.s, boxSizing: 'border-box', border: '1px solid #D8FAFF', background: 'rgba(255,240,176,.3)', boxShadow: '0 0 8px rgba(255,236,170,.9)', animationDelay: u.dl }} />
          ))}
        </div>
        <span className="xpf-flash xpf-b-flash" />
        {hint && (
          <div className="xpf-b-hint xm-px2" style={{ position: 'absolute', left: 20, right: 20, bottom: 16, padding: 2, background: '#FFD86B' }}>
            <div className="xm-px2 xm-dot" style={{ padding: '10px 12px', background: 'rgba(3,10,28,.95)', fontSize: 13, lineHeight: 1.5, color: '#EAF6FF' }}>
              <span className="xm-arc" style={{ fontSize: 7, color: '#FFD86B' }}>
                HINT
              </span>
              <br />
              {hint}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── 最後の扉（P04・A07）── */
/** 最後の扉の絵（16×24 ドット・ANCHOR_TREE_logo/png_nb/xmas/door_last_paths.json・ボード P04 と同じ）*/
const DOOR: { frame: { f: string; d: string }[]; left: { f: string; d: string }[]; right: { f: string; d: string }[]; hole: string; light: string; outline: string } = {"frame":[{"f":"#2C4668","d":"M6 0h1v1H6zM7 0h1v1H7zM10 1h1v1H10zM11 1h1v1H11zM12 2h1v1H12zM13 2h1v1H13zM13 3h1v1H13zM14 4h1v1H14zM14 5h1v1H14zM15 5h1v1H15zM0 6h1v1H0zM0 7h1v1H0zM15 8h1v1H15zM15 9h1v1H15zM0 10h1v1H0zM0 11h1v1H0zM15 12h1v1H15zM15 13h1v1H15zM0 14h1v1H0zM0 15h1v1H0zM15 16h1v1H15zM15 17h1v1H15zM0 18h1v1H0zM0 19h1v1H0zM15 20h1v1H15zM15 21h1v1H15zM0 22h1v1H0zM0 23h1v1H0z"},{"f":"#3E5E82","d":"M8 0h1v1H8zM9 0h1v1H9zM4 1h1v1H4zM5 1h1v1H5zM2 2h1v1H2zM3 2h1v1H3zM2 3h1v1H2zM1 4h1v1H1zM0 5h1v1H0zM1 5h1v1H1zM15 6h1v1H15zM15 7h1v1H15zM0 8h1v1H0zM0 9h1v1H0zM15 10h1v1H15zM15 11h1v1H15zM0 12h1v1H0zM0 13h1v1H0zM15 14h1v1H15zM15 15h1v1H15zM0 16h1v1H0zM0 17h1v1H0zM15 18h1v1H15zM15 19h1v1H15zM0 20h1v1H0zM0 21h1v1H0zM15 22h1v1H15zM15 23h1v1H15z"},{"f":"#0E1A2E","d":"M6 1h1v1H6zM7 1h1v1H7zM8 1h1v1H8zM9 1h1v1H9zM4 2h1v1H4zM5 2h1v1H5zM10 2h1v1H10zM11 2h1v1H11zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM1 12h1v1H1zM14 12h1v1H14zM1 13h1v1H1zM14 13h1v1H14zM1 14h1v1H1zM14 14h1v1H14zM1 15h1v1H1zM14 15h1v1H14zM1 16h1v1H1zM14 16h1v1H14zM1 17h1v1H1zM14 17h1v1H14zM1 18h1v1H1zM14 18h1v1H14zM1 19h1v1H1zM14 19h1v1H14zM1 20h1v1H1zM14 20h1v1H14zM1 21h1v1H1zM14 21h1v1H14zM1 22h1v1H1zM14 22h1v1H14zM1 23h1v1H1zM14 23h1v1H14z"}],"left":[{"f":"#2B5A78","d":"M6 2h1v1H6zM7 2h1v1H7zM5 3h1v1H5zM6 3h1v1H6zM7 3h1v1H7zM3 4h1v1H3zM5 4h1v1H5zM6 4h1v1H6zM7 4h1v1H7zM3 5h1v1H3zM5 5h1v1H5zM6 5h1v1H6zM7 5h1v1H7zM2 6h1v1H2zM3 6h1v1H3zM5 6h1v1H5zM6 6h1v1H6zM7 6h1v1H7zM2 7h1v1H2zM3 7h1v1H3zM5 7h1v1H5zM6 7h1v1H6zM7 7h1v1H7zM2 8h1v1H2zM3 8h1v1H3zM5 8h1v1H5zM6 8h1v1H6zM7 8h1v1H7zM2 9h1v1H2zM3 9h1v1H3zM5 9h1v1H5zM6 9h1v1H6zM7 9h1v1H7zM2 11h1v1H2zM3 11h1v1H3zM5 11h1v1H5zM6 11h1v1H6zM7 11h1v1H7zM2 12h1v1H2zM3 12h1v1H3zM5 12h1v1H5zM6 12h1v1H6zM2 13h1v1H2zM3 13h1v1H3zM5 13h1v1H5zM2 14h1v1H2zM3 14h1v1H3zM5 14h1v1H5zM6 14h1v1H6zM2 15h1v1H2zM3 15h1v1H3zM5 15h1v1H5zM6 15h1v1H6zM2 16h1v1H2zM3 16h1v1H3zM5 16h1v1H5zM2 17h1v1H2zM3 17h1v1H3zM5 17h1v1H5zM6 17h1v1H6zM7 17h1v1H7zM2 19h1v1H2zM3 19h1v1H3zM5 19h1v1H5zM6 19h1v1H6zM7 19h1v1H7zM2 20h1v1H2zM3 20h1v1H3zM5 20h1v1H5zM6 20h1v1H6zM7 20h1v1H7zM2 21h1v1H2zM3 21h1v1H3zM5 21h1v1H5zM6 21h1v1H6zM7 21h1v1H7zM2 22h1v1H2zM3 22h1v1H3zM5 22h1v1H5zM6 22h1v1H6zM7 22h1v1H7zM2 23h1v1H2zM3 23h1v1H3zM5 23h1v1H5zM6 23h1v1H6zM7 23h1v1H7z"},{"f":"#1D4460","d":"M4 3h1v1H4zM4 4h1v1H4zM4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4zM4 8h1v1H4zM4 9h1v1H4zM4 11h1v1H4zM4 12h1v1H4zM4 13h1v1H4zM4 14h1v1H4zM4 15h1v1H4zM4 16h1v1H4zM4 17h1v1H4zM4 19h1v1H4zM4 20h1v1H4zM4 21h1v1H4zM4 22h1v1H4zM4 23h1v1H4z"},{"f":"#14263E","d":"M2 10h1v1H2zM4 10h1v1H4zM5 10h1v1H5zM6 10h1v1H6zM7 10h1v1H7zM2 18h1v1H2zM4 18h1v1H4zM5 18h1v1H5zM6 18h1v1H6zM7 18h1v1H7z"},{"f":"#7E93A8","d":"M3 10h1v1H3zM3 18h1v1H3z"},{"f":"#E8C870","d":"M7 12h1v1H7zM6 13h1v1H6zM7 14h1v1H7zM7 15h1v1H7zM6 16h1v1H6zM7 16h1v1H7z"},{"f":"#9A6A20","d":"M7 13h1v1H7z"}],"right":[{"f":"#2B5A78","d":"M8 2h1v1H8zM9 2h1v1H9zM8 3h1v1H8zM9 3h1v1H9zM10 3h1v1H10zM8 4h1v1H8zM9 4h1v1H9zM10 4h1v1H10zM12 4h1v1H12zM8 5h1v1H8zM9 5h1v1H9zM10 5h1v1H10zM12 5h1v1H12zM8 6h1v1H8zM9 6h1v1H9zM10 6h1v1H10zM12 6h1v1H12zM13 6h1v1H13zM8 7h1v1H8zM9 7h1v1H9zM10 7h1v1H10zM12 7h1v1H12zM13 7h1v1H13zM8 8h1v1H8zM9 8h1v1H9zM10 8h1v1H10zM12 8h1v1H12zM13 8h1v1H13zM8 9h1v1H8zM9 9h1v1H9zM10 9h1v1H10zM12 9h1v1H12zM13 9h1v1H13zM8 11h1v1H8zM9 11h1v1H9zM10 11h1v1H10zM12 11h1v1H12zM13 11h1v1H13zM9 12h1v1H9zM10 12h1v1H10zM12 12h1v1H12zM13 12h1v1H13zM10 13h1v1H10zM12 13h1v1H12zM13 13h1v1H13zM9 14h1v1H9zM10 14h1v1H10zM12 14h1v1H12zM13 14h1v1H13zM9 15h1v1H9zM10 15h1v1H10zM12 15h1v1H12zM13 15h1v1H13zM10 16h1v1H10zM12 16h1v1H12zM13 16h1v1H13zM8 17h1v1H8zM9 17h1v1H9zM10 17h1v1H10zM12 17h1v1H12zM13 17h1v1H13zM8 19h1v1H8zM9 19h1v1H9zM10 19h1v1H10zM12 19h1v1H12zM13 19h1v1H13zM8 20h1v1H8zM9 20h1v1H9zM10 20h1v1H10zM12 20h1v1H12zM13 20h1v1H13zM8 21h1v1H8zM9 21h1v1H9zM10 21h1v1H10zM12 21h1v1H12zM13 21h1v1H13zM8 22h1v1H8zM9 22h1v1H9zM10 22h1v1H10zM12 22h1v1H12zM13 22h1v1H13zM8 23h1v1H8zM9 23h1v1H9zM10 23h1v1H10zM12 23h1v1H12zM13 23h1v1H13z"},{"f":"#1D4460","d":"M11 3h1v1H11zM11 4h1v1H11zM11 5h1v1H11zM11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 11h1v1H11zM11 12h1v1H11zM11 13h1v1H11zM11 14h1v1H11zM11 15h1v1H11zM11 16h1v1H11zM11 17h1v1H11zM11 19h1v1H11zM11 20h1v1H11zM11 21h1v1H11zM11 22h1v1H11zM11 23h1v1H11z"},{"f":"#14263E","d":"M8 10h1v1H8zM9 10h1v1H9zM10 10h1v1H10zM11 10h1v1H11zM13 10h1v1H13zM8 18h1v1H8zM9 18h1v1H9zM10 18h1v1H10zM11 18h1v1H11zM13 18h1v1H13z"},{"f":"#7E93A8","d":"M12 10h1v1H12zM12 18h1v1H12z"},{"f":"#E8C870","d":"M8 12h1v1H8zM9 13h1v1H9zM8 16h1v1H8zM9 16h1v1H9z"},{"f":"#9A6A20","d":"M8 13h1v1H8zM8 14h1v1H8zM8 15h1v1H8z"}],"hole":"M6 2h1v1H6zM7 2h1v1H7zM8 2h1v1H8zM9 2h1v1H9zM4 3h1v1H4zM5 3h1v1H5zM6 3h1v1H6zM7 3h1v1H7zM8 3h1v1H8zM9 3h1v1H9zM10 3h1v1H10zM11 3h1v1H11zM3 4h1v1H3zM4 4h1v1H4zM5 4h1v1H5zM6 4h1v1H6zM7 4h1v1H7zM8 4h1v1H8zM9 4h1v1H9zM10 4h1v1H10zM11 4h1v1H11zM12 4h1v1H12zM3 5h1v1H3zM4 5h1v1H4zM5 5h1v1H5zM6 5h1v1H6zM7 5h1v1H7zM8 5h1v1H8zM9 5h1v1H9zM10 5h1v1H10zM11 5h1v1H11zM12 5h1v1H12zM2 6h1v1H2zM3 6h1v1H3zM4 6h1v1H4zM5 6h1v1H5zM6 6h1v1H6zM7 6h1v1H7zM8 6h1v1H8zM9 6h1v1H9zM10 6h1v1H10zM11 6h1v1H11zM12 6h1v1H12zM13 6h1v1H13zM2 7h1v1H2zM3 7h1v1H3zM4 7h1v1H4zM5 7h1v1H5zM6 7h1v1H6zM7 7h1v1H7zM8 7h1v1H8zM9 7h1v1H9zM10 7h1v1H10zM11 7h1v1H11zM12 7h1v1H12zM13 7h1v1H13zM2 8h1v1H2zM3 8h1v1H3zM4 8h1v1H4zM5 8h1v1H5zM6 8h1v1H6zM7 8h1v1H7zM8 8h1v1H8zM9 8h1v1H9zM10 8h1v1H10zM11 8h1v1H11zM12 8h1v1H12zM13 8h1v1H13zM2 9h1v1H2zM3 9h1v1H3zM4 9h1v1H4zM5 9h1v1H5zM6 9h1v1H6zM7 9h1v1H7zM8 9h1v1H8zM9 9h1v1H9zM10 9h1v1H10zM11 9h1v1H11zM12 9h1v1H12zM13 9h1v1H13zM2 10h1v1H2zM3 10h1v1H3zM4 10h1v1H4zM5 10h1v1H5zM6 10h1v1H6zM7 10h1v1H7zM8 10h1v1H8zM9 10h1v1H9zM10 10h1v1H10zM11 10h1v1H11zM12 10h1v1H12zM13 10h1v1H13zM2 11h1v1H2zM3 11h1v1H3zM4 11h1v1H4zM5 11h1v1H5zM6 11h1v1H6zM7 11h1v1H7zM8 11h1v1H8zM9 11h1v1H9zM10 11h1v1H10zM11 11h1v1H11zM12 11h1v1H12zM13 11h1v1H13zM2 12h1v1H2zM3 12h1v1H3zM4 12h1v1H4zM5 12h1v1H5zM6 12h1v1H6zM7 12h1v1H7zM8 12h1v1H8zM9 12h1v1H9zM10 12h1v1H10zM11 12h1v1H11zM12 12h1v1H12zM13 12h1v1H13zM2 13h1v1H2zM3 13h1v1H3zM4 13h1v1H4zM5 13h1v1H5zM6 13h1v1H6zM7 13h1v1H7zM8 13h1v1H8zM9 13h1v1H9zM10 13h1v1H10zM11 13h1v1H11zM12 13h1v1H12zM13 13h1v1H13zM2 14h1v1H2zM3 14h1v1H3zM4 14h1v1H4zM5 14h1v1H5zM6 14h1v1H6zM7 14h1v1H7zM8 14h1v1H8zM9 14h1v1H9zM10 14h1v1H10zM11 14h1v1H11zM12 14h1v1H12zM13 14h1v1H13zM2 15h1v1H2zM3 15h1v1H3zM4 15h1v1H4zM5 15h1v1H5zM6 15h1v1H6zM7 15h1v1H7zM8 15h1v1H8zM9 15h1v1H9zM10 15h1v1H10zM11 15h1v1H11zM12 15h1v1H12zM13 15h1v1H13zM2 16h1v1H2zM3 16h1v1H3zM4 16h1v1H4zM5 16h1v1H5zM6 16h1v1H6zM7 16h1v1H7zM8 16h1v1H8zM9 16h1v1H9zM10 16h1v1H10zM11 16h1v1H11zM12 16h1v1H12zM13 16h1v1H13zM2 17h1v1H2zM3 17h1v1H3zM4 17h1v1H4zM5 17h1v1H5zM6 17h1v1H6zM7 17h1v1H7zM8 17h1v1H8zM9 17h1v1H9zM10 17h1v1H10zM11 17h1v1H11zM12 17h1v1H12zM13 17h1v1H13zM2 18h1v1H2zM3 18h1v1H3zM4 18h1v1H4zM5 18h1v1H5zM6 18h1v1H6zM7 18h1v1H7zM8 18h1v1H8zM9 18h1v1H9zM10 18h1v1H10zM11 18h1v1H11zM12 18h1v1H12zM13 18h1v1H13zM2 19h1v1H2zM3 19h1v1H3zM4 19h1v1H4zM5 19h1v1H5zM6 19h1v1H6zM7 19h1v1H7zM8 19h1v1H8zM9 19h1v1H9zM10 19h1v1H10zM11 19h1v1H11zM12 19h1v1H12zM13 19h1v1H13zM2 20h1v1H2zM3 20h1v1H3zM4 20h1v1H4zM5 20h1v1H5zM6 20h1v1H6zM7 20h1v1H7zM8 20h1v1H8zM9 20h1v1H9zM10 20h1v1H10zM11 20h1v1H11zM12 20h1v1H12zM13 20h1v1H13zM2 21h1v1H2zM3 21h1v1H3zM4 21h1v1H4zM5 21h1v1H5zM6 21h1v1H6zM7 21h1v1H7zM8 21h1v1H8zM9 21h1v1H9zM10 21h1v1H10zM11 21h1v1H11zM12 21h1v1H12zM13 21h1v1H13zM2 22h1v1H2zM3 22h1v1H3zM4 22h1v1H4zM5 22h1v1H5zM6 22h1v1H6zM7 22h1v1H7zM8 22h1v1H8zM9 22h1v1H9zM10 22h1v1H10zM11 22h1v1H11zM12 22h1v1H12zM13 22h1v1H13zM2 23h1v1H2zM3 23h1v1H3zM4 23h1v1H4zM5 23h1v1H5zM6 23h1v1H6zM7 23h1v1H7zM8 23h1v1H8zM9 23h1v1H9zM10 23h1v1H10zM11 23h1v1H11zM12 23h1v1H12zM13 23h1v1H13z","light":"M2 6h1v1H2zM2 7h1v1H2zM2 8h1v1H2zM2 9h1v1H2zM2 10h1v1H2zM2 11h1v1H2zM2 12h1v1H2zM2 13h1v1H2zM2 14h1v1H2zM2 15h1v1H2zM2 16h1v1H2zM2 17h1v1H2zM2 18h1v1H2zM2 19h1v1H2zM2 20h1v1H2zM2 21h1v1H2zM2 22h1v1H2zM2 23h1v1H2zM3 4h1v1H3zM3 5h1v1H3zM4 3h1v1H4zM5 3h1v1H5zM6 2h1v1H6zM7 2h1v1H7zM7 3h1v1H7zM7 4h1v1H7zM7 5h1v1H7zM7 6h1v1H7zM7 7h1v1H7zM7 8h1v1H7zM7 9h1v1H7zM7 10h1v1H7zM7 11h1v1H7zM7 12h1v1H7zM7 13h1v1H7zM7 14h1v1H7zM7 15h1v1H7zM7 16h1v1H7zM7 17h1v1H7zM7 18h1v1H7zM7 19h1v1H7zM7 20h1v1H7zM7 21h1v1H7zM7 22h1v1H7zM7 23h1v1H7zM8 2h1v1H8zM8 3h1v1H8zM8 4h1v1H8zM8 5h1v1H8zM8 6h1v1H8zM8 7h1v1H8zM8 8h1v1H8zM8 9h1v1H8zM8 10h1v1H8zM8 11h1v1H8zM8 12h1v1H8zM8 13h1v1H8zM8 14h1v1H8zM8 15h1v1H8zM8 16h1v1H8zM8 17h1v1H8zM8 18h1v1H8zM8 19h1v1H8zM8 20h1v1H8zM8 21h1v1H8zM8 22h1v1H8zM8 23h1v1H8zM9 2h1v1H9zM10 3h1v1H10zM11 3h1v1H11zM12 4h1v1H12zM12 5h1v1H12zM13 6h1v1H13zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM13 11h1v1H13zM13 12h1v1H13zM13 13h1v1H13zM13 14h1v1H13zM13 15h1v1H13zM13 16h1v1H13zM13 17h1v1H13zM13 18h1v1H13zM13 19h1v1H13zM13 20h1v1H13zM13 21h1v1H13zM13 22h1v1H13zM13 23h1v1H13z","outline":"M0 5h1v1H0zM0 6h1v1H0zM0 7h1v1H0zM0 8h1v1H0zM0 9h1v1H0zM0 10h1v1H0zM0 11h1v1H0zM0 12h1v1H0zM0 13h1v1H0zM0 14h1v1H0zM0 15h1v1H0zM0 16h1v1H0zM0 17h1v1H0zM0 18h1v1H0zM0 19h1v1H0zM0 20h1v1H0zM0 21h1v1H0zM0 22h1v1H0zM0 23h1v1H0zM1 4h1v1H1zM1 23h1v1H1zM2 2h1v1H2zM2 3h1v1H2zM2 23h1v1H2zM3 2h1v1H3zM3 23h1v1H3zM4 1h1v1H4zM4 23h1v1H4zM5 1h1v1H5zM5 23h1v1H5zM6 0h1v1H6zM6 23h1v1H6zM7 0h1v1H7zM7 23h1v1H7zM8 0h1v1H8zM8 23h1v1H8zM9 0h1v1H9zM9 23h1v1H9zM10 1h1v1H10zM10 23h1v1H10zM11 1h1v1H11zM11 23h1v1H11zM12 2h1v1H12zM12 23h1v1H12zM13 2h1v1H13zM13 3h1v1H13zM13 23h1v1H13zM14 4h1v1H14zM14 23h1v1H14zM15 5h1v1H15zM15 6h1v1H15zM15 7h1v1H15zM15 8h1v1H15zM15 9h1v1H15zM15 10h1v1H15zM15 11h1v1H15zM15 12h1v1H15zM15 13h1v1H15zM15 14h1v1H15zM15 15h1v1H15zM15 16h1v1H15zM15 17h1v1H15zM15 18h1v1H15zM15 19h1v1H15zM15 20h1v1H15zM15 21h1v1H15zM15 22h1v1H15zM15 23h1v1H15z"};
const DOOR_SEEN_KEY = 'gvTree.xmasDoorSeen';
type DoorStage = 'appear' | 'word' | 'open';

/** 扉の絵（16×24 ドット）。ツリーの場面（右の崖の根元）に置くときも使える。opened = P04 の開いた形（奥は ABYSS の深い青・扉は左右へ 0.14 に畳む）*/
export function XmasDoorArt({ width = 96, glow = false, opened = false }: { width?: number; glow?: boolean; opened?: boolean }) {
  const gid = `xp-abyss${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 16 24" width={width} height={(width * 24) / 16} shapeRendering="crispEdges" role="img" aria-label={opened ? '開いた最後の扉' : '最後の扉'} style={{ display: 'block' }}>
      {opened ? (
        <>
          <defs>
            <radialGradient id={gid} cx=".5" cy=".55" r=".6">
              <stop offset="0" stopColor="#1B4E8A" />
              <stop offset=".55" stopColor="#061230" />
              <stop offset="1" stopColor="#01040C" />
            </radialGradient>
          </defs>
          <path fill={`url(#${gid})`} d={DOOR.hole} />
          <g transform="scale(.14 1)">{DOOR.left.map((p, i) => <path key={`l${i}`} fill={p.f} d={p.d} />)}</g>
          <g transform="translate(16 0) scale(.14 1) translate(-16 0)">{DOOR.right.map((p, i) => <path key={`r${i}`} fill={p.f} d={p.d} />)}</g>
          {DOOR.frame.map((p, i) => <path key={`f${i}`} fill={p.f} d={p.d} />)}
        </>
      ) : (
        <>
          {DOOR.frame.map((p, i) => <path key={`f${i}`} fill={p.f} d={p.d} />)}
          {DOOR.left.map((p, i) => <path key={`l${i}`} fill={p.f} d={p.d} />)}
          {DOOR.right.map((p, i) => <path key={`r${i}`} fill={p.f} d={p.d} />)}
          <path fill="#FFE9A0" fillOpacity={glow ? 0.55 : 0.35} d={DOOR.light} />
        </>
      )}
    </svg>
  );
}

/** 見出し（P04）。fx = 打ち出しの動き [見出し, 1 行目, 2 行目, 出典, 光の筋]。cls = ちらつきなど見出し全体へ */
const HEAD_A = ['xpf-a-head xpf-head-abs', 'xpf-t1', 'xpf-t2', 'xpf-tj', 'xpf-tsh'];
const HEAD_O = ['xpf-o-head', 'xpf-o1', 'xpf-o2', 'xpf-oj', 'xpf-osh'];
function Head({ l1, l2, src, fx, cls = '' }: { l1: string; l2: string; src: string; fx?: string[]; cls?: string }) {
  return (
    <div className={`xp-head xm-px2 ${fx?.[0] ?? ''} ${cls}`}>
      <span className={`xm-arc xm-chrome xm-gold l ${fx?.[1] ?? ''}`}>{l1}</span>
      <span className={`xm-arc xm-chrome xm-gold l ${fx?.[2] ?? ''}`}>{l2}</span>
      <span className={`xm-arc r ${fx?.[3] ?? ''}`}>{src}</span>
      {fx && <span className={`xpf-sh ${fx[4]}`} aria-hidden="true" />}
    </div>
  );
}

const FIELDS = [
  { id: 'xp-w1', label: '鐘', c: '#E8C870', vb: '0 0 7 8', w: 16, d: 'M3 0h1v1H3zM2 1h3v4H2zM1 2h1v3H1zM5 2h1v3H5zM0 5h7v1H0zM3 6h1v2H3z' },
  { id: 'xp-w2', label: '箱', c: '#FF5A6E', vb: '0 0 8 8', w: 18, d: 'M2 0h1v1H2zM5 0h1v1H5zM3 1h2v1H3zM0 2h8v2H0zM1 4h6v4H1z' },
  { id: 'xp-w3', label: '色', c: '', vb: '0 0 3 4', w: 14, d: 'M1 0h1v1H1zM0 1h3v3H0z' },
];

export function XmasDoorScreen({ state, reload, onClose, open, pushToasts, subjectName }: XmasSubProps) {
  const seen = (() => {
    try {
      return localStorage.getItem(DOOR_SEEN_KEY) === '1';
    } catch {
      return true;
    }
  })();
  const opened = !!state.door?.opened;
  const [stage, setStage] = useState<DoorStage>(opened ? 'open' : seen ? 'word' : 'appear');
  const [justOpened, setJustOpened] = useState(false);
  const [w, setW] = useState(['', '', '']);
  const [left, setLeft] = useState(state.door?.triesLeft ?? 3);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const myC = state.me ? xmasColor(state.me.color) : '#54A6A7';

  // 現れる動き（各自 1 回）→ 合言葉へ
  useEffect(() => {
    if (stage !== 'appear') return;
    xmasSfx(SEQ.doorAppear, 0);
    try {
      localStorage.setItem(DOOR_SEEN_KEY, '1');
    } catch {
      /* 覚えられない端末は毎回出る */
    }
    const t = window.setTimeout(() => setStage('word'), 4600); // 見出しの光の筋（3.65s+0.8s）まで
    return () => window.clearTimeout(t);
  }, [stage]);
  useEffect(() => {
    if (state.door?.opened) setStage('open');
    setLeft(state.door?.triesLeft ?? 3);
  }, [state.door?.opened, state.door?.triesLeft]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || left <= 0 || w.some((x) => !x.trim())) return;
    setBusy(true);
    setMsg(null);
    try {
      const r = await tryXmasDoor(w[0]!, w[1]!, w[2]!);
      setLeft(r.triesLeft);
      if (!r.correct) {
        setWrong((n) => n + 1);
        xmasSfx(SEQ.doorWrong, 0);
        if (r.triesLeft <= 0) setMsg(ERR.NO_TRIES!);
        return;
      }
      xmasSfx(SEQ.doorOpen, 0);
      const tro: TrophyGet[] = r.trophies ?? [];
      if (tro.length) pushToasts(tro.map((t) => trophyToast(t, subjectName(t.subject))));
      setJustOpened(true);
      setStage('open');
      void reload();
    } catch (err) {
      const code = err instanceof TreeApiError ? err.code : '';
      if (code === 'ALREADY_OPEN') {
        setStage('open');
        void reload();
        return;
      }
      if (code === 'DOOR_HIDDEN') void reload();
      if (code === 'NO_TRIES') setLeft(0);
      setMsg(errText(err));
    } finally {
      setBusy(false);
    }
  };

  const visible = !!state.door?.visible;
  const bossCan = !!state.boss?.can || (justOpened && !!state.subjects?.some((s) => s === 'chemistry' || s === 'biology'));
  return (
    <div className="xm-root xp-door-root" role="dialog" aria-label="最後の扉">
      <img className="xm-dockbg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      <div className="xp-door-body">
        <div style={{ display: 'flex', alignItems: 'center', minHeight: 44 }}>
          <Close onClick={onClose} />
        </div>
        {!visible && !opened ? (
          <p className="xm-msg xm-dot" style={{ margin: 0 }}>
            扉はまだ現れていません。
          </p>
        ) : stage === 'appear' ? (
          <div className="xpf-a-stage xm-px">
            {/* P04 1 APPEAR: 崖が揺れて泡と砂 → 金の光が扉の形を下からなぞる → 扉が浮かぶ → 白く光り合わせ目から光 → 見出しを 1 行ずつ */}
            <div className="xpf-co">
              <div className="xpf-a-shake">
                <img className="xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} style={{ position: 'absolute', left: -674, top: -1182, width: 1074, height: 1704, maxWidth: 'none' }} />
                <svg className="xpf-a-out" viewBox="0 0 16 24" width="96" height="144" shapeRendering="crispEdges" aria-hidden="true" style={{ position: 'absolute', left: 220, top: 228, filter: 'drop-shadow(0 0 6px #FFD86B) drop-shadow(0 0 14px rgba(255,216,107,.7))' }}>
                  <path fill="#FFE9A0" d={DOOR.outline} />
                </svg>
                <span className="xpf-a-door" style={{ position: 'absolute', left: 220, top: 228 }}>
                  <svg viewBox="0 0 16 24" width="96" height="144" shapeRendering="crispEdges" role="img" aria-label="最後の扉" style={{ display: 'block' }}>
                    {DOOR.frame.map((p, i) => <path key={`f${i}`} fill={p.f} d={p.d} />)}
                    {DOOR.left.map((p, i) => <path key={`l${i}`} fill={p.f} d={p.d} />)}
                    {DOOR.right.map((p, i) => <path key={`r${i}`} fill={p.f} d={p.d} />)}
                  </svg>
                </span>
                <svg className="xpf-a-crack" viewBox="0 0 16 24" width="96" height="144" shapeRendering="crispEdges" aria-hidden="true" style={{ position: 'absolute', left: 220, top: 228, mixBlendMode: 'screen', filter: 'drop-shadow(0 0 4px #FFD86B)' }}>
                  <path fill="#FFE9A0" fillOpacity=".55" d={DOOR.light} />
                </svg>
              </div>
              {A_DUST.map((u) => (
                <span key={u.dl + u.x} className="xpf-ab xpf-a-bub" style={{ left: u.x, top: u.y, width: u.s, height: u.s, boxSizing: 'border-box', border: '1px solid #D8FAFF', background: 'rgba(159,230,242,.25)', animationDelay: u.dl }} />
              ))}
            </div>
            <span className="xpf-flash xpf-a-flash" />
            <Head l1="AND THIS SHALL BE" l2="A SIGN UNTO YOU" src="LUKE 2:12" fx={HEAD_A} />
          </div>
        ) : stage === 'word' ? (
          <>
            <Head key={`h${wrong}`} l1="IN THE BEGINNING" l2="WAS THE WORD" src="JOHN 1:1" cls={wrong ? 'xpf-w-flick' : ''} />
            <div key={wrong} className={`xp-door${wrong ? ' xpf-w-shake' : ''}`}>
              <XmasDoorArt width={144} />
            </div>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {FIELDS.map((f, i) => (
                <div key={f.id} className="xp-inp">
                  <label htmlFor={f.id} className="xm-dot">
                    <svg viewBox={f.vb} width={f.w} height="18" shapeRendering="crispEdges" aria-hidden="true">
                      <path fill={f.c || myC} d={f.d} />
                    </svg>
                    {f.label}
                  </label>
                  <span className="xp-wrap xm-px2">
                    <input
                      id={f.id}
                      className="xm-px2"
                      placeholder="ENGLISH"
                      autoComplete="off"
                      autoCapitalize="characters"
                      autoCorrect="off"
                      spellCheck={false}
                      maxLength={20}
                      value={w[i]}
                      disabled={busy || left <= 0}
                      onChange={(e) => {
                        const v = e.target.value;
                        setW((x) => x.map((y, j) => (j === i ? v : y)));
                      }}
                    />
                    {wrong > 0 && <span key={wrong} className="xm-px2 xpf-w-red" aria-hidden="true" />}
                  </span>
                </div>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
                <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA' }}>
                  今日あと{' '}
                  <span className="xm-arc" style={{ fontSize: 10, color: left > 1 ? '#EAF6FF' : '#FF8A98' }}>
                    {left}
                  </span>{' '}
                  回
                </span>
                <span style={{ marginLeft: 'auto', filter: 'drop-shadow(3px 3px 0 #7A4A00) drop-shadow(0 0 10px rgba(255,216,107,.45))' }}>
                  <button
                    type="submit"
                    className="xm-px2"
                    disabled={busy || left <= 0 || w.some((x) => !x.trim()) || state.event?.phase !== 'open'}
                    style={{ height: 48, padding: '0 16px', background: '#FFD86B', color: '#1A0E00', display: 'flex', alignItems: 'center', gap: 8 }}
                  >
                    <span className="xm-arc" style={{ fontSize: 9 }}>
                      KNOCK
                    </span>
                    <span className="xm-dot" style={{ fontSize: 14 }}>
                      扉をたたく
                    </span>
                  </button>
                </span>
              </div>
            </form>
          </>
        ) : (
          <>
            <Head l1="WHEN THEY HAD OPENED" l2="THEIR TREASURES" src="MATTHEW 2:11" fx={justOpened ? HEAD_O : undefined} />
            {/* P04 3 OPEN: 錨のノッカーで 3 回 → 合わせ目の光が強まる → 白く光って左右に開く（光の筋・泡が吸い込まれる）→ 見出し → 札 */}
            <div className={`xp-door${justOpened ? ' xpf-o-knock' : ''}`} aria-label="開いた最後の扉" role="img">
              <svg viewBox="0 0 16 24" width="144" height="216" shapeRendering="crispEdges" aria-hidden="true">
                <defs>
                  <radialGradient id="xp-abyss" cx=".5" cy=".55" r=".6">
                    <stop offset="0" stopColor="#1B4E8A" />
                    <stop offset=".55" stopColor="#061230" />
                    <stop offset="1" stopColor="#01040C" />
                  </radialGradient>
                </defs>
                <path fill="url(#xp-abyss)" d={DOOR.hole} />
              </svg>
              <span aria-hidden="true" className={`xpf-o-rays${justOpened ? ' is-go' : ''}`} />
              {justOpened &&
                O_IN.map((u) => (
                  <span key={u.dl} className="xpf-o-in" aria-hidden="true" style={{ left: u.x, top: u.y, width: u.s, height: u.s, animationDelay: u.dl, ['--dx' as string]: u.dx, ['--dy' as string]: u.dy }} />
                ))}
              <svg className="xpf-o-L" viewBox="0 0 8 24" width="72" height="216" shapeRendering="crispEdges" aria-hidden="true" style={{ left: 0, animationName: justOpened ? undefined : 'none' }}>
                {DOOR.left.map((p, i) => <path key={i} fill={p.f} d={p.d} />)}
              </svg>
              <svg className="xpf-o-R" viewBox="8 0 8 24" width="72" height="216" shapeRendering="crispEdges" aria-hidden="true" style={{ left: 72, animationName: justOpened ? undefined : 'none' }}>
                {DOOR.right.map((p, i) => <path key={i} fill={p.f} d={p.d} />)}
              </svg>
              <svg viewBox="0 0 16 24" width="144" height="216" shapeRendering="crispEdges" aria-hidden="true">
                {DOOR.frame.map((p, i) => <path key={i} fill={p.f} d={p.d} />)}
              </svg>
              {justOpened && (
                <svg className="xpf-o-crack" viewBox="0 0 16 24" width="144" height="216" shapeRendering="crispEdges" aria-hidden="true" style={{ opacity: 0 }}>
                  <path fill="#FFE9A0" d={DOOR.light} />
                </svg>
              )}
            </div>
            <div className={`xp-card xm-px2${justOpened ? ' xpf-o-card' : ''}`}>
              <div className="xm-px2">
                <span className="xm-arc" style={{ fontSize: 8, lineHeight: 1.5, color: '#9FE6F2', letterSpacing: 1 }}>
                  THE LIGHT SHINETH IN DARKNESS
                </span>
                <span className="xm-arc" style={{ fontSize: 6, color: '#9FC3DA', letterSpacing: 1 }}>
                  JOHN 1:5
                </span>
                {bossCan && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ marginLeft: 'auto', flex: 'none', filter: 'drop-shadow(3px 3px 0 #1F5A7A)' }}>
                      <button type="button" className="xm-px2 xm-dot" onClick={() => open('boss')} style={{ height: 44, padding: '0 14px', background: '#55BDCE', color: '#02101E', fontSize: 14 }}>
                        挑む ▶
                      </button>
                    </span>
                  </div>
                )}
              </div>
            </div>
            {justOpened && <span className="xpf-flash xpf-o-flash" />}
          </>
        )}
        {msg && (
          <p className="xm-msg xm-dot" role="status" style={{ margin: 0 }}>
            {msg}
          </p>
        )}
      </div>
    </div>
  );
}
