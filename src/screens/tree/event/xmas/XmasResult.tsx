/**
 * クリスマスの共テ模試の結果（ボード E04・E13・I02）。正答率と正解数・帯（金 / オーナメント / 79% 台 OOPS / 小さな光 / なし）・
 * 色違い（RARE）・はじめての灯り（×2）・PERSONAL BEST（前の最高 → 今回・1 回目は出さない）・塾のツリーの数・次のチケットまで・
 * 金を取った科目の鍵のなぞかけ（謎 2）・シークレットサンタの箱が届いた・間違えた問題・「あとで復習」でチェックした問題（問題と自分の答えだけ・正解は出さない・チェックは 12-17）。
 * サンタ（character.png・1 ドット 2px）が右から歩いて来てランタンを掲げる（OOPS は来ない）。動きは transform だけで、止まっても最後の位置に見える
 * トロフィー（EVENT・FIRST・OOPS）はこの画面のあとに左上の通知（TreeRoot が出す）
 * 時刻はボード E13: サンタ t → 灯りが止まる t+1.75（光の輪・泡・きらめき）→ 札 t+1.9 → PERSONAL BEST t+2.2。t = 1.0（OOPS は杯のあとで 2.1）
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { TreeSession, XmasLock, XmasResult } from '../../../../lib/treeApi';
import { WrongList } from '../../ResultScreen';
import { rootClass } from '../../treeTheme';
import { reducedMotion } from '../../trophy/sfx';
import { PxOrnament, XMAS_ASSET, XMAS_GOLD, XMAS_SUBJECT_JA, XmasLogo, Phrases, nextTicketText, xmasColor } from './XmasParts';
import { xmasSfx } from './xmasSfx';
import * as SEQ from './xmasSeqData';
import '../../../../styles/tree-xmas.css';
import '../../../../styles/tree-xmas-result.css';

const SEAC = 'linear-gradient(180deg,#FFFFFF 0%,#D8F8FF 30%,#62CCF2 52%,#1E5AA8 52%,#2F8FD2 74%,#9FE6F2 100%)';
const TINC = 'linear-gradient(180deg,#FFFFFF 0%,#E4E8D8 30%,#A9B09A 52%,#4C523F 52%,#6E7560 72%,#C7CDB5 100%)';
const PINKC = 'linear-gradient(180deg,#FFFFFF 0%,#FFE3F4 30%,#E3A0B1 52%,#A8307E 52%,#916C74 74%,#FFD0EE 100%)';
const PEARLC = 'linear-gradient(180deg,#FFFFFF 0%,#FFFFFF 30%,#FFF6DA 52%,#B89A52 52%,#E8C870 74%,#FFF6DA 100%)';
const GOLDC = 'linear-gradient(180deg,#FFFFFF 0%,#FFF7D6 30%,#FFD86B 52%,#B07A1E 52%,#F2B83A 74%,#FFF0B0 100%)';
const RARE_JA: Record<string, string> = { s: 'ヒトデ', j: 'クラゲ', c: '貝' };
/** 色違いの形（XmasScene の RareBody と同じ 3×4 ドット）*/
const RARE_D: Record<string, string> = { s: 'M1 1h1v1H1zM0 2h3v1H0zM0 3h1v1H0zM2 3h1v1H2z', j: 'M0 1h3v2H0zM0 3h1v1H0zM2 3h1v1H2z', c: 'M0 2h3v2H0zM1 1h1v1H1z' };
const W_EDGE = 'drop-shadow(2px 0 0 #FFFFFF) drop-shadow(-2px 0 0 #FFFFFF) drop-shadow(0 2px 0 #FFFFFF) drop-shadow(0 -2px 0 #FFFFFF)';
/** 灯りの中心（110 の箱の中）からのずれ・ボード E13 の sparks / bubs を灯りの中心基準に直したもの。[x, y, 遅れ(灯りが止まってから)] */
const SPARKS = [[-32, -10, 0.1], [24, -12, 0.22], [-4, -34, 0.16], [-4, 26, 0.3]];
const BUBS = [[-12, 28, 6, 0.1], [4, 20, 4, 0.3], [16, 32, 6, 0.5]];
const CX = 40;
const CY = 32;
const sec = (v: number) => `${Math.round(v * 100) / 100}s`;

