/**
 * クリスマスの共テ模試の結果（ボード E04・E13・I02）。正答率と正解数・帯（金 / オーナメント / 79% 台 OOPS / 小さな光 / なし）・
 * 色違い（RARE）・はじめての灯り（×2）・PERSONAL BEST（前の最高 → 今回・1 回目は出さない）・塾のツリーの数・次のチケットまで・
 * 金を取った科目の鍵のなぞかけ（謎 2）・シークレットサンタの箱が届いた・間違えた問題（問題と自分の答えだけ・正解は出さない）。
 * サンタ（character.png・1 ドット 2px）が右から歩いて来てランタンを掲げる（OOPS は来ない）。動きは transform だけで、止まっても最後の位置に見える
 * トロフィー（EVENT・FIRST・OOPS）はこの画面のあとに左上の通知（TreeRoot が出す）
 */
import { useEffect, useRef, type ReactNode } from 'react';
import type { TreeSession, XmasResult } from '../../../../lib/treeApi';
import { WrongList } from '../../ResultScreen';
import { rootClass } from '../../treeTheme';
import { PxOrnament, XMAS_ASSET, XMAS_GOLD, XMAS_SUBJECT_JA, XmasLogo, Phrases, nextTicketText, xmasColor } from './XmasParts';
import { xmasSfx } from './xmasSfx';
import * as SEQ from './xmasSeqData';
import '../../../../styles/tree-xmas.css';

const SEAC = 'linear-gradient(180deg,#FFFFFF 0%,#D8F8FF 30%,#62CCF2 52%,#1E5AA8 52%,#2F8FD2 74%,#9FE6F2 100%)';
const TINC = 'linear-gradient(180deg,#FFFFFF 0%,#E4E8D8 30%,#A9B09A 52%,#4C523F 52%,#6E7560 72%,#C7CDB5 100%)';
const PINKC = 'linear-gradient(180deg,#FFFFFF 0%,#FFE3F4 30%,#E3A0B1 52%,#A8307E 52%,#916C74 74%,#FFD0EE 100%)';
const PEARLC = 'linear-gradient(180deg,#FFFFFF 0%,#FFFFFF 30%,#FFF6DA 52%,#B89A52 52%,#E8C870 74%,#FFF6DA 100%)';
const GOLDC = 'linear-gradient(180deg,#FFFFFF 0%,#FFF7D6 30%,#FFD86B 52%,#B07A1E 52%,#F2B83A 74%,#FFF0B0 100%)';
const RARE_JA: Record<string, string> = { s: 'ヒトデ', j: 'クラゲ', c: '貝' };

type Band = 'gold' | 'orn' | 'rare' | 'first' | 'oops' | 'small' | 'low';

interface Props {
  result: XmasResult;
  session: TreeSession;
  /** 今日の残り回数（全科目）*/
  todayLeft: number | null;
  full: number;
  onTree: () => void;
  onAgain?: () => void;
  onReport: (qid: string, message: string, label: string, img: string | null) => Promise<'sent' | 'already' | 'error'>;
  reported?: Record<string, 'sent' | 'already'>;
  /** 謎・贈り物など、ほかの機能が結果に足すもの */
  extras?: ReactNode;
}

