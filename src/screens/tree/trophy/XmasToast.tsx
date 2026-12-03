/**
 * クリスマス「LET THERE BE LIGHT」の通知（ボード R02・E01 のトースト・A05・A06・B01・P02・L02）。
 *   xmasTrophy = クリスマスのトロフィー（EVENT TROPHY / SECRET TROPHY / FIRST CLEAR!! / OOPS...・+n PT・札 SECRET / 1ST / 79%）
 *   xmasNote   = 塾全体の出来事（MILESTONE・LET THERE BE LIGHT・BELLS・UNLOCK・A SIGN・BOSS CLEAR!・PRESENT・THANK YOU・LIVE・THREAD）
 * 枠は R02（4px のグラデの縁・左 50px のアイコン・上に小さな英字のクローム・本文 13px を文節で折り返す・下に点線）。
 * 骨組みと動き（光の線 → ブロックで描く → 閃光 → スタンプ・止まっても .is-done で最後の状態）はトロフィーの通知と同じクラス（tree-trophy.css）。
 * xmas/ の部品（場面のデータ）を本体のチャンクに入れないよう、小さな絵はここに持つ
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { toastSpeed } from './labSpeed';
import { toastWidth, type ToastItem } from './toastQueue';
import { TrophyIcon, XMAS_TROPHY_IMG } from './TrophyIcon';
import '../../../styles/tree-xmas-notice.css';

const GOLD = 'linear-gradient(180deg,#FFFFFF 0%,#FFF7D6 30%,#FFD86B 52%,#B07A1E 52%,#F2B83A 74%,#FFF0B0 100%)';
const RED = 'linear-gradient(180deg,#FFFFFF 0%,#FFE0E4 30%,#FF6B7D 52%,#9E1F33 52%,#D8394E 74%,#FFC2CB 100%)';
const TIN = 'linear-gradient(180deg,#FFFFFF 0%,#E4E8D8 30%,#A9B09A 52%,#4C523F 52%,#6E7560 72%,#C7CDB5 100%)';

/** 9×9 の星 */
function Star({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 9 9" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#FFD86B" d="M4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM3 2h3v5H3zM2 3h5v3H2z" />
      <path fill="#FFFFFF" d="M4 3h1v3H4zM3 4h3v1H3z" />
    </svg>
  );
}
/** 7×8 の鐘 */
function Bell() {
  return (
    <svg viewBox="0 0 7 8" width="28" height="32" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#F6E3A6" d="M3 0h1v1H3zM2 1h3v1H2zM1 2h5v3H1zM0 5h7v2H0z" />
      <path fill="#C99A3E" d="M4 2h2v3H4zM4 5h3v2H4z" />
      <path fill="#E8C870" d="M3 7h1v1H3z" />
    </svg>
  );
}
/** 10×10 のプレゼントの箱（箱・贈り物・チケット）*/
function Present({ c = '#FF3B53' }: { c?: string }) {
  return (
    <svg viewBox="0 0 10 10" width="30" height="30" shapeRendering="crispEdges" aria-hidden="true">
      <path fill={c} d="M0 3h10v2H0zM1 5h8v5H1z" />
      <path fill="#FFD86B" d="M4 3h2v7H4zM3 1h1v2H3zM6 1h1v2H6zM2 0h1v1H2zM7 0h1v1H7z" />
      <path fill="#000000" fillOpacity=".25" d="M1 5h8v1H1z" />
    </svg>
  );
}
/** 8×10 のアーチの扉 */
function Door() {
  return (
    <svg viewBox="0 0 8 10" width="24" height="30" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#FFF3C4" d="M2 0h4v1H2zM1 1h6v1H1zM0 2h8v8H0z" />
      <path fill="#3D74B8" d="M2 2h4v1H2zM1 3h6v7H1z" />
      <path fill="#FFD86B" d="M5 6h1v1H5z" />
    </svg>
  );
}
/** 光の糸（点線と 2 つの灯り）*/
function Thread() {
  return (
    <svg viewBox="0 0 12 6" width="36" height="18" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#9FE6F2" d="M0 2h2v2H0zM10 2h2v2H10z" />
      <path fill="#FFF3C4" d="M3 3h1v1H3zM5 2h1v1H5zM7 3h1v1H7zM9 2h1v1H9z" />
    </svg>
  );
}

const ICON: Record<string, () => JSX.Element> = {
  star: () => <Star />,
  bell: () => <Bell />,
  box: () => <Present c="#3D74B8" />,
  gift: () => <Present />,
  ticket: () => <Present />,
  door: () => <Door />,
  boss: () => <Star size={26} />,
  thread: () => <Thread />,
  live: () => <Star />,
};

/** 「|」で区切った文節（塊の間でだけ折り返す）*/
function Phr({ text }: { text: string }) {
  return (
    <>
      {text.split('|').map((w, i) => (
        <span key={i} className="xn-ph">
          {w}
        </span>
      ))}
    </>
  );
}