type Band = 'gold' | 'orn' | 'rare' | 'first' | 'oops' | 'small' | 'low';
/** 数え上げの「チッチッ」の数（譜面の tick と同じ・0.085 秒おき）*/
const TICKS: Record<Band, number> = { gold: 8, orn: 7, rare: 7, first: 7, oops: 7, small: 6, low: 5 };

interface Props {
  result: XmasResult;
  session: TreeSession;
  /** 出題中に「あとで復習」を付けた問題 ID（正解でも「チェックした問題」に出す・12-17）*/
  marked?: string[];
  /** 今日の残り回数（全科目）*/
  todayLeft: number | null;
  full: number;
  onTree: () => void;
  onAgain?: () => void;
  onReport: (qid: string, message: string, label: string, img: string | null) => Promise<'sent' | 'already' | 'error'>;
  reported?: Record<string, 'sent' | 'already'>;
  /** 謎・贈り物など、ほかの機能が結果に足すもの */
  extras?: ReactNode;
  /** 箱の錠前（GET /tree/xmas の state.locks）: 金が足りない科目に「あと n 個の金で鍵穴が光る」（P01）。無ければ出さない */
  locks?: XmasLock[];
  /** 箱が届いたとき「贈る相手をえらぶ」（E09）: シークレットサンタの画面を開く。無ければボタンを出さない */
  onGift?: () => void;
}