export function XmasResult({ result, session, todayLeft, full, onTree, onAgain, onReport, reported, extras }: Props) {
  const layer = useRef<HTMLDivElement>(null);
  const j = result.judge;
  const l = result.light;
  const pct = Math.floor(result.summary.rate * 100 + 1e-9);
  const band: Band =
    l && (l.kind === 'orn' || l.kind === 'gold') && l.rare ? 'rare' : l && l.first ? 'first' : j.kind === 'gold' ? 'gold' : j.kind === 'orn' ? 'orn' : j.oops ? 'oops' : j.kind === 'small' ? 'small' : 'low';
  const my = l ? xmasColor(l.color) : '#9FC3DA';
  const need = Math.max(0, Math.ceil(result.summary.total * 0.8 - 1e-9) - result.summary.correct);
  const B: Record<Band, { n: string; head: string; msg: string; sub: string; chrome: string; frame: string; btnBg: string; c: string; santa: boolean }> = {
    gold: { n: 'GOLD', head: 'GOLD ORNAMENT!', msg: '金のオーナメントを|手に入れた', sub: 'サンタがツリーに|飾ってくれる', chrome: GOLDC, frame: XMAS_GOLD, btnBg: XMAS_GOLD, c: XMAS_GOLD, santa: true },
    orn: { n: 'CLEAR', head: 'ORNAMENT GET!', msg: 'オーナメントを|手に入れた', sub: 'あなたの色', chrome: SEAC, frame: '#55BDCE', btnBg: '#55BDCE', c: my, santa: true },
    rare: { n: 'RARE', head: 'RARE ORNAMENT!', msg: '色違いの|オーナメント', sub: `${RARE_JA[l?.rare ?? ''] ?? ''}の形 ·|${j.kind === 'gold' ? '金' : 'あなたの色'}`, chrome: PINKC, frame: '#E3A0B1', btnBg: '#E3A0B1', c: j.kind === 'gold' ? XMAS_GOLD : my, santa: true },
    first: { n: 'FIRST', head: 'FIRST LIGHT!', msg: 'はじめての灯り|2 個分', sub: 'ツリーが|2 個すすむ', chrome: PEARLC, frame: '#FFE9A0', btnBg: '#FFE9A0', c: '#FFE9A0', santa: true },
    oops: { n: 'OOPS', head: 'SO CLOSE...', msg: 'あと 1 問で|オーナメント', sub: l?.kind === 'small' ? '小さな光が|灯った' : `80% に ${need} 問|たりなかった`, chrome: TINC, frame: '#A9B09A', btnBg: '#A9B09A', c: '#A9B09A', santa: false },
    small: { n: 'LIGHT', head: 'SMALL LIGHT', msg: 'サンタが|小さな光を|灯した', sub: `あと ${need} 問（80%）で|オーナメント`, chrome: SEAC, frame: '#3D74B8', btnBg: '#55BDCE', c: my, santa: true },
    low: { n: 'NEXT', head: 'KEEP GOING', msg: '今回は|オーナメントなし', sub: `あと ${need} 問で 80%。|サンタが待っている`, chrome: SEAC, frame: '#3D74B8', btnBg: '#55BDCE', c: '#9FC3DA', santa: true },
  };
  const b = B[band];
  // 判定ごとの曲（ボード E04）: 金＝天には栄え・オーナメント＝ウェンセスラス・79% 台＝下がる音・それ以下＝きよしこの夜
  useEffect(() => {
    xmasSfx(band === 'gold' ? SEQ.resultGold : band === 'oops' ? SEQ.resultOops : band === 'small' || band === 'low' ? SEQ.resultLow : SEQ.resultOrn, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);
  const lit = !!l && (l.kind === 'orn' || l.kind === 'gold');
  const subj = XMAS_SUBJECT_JA[session.subject] ?? '';
  const wrongN = result.results.filter((r) => !r.correct).length;
  const mins = Math.floor(result.summary.elapsedMs / 60_000);
  const secs = Math.floor((result.summary.elapsedMs % 60_000) / 1000);

  return (
    <div className="xm-root" ref={layer}>
      <div className="xm-page">
        <div className="xm-page-body is-result">
          <div className="xm-page-head" style={{ gap: 10 }}>
            <XmasLogo size="head" />
            <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA' }}>
              · {subj} · 結果
            </span>
          </div>

          <div className="xm-box" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12, boxShadow: `inset 0 0 0 2px ${b.frame}` }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span className="xm-dot" style={{ fontSize: 11, color: '#9FC3DA' }}>
                  正答率 · MARK TEST
                </span>
                <span className="xm-arc xm-chrome" style={{ fontSize: 34, lineHeight: 1, backgroundImage: b.chrome, filter: 'drop-shadow(2px 2px 0 #02101E)' }}>
                  {pct}%
                </span>
              </div>
              <span className="xm-arc" style={{ fontSize: 9, color: b.frame, paddingBottom: 4 }}>
                {b.n}
              </span>
              <span style={{ marginLeft: 'auto', display: 'grid', gridTemplateColumns: 'auto auto', gap: '4px 10px', fontSize: 12, color: '#C4DDEC' }} className="xm-dot">
                <span>正解</span>
                <span className="xm-arc" style={{ fontSize: 9, color: '#EAF6FF' }}>
                  {result.summary.correct}/{result.summary.total}
                </span>
                <span>所要時間</span>
                <span className="xm-arc" style={{ fontSize: 9, color: '#EAF6FF' }}>
                  {mins}:{String(secs).padStart(2, '0')}
                </span>
                {todayLeft != null && (
                  <>
                    <span>今日の残り</span>
                    <span className="xm-arc" style={{ fontSize: 9, color: '#EAF6FF' }}>
                      {todayLeft} 回
                    </span>
                  </>
                )}
              </span>
            </div>
            {result.best && (
              <div className="xm-row" style={{ gap: 8 }} role="status">
                <span className="xm-arc xm-px2" style={{ fontSize: 7, padding: '4px 6px', background: XMAS_GOLD, color: '#1A0E00' }}>
                  PERSONAL BEST
                </span>
                <span className="xm-arc" style={{ fontSize: 9, color: '#9FC3DA' }}>
                  {Math.floor(result.best.before * 100 + 1e-9)}%
                </span>
                <span className="xm-arc" style={{ fontSize: 8, color: '#9FC3DA' }}>
                  ▶
                </span>
                <span className="xm-arc" style={{ fontSize: 9, color: XMAS_GOLD }}>
                  {pct}%
                </span>
              </div>
            )}
          </div>

          <div className="xm-box" style={{ padding: 16, minHeight: 150, display: 'flex', gap: 12, alignItems: 'center', overflow: 'hidden' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 0 }}>
              <span className="xm-arc xm-chrome" style={{ fontSize: 13, lineHeight: 1.3, backgroundImage: b.chrome, filter: 'drop-shadow(2px 2px 0 #02101E)' }}>
                {b.head}
              </span>
              <span className="xm-dot" style={{ fontSize: 17, lineHeight: 1.4 }}>
                <Phrases text={b.msg} />
              </span>
              {b.sub && (
                <span className="xm-dot" style={{ fontSize: 12, lineHeight: 1.5, color: '#C4DDEC' }}>
                  <Phrases text={b.sub} />
                </span>
              )}
            </div>
            <div style={{ position: 'relative', width: 110, height: 110, flex: 'none' }} aria-hidden="true">
              {/* A02: サンタが右から歩いて来て（〜1.0 秒）ランタンを掲げ（〜1.8）、灯りがランタンから左上へ浮かぶ（1.95〜2.75）→ 光の輪。OOPS はサンタが来ないので灯りはその場 */}
              <span className={b.santa ? 'xm-a02-light' : undefined} style={{ position: 'absolute', inset: 0 }}>
                {(lit || l?.kind === 'small') && (
                  <span style={{ position: 'absolute', left: 18, top: 10, width: 44, height: 44, borderRadius: '50%', background: `radial-gradient(circle,${b.c} 0,rgba(0,0,0,0) 68%)`, opacity: 0.9 }} />
                )}
                {lit && <PxOrnament color={l!.kind === 'gold' ? XMAS_GOLD : l!.first ? '#FFE9A0' : my} size={l!.first ? 27 : 21} style={{ position: 'absolute', left: 30, top: 16 }} />}
                {l?.kind === 'small' && <span style={{ position: 'absolute', left: 36, top: 28, width: 9, height: 9, borderRadius: '50%', background: my, boxShadow: `0 0 10px 3px ${my}` }} />}
              </span>
              {b.santa && (lit || l?.kind === 'small') && <span className="xm-a02-ring" style={{ borderColor: b.c }} />}
              {b.santa && <img className="xm-pix xm-santa" src={`${XMAS_ASSET}character.png`} alt="" style={{ position: 'absolute', right: 0, bottom: 0, width: 64, height: 'auto' }} />}
            </div>
          </div>

          {result.tree && (
            <div className="xm-box" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="xm-row" style={{ alignItems: 'baseline' }}>
                <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA' }}>
                  塾のツリー
                </span>
                <span className="xm-arc" style={{ fontSize: 12, color: lit ? b.c : '#EAF6FF' }}>
                  {Math.min(result.tree.count, full)}
                </span>
                <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA' }}>
                  / {full}
                </span>
                <span className="xm-dot" style={{ marginLeft: 'auto', fontSize: 12, color: '#C4DDEC' }}>
                  {nextTicketText(result.tree.count, full)}
                </span>
              </div>
            </div>
          )}

          {result.riddle && (
            <div className="xm-box" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8, boxShadow: `inset 0 0 0 2px ${XMAS_GOLD}` }}>
              <span className="xm-arc" style={{ fontSize: 8, color: XMAS_GOLD }}>
                KEY · {XMAS_SUBJECT_JA[result.riddle.subject] ?? ''}
              </span>
              <span className="xm-dot" style={{ fontSize: 15, lineHeight: 1.6 }}>
                {result.riddle.text}
              </span>
            </div>
          )}
          {result.gift && (
            <div className="xm-box" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 10 }} role="status">
              <span className="xm-arc" style={{ fontSize: 8, color: '#FF8A98' }}>
                PRESENT
              </span>
              <span className="xm-dot" style={{ fontSize: 14 }}>
                中身の分からないプレゼントの箱が届いた
              </span>
            </div>
          )}
          {extras}

          <div className={rootClass()} style={{ position: 'relative', inset: 'auto', background: 'transparent', minHeight: 0, overflow: 'visible' }}>
            {wrongN > 0 && <WrongList results={result.results} session={session} layer={layer} onReport={onReport} reported={reported} />}
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {onAgain && !lit && (
              <button type="button" className="xm-btn2 xm-px2" style={{ flex: 1, height: 52 }} onClick={onAgain}>
                <span className="xm-dot" style={{ fontSize: 14 }}>
                  もう一度解く
                </span>
              </button>
            )}
            <button type="button" className="xm-cta xm-px2" style={{ flex: 1 }} onClick={onTree}>
              <span className="xm-px2" style={{ background: b.btnBg, height: 52 }}>
                <span className="xm-dot" style={{ fontSize: 15 }}>
                  {lit ? 'ツリーに飾る ▶' : l?.kind === 'small' ? 'ツリーで見る ▶' : 'ツリーへ'}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