export function XmasToastCard({ item, more = 0, wide, out = false, onTap }: { item: ToastItem; more?: number; wide: boolean; out?: boolean; onTap: () => void }) {
  const w = toastWidth(item, wide);
  const slotRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLButtonElement>(null);
  const [done, setDone] = useState(false);
  useLayoutEffect(() => {
    const sp = toastSpeed();
    if (sp === 1) return;
    try {
      for (const an of slotRef.current?.getAnimations({ subtree: true }) ?? []) an.playbackRate = sp;
    } catch {
      /* 古い端末は通常の速さ */
    }
  }, [out]);
  // 入場の保険（トロフィーの通知と同じ）: 1.5 秒で描き終わっていなければ最後の状態に・3.6 秒でも
  useEffect(() => {
    const sp = toastSpeed();
    const check = window.setTimeout(() => {
      const el = ref.current;
      if (el && /100%/.test(getComputedStyle(el).clipPath || '')) setDone(true);
    }, 1500 / sp);
    const t = window.setTimeout(() => setDone(true), 3600 / sp);
    return () => {
      window.clearTimeout(check);
      window.clearTimeout(t);
    };
  }, []);

  const x = item.xmas;
  const trophy = item.kind === 'xmasTrophy';
  const oops = trophy && item.grade === 'Z';
  const first = trophy && item.grade === 'F';
  const tone = oops ? 'tin' : first || x?.icon === 'ticket' || x?.icon === 'gift' ? 'red' : x?.icon === 'thread' || x?.icon === 'live' || x?.stamp === 'SECRET' ? 'sea' : 'gold';
  const frame =
    tone === 'tin'
      ? 'linear-gradient(120deg,#E4E8D8 0%,#A9B09A 40%,#6E7560 70%,#4C523F 100%)'
      : tone === 'red'
        ? 'linear-gradient(120deg,#FFD86B 0%,#FF6B7D 40%,#D8394E 70%,#7A1424 100%)'
        : 'linear-gradient(120deg,#55BDCE 0%,#9FE6F2 35%,#FFD86B 70%,#F2B83A 100%)';
  const chrome = tone === 'tin' ? TIN : tone === 'red' ? RED : GOLD;
  const glowC = tone === 'tin' ? 'rgba(169,176,154,.3)' : tone === 'red' ? 'rgba(255,107,125,.45)' : 'rgba(85,189,206,.5)';
  const tap = item.xmas?.open === 'tickets' ? 'タップでチケット' : trophy ? 'タップで詳細' : 'タップでツリー';
  const aria = `${item.head}。${item.main.replace(/\|/g, '')}。${item.sub ?? ''}。${tap}`;
  const Icon = x && x.icon !== 'trophy' ? ICON[x.icon] : null;

  return (
    <div ref={slotRef} className={`tt-slot ev-tslot xn-slot${done ? ' is-done' : ''}${out ? ' is-out' : ''}`} style={{ width: w + 14 }}>
      <span className="tt-beamline tt-beam" aria-hidden="true" style={{ top: 31, width: w, boxShadow: '0 0 8px #9FE6F2,0 0 2px #FFFFFF' }} />
      <button ref={ref} type="button" className="tt-toast tt-in is-ev" style={{ width: w, filter: `drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 12px ${glowC})` }} aria-label={aria} onClick={onTap}>
        <span className="tt-frame tt-px" style={{ background: frame, padding: 4 }}>
          <span className="tt-body tt-px" style={{ background: 'linear-gradient(180deg,#0B2A4C,#040B1A)', padding: '8px 10px 11px 8px', gap: 10 }}>
            <span className="tt-well tt-px2 tt-pop xn-well" style={{ width: 50, height: 50, background: 'radial-gradient(circle,rgba(255,216,107,.4),#040B1A 72%)' }}>
              {Icon ? (
                <Icon />
              ) : item.grade === 'E' ? (
                <img src={XMAS_TROPHY_IMG} alt="" width={44} height={40} style={{ display: 'block', imageRendering: 'pixelated', objectFit: 'contain' }} />
              ) : (
                <TrophyIcon grade={item.grade ?? 'B'} size={34} style={oops ? { transform: 'rotate(-14deg)' } : undefined} />
              )}
            </span>
            <span className="tt-text" style={{ gap: 5 }}>
              <span className="tt-arc tt-chrome tt-head" style={{ backgroundImage: chrome, fontSize: 7, lineHeight: 1 }}>
                {item.head}
              </span>
              <span className="tt-dot xn-main">
                <Phr text={item.main} />
              </span>
              <span className="tt-row">
                {item.sub && <span className="tt-dot xn-sub">{item.sub}</span>}
                {more > 0 && <span className="tt-arc tt-more">ほか {more} 件</span>}
                {item.pt != null ? (
                  <span className="tt-arc tt-pt">+{item.pt}PT</span>
                ) : item.xmas?.open !== undefined ? (
                  <span className="tt-arc tt-pt">TAP ▶</span>
                ) : null}
              </span>
            </span>
            <span className="tt-scan" />
            <span className="tt-flashbox tt-flash" />
            <span className="tt-timerbox">
              <span className="tt-timer ev-timer" style={{ background: 'repeating-linear-gradient(90deg,#55BDCE 0 8px,rgba(0,0,0,0) 8px 10px,#FFD86B 10px 18px,rgba(0,0,0,0) 18px 20px)' }} />
            </span>
          </span>
        </span>
        {x?.stamp && (
          <span className={`tt-stamp1 tt-arc tt-stamp xn-stamp is-${tone}`} aria-hidden="true">
            {x.stamp}
          </span>
        )}
      </button>
    </div>
  );
}