export function XmasResult({ result, session, marked, todayLeft, full, onTree, onAgain, onReport, reported, extras, locks, onGift }: Props) {
  const layer = useRef<HTMLDivElement>(null);
  const shotLayer = useRef<HTMLDivElement>(null);
  const j = result.judge;
  const l = result.light;
  const pct = Math.floor(result.summary.rate * 100 + 1e-9);
  const band: Band =
    // はじめての灯りが先（ツリー・飾る演出もはじめての形で描く。色違いが同時に出ても FIRST と ×2 に揃える・12-05 Codex 点検）
    l && l.first ? 'first' : l && (l.kind === 'orn' || l.kind === 'gold') && l.rare ? 'rare' : j.kind === 'gold' ? 'gold' : j.kind === 'orn' ? 'orn' : j.oops ? 'oops' : j.kind === 'small' ? 'small' : 'low';
  const my = l ? xmasColor(l.color) : '#9FC3DA';
  // 得点（100 点満点に換算＝得点率×100・12-04 先生「判定も得点で」）
  const need = Math.max(0, 80 - pct);
  const B: Record<Band, { n: string; head: string; msg: string; sub: string; chrome: string; frame: string; btnBg: string; c: string; santa: boolean }> = {
    gold: { n: 'GOLD', head: 'GOLD ORNAMENT!', msg: '金のオーナメントを|手に入れた', sub: 'サンタがツリーに|飾ってくれる', chrome: GOLDC, frame: XMAS_GOLD, btnBg: XMAS_GOLD, c: XMAS_GOLD, santa: true },
    orn: { n: 'CLEAR', head: 'ORNAMENT GET!', msg: 'オーナメントを|手に入れた', sub: 'あなたの色', chrome: SEAC, frame: '#55BDCE', btnBg: '#55BDCE', c: my, santa: true },
    rare: { n: 'RARE', head: 'RARE ORNAMENT!', msg: '色違いの|オーナメント', sub: `${RARE_JA[l?.rare ?? ''] ?? ''}の形 ·|${j.kind === 'gold' ? '金' : 'あなたの色'}`, chrome: PINKC, frame: '#E3A0B1', btnBg: '#E3A0B1', c: j.kind === 'gold' ? XMAS_GOLD : my, santa: true },
    first: { n: 'FIRST', head: 'FIRST LIGHT!', msg: 'はじめての灯り|2 個分', sub: 'ツリーが|2 個すすむ', chrome: PEARLC, frame: '#FFE9A0', btnBg: '#FFE9A0', c: '#FFE9A0', santa: true },
    oops: { n: 'OOPS', head: 'SO CLOSE...', msg: 'あと 1 問で|オーナメント', sub: l?.kind === 'small' ? '小さな光が|灯った' : `80 点に ${need} 点|たりなかった`, chrome: TINC, frame: '#A9B09A', btnBg: '#A9B09A', c: l?.kind === 'small' ? my : '#A9B09A', santa: false },
    // 「あと n 問」は下の小さな光のカード（E13）
    small: { n: 'LIGHT', head: 'SMALL LIGHT', msg: 'サンタが|小さな光を|灯した', sub: '', chrome: SEAC, frame: '#3D74B8', btnBg: '#55BDCE', c: my, santa: true },
    low: { n: 'NEXT', head: 'KEEP GOING', msg: '今回は|オーナメントなし', sub: `あと ${need} 点で 80 点。|サンタが待っている`, chrome: SEAC, frame: '#3D74B8', btnBg: '#55BDCE', c: '#9FC3DA', santa: true },
  };
  const b = B[band];
  const lit = !!l && (l.kind === 'orn' || l.kind === 'gold');
  const smallL = l?.kind === 'small';
  const showLight = lit || smallL;
  const t = band === 'oops' ? 2.1 : 1.0;
  const land = t + 1.75;

  // 判定ごとの曲（ボード E04・E13）: 金＝天には栄え・オーナメント＝ウェンセスラス・79% 台＝下がる音（小さな光つきは E13 の版）・それ以下＝きよしこの夜
  // 色違い＝鐘のグリッサンド・はじめて＝もろびとこぞりて・小さな光＝足音とオルゴール。PERSONAL BEST は灯りが止まったあと（FIRST は曲の後の 4.9 秒）
  useEffect(() => {
    const S: Record<Band, typeof SEQ.resultGold> = {
      gold: SEQ.resultGold,
      orn: SEQ.resultOrn,
      rare: SEQ.resultRare,
      first: SEQ.resultFirst,
      oops: smallL ? SEQ.resultOopsSmall : SEQ.resultOops,
      small: SEQ.resultSmall,
      low: SEQ.resultLow,
    };
    xmasSfx(S[band], 0);
    if (result.best) xmasSfx(SEQ.personalBest, band === 'first' ? 4.9 : t + 2.2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  // 正答率の数え上げ（チッチッと同じ間隔）。動きを減らす設定では最初から最後の数
  const [shown, setShown] = useState(() => (reducedMotion() ? pct : 0));
  useEffect(() => {
    if (reducedMotion()) return setShown(pct);
    const n = TICKS[band];
    let i = 0;
    setShown(0);
    const id = window.setInterval(() => {
      i++;
      setShown(Math.round((pct * i) / n));
      if (i >= n) window.clearInterval(id);
    }, 85);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  const subj = XMAS_SUBJECT_JA[session.subject] ?? '';
  // 再送で返る保存済みの結果（stored）には results・elapsedMs が無い（12-04 Codex: そのまま読むと結果画面が落ちた）
  const elapsed = result.summary.elapsedMs;
  const mins = Math.floor((elapsed ?? 0) / 60_000);
  const secs = Math.floor(((elapsed ?? 0) % 60_000) / 1000);

  // 塾のツリー: 飾る前 → 後（before が無い古い Proxy は数から引く）
  const tr = result.tree;
  const count = tr ? Math.min(tr.count, full) : 0;
  const before = tr ? Math.min(tr.before ?? (lit ? tr.count - (l!.first ? 2 : 1) : tr.count), full) : 0;
  const th = [3, 4, 5, 6, 7, 8, 9, 10].map((x) => Math.ceil((full * x) / 10));
  const thPrev = [...th].reverse().find((x) => x <= count);
  const thNext = th.find((x) => x > count);
  const note =
    band === 'small'
      ? `あと ${need} 点（80 点）で|オーナメント ·|ツリーの数には|入らない`
      : band === 'oops' && smallL
        ? '残念トロフィー（OOPS）の|通知は|このあと左上に'
        : band === 'rare'
          ? 'ヒトデ・クラゲ・貝の|どれか（約 5%）'
          : band === 'first'
            ? '10〜11 月に|遊んでいなかった人の|最初の 1 個 ·|2 個目からはあなたの色'
            : '';

  // P01: 金を取ったのに鍵のなぞかけが出ない＝その科目の金がまだ足りない
  const lock = j.kind === 'gold' && !result.riddle ? locks?.find((x) => x.subject === session.subject && x.state === 'locked') : undefined;
  const lockLeft = lock ? Math.max(0, lock.need - lock.golds) : 0;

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

          <div className="xmr-in">
            <div className="xm-box" style={{ padding: '14px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10, boxShadow: `inset 0 0 0 2px ${b.frame}` }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA' }}>
                  得点
                </span>
                <span className="xm-arc" style={{ fontSize: 7, color: '#9FC3DA' }}>
                  MARK TEST
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span className="xm-arc xm-chrome xmr-pct" style={{ fontSize: 40, lineHeight: 1, backgroundImage: b.chrome, filter: 'drop-shadow(2px 2px 0 #02101E)' }} aria-label={`${pct} 点`}>
                  {shown}
                </span>
                <span className="xm-dot" style={{ fontSize: 13, color: '#9FC3DA' }}>
                  点 / 100
                </span>
                <span className="xm-arc" style={{ fontSize: 9, color: '#9FC3DA' }}>
                  {b.n}
                </span>
              </div>
              <div className="xm-dot" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontSize: 12, color: '#9FC3DA' }}>
                <span>
                  正解{' '}
                  <span className="xm-arc" style={{ fontSize: 9, color: '#EAF6FF' }}>
                    {result.summary.correct}/{result.summary.total}
                  </span>
                </span>
                {elapsed != null && (
                  <span>
                    所要時間{' '}
                    <span className="xm-arc" style={{ fontSize: 9, color: '#EAF6FF' }}>
                      {mins}:{String(secs).padStart(2, '0')}
                    </span>
                  </span>
                )}
                {todayLeft != null && (
                  <span>
                    今日の残り{' '}
                    <span className="xm-arc" style={{ fontSize: 9, color: '#EAF6FF' }}>
                      {todayLeft}
                    </span>{' '}
                    回
                  </span>
                )}
              </div>
              {result.best && (
                <span
                  className="xmr-tag xm-px2"
                  role="status"
                  style={{ position: 'absolute', left: 'auto', right: 14, top: 34, padding: 2, background: '#FFF3C4', filter: 'drop-shadow(2px 2px 0 #02101E) drop-shadow(0 0 10px rgba(255,236,170,.6))', animationDelay: sec(t + 2.2) }}
                >
                  <span className="xm-px2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, padding: '7px 10px', background: '#0B2A4C' }}>
                    <span className="xm-arc" style={{ fontSize: 7, color: '#FFF3C4', letterSpacing: '.06em', whiteSpace: 'nowrap' }}>
                      PERSONAL BEST
                    </span>
                    <span className="xm-arc" style={{ fontSize: 8, color: '#9FC3DA', whiteSpace: 'nowrap' }}>
                      {Math.floor(result.best.before * 100 + 1e-9)} <span style={{ color: '#FFD86B' }}>▶</span> <span style={{ color: '#FFFFFF' }}>{pct}</span> 点
                    </span>
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="xmr-in2">
            <div className="xm-box" style={{ padding: 16, minHeight: 150, display: 'flex', gap: 12, alignItems: 'center', overflow: 'hidden', boxShadow: `inset 0 0 0 2px ${b.frame}` }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 0 }}>
                <span className="xm-arc xm-chrome xmr-txt" style={{ fontSize: 13, lineHeight: 1.3, backgroundImage: b.chrome, filter: 'drop-shadow(2px 2px 0 #02101E)' }}>
                  {b.head}
                </span>
                <span className="xm-dot xmr-txt" style={{ fontSize: 17, lineHeight: 1.4 }}>
                  <Phrases text={b.msg} />
                </span>
                {b.sub && (
                  <span className="xm-dot xmr-txt" style={{ fontSize: 12, lineHeight: 1.5, color: '#C4DDEC' }}>
                    <Phrases text={b.sub} />
                  </span>
                )}
              </div>
              <div style={{ position: 'relative', width: 110, height: 110, flex: 'none' }} aria-hidden="true">
                {/* E04/E13 OOPS: ブリキの杯が落ちて傾く（サンタは来ない）*/}
                {band === 'oops' && <TinCup w={showLight ? 54 : 72} style={showLight ? { left: 46, top: 58 } : { left: 30, top: 40 }} />}
                {band === 'oops' && !showLight && <span className="xmr-bub" style={{ left: 78, top: 48, width: 6, height: 6, animationDelay: '2.3s' }} />}
                {/* A02: サンタが右から歩いて来て（〜1.0 秒）ランタンを掲げ（〜1.8）、灯りがランタンから左上へ浮かぶ（1.95〜2.75）→ 光の輪。OOPS は杯のあと下から浮かぶ（E13 float）*/}
                <span className={b.santa ? 'xm-a02-light' : showLight ? 'xmr-float' : undefined} style={{ position: 'absolute', inset: 0, animationDelay: b.santa ? undefined : sec(t + 0.95) }}>
                  {showLight && (
                    <span
                      className="xmr-glow"
                      style={{ position: 'absolute', left: 18, top: 10, width: 44, height: 44, borderRadius: '50%', background: `radial-gradient(circle,${b.c} 0,rgba(0,0,0,0) 68%)`, opacity: smallL ? 0.7 : 0.9, animationDelay: sec(land) }}
                    />
                  )}
                  {lit && <LightShape rare={l!.rare ?? null} first={!!l!.first} color={l!.kind === 'gold' ? XMAS_GOLD : my} />}
                  {smallL && (
                    // 小さな光は輪の形（E13）
                    <svg viewBox="0 0 4 4" width="24" height="24" shapeRendering="crispEdges" style={{ position: 'absolute', left: CX - 12, top: CY - 12, filter: `drop-shadow(0 0 6px ${my})` }}>
                      <path fill={my} fillOpacity=".28" d="M1 1h2v2H1z" />
                      <path fill={my} d="M1 0h2v1H1zM0 1h1v2H0zM3 1h1v2H3zM1 3h2v1H1z" />
                      <path fill="#FFFFFF" fillOpacity=".85" d="M1 1h1v1H1z" />
                    </svg>
                  )}
                </span>
                {showLight && <span className="xm-a02-ring" style={{ borderColor: b.c, animationDelay: sec(land) }} />}
                {showLight && result.best && <span className="xmr-ring2" style={{ animationDelay: sec(t + 2.15) }} />}
                {(band === 'gold' || band === 'rare' || band === 'first') &&
                  SPARKS.map(([x, y, d], i) => <span key={i} className="xmr-spark" style={{ left: CX + x, top: CY + y, animationDelay: sec(land + d) }} />)}
                {showLight &&
                  BUBS.map(([x, y, s, d], i) => <span key={i} className="xmr-bub" style={{ left: CX + x, top: CY + y, width: s, height: s, animationDelay: sec(land + d) }} />)}
                {(band === 'rare' || band === 'first') && (
                  <span className="xmr-tag xm-px2" style={{ left: 58, top: 0, background: band === 'rare' ? '#E3A0B1' : '#FFE9A0', animationDelay: sec(t + 1.9) }}>
                    <span className="xm-arc" style={{ fontSize: 8 }}>
                      {band === 'rare' ? 'RARE' : '×2'}
                    </span>
                  </span>
                )}
                {b.santa && <img className="xm-pix xm-santa" src={`${XMAS_ASSET}character.png`} alt="" style={{ position: 'absolute', right: 0, bottom: 0, width: 64, height: 'auto' }} />}
              </div>
            </div>
          </div>

          {(smallL || tr) && (
            <div className="xmr-in3">
              <div className="xm-box" style={{ padding: '11px 14px 12px', display: 'flex', flexDirection: 'column' }}>
                {smallL ? (
                  // E13: 自分の小さな光の数（数が無い古い Proxy はこの行を出さない）
                  result.smalls != null && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA', whiteSpace: 'nowrap' }}>
                        小さな光（あなた）
                      </span>
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
                        <span className="xm-arc" style={{ fontSize: 8, color: '#9FC3DA' }}>
                          {Math.max(0, result.smalls - 1)} →
                        </span>
                        <span className="xm-arc" style={{ fontSize: 13, color: my }}>
                          {result.smalls}
                        </span>
                      </span>
                    </div>
                  )
                ) : (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA' }}>
                        塾のツリー
                      </span>
                      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
                        {before !== count && (
                          <span className="xm-arc" style={{ fontSize: 8, color: '#9FC3DA' }}>
                            {before} →
                          </span>
                        )}
                        <span className="xm-arc" style={{ fontSize: 13, color: lit ? b.c : '#9FC3DA' }}>
                          {count}
                        </span>
                        <span className="xm-arc" style={{ fontSize: 8, color: '#9FC3DA' }}>
                          /{full}
                        </span>
                      </span>
                    </div>
                    <div style={{ position: 'relative', height: 8, marginTop: 9, background: 'rgba(234,246,255,.1)' }}>
                      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(before / full) * 100}%`, background: 'repeating-linear-gradient(90deg,#55BDCE 0 6px,rgba(0,0,0,0) 6px 8px)' }} />
                      {before !== count && (
                        <div className="xmr-bar" style={{ position: 'absolute', left: `${(before / full) * 100}%`, top: 0, bottom: 0, width: `max(4px, ${((count - before) / full) * 100}%)`, background: b.c, boxShadow: `0 0 6px ${b.c}` }} />
                      )}
                      {thPrev != null && <span style={{ position: 'absolute', left: `${(thPrev / full) * 100}%`, top: -3, bottom: -3, width: 2, background: '#FFD86B' }} />}
                      {thNext != null && <span style={{ position: 'absolute', left: `${(thNext / full) * 100}%`, top: -3, bottom: -3, width: 2, background: 'rgba(255,216,107,.5)' }} />}
                    </div>
                    <div className="xm-dot" style={{ marginTop: 8, fontSize: 11, color: '#9FC3DA' }}>
                      {nextTicketText(tr!.count, full)}
                    </div>
                  </>
                )}
                {note && (
                  <div className="xm-dot" style={{ marginTop: 8, fontSize: 11, lineHeight: 1.5, color: '#9FC3DA' }}>
                    <Phrases text={note} />
                  </div>
                )}
              </div>
            </div>
          )}

          {result.riddle && (
            <div className="xm-box" style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 14, boxShadow: `inset 0 0 0 2px ${XMAS_GOLD}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <svg viewBox="0 0 7 4" width="35" height="20" shapeRendering="crispEdges" aria-hidden="true">
                  <path fill="#FFD86B" d="M0 0h3v1H0zM0 1h1v2H0zM2 1h1v2H2zM0 3h3v1H0zM3 1h4v1H3zM5 2h1v1H5zM6 2h1v2H6z" />
                </svg>
                <span className="xm-arc" style={{ fontSize: 9, color: XMAS_GOLD }}>
                  KEY · {XMAS_SUBJECT_JA[result.riddle.subject] ?? ''}
                </span>
              </div>
              <span className="xm-dot" style={{ fontSize: 17, lineHeight: 1.7 }}>
                {result.riddle.text}
              </span>
              <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA' }}>
                答えは英語の 1 語 · 箱の{XMAS_SUBJECT_JA[result.riddle.subject] ?? ''}の錠前へ
              </span>
            </div>
          )}
          {lockLeft > 0 && (
            <div className="xm-box" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }} role="status">
              <svg viewBox="0 0 7 4" width="28" height="16" shapeRendering="crispEdges" aria-hidden="true">
                <path fill="#9FC3DA" d="M0 0h3v1H0zM0 1h1v2H0zM2 1h1v2H2zM0 3h3v1H0zM3 1h4v1H3zM5 2h1v1H5zM6 2h1v2H6z" />
              </svg>
              <span className="xm-dot" style={{ fontSize: 13, color: '#C4DDEC' }}>
                あと{' '}
                <span className="xm-arc" style={{ fontSize: 9, color: XMAS_GOLD }}>
                  {lockLeft}
                </span>{' '}
                個の金で鍵穴が光る
              </span>
            </div>
          )}
          {result.gift && (
            // E09-1: 箱が届いた（1 人 1 回）
            <div className="xm-box" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }} role="status">
              <span
                className="xm-arc xm-chrome"
                style={{ fontSize: 12, backgroundImage: 'linear-gradient(180deg,#FFFFFF 0%,#FFE0E4 30%,#FF8A98 52%,#A0142C 52%,#E0405A 74%,#FFC4CC 100%)', filter: 'drop-shadow(0 0 8px rgba(255,59,83,.5)) drop-shadow(2px 2px 0 #02101E)' }}
              >
                PRESENT BOX!
              </span>
              <span className="xmr-wob" aria-hidden="true">
                <svg viewBox="0 0 10 10" width="80" height="80" shapeRendering="crispEdges" style={{ display: 'block', filter: 'drop-shadow(0 0 14px rgba(255,59,83,.5))' }}>
                  <path fill="#FFD86B" d="M3 0h1v1H3zM6 0h1v1H6zM4 1h2v1H4zM4 2h2v1H4zM4 3h2v1H4zM0 4h10v1H0zM4 5h2v1H4zM4 6h2v1H4zM4 7h2v1H4zM4 8h2v1H4zM4 9h2v1H4z" />
                  <path fill="#FF3B53" d="M0 2h4v1H0zM6 2h4v1H6zM0 3h4v1H0zM6 3h4v1H6zM0 5h4v1H0zM6 5h4v1H6zM0 6h4v1H0zM6 6h4v1H6zM0 7h4v1H0zM6 7h4v1H6zM0 8h4v1H0zM6 8h4v1H6z" />
                  <path fill="#A0142C" d="M0 9h4v1H0zM6 9h4v1H6z" />
                </svg>
              </span>
              <span className="xm-dot" style={{ fontSize: 16, lineHeight: 1.5 }}>
                プレゼントの箱が届いた
              </span>
              <span className="xm-dot" style={{ fontSize: 13, lineHeight: 1.6, color: '#DCEBF6' }}>
                だれかに贈ろう。中身は<span style={{ color: '#FFF0B0' }}>あなたにも分からない</span>。<br />
                開けた人だけが知っている
              </span>
              {onGift && (
                <button type="button" className="xm-px2 xm-dot" style={{ alignSelf: 'stretch', height: 52, border: 0, background: '#FF3B53', color: '#1A0004', fontSize: 16, cursor: 'pointer', filter: 'drop-shadow(3px 3px 0 #6A0414)' }} onClick={onGift}>
                  贈る相手をえらぶ
                </button>
              )}
              <span className="xm-dot" style={{ fontSize: 11, color: '#9FC3DA' }}>
                あとで贈るならツリーの下の箱から（12/23 まで）
              </span>
            </div>
          )}
          {extras}

          <div className={rootClass()} style={{ position: 'relative', inset: 'auto', background: 'transparent', minHeight: 0, overflow: 'visible' }}>
            <WrongList results={result.results ?? []} session={session} marked={marked} layer={shotLayer} onReport={onReport} reported={reported} />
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
                  {lit ? 'ツリーに飾る ▶' : smallL ? 'ツリーで見る ▶' : 'ツリーへ'}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
      {/* スクショのプレビューの置き場: .tr-root の配色を効かせ、スクロールの外に固定（12-05 先生の報告・Codex）*/}
      <div ref={shotLayer} className={`xm-shotlayer ${rootClass()}`} />
    </div>
  );
}

