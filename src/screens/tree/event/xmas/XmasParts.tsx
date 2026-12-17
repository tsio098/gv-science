/**
 * クリスマス「LET THERE BE LIGHT」の部品（ボード Main〈ロゴ B〉・E01・H01）。
 * ロゴは CSS の文字（画像にしない・ボトルの BottleLogo と同じ）。オーナメントは 3×4 ドットの SVG（1 ドット 3px）。
 * ツリーの灯りは Proxy の xmas_state.tree（飾った順の 4 文字ずつ・src/xmas.js encodeLight）を k 番目の枠に置く:
 *   0〜249 = 珊瑚の塔（並びはボードと同じ乱数の順）・250〜399 = 岩壁のひも（左右交互に上から・壁の側から）・400〜 = 水の中の光の泡。
 *   はじめての灯りは 2 個分（枠を 2 つ使う＝見た目は 1 つの大きめの灯り）
 */
import { createContext, type CSSProperties } from 'react';
import { BELLS, PALETTE, SLOT_G, SLOT_T } from './sceneData';

/** E01 の「光らせる」: 自分の分（mine）か仲間の色＝同じ系統の 10 色（group・P03 のボタン）。パネルの行から切り替える */
export type XmasGlow = 'mine' | 'group' | null;
export const XmasGlowCtx = createContext<{ glow: XmasGlow; setGlow: (g: XmasGlow) => void }>({ glow: null, setGlow: () => {} });

export const XMAS_ASSET = '/tree/brand/ev/xmas/';

/**
 * 根元の箱の鍵穴（box_ledge.png の 1 ドット単位・左から XMAS_SUBJECTS の順＝LIGHT）。錠前が開いた合図は鍵穴が黄色に光る（決定 11-03）。
 * 点は box_ledge_lit_1〜5.png と box_ledge.png の差分（b = 縁の橙）。場面 scene@6x と箱の画面 box_ledge@4x の両方で同じ位置（12-09 照合 36/36）
 */
const KEYHOLES = [
  '65,76 66,75 66,76 66,77 66,78b',
  '77,75 77,76 78,75 78,76 78,77 78,78b 79,76',
  '89,74 89,75 90,73 90,74 90,75 90,76b 91,74 91,75',
  '103,70 103,71 104,69 104,70 104,71 104,72b 105,70 105,71',
  '117,62 117,63 118,62 118,63 118,64 118,65b 119,62 119,63',
];
/** lit = 科目ごとの '1'/'0'（memo を崩さないよう文字列）・style で箱の絵と同じ位置と大きさに置く */
export function XmasKeyholes({ lit, style }: { lit: string; style: CSSProperties }) {
  if (!lit.includes('1')) return null;
  return (
    <svg viewBox="0 0 129 97" shapeRendering="crispEdges" aria-hidden="true" style={{ position: 'absolute', pointerEvents: 'none', ...style }}>
      {KEYHOLES.map((h, i) =>
        lit[i] === '1'
          ? h.split(' ').map((p) => {
              const [x, y] = p.split(',').map(parseFloat);
              return <rect key={`${i}-${p}`} x={x} y={y} width={1} height={1} fill={p.endsWith('b') ? '#F2B23A' : '#FFF0A0'} />;
            })
          : null,
      )}
    </svg>
  );
}
export const XMAS_GOLD = '#FFD86B';

