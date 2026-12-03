/**
 * クリスマス — 謎（vault 実装手順_クリスマス §5・ボード P01 箱と錠前・P03 自分の文字・P04 最後の扉・A04・A07）。
 *   謎 2 箱と錠前: 5 つの鍵穴（箱の順）・金の数 n/need・UNLOCK の錠前に鍵のことば（英語 1 語・1 日 3 回）→ POST /tree/xmas/lock。
 *     開いた鍵穴には頭の 1 文字が残る（L I G H T）。5 つ開くと箱が開き、謎 1 のヒント（だれでも箱を押せば読める）
 *   謎 3 自分の文字: 1 回挑戦したら「n 文字目」と仲間の色（系統の名前は出さない）。金を取った科目の鍵のなぞかけもパネルから
 *   最後の扉: 鐘と箱の両方が解かれたときだけ。3 つの欄（鐘・箱・色）・1 日 3 回 → POST /tree/xmas/door。開いたらボス（B01）へ
 * 答えはクライアントに来ない（Proxy の xmas_config だけ）。どの欄が違うかは出さない
 */
import { useContext, useEffect, useState, type FormEvent } from 'react';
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

const SHORT: Record<string, string> = { chemistry: '化学', biology: '生物', 'chemistry-basic': '化基', 'biology-basic': '生基', 'earth-basic': '地基' };
const ERR: Record<string, string> = {
  NO_TRIES: '今日はもう入れられません。また明日。',
  EVENT_CLOSED: 'イベントの期間が終わりました。',
  NOT_READY: 'まだ準備中です。少し待ってから入れてください。',
};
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
  return (
    <div className="xm-row" style={{ gap: 12 }}>
      <span className="xp-letter xm-px2" style={{ background: c }}>
        <span className="xm-px2">
          <span className="xm-arc" style={{ fontSize: 28, lineHeight: 1, color: '#FFFFFF', textShadow: `2px 2px 0 ${c}` }}>
            {l.char ?? '?'}
          </span>
        </span>
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
        <span className="xm-arc" style={{ fontSize: 7, color: c }}>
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

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!cur || busy || !word.trim()) return;
    setBusy(true);
    setMsg(null);
    try {
      const r = await tryXmasLock(cur.subject, word);
      setLeft(r.triesLeft);
      if (!r.correct) {
        setWrong((n) => n + 1);
        xmasSfx(SEQ.doorWrong, 0);
        setMsg(r.triesLeft > 0 ? null : ERR.NO_TRIES!);
        return;
      }
      setWord('');
      xmasSfx(r.box?.open ? SEQ.boxOpen : SEQ.lockOpen, 0);
      if (r.lock) {
        setJustOpened(r.lock.subject);
        setLocks((ls) => ls.map((l) => (l.subject === r.lock!.subject ? r.lock! : l)));
      }
      if (r.box?.open) {
        setBox({ open: true, hint: r.box.hint ?? null });
        setBoxJust(true);
      }
      setSel(locks.find((l) => l.state === 'unlock' && l.subject !== cur.subject)?.subject ?? null);
      void reload();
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
          {box.open ? (
            <img className={`xm-pix${boxJust ? ' xp-rise' : ''}`} src={`${XMAS_ASSET}box_ledge_open@4x.png`} alt="開いた箱" style={{ width: 280, height: 194, filter: 'drop-shadow(0 0 20px rgba(255,236,170,.45))' }} />
          ) : (
            <img className="xm-pix" src={`${XMAS_ASSET}box_ledge@4x.png`} alt="5 つの錠前が付いた箱" style={{ width: 258, height: 194 }} />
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
                const fg = un ? '#FFD86B' : op ? '#9FE6F2' : '#C4DDEC';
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
                const bg = un ? (sel === s ? 'rgba(255,216,107,.32)' : 'rgba(255,216,107,.22)') : op ? 'rgba(159,230,242,.12)' : 'rgba(234,246,255,.05)';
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
                  <div key={wrong} className={wrong ? 'xp-shake' : undefined} style={{ display: 'flex', gap: 8 }}>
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
                        disabled={busy || left <= 0}
                        onChange={(e) => setWord(e.target.value)}
                      />
                    </span>
                    <span style={{ flex: 'none', filter: 'drop-shadow(3px 3px 0 #7A4A00)' }}>
                      <button type="submit" className="xp-btn xm-px2 xm-dot" disabled={busy || left <= 0 || !word.trim()}>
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
    </div>
  );
}

/* ── 最後の扉（P04・A07）── */
/** 最後の扉の絵（16×24 ドット・ANCHOR_TREE_logo/png_nb/xmas/door_last_paths.json・ボード P04 と同じ）*/
const DOOR: { frame: { f: string; d: string }[]; left: { f: string; d: string }[]; right: { f: string; d: string }[]; hole: string; light: string; outline: string } = {"frame":[{"f":"#2C4668","d":"M6 0h1v1H6zM7 0h1v1H7zM10 1h1v1H10zM11 1h1v1H11zM12 2h1v1H12zM13 2h1v1H13zM13 3h1v1H13zM14 4h1v1H14zM14 5h1v1H14zM15 5h1v1H15zM0 6h1v1H0zM0 7h1v1H0zM15 8h1v1H15zM15 9h1v1H15zM0 10h1v1H0zM0 11h1v1H0zM15 12h1v1H15zM15 13h1v1H15zM0 14h1v1H0zM0 15h1v1H0zM15 16h1v1H15zM15 17h1v1H15zM0 18h1v1H0zM0 19h1v1H0zM15 20h1v1H15zM15 21h1v1H15zM0 22h1v1H0zM0 23h1v1H0z"},{"f":"#3E5E82","d":"M8 0h1v1H8zM9 0h1v1H9zM4 1h1v1H4zM5 1h1v1H5zM2 2h1v1H2zM3 2h1v1H3zM2 3h1v1H2zM1 4h1v1H1zM0 5h1v1H0zM1 5h1v1H1zM15 6h1v1H15zM15 7h1v1H15zM0 8h1v1H0zM0 9h1v1H0zM15 10h1v1H15zM15 11h1v1H15zM0 12h1v1H0zM0 13h1v1H0zM15 14h1v1H15zM15 15h1v1H15zM0 16h1v1H0zM0 17h1v1H0zM15 18h1v1H15zM15 19h1v1H15zM0 20h1v1H0zM0 21h1v1H0zM15 22h1v1H15zM15 23h1v1H15z"},{"f":"#0E1A2E","d":"M6 1h1v1H6zM7 1h1v1H7zM8 1h1v1H8zM9 1h1v1H9zM4 2h1v1H4zM5 2h1v1H5zM10 2h1v1H10zM11 2h1v1H11zM3 3h1v1H3zM12 3h1v1H12zM2 4h1v1H2zM13 4h1v1H13zM2 5h1v1H2zM13 5h1v1H13zM1 6h1v1H1zM14 6h1v1H14zM1 7h1v1H1zM14 7h1v1H14zM1 8h1v1H1zM14 8h1v1H14zM1 9h1v1H1zM14 9h1v1H14zM1 10h1v1H1zM14 10h1v1H14zM1 11h1v1H1zM14 11h1v1H14zM1 12h1v1H1zM14 12h1v1H14zM1 13h1v1H1zM14 13h1v1H14zM1 14h1v1H1zM14 14h1v1H14zM1 15h1v1H1zM14 15h1v1H14zM1 16h1v1H1zM14 16h1v1H14zM1 17h1v1H1zM14 17h1v1H14zM1 18h1v1H1zM14 18h1v1H14zM1 19h1v1H1zM14 19h1v1H14zM1 20h1v1H1zM14 20h1v1H14zM1 21h1v1H1zM14 21h1v1H14zM1 22h1v1H1zM14 22h1v1H14zM1 23h1v1H1zM14 23h1v1H14z"}],"left":[{"f":"#2B5A78","d":"M6 2h1v1H6zM7 2h1v1H7zM5 3h1v1H5zM6 3h1v1H6zM7 3h1v1H7zM3 4h1v1H3zM5 4h1v1H5zM6 4h1v1H6zM7 4h1v1H7zM3 5h1v1H3zM5 5h1v1H5zM6 5h1v1H6zM7 5h1v1H7zM2 6h1v1H2zM3 6h1v1H3zM5 6h1v1H5zM6 6h1v1H6zM7 6h1v1H7zM2 7h1v1H2zM3 7h1v1H3zM5 7h1v1H5zM6 7h1v1H6zM7 7h1v1H7zM2 8h1v1H2zM3 8h1v1H3zM5 8h1v1H5zM6 8h1v1H6zM7 8h1v1H7zM2 9h1v1H2zM3 9h1v1H3zM5 9h1v1H5zM6 9h1v1H6zM7 9h1v1H7zM2 11h1v1H2zM3 11h1v1H3zM5 11h1v1H5zM6 11h1v1H6zM7 11h1v1H7zM2 12h1v1H2zM3 12h1v1H3zM5 12h1v1H5zM6 12h1v1H6zM2 13h1v1H2zM3 13h1v1H3zM5 13h1v1H5zM2 14h1v1H2zM3 14h1v1H3zM5 14h1v1H5zM6 14h1v1H6zM2 15h1v1H2zM3 15h1v1H3zM5 15h1v1H5zM6 15h1v1H6zM2 16h1v1H2zM3 16h1v1H3zM5 16h1v1H5zM2 17h1v1H2zM3 17h1v1H3zM5 17h1v1H5zM6 17h1v1H6zM7 17h1v1H7zM2 19h1v1H2zM3 19h1v1H3zM5 19h1v1H5zM6 19h1v1H6zM7 19h1v1H7zM2 20h1v1H2zM3 20h1v1H3zM5 20h1v1H5zM6 20h1v1H6zM7 20h1v1H7zM2 21h1v1H2zM3 21h1v1H3zM5 21h1v1H5zM6 21h1v1H6zM7 21h1v1H7zM2 22h1v1H2zM3 22h1v1H3zM5 22h1v1H5zM6 22h1v1H6zM7 22h1v1H7zM2 23h1v1H2zM3 23h1v1H3zM5 23h1v1H5zM6 23h1v1H6zM7 23h1v1H7z"},{"f":"#1D4460","d":"M4 3h1v1H4zM4 4h1v1H4zM4 5h1v1H4zM4 6h1v1H4zM4 7h1v1H4zM4 8h1v1H4zM4 9h1v1H4zM4 11h1v1H4zM4 12h1v1H4zM4 13h1v1H4zM4 14h1v1H4zM4 15h1v1H4zM4 16h1v1H4zM4 17h1v1H4zM4 19h1v1H4zM4 20h1v1H4zM4 21h1v1H4zM4 22h1v1H4zM4 23h1v1H4z"},{"f":"#14263E","d":"M2 10h1v1H2zM4 10h1v1H4zM5 10h1v1H5zM6 10h1v1H6zM7 10h1v1H7zM2 18h1v1H2zM4 18h1v1H4zM5 18h1v1H5zM6 18h1v1H6zM7 18h1v1H7z"},{"f":"#7E93A8","d":"M3 10h1v1H3zM3 18h1v1H3z"},{"f":"#E8C870","d":"M7 12h1v1H7zM6 13h1v1H6zM7 14h1v1H7zM7 15h1v1H7zM6 16h1v1H6zM7 16h1v1H7z"},{"f":"#9A6A20","d":"M7 13h1v1H7z"}],"right":[{"f":"#2B5A78","d":"M8 2h1v1H8zM9 2h1v1H9zM8 3h1v1H8zM9 3h1v1H9zM10 3h1v1H10zM8 4h1v1H8zM9 4h1v1H9zM10 4h1v1H10zM12 4h1v1H12zM8 5h1v1H8zM9 5h1v1H9zM10 5h1v1H10zM12 5h1v1H12zM8 6h1v1H8zM9 6h1v1H9zM10 6h1v1H10zM12 6h1v1H12zM13 6h1v1H13zM8 7h1v1H8zM9 7h1v1H9zM10 7h1v1H10zM12 7h1v1H12zM13 7h1v1H13zM8 8h1v1H8zM9 8h1v1H9zM10 8h1v1H10zM12 8h1v1H12zM13 8h1v1H13zM8 9h1v1H8zM9 9h1v1H9zM10 9h1v1H10zM12 9h1v1H12zM13 9h1v1H13zM8 11h1v1H8zM9 11h1v1H9zM10 11h1v1H10zM12 11h1v1H12zM13 11h1v1H13zM9 12h1v1H9zM10 12h1v1H10zM12 12h1v1H12zM13 12h1v1H13zM10 13h1v1H10zM12 13h1v1H12zM13 13h1v1H13zM9 14h1v1H9zM10 14h1v1H10zM12 14h1v1H12zM13 14h1v1H13zM9 15h1v1H9zM10 15h1v1H10zM12 15h1v1H12zM13 15h1v1H13zM10 16h1v1H10zM12 16h1v1H12zM13 16h1v1H13zM8 17h1v1H8zM9 17h1v1H9zM10 17h1v1H10zM12 17h1v1H12zM13 17h1v1H13zM8 19h1v1H8zM9 19h1v1H9zM10 19h1v1H10zM12 19h1v1H12zM13 19h1v1H13zM8 20h1v1H8zM9 20h1v1H9zM10 20h1v1H10zM12 20h1v1H12zM13 20h1v1H13zM8 21h1v1H8zM9 21h1v1H9zM10 21h1v1H10zM12 21h1v1H12zM13 21h1v1H13zM8 22h1v1H8zM9 22h1v1H9zM10 22h1v1H10zM12 22h1v1H12zM13 22h1v1H13zM8 23h1v1H8zM9 23h1v1H9zM10 23h1v1H10zM12 23h1v1H12zM13 23h1v1H13z"},{"f":"#1D4460","d":"M11 3h1v1H11zM11 4h1v1H11zM11 5h1v1H11zM11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM11 9h1v1H11zM11 11h1v1H11zM11 12h1v1H11zM11 13h1v1H11zM11 14h1v1H11zM11 15h1v1H11zM11 16h1v1H11zM11 17h1v1H11zM11 19h1v1H11zM11 20h1v1H11zM11 21h1v1H11zM11 22h1v1H11zM11 23h1v1H11z"},{"f":"#14263E","d":"M8 10h1v1H8zM9 10h1v1H9zM10 10h1v1H10zM11 10h1v1H11zM13 10h1v1H13zM8 18h1v1H8zM9 18h1v1H9zM10 18h1v1H10zM11 18h1v1H11zM13 18h1v1H13z"},{"f":"#7E93A8","d":"M12 10h1v1H12zM12 18h1v1H12z"},{"f":"#E8C870","d":"M8 12h1v1H8zM9 13h1v1H9zM8 16h1v1H8zM9 16h1v1H9z"},{"f":"#9A6A20","d":"M8 13h1v1H8zM8 14h1v1H8zM8 15h1v1H8z"}],"hole":"M6 2h1v1H6zM7 2h1v1H7zM8 2h1v1H8zM9 2h1v1H9zM4 3h1v1H4zM5 3h1v1H5zM6 3h1v1H6zM7 3h1v1H7zM8 3h1v1H8zM9 3h1v1H9zM10 3h1v1H10zM11 3h1v1H11zM3 4h1v1H3zM4 4h1v1H4zM5 4h1v1H5zM6 4h1v1H6zM7 4h1v1H7zM8 4h1v1H8zM9 4h1v1H9zM10 4h1v1H10zM11 4h1v1H11zM12 4h1v1H12zM3 5h1v1H3zM4 5h1v1H4zM5 5h1v1H5zM6 5h1v1H6zM7 5h1v1H7zM8 5h1v1H8zM9 5h1v1H9zM10 5h1v1H10zM11 5h1v1H11zM12 5h1v1H12zM2 6h1v1H2zM3 6h1v1H3zM4 6h1v1H4zM5 6h1v1H5zM6 6h1v1H6zM7 6h1v1H7zM8 6h1v1H8zM9 6h1v1H9zM10 6h1v1H10zM11 6h1v1H11zM12 6h1v1H12zM13 6h1v1H13zM2 7h1v1H2zM3 7h1v1H3zM4 7h1v1H4zM5 7h1v1H5zM6 7h1v1H6zM7 7h1v1H7zM8 7h1v1H8zM9 7h1v1H9zM10 7h1v1H10zM11 7h1v1H11zM12 7h1v1H12zM13 7h1v1H13zM2 8h1v1H2zM3 8h1v1H3zM4 8h1v1H4zM5 8h1v1H5zM6 8h1v1H6zM7 8h1v1H7zM8 8h1v1H8zM9 8h1v1H9zM10 8h1v1H10zM11 8h1v1H11zM12 8h1v1H12zM13 8h1v1H13zM2 9h1v1H2zM3 9h1v1H3zM4 9h1v1H4zM5 9h1v1H5zM6 9h1v1H6zM7 9h1v1H7zM8 9h1v1H8zM9 9h1v1H9zM10 9h1v1H10zM11 9h1v1H11zM12 9h1v1H12zM13 9h1v1H13zM2 10h1v1H2zM3 10h1v1H3zM4 10h1v1H4zM5 10h1v1H5zM6 10h1v1H6zM7 10h1v1H7zM8 10h1v1H8zM9 10h1v1H9zM10 10h1v1H10zM11 10h1v1H11zM12 10h1v1H12zM13 10h1v1H13zM2 11h1v1H2zM3 11h1v1H3zM4 11h1v1H4zM5 11h1v1H5zM6 11h1v1H6zM7 11h1v1H7zM8 11h1v1H8zM9 11h1v1H9zM10 11h1v1H10zM11 11h1v1H11zM12 11h1v1H12zM13 11h1v1H13zM2 12h1v1H2zM3 12h1v1H3zM4 12h1v1H4zM5 12h1v1H5zM6 12h1v1H6zM7 12h1v1H7zM8 12h1v1H8zM9 12h1v1H9zM10 12h1v1H10zM11 12h1v1H11zM12 12h1v1H12zM13 12h1v1H13zM2 13h1v1H2zM3 13h1v1H3zM4 13h1v1H4zM5 13h1v1H5zM6 13h1v1H6zM7 13h1v1H7zM8 13h1v1H8zM9 13h1v1H9zM10 13h1v1H10zM11 13h1v1H11zM12 13h1v1H12zM13 13h1v1H13zM2 14h1v1H2zM3 14h1v1H3zM4 14h1v1H4zM5 14h1v1H5zM6 14h1v1H6zM7 14h1v1H7zM8 14h1v1H8zM9 14h1v1H9zM10 14h1v1H10zM11 14h1v1H11zM12 14h1v1H12zM13 14h1v1H13zM2 15h1v1H2zM3 15h1v1H3zM4 15h1v1H4zM5 15h1v1H5zM6 15h1v1H6zM7 15h1v1H7zM8 15h1v1H8zM9 15h1v1H9zM10 15h1v1H10zM11 15h1v1H11zM12 15h1v1H12zM13 15h1v1H13zM2 16h1v1H2zM3 16h1v1H3zM4 16h1v1H4zM5 16h1v1H5zM6 16h1v1H6zM7 16h1v1H7zM8 16h1v1H8zM9 16h1v1H9zM10 16h1v1H10zM11 16h1v1H11zM12 16h1v1H12zM13 16h1v1H13zM2 17h1v1H2zM3 17h1v1H3zM4 17h1v1H4zM5 17h1v1H5zM6 17h1v1H6zM7 17h1v1H7zM8 17h1v1H8zM9 17h1v1H9zM10 17h1v1H10zM11 17h1v1H11zM12 17h1v1H12zM13 17h1v1H13zM2 18h1v1H2zM3 18h1v1H3zM4 18h1v1H4zM5 18h1v1H5zM6 18h1v1H6zM7 18h1v1H7zM8 18h1v1H8zM9 18h1v1H9zM10 18h1v1H10zM11 18h1v1H11zM12 18h1v1H12zM13 18h1v1H13zM2 19h1v1H2zM3 19h1v1H3zM4 19h1v1H4zM5 19h1v1H5zM6 19h1v1H6zM7 19h1v1H7zM8 19h1v1H8zM9 19h1v1H9zM10 19h1v1H10zM11 19h1v1H11zM12 19h1v1H12zM13 19h1v1H13zM2 20h1v1H2zM3 20h1v1H3zM4 20h1v1H4zM5 20h1v1H5zM6 20h1v1H6zM7 20h1v1H7zM8 20h1v1H8zM9 20h1v1H9zM10 20h1v1H10zM11 20h1v1H11zM12 20h1v1H12zM13 20h1v1H13zM2 21h1v1H2zM3 21h1v1H3zM4 21h1v1H4zM5 21h1v1H5zM6 21h1v1H6zM7 21h1v1H7zM8 21h1v1H8zM9 21h1v1H9zM10 21h1v1H10zM11 21h1v1H11zM12 21h1v1H12zM13 21h1v1H13zM2 22h1v1H2zM3 22h1v1H3zM4 22h1v1H4zM5 22h1v1H5zM6 22h1v1H6zM7 22h1v1H7zM8 22h1v1H8zM9 22h1v1H9zM10 22h1v1H10zM11 22h1v1H11zM12 22h1v1H12zM13 22h1v1H13zM2 23h1v1H2zM3 23h1v1H3zM4 23h1v1H4zM5 23h1v1H5zM6 23h1v1H6zM7 23h1v1H7zM8 23h1v1H8zM9 23h1v1H9zM10 23h1v1H10zM11 23h1v1H11zM12 23h1v1H12zM13 23h1v1H13z","light":"M2 6h1v1H2zM2 7h1v1H2zM2 8h1v1H2zM2 9h1v1H2zM2 10h1v1H2zM2 11h1v1H2zM2 12h1v1H2zM2 13h1v1H2zM2 14h1v1H2zM2 15h1v1H2zM2 16h1v1H2zM2 17h1v1H2zM2 18h1v1H2zM2 19h1v1H2zM2 20h1v1H2zM2 21h1v1H2zM2 22h1v1H2zM2 23h1v1H2zM3 4h1v1H3zM3 5h1v1H3zM4 3h1v1H4zM5 3h1v1H5zM6 2h1v1H6zM7 2h1v1H7zM7 3h1v1H7zM7 4h1v1H7zM7 5h1v1H7zM7 6h1v1H7zM7 7h1v1H7zM7 8h1v1H7zM7 9h1v1H7zM7 10h1v1H7zM7 11h1v1H7zM7 12h1v1H7zM7 13h1v1H7zM7 14h1v1H7zM7 15h1v1H7zM7 16h1v1H7zM7 17h1v1H7zM7 18h1v1H7zM7 19h1v1H7zM7 20h1v1H7zM7 21h1v1H7zM7 22h1v1H7zM7 23h1v1H7zM8 2h1v1H8zM8 3h1v1H8zM8 4h1v1H8zM8 5h1v1H8zM8 6h1v1H8zM8 7h1v1H8zM8 8h1v1H8zM8 9h1v1H8zM8 10h1v1H8zM8 11h1v1H8zM8 12h1v1H8zM8 13h1v1H8zM8 14h1v1H8zM8 15h1v1H8zM8 16h1v1H8zM8 17h1v1H8zM8 18h1v1H8zM8 19h1v1H8zM8 20h1v1H8zM8 21h1v1H8zM8 22h1v1H8zM8 23h1v1H8zM9 2h1v1H9zM10 3h1v1H10zM11 3h1v1H11zM12 4h1v1H12zM12 5h1v1H12zM13 6h1v1H13zM13 7h1v1H13zM13 8h1v1H13zM13 9h1v1H13zM13 10h1v1H13zM13 11h1v1H13zM13 12h1v1H13zM13 13h1v1H13zM13 14h1v1H13zM13 15h1v1H13zM13 16h1v1H13zM13 17h1v1H13zM13 18h1v1H13zM13 19h1v1H13zM13 20h1v1H13zM13 21h1v1H13zM13 22h1v1H13zM13 23h1v1H13z","outline":"M0 5h1v1H0zM0 6h1v1H0zM0 7h1v1H0zM0 8h1v1H0zM0 9h1v1H0zM0 10h1v1H0zM0 11h1v1H0zM0 12h1v1H0zM0 13h1v1H0zM0 14h1v1H0zM0 15h1v1H0zM0 16h1v1H0zM0 17h1v1H0zM0 18h1v1H0zM0 19h1v1H0zM0 20h1v1H0zM0 21h1v1H0zM0 22h1v1H0zM0 23h1v1H0zM1 4h1v1H1zM1 23h1v1H1zM2 2h1v1H2zM2 3h1v1H2zM2 23h1v1H2zM3 2h1v1H3zM3 23h1v1H3zM4 1h1v1H4zM4 23h1v1H4zM5 1h1v1H5zM5 23h1v1H5zM6 0h1v1H6zM6 23h1v1H6zM7 0h1v1H7zM7 23h1v1H7zM8 0h1v1H8zM8 23h1v1H8zM9 0h1v1H9zM9 23h1v1H9zM10 1h1v1H10zM10 23h1v1H10zM11 1h1v1H11zM11 23h1v1H11zM12 2h1v1H12zM12 23h1v1H12zM13 2h1v1H13zM13 3h1v1H13zM13 23h1v1H13zM14 4h1v1H14zM14 23h1v1H14zM15 5h1v1H15zM15 6h1v1H15zM15 7h1v1H15zM15 8h1v1H15zM15 9h1v1H15zM15 10h1v1H15zM15 11h1v1H15zM15 12h1v1H15zM15 13h1v1H15zM15 14h1v1H15zM15 15h1v1H15zM15 16h1v1H15zM15 17h1v1H15zM15 18h1v1H15zM15 19h1v1H15zM15 20h1v1H15zM15 21h1v1H15zM15 22h1v1H15zM15 23h1v1H15z"};
const DOOR_SEEN_KEY = 'gvTree.xmasDoorSeen';
type DoorStage = 'appear' | 'word' | 'open';

/** 扉の絵（16×24 ドット）。ツリーの場面（右の崖の根元）に置くときも使える */
export function XmasDoorArt({ width = 96, glow = false }: { width?: number; glow?: boolean }) {
  return (
    <svg viewBox="0 0 16 24" width={width} height={(width * 24) / 16} shapeRendering="crispEdges" role="img" aria-label="最後の扉" style={{ display: 'block' }}>
      {DOOR.frame.map((p, i) => <path key={`f${i}`} fill={p.f} d={p.d} />)}
      {DOOR.left.map((p, i) => <path key={`l${i}`} fill={p.f} d={p.d} />)}
      {DOOR.right.map((p, i) => <path key={`r${i}`} fill={p.f} d={p.d} />)}
      <path fill="#FFE9A0" fillOpacity={glow ? 0.55 : 0.35} d={DOOR.light} />
    </svg>
  );
}

function Head({ l1, l2, src }: { l1: string; l2: string; src: string }) {
  return (
    <div className="xp-head xm-px2 xp-appear">
      <span className="xm-arc xm-chrome xm-gold l">{l1}</span>
      <span className="xm-arc xm-chrome xm-gold l">{l2}</span>
      <span className="xm-arc r">{src}</span>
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
    const t = window.setTimeout(() => setStage('word'), 3200);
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
          <>
            <Head l1="AND THIS SHALL BE" l2="A SIGN UNTO YOU" src="LUKE 2:12" />
            <div className="xp-door xp-appear" style={{ filter: 'drop-shadow(0 0 10px rgba(255,216,107,.6))' }}>
              <XmasDoorArt width={144} glow />
            </div>
          </>
        ) : stage === 'word' ? (
          <>
            <Head l1="IN THE BEGINNING" l2="WAS THE WORD" src="JOHN 1:1" />
            <div key={wrong} className={`xp-door${wrong ? ' xp-shake' : ''}`}>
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
                  <span className={`xp-wrap xm-px2${wrong ? ' is-wrong' : ''}`}>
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
            <Head l1="WHEN THEY HAD OPENED" l2="THEIR TREASURES" src="MATTHEW 2:11" />
            <div className="xp-door" aria-label="開いた最後の扉" role="img">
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
              <span aria-hidden="true" className="xm-rays" style={{ left: -108, top: -60, width: 360, height: 360 }} />
              <svg className={justOpened ? 'xp-open-l' : undefined} viewBox="0 0 8 24" width="72" height="216" shapeRendering="crispEdges" aria-hidden="true" style={{ left: 0, transform: 'scaleX(.14)', transformOrigin: '0 0' }}>
                {DOOR.left.map((p, i) => <path key={i} fill={p.f} d={p.d} />)}
              </svg>
              <svg className={justOpened ? 'xp-open-r' : undefined} viewBox="8 0 8 24" width="72" height="216" shapeRendering="crispEdges" aria-hidden="true" style={{ left: 72, transform: 'scaleX(.14)', transformOrigin: '100% 0' }}>
                {DOOR.right.map((p, i) => <path key={i} fill={p.f} d={p.d} />)}
              </svg>
              <svg viewBox="0 0 16 24" width="144" height="216" shapeRendering="crispEdges" aria-hidden="true">
                {DOOR.frame.map((p, i) => <path key={i} fill={p.f} d={p.d} />)}
              </svg>
            </div>
            <div className={`xp-card xm-px2${justOpened ? ' xp-appear' : ''}`}>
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