/** 灯りの形: はじめて＝白金の大きめ（E13）・色違い＝ヒトデ・クラゲ・貝（白い縁）・ほか＝ふつうのオーナメント */
function LightShape({ rare, first, color }: { rare: 's' | 'j' | 'c' | null; first: boolean; color: string }) {
  if (first)
    return (
      <svg viewBox="0 0 4 5" width="24" height="30" shapeRendering="crispEdges" style={{ position: 'absolute', left: CX - 12, top: CY - 15, filter: `${W_EDGE} drop-shadow(0 0 8px #FFE9A0)` }}>
        <path fill="#D9C27A" d="M1 0h2v1H1z" />
        <path fill="#FFF6DA" d="M0 1h4v4H0z" />
        <path fill="#FFFFFF" d="M0 1h1v1H0zM1 2h1v1H1z" />
        <path fill="#E8C870" d="M3 3h1v2H3zM2 4h1v1H2z" />
      </svg>
    );
  if (rare)
    return (
      <svg viewBox="0 0 3 4" width="21" height="28" shapeRendering="crispEdges" style={{ position: 'absolute', left: 30, top: 16, filter: W_EDGE }}>
        <path fill="#96A0AA" d="M1 0h1v1H1z" />
        <path fill={color} d={RARE_D[rare]} />
      </svg>
    );
  return <PxOrnament color={color} size={21} style={{ position: 'absolute', left: 30, top: 16 }} />;
}