/* ── ロゴ（L01 の B）── */
export type XmasLogoSize = 'banner' | 'head' | 'big';
const LOGO: Record<XmasLogoSize, { star: number; small: number; big: number; gap: number }> = {
  banner: { star: 22, small: 7, big: 30, gap: 6 },
  head: { star: 0, small: 7, big: 22, gap: 5 },
  big: { star: 54, small: 16, big: 84, gap: 14 },
};
export function XmasLogo({ size = 'head', style }: { size?: XmasLogoSize; style?: CSSProperties }) {
  const z = LOGO[size];
  return (
    <span role="img" aria-label="LET THERE BE LIGHT" style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: size === 'head' ? 'flex-start' : 'center', gap: z.gap, ...style }}>
      {z.star > 0 && <PxStar size={z.star} style={{ filter: 'drop-shadow(0 0 8px rgba(255,236,170,.9))' }} />}
      <span className="xm-arc" style={{ fontSize: z.small, lineHeight: 1, letterSpacing: '.24em', marginRight: size === 'head' ? 0 : '-.24em', color: '#FFF3C4', textShadow: '1px 1px 0 #02101E', whiteSpace: 'nowrap' }}>
        LET THERE BE
      </span>
      <span className="xm-arc xm-chrome xm-glow" style={{ fontSize: z.big, lineHeight: 1 }}>
        LIGHT
      </span>
    </span>
  );
}

/** 9×9 ドットの星（ロゴ・ノード・トースト）*/
export function PxStar({ size = 22, dim = false, style }: { size?: number; dim?: boolean; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 9 9" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', flex: 'none', ...style }}>
      <path fill={dim ? '#C4DDEC' : '#FFD86B'} d="M4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM3 2h3v5H3zM2 3h5v3H2z" />
      {!dim && <path fill="#FFF0B0" d="M1 1h1v1H1zM7 1h1v1H7zM1 7h1v1H1zM7 7h1v1H7z" />}
      {!dim && <path fill="#FFFFFF" d="M4 3h1v3H4zM3 4h3v1H3z" />}
    </svg>
  );
}

/** オーナメント 1 つ（3×4 ドット）。size = 横の px */
export function PxOrnament({ color, size = 12, style }: { color: string; size?: number; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 3 4" width={size} height={(size * 4) / 3} shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', flex: 'none', ...style }}>
      <path fill="#96A0AA" d="M1 0h1v1H1z" />
      <path fill={color} d="M0 1h3v3H0z" />
      <path fill="#FFFFFF" fillOpacity=".75" d="M0 1h1v1H0z" />
      <path fill="#FFFFFF" fillOpacity=".45" d="M1 2h1v1H1z" />
      <path fill="#000000" fillOpacity=".3" d="M2 3h1v1H2z" />
    </svg>
  );
}

/** はじめての灯り（E12 3 FIRST LIGHT: 白金の 4×5 ドット・ふつうより 1 まわり大きい）。枠の左上（9×12 の電球）からの位置 */
export const FIRST_C = '#FFF6DA';
export function FirstShape({ filter }: { filter?: string }) {
  return (
    <svg viewBox="0 0 4 5" width="12" height="15" shapeRendering="crispEdges" aria-hidden="true" style={{ position: 'absolute', left: -1, top: -2, filter: `${filter ?? ''} drop-shadow(0 0 3px #FFE9A0)` }}>
      <path fill="#D9C27A" d="M1 0h2v1H1z" />
      <path fill={FIRST_C} d="M0 1h4v4H0z" />
      <path fill="#FFFFFF" d="M0 1h1v1H0zM1 2h1v1H1z" />
      <path fill="#E8C870" d="M3 3h1v2H3zM2 4h1v1H2z" />
    </svg>
  );
}

