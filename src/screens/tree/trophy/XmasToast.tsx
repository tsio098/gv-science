/**
 * クリスマス「LET THERE BE LIGHT」の通知（ボード R02・E01 のトースト・A05・A06・B01・P02・L02）。
 *   xmasTrophy = クリスマスのトロフィー（EVENT TROPHY / FIRST CLEAR!! / OOPS...・+n PT・札 SECRET / 1ST / 79%）
 *   xmasNote   = 塾全体の出来事（MILESTONE・LET THERE BE LIGHT・BELLS・UNLOCK・A SIGN・BOSS CLEAR!・PRESENT・THANK YOU・LIVE・THREAD）
 * 枠は R02（4px のグラデの縁・左 50px のアイコン・上に小さな英字のクローム・本文 13px を文節で折り返す・下に点線）。
 * 骨組みと動き（光の線 → ブロックで描く → 閃光 → スタンプ・止まっても .is-done で最後の状態）はトロフィーの通知と同じクラス（tree-trophy.css）。
 * R02 の 6 種（EVENT・SECRET・FIRST・OOPS・100%・PRESENT）は種類ごとの飾り（光の筋・泡・サンタ・粒・傾き・星とバー・箱）を xn-a で足す
 * （tree-xmas-notice.css・基底の形 = 最後の形）。当選の場面（A07-6）は XmasWinScene。
 * xmas/ の部品（場面のデータ）を本体のチャンクに入れないよう、小さな絵はここに持つ
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { toastSpeed } from './labSpeed';
import { PARTY_TOAST_SECS, SEA_SECS, isPartyToast, seaToastN, toastWidth, type ToastItem } from './toastQueue';
import { TrophyIcon, XMAS_TROPHY_IMG } from './TrophyIcon';
import { XmasTicketArt, xmasVariant } from '../XmasTicketArt';
import { xmasSfx } from '../event/xmas/xmasSfx';
import { lotteryWin } from '../event/xmas/xmasToastSeq';
import '../../../styles/tree-xmas-notice.css';

const GOLD = 'linear-gradient(180deg,#FFFFFF 0%,#FFF7D6 30%,#FFD86B 52%,#B07A1E 52%,#F2B83A 74%,#FFF0B0 100%)';
const TIN = 'linear-gradient(180deg,#FFFFFF 0%,#E4E8D8 30%,#A9B09A 52%,#4C523F 52%,#6E7560 72%,#C7CDB5 100%)';
const SANTA_IMG = '/tree/brand/ev/xmas/character.png';
const STAR_IMG = '/tree/brand/ev/xmas/topper_star.png';

/** 9×9 の星 */
function Star({ size = 30, c = '#FFD86B' }: { size?: number; c?: string }) {
  return (
    <svg viewBox="0 0 9 9" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true">
      <path fill={c} d="M4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM3 2h3v5H3zM2 3h5v3H2z" />
      <path fill="#FFFFFF" d="M4 3h1v3H4zM3 4h3v1H3z" />
    </svg>
  );
}
/** 節目の生き物（ボード E14 のトースト）: 井戸の中で 4 コマで泳ぐ・クジラは下から浮かんで潮を吹く（沈まない）*/
const SEA_ICON: Record<number, [string, number, number, number]> = {
  10: ['icon_fishR@4x.png', 36, 22, 0.42],
  25: ['icon_dolphin@4x.png', 36, 16, 0.56],
  50: ['icon_turtle@4x.png', 36, 22, 1.2],
  100: ['icon_crab@4x.png', 44, 28, 0.64],
};
function SeaIcon({ n }: { n: number }) {
  const src = '/tree/brand/ev/xmas/sea/';
  const pix: CSSProperties = { display: 'block', maxWidth: 'none', imageRendering: 'pixelated' };
  if (n === 80) {
    return (
      <span style={{ position: 'relative', width: 50, height: 50, overflow: 'hidden', display: 'block' }}>
        <span className="xs-sp-rise1" style={{ position: 'absolute', left: 1, top: 2, width: 48, height: 48, overflow: 'hidden' }}>
          <img className="xs-sp-fr" src={`${src}icon_whale_spout@6x.png`} alt="" style={{ ...pix, width: 192, height: 48 }} />
        </span>
      </span>
    );
  }
  const [f, w, h, s] = SEA_ICON[n]!;
  return (
    <span style={{ position: 'relative', width: w, height: h, overflow: 'hidden', display: 'block' }}>
      <img className="xs-fr4" src={src + f} alt="" style={{ ...pix, width: w * 4, height: h, animationDuration: `${s}s` }} />
    </span>
  );
}
/** PARTY のサンタ帽のサカバンバスピス（正面 4 コマ 37×37 ドット・1 ドット 1px・ため → のび → にっこり）*/
function SacaIcon() {
  return (
    <span style={{ position: 'relative', width: 37, height: 37, overflow: 'hidden', display: 'block' }}>
      <img className="xs-fr4" src="/tree/brand/ev/xmas/sea/icon_saca3@4x.png" alt="" style={{ display: 'block', maxWidth: 'none', imageRendering: 'pixelated', width: 148, height: 37, animationDuration: '1.6s' }} />
    </span>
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
/** 10×10 のプレゼントの箱（箱・贈り物）*/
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
/** 光の糸（A06-8・12×4 を 40×13）: 点線が伸びて真ん中の白い点が灯る */
function Thread() {
  return (
    <svg viewBox="0 0 12 4" width="40" height="13" shapeRendering="crispEdges" aria-hidden="true" style={{ overflow: 'visible' }}>
      <path fill="#54A6A7" d="M0 1h2v2H0z" />
      <path fill="#AA99B9" d="M10 1h2v2H10z" />
      <path className="xn-a xn-tgrow" fill="#FFF3C4" d="M2 2h1v1H2zM4 2h1v1H4zM7 2h1v1H7zM9 2h1v1H9z" />
      <path className="xn-a xn-tpop" fill="#FFFFFF" d="M5 1h2v2H5z" />
    </svg>
  );
}
/**
 * 封筒（ボード F01 の 16×18 ドット・40×45）: 海の底へゆらゆら沈む → 着地でつぶれる → 封ろうがふくらむ → ふたが閉じた形から開く → 手紙が出る。
 * 基底 = 最後の形（ふたが開いて手紙がのぞく）。last = 第4回（封ろうが金・手紙に金のリボン）。delay = 動きの始まり（通知は 0.62・ふりかえりの見出しは別）
 */
export function ReportEnvelope({ last = false, t0 = 0.62, anim = true, closed = false }: { last?: boolean; t0?: number; anim?: boolean; closed?: boolean }) {
  const a = (cls: string, s: number): { className: string; style: CSSProperties } => (anim ? { className: `xn-a ${cls}`, style: { animationDelay: `${(t0 + s).toFixed(2)}s` } } : { className: '', style: {} });
  const sink = a('xn-esink', 0);
  const fop = a('xn-efop', 1.08);
  const let_ = a('xn-elet', 1.18);
  const fcl = a('xn-efcl', 0.88);
  const seal = a('xn-eseal', 0.78);
  return (
    <span className={sink.className} aria-hidden="true" style={{ position: 'relative', display: 'block', width: 40, height: 45, ...sink.style }}>
      <svg viewBox="0 0 16 18" width="40" height="45" shapeRendering="crispEdges" style={{ position: 'absolute', left: 0, top: 0 }}>
        <path fill="#06121A" d="M0 7h16v11H0z" />
        <path fill="#6E4E26" d="M1 8h14v9H1z" />
      </svg>
      {!closed && <svg className={fop.className} viewBox="0 0 16 18" width="40" height="45" shapeRendering="crispEdges" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50% 18.75px', ...fop.style }}>
        <path fill="#06121A" transform="translate(0 -1)" d="M1 7h14v-1h-2v-1h-2v-1h-2v-1H7v1H5v1H3v1H1z" />
        <path fill="#E8C98A" d="M1 7h14v-1h-2v-1h-2v-1h-2v-1H7v1H5v1H3v1H1z" />
      </svg>}
      {!closed && <svg className={let_.className} viewBox="2 2 12 12" width="30" height="30" shapeRendering="crispEdges" style={{ position: 'absolute', left: 5, top: 5, ['--lh' as string]: '15px', ...let_.style }}>
        <path fill="#06121A" d="M2 2h12v12H2z" />
        <path fill="#FFF9EA" d="M3 3h10v11H3z" />
        <path fill="#55BDCE" d="M4 5h8v1H4zM4 7h6v1H4zM4 9h7v1H4z" />
        {last && <path fill="#FFD86B" d="M4 12h8v1H4z" />}
        <path fill="#FFFFFF" d="M3 3h1v1H3z" />
      </svg>}
      <svg viewBox="0 0 16 18" width="40" height="45" shapeRendering="crispEdges" style={{ position: 'absolute', left: 0, top: 0 }}>
        <path fill="#06121A" transform="translate(0 -1)" d="M1 10h2v1h2v1h2v1h2v-1h2v-1h2v-1h2v7H1z" />
        <path fill="#FFE7B0" d="M1 10h2v1h2v1h2v1h2v-1h2v-1h2v-1h2v7H1z" />
        <path fill="#E8C98A" d="M1 16h14v1H1z" />
      </svg>
      {/* 閉じたふた: 開く動きの間だけ（消えて開いたふたに替わる）・まだ届いていない封筒（closed）はそのまま */}
      {(anim || closed) && (
        <svg className={closed ? '' : fcl.className} viewBox="0 0 16 18" width="40" height="45" shapeRendering="crispEdges" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50% 18.75px', ...(closed ? {} : fcl.style) }}>
          <path fill="#06121A" transform="translate(0 1)" d="M1 8h14v1h-2v1h-2v1h-2v1H7v-1H5v-1H3V9H1z" />
          <path fill="#FFF3D6" d="M1 8h14v1h-2v1h-2v1h-2v1H7v-1H5v-1H3V9H1z" />
          <g className={closed ? '' : seal.className} style={{ transformBox: 'fill-box', transformOrigin: 'center', ...(closed ? {} : seal.style) }}>
            <path fill="#06121A" d="M6 10h4v3H6z" />
            <path fill={last ? '#FFD86B' : '#FF5A6E'} d="M7 10h2v2H7z" />
            <path fill={last ? '#FFF7D6' : '#FFB0BC'} d="M7 10h1v1H7z" />
          </g>
        </svg>
      )}
    </span>
  );
}

/** サンタ（58×54・左向きの絵を右向きに）*/
const SantaImg = ({ w = 58, h = 54 }: { w?: number; h?: number }) => <img className="xn-santa-img" src={SANTA_IMG} alt="" width={w} height={h} />;

const ICON: Record<string, () => JSX.Element> = {
  star: () => <Star />,
  bell: () => <Bell />,
  box: () => <Present c="#3D74B8" />,
  gift: () => <Present />,
  door: () => <Door />,
  boss: () => <Star size={26} />,
  thread: () => <Thread />,
  live: () => <SantaImg w={46} h={43} />,
  // ライブのミニチケット（ボード A05b）: 抽選のチケット ② と同じベル
  mini: () => <XmasTicketArt variant={2} size={32} />,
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

/** R02 の 6 種 + F01 の REPORT（re = 第1〜3回・rl = 第4回）+ 金のおすそわけ（gg・ボード G01）*/
type Fx = 'ev' | 'se' | 'fi' | 'oo' | 'li' | 'pr' | 're' | 'rl' | 'pa' | 'gg';
const fxOf = (t: ToastItem): Fx | null => {
  // PA = チケットの節目の PARTY（12-06 23:25 先生「トーストのアニメーションを豪華に」）
  if (isPartyToast(t)) return 'pa';
  if (t.kind === 'xmasTrophy') return t.grade === 'F' ? 'fi' : t.grade === 'Z' ? 'oo' : t.xmas?.stamp === 'SECRET' ? 'se' : 'ev';
  if (t.kind === 'xmasNote') return t.xmas?.icon === 'ticket' ? 'pr' : t.xmas?.icon === 'ggift' ? 'gg' : t.xmas?.icon === 'star' && t.xmas.stamp === '100%' ? 'li' : null;
  if (t.kind === 'xmasReport') return t.xmas?.stamp === '第4回' ? 'rl' : 're';
  return null;
};
/** 種類ごとの色（ボード R02 の値のまま）。beam = 光の線の上の位置と影・timer = 残り時間の点線の 2 色と長さ */
const FX: Record<Fx, { frame: string; body: string; glow: string; beamTop: number; beamBg: string; beamSh: string; well: string; sheen: string | null; flash: string; timer: [string, string, string]; sub: string; pt: string }> = {
  ev: { frame: 'linear-gradient(120deg,#55BDCE 0%,#9FE6F2 35%,#FFD86B 70%,#F2B83A 100%)', body: 'linear-gradient(180deg,#0B2A4C,#040B1A)', glow: '0 0 12px rgba(85,189,206,.5)', beamTop: 32, beamBg: '#FFFFFF', beamSh: '0 0 8px #55BDCE,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(255,216,107,.4),#040B1A 72%)', sheen: 'rgba(216,250,255,.8)', flash: '#D8FAFF', timer: ['#55BDCE', '#FFD86B', '4.5s steps(9)'], sub: '#C4DDEC', pt: '#FFD86B' },
  se: { frame: 'linear-gradient(120deg,#F57AAF 0%,#B441F1 35%,#55BDCE 70%,#FFD86B 100%)', body: 'linear-gradient(180deg,#1A1846,#040B1A)', glow: '0 0 12px rgba(245,122,175,.5)', beamTop: 36, beamBg: '#FFFFFF', beamSh: '0 0 8px #F57AAF,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(245,122,175,.38),#040B1A 72%)', sheen: 'rgba(255,214,236,.75)', flash: '#FFE6F2', timer: ['#F57AAF', '#55BDCE', '6s steps(12)'], sub: '#C4DDEC', pt: '#FFD86B' },
  fi: { frame: 'linear-gradient(90deg,#FFD86B 0 14px,#FF5A6E 14px calc(100% - 14px),#FFD86B calc(100% - 14px))', body: 'linear-gradient(180deg,#3A0A18,#14040A)', glow: '0 0 14px rgba(255,90,110,.5)', beamTop: 32, beamBg: '#FFFFFF', beamSh: '0 0 8px #FF5A6E,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(255,90,110,.4),#14040A 72%)', sheen: 'rgba(255,240,176,.8)', flash: '#FFF0D6', timer: ['#FF5A6E', '#FFD86B', '7s steps(14)'], sub: '#FFD6DC', pt: '#FFD86B' },
  oo: { frame: 'linear-gradient(120deg,#C7CDB5 0%,#A9B09A 40%,#6E7560 100%)', body: 'linear-gradient(180deg,#1E2420,#0A0D0B)', glow: '0 0 10px rgba(169,176,154,.35)', beamTop: 32, beamBg: '#E4E8D8', beamSh: '0 0 6px #A9B09A', well: 'radial-gradient(circle,rgba(169,176,154,.3),#0A0D0B 72%)', sheen: null, flash: '#C7CDB5', timer: ['#A9B09A', '#6E7560', '4.5s steps(9)'], sub: '#C7CDB5', pt: '#A9B09A' },
  li: { frame: 'linear-gradient(120deg,#FFF0B0 0%,#FFD86B 35%,#9FE6F2 70%,#55BDCE 100%)', body: 'linear-gradient(180deg,#0B2A4C,#040B1A)', glow: '0 0 16px rgba(255,216,107,.55)', beamTop: 38, beamBg: '#FFFFFF', beamSh: '0 0 8px #FFD86B,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(255,236,170,.5),#040B1A 72%)', sheen: 'rgba(255,240,176,.85)', flash: '#FFF7D6', timer: ['#FFD86B', '#9FE6F2', '7s steps(14)'], sub: '#FFF0B0', pt: '#FFFFFF' },
  // F01 REPORT（ボードの値のまま）
  re: { frame: 'linear-gradient(120deg,#9FE6F2 0%,#EAF6FF 28%,#55BDCE 62%,#FFD86B 100%)', body: 'linear-gradient(180deg,#0B2A4C,#040B1A)', glow: '0 0 12px rgba(159,230,242,.5)', beamTop: 34, beamBg: '#FFFFFF', beamSh: '0 0 8px #55BDCE,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(159,230,242,.38),#040B1A 72%)', sheen: 'rgba(216,250,255,.8)', flash: '#D8FAFF', timer: ['#55BDCE', '#FFD86B', '7s steps(14)'], sub: '#C4DDEC', pt: '#FFFFFF' },
  rl: { frame: 'linear-gradient(120deg,#FFF0B0 0%,#FFD86B 38%,#F2B83A 66%,#9FE6F2 100%)', body: 'linear-gradient(180deg,#0B2A4C,#040B1A)', glow: '0 0 12px rgba(255,216,107,.55)', beamTop: 34, beamBg: '#FFFFFF', beamSh: '0 0 8px #FFD86B,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(255,236,170,.45),#040B1A 72%)', sheen: 'rgba(216,250,255,.8)', flash: '#D8FAFF', timer: ['#55BDCE', '#FFD86B', '7s steps(14)'], sub: '#FFF0B0', pt: '#FFFFFF' },
  // PARTY: 金・珊瑚・水色の枠と強い光・点線は登場の終わりまで
  pa: { frame: 'linear-gradient(120deg,#FFF0B0 0%,#FFD86B 28%,#FF8A98 58%,#9FE6F2 100%)', body: 'linear-gradient(180deg,#123A66,#040B1A)', glow: '0 0 18px rgba(255,216,107,.7)', beamTop: 36, beamBg: '#FFFFFF', beamSh: '0 0 10px #FFD86B,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(255,236,170,.55),#040B1A 72%)', sheen: 'rgba(255,240,176,.9)', flash: '#FFF7D6', timer: ['#FFD86B', '#FF8A98', `${PARTY_TOAST_SECS - 1}s steps(${(PARTY_TOAST_SECS - 1) * 2})`], sub: '#FFF0B0', pt: '#FFFFFF' },
  // 金のおすそわけ（ボード G01 の 3 の値のまま）
  gg: { frame: 'linear-gradient(120deg,#FFD86B 0%,#FFF0B0 30%,#F2B83A 65%,#55BDCE 100%)', body: 'linear-gradient(180deg,#0B2A4C,#040B1A)', glow: '0 0 12px rgba(255,216,107,.45)', beamTop: 36, beamBg: '#FFFFFF', beamSh: '0 0 8px #FFD86B,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(255,216,107,.42),#040B1A 72%)', sheen: 'rgba(255,240,176,.8)', flash: '#FFF7D6', timer: ['#FFD86B', '#55BDCE', '7s steps(14)'], sub: '#C4DDEC', pt: '#FFFFFF' },
  pr: { frame: 'linear-gradient(120deg,#FFD86B 0%,#FFF0B0 30%,#F57AAF 65%,#55BDCE 100%)', body: 'linear-gradient(180deg,#0B2A4C,#040B1A)', glow: '0 0 12px rgba(255,216,107,.45)', beamTop: 36, beamBg: '#FFFFFF', beamSh: '0 0 8px #FFD86B,0 0 2px #FFFFFF', well: 'radial-gradient(circle,rgba(255,216,107,.42),#040B1A 72%)', sheen: 'rgba(255,240,176,.8)', flash: '#FFF7D6', timer: ['#FFD86B', '#F57AAF', '7s steps(14)'], sub: '#C4DDEC', pt: '#FFFFFF' },
};
/** 泡 [left, top, 小さい, 遅れ秒]（R02 の座標・通知の左上から）。右側の泡は通知の幅 w から */
const BUBS: Record<Fx, (w: number) => [number, number, boolean, number][]> = {
  ev: () => [[26, 16, false, 1.02], [40, 12, true, 1.18], [52, 18, false, 1.34]],
  se: (w) => [[w, 20, false, 0.8], [w + 30, 14, true, 0.95], [w + 16, 24, false, 1.1], [26, 16, true, 1.7]],
  fi: () => [[22, 16, false, 1.3], [36, 10, true, 1.42], [50, 18, false, 1.55], [30, 22, true, 1.7]],
  oo: () => [[46, 14, false, 1.5]],
  li: () => [[24, 14, false, 2.25], [38, 10, true, 2.4], [52, 16, false, 2.55]],
  pr: () => [],
  gg: () => [],
  pa: () => [[22, 14, false, 1.3], [36, 10, true, 1.45], [50, 18, false, 1.6], [30, 24, true, 1.9]],
  // 封筒が沈む間の泡（F01）
  re: () => [[30, 22, false, 0.8], [44, 16, true, 0.98], [38, 12, false, 1.36]],
  rl: () => [[30, 22, false, 0.8], [44, 16, true, 0.98], [38, 12, false, 1.36]],
};
/** 第4回の金のきらめき（F01）[left, top, 遅れ秒] */
const REPORT_SPARKS: [number, number, number][] = [[14, 8, 2.6], [58, 10, 2.72], [10, 52, 2.66], [62, 56, 2.8]];
const AQUA = 'linear-gradient(180deg,#FFFFFF 0%,#D8FAFF 30%,#9FE6F2 52%,#1F6E8C 52%,#55BDCE 74%,#C9FAFF 100%)';
/** PRESENT の金のきらめき [left, top, 遅れ秒] */
const SPARKS: [number, number, number][] = [[14, 8, 1.7], [58, 12, 1.82], [10, 52, 1.76], [62, 56, 1.9]];

export function XmasToastCard({ item, more = 0, wide, out = false, onTap }: { item: ToastItem; more?: number; wide: boolean; out?: boolean; onTap: () => void }) {
  const w = toastWidth(item, wide);
  const slotRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLButtonElement>(null);
  const [done, setDone] = useState(false);
  const fx = fxOf(item);
  useLayoutEffect(() => {
    const sp = toastSpeed();
    if (sp === 1) return;
    try {
      for (const an of slotRef.current?.getAnimations({ subtree: true }) ?? []) an.playbackRate = sp;
    } catch {
      /* 古い端末は通常の速さ */
    }
  }, [out]);
  // 入場の保険（トロフィーの通知と同じ）: 1.5 秒で描き終わっていなければ最後の状態に・3.6 秒でも（PRESENT は 12/26 の札が 3.62 秒なので 4.1 秒）
  useEffect(() => {
    const sp = toastSpeed();
    const check = window.setTimeout(() => {
      const el = ref.current;
      if (el && /100%/.test(getComputedStyle(el).clipPath || '')) setDone(true);
    }, 1500 / sp);
    const t = window.setTimeout(() => setDone(true), (fx === 'pr' ? 4100 : fx === 're' || fx === 'rl' ? 3000 : 3600) / sp);
    return () => {
      window.clearTimeout(check);
      window.clearTimeout(t);
    };
  }, [fx]);

  const x = item.xmas;
  const trophy = item.kind === 'xmasTrophy';
  const oops = fx === 'oo';
  // R02 の 6 種以外（A05・A06・E01 の出来事）: 赤 = 贈り物・ライブ（ボード A05・A06-10）・水色 = 光の糸・ほかは金
  const tone = x?.icon === 'gift' || x?.icon === 'live' ? 'red' : x?.icon === 'thread' ? 'sea' : 'gold';
  const f = fx ? FX[fx] : null;
  const frame = f
    ? f.frame
    : x?.icon === 'mini'
      ? 'linear-gradient(120deg,#FFF0B0 0%,#FFD86B 35%,#55BDCE 70%,#1E5AA8 100%)'
    : tone === 'red'
      ? 'linear-gradient(120deg,#FF3B53 0%,#FF8A98 35%,#FFD86B 70%,#F2B83A 100%)'
      : 'linear-gradient(120deg,#55BDCE 0%,#9FE6F2 35%,#FFD86B 70%,#F2B83A 100%)';
  const glow = f ? f.glow : tone === 'red' ? '0 0 12px rgba(255,59,83,.45)' : '0 0 12px rgba(85,189,206,.5)';
  // 節目の生き物: 残り時間の点線も登場の長さ（入場の 0.7 秒の後・畳む前に終わる・ボード E14）
  const sea = seaToastN(item);
  const party = isPartyToast(item);
  const secs = sea != null ? SEA_SECS[sea]! : party ? PARTY_TOAST_SECS : null;
  const timer = f ? f.timer : secs != null ? ['#55BDCE', '#FFD86B', `${secs - 1}s steps(${Math.round((secs - 1) * 2)})`] : ['#55BDCE', '#FFD86B', ''];
  const report = fx === 're' || fx === 'rl';
  const tap = item.xmas?.open === 'tickets' ? 'タップでチケット' : fx === 'gg' ? 'タップで科目をえらぶ' : trophy ? 'タップで詳細' : report ? 'タップでレポート' : 'タップでツリー';
  const aria = `${item.head}。${item.main.replace(/\|/g, '')}。${item.sub ?? ''}。${tap}`;
  const Icon = x && x.icon !== 'trophy' && x.icon !== 'ticket' ? ICON[x.icon] : null;
  const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

  // アイコン（R02 の 6 種は中の絵が動く・ほかは枠ごと落ちる）
  const icon =
    report ? (
      <>
        {fx === 'rl' && <span className="xn-a xn-rays xn-rays-rl" aria-hidden="true" />}
        <ReportEnvelope last={fx === 'rl'} />
      </>
    ) : fx === 'li' ? (
      <>
        <span className="xn-a xn-rays" aria-hidden="true" />
        <img className="xn-a xn-star" src={STAR_IMG} alt="" width={37} height={39} />
      </>
    ) : fx === 'pa' ? (
      // 光の筋が着地（1.14 秒）で開き、サカバンバスピスがため → のび → にっこり
      <>
        <span className="xn-a xn-rays" aria-hidden="true" style={delay(1.14)} />
        <span className="tt-pop" style={delay(0.62)}>
          <SacaIcon />
        </span>
      </>
    ) : fx === 'pr' ? (
      <span className="tt-pop xn-box" style={delay(1.22)}>
        <svg viewBox="0 0 12 7" width="36" height="21" shapeRendering="crispEdges" aria-hidden="true" style={{ position: 'absolute', left: 3, top: 15 }}>
          <path fill="#06121A" d="M0 0h12v7H0z" />
          <path fill="#FF5A6E" d="M1 0h10v6H1z" />
          <path fill="#FFB0BC" d="M1 0h1v5H1z" />
          <path fill="#B3203E" d="M1 5h10v1H1z" />
          <path fill="#FFD86B" d="M5 0h2v6H5z" />
        </svg>
        <svg className="xn-a xn-lid" viewBox="0 0 14 6" width="42" height="18" shapeRendering="crispEdges" aria-hidden="true">
          <path fill="#FFD86B" d="M3 0h3v2H3zM8 0h3v2H8z" />
          <path fill="#06121A" d="M4 1h1v1H4zM9 1h1v1H9z" />
          <path fill="#06121A" d="M0 2h14v4H0z" />
          <path fill="#FF5A6E" d="M1 3h12v2H1z" />
          <path fill="#FFD6DC" d="M1 3h12v1H1z" />
          <path fill="#FFD86B" d="M6 2h2v3H6z" />
        </svg>
      </span>
    ) : fx === 'gg' ? (
      <span className="tt-pop">
        <svg viewBox="0 0 3 4" width="24" height="32" shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', filter: 'drop-shadow(1px 0 0 #FFFFFF) drop-shadow(-1px 0 0 #FFFFFF) drop-shadow(0 1px 0 #FFFFFF) drop-shadow(0 -1px 0 #FFFFFF)' }}>
          <path fill="#96A0AA" d="M1 0h1v1H1z" />
          <path fill="#FFD86B" d="M0 1h3v3H0z" />
          <path fill="#FFFFFF" fillOpacity=".75" d="M0 1h1v1H0z" />
          <path fill="#B07A1E" d="M2 3h1v1H2z" />
        </svg>
      </span>
    ) : fx === 'oo' ? (
      <span className="xn-a xn-tilt">
        <TrophyIcon grade="Z" size={34} />
      </span>
    ) : fx ? (
      <span className="tt-pop" style={fx === 'se' ? delay(1.3) : undefined}>
        {item.grade === 'E' ? (
          <img src={XMAS_TROPHY_IMG} alt="" width={44} height={40} style={{ display: 'block', imageRendering: 'pixelated', objectFit: 'contain' }} />
        ) : (
          <TrophyIcon grade={item.grade ?? 'B'} size={34} />
        )}
      </span>
    ) : sea != null ? (
      <SeaIcon n={sea} />

    ) : x?.icon === 'star' && /xmas_ms:/.test(x.seenKey ?? item.key) ? (
      // 節目の星は水色（A06-1）・生き物のいない節目（先生が変えたとき）
      <Star c="#9FE6F2" />
    ) : Icon ? (
      <Icon />
    ) : (
      <Star />
    );

  return (
    <div ref={slotRef} className={`tt-slot ev-tslot xn-slot${done ? ' is-done' : ''}${out ? ' is-out' : ''}`} style={{ width: w + 14 }}>
      <span className="tt-beamline tt-beam" aria-hidden="true" style={{ top: f ? f.beamTop : 31, width: w, background: f?.beamBg, boxShadow: f ? f.beamSh : '0 0 8px #9FE6F2,0 0 2px #FFFFFF' }} />
      <button ref={ref} type="button" className="tt-toast tt-in is-ev" style={{ width: w, filter: `drop-shadow(4px 4px 0 #02101E) drop-shadow(${glow})` }} aria-label={aria} onClick={onTap}>
        <span className={`tt-frame tt-px${fx === 'fi' || fx === 'pa' ? ' xn-a xn-shake' : ''}`} style={{ background: frame, padding: 4 }}>
          <span className="tt-body tt-px" style={{ background: f ? f.body : 'linear-gradient(180deg,#0B2A4C,#040B1A)', padding: '8px 10px 11px 8px', gap: 10 }}>
            <span className={`tt-well tt-px2 xn-well${fx ? '' : ' tt-pop'}`} style={{ width: 50, height: 50, background: f ? f.well : 'radial-gradient(circle,rgba(255,216,107,.4),#040B1A 72%)' }}>
              {icon}
            </span>
            <span className="tt-text" style={{ gap: 5 }}>
              <span className="tt-arc tt-chrome tt-head" style={{ backgroundImage: oops ? TIN : fx === 're' ? AQUA : GOLD, fontSize: fx === 'pr' || fx === 'gg' ? 8 : 7, lineHeight: 1 }}>
                {item.head}
              </span>
              {fx === 'se' ? (
                // 隠し: 名前は「???」のまま → サンタのランタンで照らされて打ち出す（R02-2）
                <span className="xn-snamebox">
                  <span className="tt-dot xn-main xn-a xn-sname">
                    <Phr text={item.main} />
                  </span>
                  <span className="tt-arc xn-a xn-sq" aria-hidden="true">
                    ???
                  </span>
                </span>
              ) : (
                <span className={`tt-dot xn-main${fx ? ' xn-a xn-name' : ''}`}>
                  <Phr text={item.main} />
                </span>
              )}
              <span className={`tt-row${fx ? ' xn-a xn-name' : ''}`}>
                {item.sub && (
                  <span className="tt-dot xn-sub" style={f ? { color: f.sub } : undefined}>
                    {item.sub}
                  </span>
                )}
                {more > 0 && <span className="tt-arc tt-more">ほか {more} 件</span>}
                {item.pt != null ? (
                  <span className="tt-arc tt-pt" style={f ? { color: f.pt } : undefined}>
                    +{item.pt}PT
                  </span>
                ) : item.xmas?.open !== undefined ? (
                  <span className="tt-arc tt-pt">TAP ▶</span>
                ) : null}
              </span>
              {fx === 'rl' && (
                // 4 回分の段がメロディに合わせて満ちる（F01-8）
                <span className="xn-lbar" aria-hidden="true">
                  <span className="xn-a xn-rbar-in" />
                </span>
              )}
              {fx === 'li' && (
                // 8 段のバーがメロディの 8 音で満ちる（R02-5）
                <span className="xn-lbar" aria-hidden="true">
                  <span className="xn-a xn-lbar-in" />
                </span>
              )}
            </span>
            <span className="tt-scan" />
            {f?.sheen && <span className="xn-a xn-sheen" aria-hidden="true" style={{ width: fx === 'li' ? 40 : 34, background: `linear-gradient(90deg,rgba(0,0,0,0),${f.sheen},rgba(0,0,0,0))` }} />}
            <span className="tt-flashbox tt-flash" style={f ? { background: f.flash } : undefined} />
            <span className="tt-timerbox">
              <span
                className="tt-timer ev-timer"
                style={{
                  background: `repeating-linear-gradient(90deg,${timer[0]} 0 8px,rgba(0,0,0,0) 8px 10px,${timer[1]} 10px 18px,rgba(0,0,0,0) 18px 20px)`,
                  animation: timer[2] ? `ttTimer ${timer[2]} .7s both` : undefined,
                }}
              />
            </span>
          </span>
        </span>
        {(fx === 'fi' || fx === 'pa') && <span className="tt-burst xn-burst" aria-hidden="true" style={fx === 'pa' ? delay(1.14) : undefined} />}
        {fx === 'pa' && (
          <>
            {SPARKS.map(([l, t, d], i) => (
              <span key={i} className="xn-a xn-spark" aria-hidden="true" style={{ left: l, top: t, ...delay(d - 0.5) }} />
            ))}
            {/* 右端へサカバンバスピスが跳ねて来て、ぴょんぴょん */}
            <span className="xn-santa xn-a xn-swalk" aria-hidden="true" style={{ left: w - 12, ...delay(1.3) }}>
              <span className="xn-a xn-sglow" style={delay(1.9)} />
              <span className="xn-a xn-sbob" style={{ ...delay(1.9), animationIterationCount: 8 }}>
                <SacaIcon />
              </span>
            </span>
          </>
        )}
        {fx === 'se' && (
          <>
            <span className="xn-a xn-lbeam" aria-hidden="true" style={{ width: w - 60 }} />
            <span className="xn-santa xn-a xn-sdown" aria-hidden="true" style={{ left: w - 8 }}>
              <span className="xn-a xn-sglow" />
              <SantaImg />
            </span>
          </>
        )}
        {fx === 'pr' && (
          <>
            {SPARKS.map(([l, t, d], i) => (
              <span key={i} className="xn-a xn-spark" aria-hidden="true" style={{ left: l, top: t, ...delay(d) }} />
            ))}
            <span className="xn-santa xn-a xn-swalk" aria-hidden="true" style={{ left: w - 8 }}>
              <span className="xn-a xn-sglow" style={delay(1.22)} />
              <span className="xn-a xn-sbob">
                <SantaImg />
              </span>
            </span>
          </>
        )}
        {fx === 'gg' &&
          SPARKS.map(([l, t, d], i) => <span key={`gs${i}`} className="xn-a xn-spark" aria-hidden="true" style={{ left: l, top: t, ...delay(d) }} />)}
        {fx === 'rl' &&
          REPORT_SPARKS.map(([l, t, d], i) => <span key={`rs${i}`} className="xn-a xn-spark" aria-hidden="true" style={{ left: l, top: t, ...delay(d) }} />)}
        {fx &&
          BUBS[fx](w).map(([l, t, s, d], i) => (
            <span key={i} className={`xn-a xn-bub${s ? ' is-s' : ''}${fx === 'oo' ? ' is-slow' : ''}`} aria-hidden="true" style={{ left: l, top: t, ...delay(d) }} />
          ))}
        {x?.stamp && (
          <span className={`tt-stamp1 tt-arc tt-stamp xn-stamp is-${fx ?? tone}`} aria-hidden="true">
            {x.stamp}
          </span>
        )}
      </button>
    </div>
  );
}

const TICKET_NAME = ['', '星', 'ベル', 'ヒイラギ', 'キャンドル', '靴下', 'トナカイ', '雪だるま', 'プレゼントの箱', 'サンタの錨'];

/**
 * 当選の場面（ボード A07-6・L02-1）: PRESENT の通知の曲のあと、暗くした上にチケットが下から回りながら上がり、光がひと筋走る・サンタが歩いて来る。
 * 「チケットを見る」でチケット画面・外をタップで閉じる。2 秒で最後の形に（LIFF で凍っても見える）
 */
export function XmasWinScene({ item, onClose }: { item: ToastItem; onClose: (open: boolean) => void }) {
  const [done, setDone] = useState(false);
  const v = xmasVariant((item as ToastItem & { xmasVariant?: number | null }).xmasVariant);
  useEffect(() => {
    xmasSfx(lotteryWin, 0.05);
    const t = window.setTimeout(() => setDone(true), 2000 / toastSpeed());
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className={`xn-win${done ? ' is-done' : ''}`} role="dialog" aria-label="サンタさんからのプレゼント（チケットが当たった）" onClick={() => onClose(false)}>
      <div className="xn-win-col">
        <span className="xn-win-scale">
          <span className="xn-a xn-tup">
            <span className="xn-tkt">
              <span className="xn-tkt-in">
                <span className="tt-arc xn-tkt-no">No.{v}</span>
                <XmasTicketArt variant={v} size={54} className="xn-tkt-art" />
                <span className="xn-tkt-name">{TICKET_NAME[v]}</span>
                <span className="xn-a xn-tsweep" aria-hidden="true" />
              </span>
            </span>
          </span>
        </span>
        <button
          type="button"
          className="xn-win-btn"
          onClick={(e) => {
            e.stopPropagation();
            onClose(true);
          }}
        >
          チケットを見る
        </button>
      </div>
      <span className="xn-a xn-wwalk" aria-hidden="true">
        <SantaImg w={116} h={108} />
      </span>
    </div>
  );
}