/** ブリキの杯（E04・E13 の OOPS）。落ちて傾き、-14° で止まる */
function TinCup({ w, style }: { w: number; style: CSSProperties }) {
  return (
    <svg className="xmr-tilt" viewBox="0 1 18 16" width={w} height={(w * 8) / 9} style={style}>
      <defs>
        <linearGradient id="xmr-tin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".22" stopColor="#E4E8D8" />
          <stop offset=".5" stopColor="#A9B09A" />
          <stop offset=".5" stopColor="#4C523F" />
          <stop offset=".62" stopColor="#6E7560" />
          <stop offset="1" stopColor="#C7CDB5" />
        </linearGradient>
      </defs>
      <path transform="translate(1 1)" d={CUP_D} fillRule="evenodd" fill="#181B12" stroke="#06121A" strokeWidth=".7" style={{ paintOrder: 'stroke' }} />
      <path d={CUP_D} fillRule="evenodd" fill="url(#xmr-tin)" stroke="#06121A" strokeWidth=".7" style={{ paintOrder: 'stroke' }} />
      <path d="M8 2.2V3.6H9V4.9H7.9V6.4" fill="none" stroke="#06121A" strokeWidth=".6" />
    </svg>
  );
}
const CUP_D = 'M3 2H13V3H14V4H13V5H12V8H11V9H10V10H9V12H11V13H12V15H4V13H5V12H7V10H6V9H5V8H4V7H2V6H1V3H3ZM2 4V6H4V4Z';