/** 色違い（E12 4 RARE: ヒトデ・クラゲ・貝の 3 種・色は飾った人の色）。形で見分ける（止まっても見える）*/
export function RareShape({ rare, color, filter }: { rare: 's' | 'j' | 'c'; color: string; filter?: string }) {
  const st = (left: number, top: number): CSSProperties => ({ position: 'absolute', left, top, filter });
  if (rare === 's')
    return (
      <svg viewBox="0 0 5 5" width="15" height="15" shapeRendering="crispEdges" aria-hidden="true" style={st(-3, -1)}>
        <path fill={color} d="M2 0h1v1H2zM1 1h3v1H1zM0 2h5v1H0zM1 3h1v1H1zM3 3h1v1H3zM0 4h1v1H0zM4 4h1v1H4z" />
        <path fill="#FFFFFF" fillOpacity=".8" d="M2 1h1v1H2z" />
      </svg>
    );
  if (rare === 'j')
    return (
      <svg viewBox="0 0 5 6" width="15" height="18" shapeRendering="crispEdges" aria-hidden="true" style={st(-3, -2)}>
        <path fill={color} d="M1 0h3v1H1zM0 1h1v1H0zM4 1h1v1H4zM0 2h5v1H0zM0 3h1v1H0zM2 3h1v1H2zM4 3h1v1H4zM1 4h1v1H1zM3 4h1v1H3zM0 5h1v1H0zM2 5h1v1H2zM4 5h1v1H4z" />
        <path fill="#FFFFFF" fillOpacity=".75" d="M1 1h3v1H1z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 5 4" width="15" height="12" shapeRendering="crispEdges" aria-hidden="true" style={st(-3, 0)}>
      <path fill={color} d="M1 0h3v1H1zM0 1h1v1H0zM2 1h2v1H2zM0 2h1v1H0zM2 2h2v1H2zM2 3h1v1H2z" />
      <path fill="#FFFFFF" fillOpacity=".6" d="M1 1h1v1H1zM4 1h1v1H4zM1 2h1v1H1zM4 2h1v1H4z" />
    </svg>
  );
}

/** 鐘（7×8 ドット・E01 の「飾り」）*/
export function PxBell({ size = 42, style }: { size?: number; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 7 8" width={size} height={(size * 8) / 7} shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', ...style }}>
      <path fill="#0A1634" d="M3 0h1v1H3zM2 1h1v1H2zM4 1h1v1H4zM1 2h1v1H1zM5 2h1v1H5zM1 3h1v1H1zM5 3h1v1H5zM1 4h1v1H1zM5 4h1v1H5zM0 5h1v1H0zM6 5h1v1H6zM0 6h1v1H0zM6 6h1v1H6zM2 7h1v1H2zM4 7h1v1H4z" />
      <path fill="#B7EFDF" d="M3 1h1v1H3z" />
      <path fill="#F6E3A6" d="M2 2h1v1H2zM2 3h1v1H2zM2 4h1v1H2zM1 5h1v1H1z" />
      <path fill="#C99A3E" d="M3 2h1v1H3zM4 2h1v1H4zM3 3h1v1H3zM3 4h1v1H3zM2 5h1v1H2zM3 5h1v1H3zM4 5h1v1H4z" />
      <path fill="#7E5B1E" d="M4 3h1v1H4zM4 4h1v1H4zM5 5h1v1H5zM1 6h1v1H1zM2 6h1v1H2zM3 6h1v1H3zM4 6h1v1H4zM5 6h1v1H5z" />
      <path fill="#E8C870" d="M3 7h1v1H3z" />
    </svg>
  );
}

export function PxBack() {
  return (
    <svg viewBox="0 0 8 8" width="14" height="14" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M5 1h1v1H5v1H4v2h1v1h1v1H5V6H4V5H3V3h1V2h1z" fill="#EAF6FF" />
    </svg>
  );
}
export function PxHelp() {
  return (
    <svg viewBox="0 0 6 8" width="12" height="16" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#EAF6FF" d="M1 0h4v1H1zM0 1h1v2H0zM5 1h1v2H5zM4 3h1v1H4zM3 4h1v1H3zM2 4h1v2H2zM2 7h2v1H2z" />
    </svg>
  );
}
export function PxZoom({ zoomed }: { zoomed: boolean }) {
  return (
    <svg viewBox="0 0 9 9" width="18" height="18" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#EAF6FF" d="M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2zM6 6h1v1H6zM7 7h1v1H7zM8 8h1v1H8z" />
      <path fill="#EAF6FF" d={zoomed ? 'M2 3h3v1H2z' : 'M2 3h3v1H2zM3 2h1v3H3z'} />
    </svg>
  );
}

/* ── 色 ── */
export const xmasColor = (color: number | null | undefined) => PALETTE[(((Number(color) || 0) % 50) + 50) % 50] ?? '#EAF6FF';
/** 系統（0〜4）の代表色（系統の名前は見せない・色だけ＝11-04 13:20 先生）*/
export const groupColor = (group: number) => PALETTE[Math.max(0, Math.min(4, group)) * 10 + 3] ?? '#EAF6FF';

/* ── 灯りの並び ── */
export interface XmasLight {
  /** 飾った順（1 始まり・Proxy の seq）*/
  seq: number;
  color: number;
  kind: 'orn' | 'gold';
  first: boolean;
  rare: 's' | 'j' | 'c' | null;
  /** 枠の番号（0〜399）・400 個を超えた分は null（光の泡）*/
  slot: number | null;
}
const RARES = new Set(['s', 'j', 'c']);
/** Proxy の decodeTree と同じ（tree の文字列 → 灯り）*/
export function decodeXmasTree(tree: string, full = 400): XmasLight[] {
  const out: XmasLight[] = [];
  let count = 0;
  const s = String(tree || '');
  for (let i = 0; i + 4 <= s.length; i += 4) {
    const c = s.slice(i, i + 4);
    const k = c[2] ?? 'o';
    if (k === 'x') continue; // 隠した飾り（先生が一時的に外した・12-12）: 描かない・数えない。後ろの seq は並びの位置のまま
    const first = k === 'O' || k === 'G';
    const r = c[3] ?? '-';
    out.push({
      seq: i / 4, // Proxy の xmas_lights.seq（mine・light.seq）と同じ 0 始まり＝並びの位置
      color: parseInt(c.slice(0, 2), 36) || 0,
      kind: k.toLowerCase() === 'g' ? 'gold' : 'orn',
      first,
      rare: RARES.has(r) ? (r as 's' | 'j' | 'c') : null,
      slot: count < full ? Math.min(count, 399) : null,
    });
    count += first ? 2 : 1;
  }
  return out;
}
/** 2 文字ずつの色（小さな光）*/
export const decodeColors = (s: string) => {
  const out: number[] = [];
  for (let i = 0; i + 2 <= String(s || '').length; i += 2) out.push(parseInt(s.slice(i, i + 2), 36) || 0);
  return out;
};
/** 光の糸の端: 灯りの seq・小さな光の番号・（12-05 より前の糸は）色 */
export type XmasThreadEnd = { seq: number } | { small: number } | { color: number };
const SMALL_AT = 30000;
const endOf = (v: number): XmasThreadEnd => (v >= SMALL_AT ? { small: v - SMALL_AT } : { seq: v });
/** 光の糸（'~' + 3 文字 × 2 = 2 人それぞれの最初の灯り。前の形は 4 文字 = 2 人の色・Proxy の encodeThreadOf と同じ）*/
export const decodeThreads = (s: string) => {
  const out: [XmasThreadEnd, XmasThreadEnd][] = [];
  const t = String(s || '');
  for (let i = 0; i < t.length; ) {
    if (t[i] === '~') {
      if (i + 7 > t.length) break;
      out.push([endOf(parseInt(t.slice(i + 1, i + 4), 36) || 0), endOf(parseInt(t.slice(i + 4, i + 7), 36) || 0)]);
      i += 7;
    } else {
      if (i + 4 > t.length) break;
      out.push([{ color: parseInt(t.slice(i, i + 2), 36) || 0 }, { color: parseInt(t.slice(i + 2, i + 4), 36) || 0 }]);
      i += 4;
    }
  }
  return out;
};

/** 枠 k（0〜399）→ 場面の座標（1 ドット 6px の px・電球の左上）。並びはボード E01 と同じ */
const key = (i: number) => {
  const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return v - Math.floor(v);
};
const T_ORDER = SLOT_T.map((_, i) => i).sort((a, b) => key(a) - key(b));
const G_SEQ: number[] = (() => {
  const st0 = [0, 19, 38, 57, 75, 94, 113, 132];
  const sl = [19, 19, 19, 18, 19, 19, 19, 18];
  const out: number[] = [];
  // 251 個目からひもに灯る: 左右交互に上から、岩壁の側から順に
  [0, 4, 1, 5, 2, 6, 3, 7].forEach((s) => {
    const a = Array.from({ length: sl[s]! }, (_, j) => st0[s]! + j);
    if (s >= 4) a.reverse();
    out.push(...a);
  });
  return out;
})();
export function slotXY(k: number): [number, number] {
  const p = k < 250 ? SLOT_T[T_ORDER[k]!]! : SLOT_G[G_SEQ[k - 250]!]!;
  return [p[0] + 3, p[1] + 6];
}
/** 400 個を超えた分の光の泡の位置（塔のまわりの水）*/
export function bubbleXY(i: number): [number, number] {
  return [372 + Math.floor(key(i + 500) * 330), 120 + Math.floor(key(i + 800) * 240)];
}
/** ツリーの輪郭（場面の y → 左右の x・余白込み）。小さな光はこの外に置く（12-06 先生「ツリーに被らないように」）*/
const TREE_EDGE: [number, number, number][] = [[380, 505, 580], [550, 475, 625], [700, 440, 685], [900, 405, 720], [1050, 370, 735], [1200, 340, 765], [1330, 320, 810]];
function onTree(x: number, y: number): boolean {
  if (y < 300) return false; // 星の先（y≈410）の真上だけ空け、もっと上の水には置く（12-17 先生）
  const j = TREE_EDGE.findIndex((e) => e[0] >= y);
  const a = TREE_EDGE[Math.max(0, j - 1)]!, b = TREE_EDGE[Math.max(0, j)]!;
  const t = b[0] === a[0] ? 0 : (y - a[0]) / (b[0] - a[0]);
  return x + 12 > a[1] + (b[1] - a[1]) * t && x < a[2] + (b[2] - a[2]) * t;
}
const onBell = (x: number, y: number) => BELLS.some((b) => Math.abs(x - b[0] * 6) < 40 && y > b[1] * 6 - 16 && y < b[1] * 6 + 56);
/** 小さな光（60〜79%）の位置（ツリーの両脇と頂上より上の水・y 190〜1320＝箱より上・190 はスマホで一番上までスクロールしたときぷくの文字がヘッダーに入らない高さ）*/
export function smallXY(i: number): [number, number] {
  let p: [number, number] = [250, 600];
  for (let k = 0; k < 64; k++) {
    p = [240 + Math.floor(key(i + 1300 + k * 4000) * 590), 190 + Math.floor(key(i + 1700 + k * 4000) * 1130)];
    if (!onTree(p[0], p[1]) && !onBell(p[0], p[1])) return p;
  }
  return [250, p[1]]; // 64 回続けて外れることはまず無い（左の端へ）
}
/** 鐘の位置（場面の px・ボタンの左上）*/
export const bellXY = (i: number): [number, number] => {
  const b = BELLS[i]!;
  return [b[0] * 6 + 3 - 22, b[1] * 6];
};
export { BOX_RECT, DOOR_RECT } from './xmasRects';

/* ── 文言 ── */
export const XMAS_SUBJECT_JA: Record<string, string> = {
  chemistry: '化学',
  biology: '生物',
  'chemistry-basic': '化学基礎',
  'biology-basic': '生物基礎',
  'earth-basic': '地学基礎',
};
/** 完成度（%・切り捨て）*/
export const xmasPct = (count: number, full: number) => Math.min(100, Math.floor((Math.min(count, full) * 100) / Math.max(1, full) + 1e-9));
/** 次のチケットまで（30% から 10% ごと）*/
export function nextTicketText(count: number, full: number) {
  const th = [3, 4, 5, 6, 7, 8, 9, 10].map((t) => Math.ceil((full * t) / 10));
  const next = th.find((t) => t > count);
  return next != null ? `あと ${next - count} 個でチケット抽選 +1` : 'チケット抽選 8 枚';
}
/** 文節の「|」で区切った文を折り返しの塊にする */
export function Phrases({ text }: { text: string }) {
  return (
    <>
      {text.split('|').map((w, i) => (
        <span key={i} className="xm-ph">
          {w}
        </span>
      ))}
    </>
  );
}
