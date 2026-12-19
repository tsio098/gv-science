/**
 * お正月「RULE THE WAVES」のロゴ H2 の部品（ホームのバナー H01・ツリーのノード T01b・束 I）。
 * 寸法と色はボードの控え（_newyear_tools/board_1218/H01_banner_node・T01b_node）のまま。
 * 縞の太陽は水平線（下 1/3）で切れて、下の方ほど太い縞が抜ける。終わった後（END）は金の満月形（縞なし）
 */
import { useId, type CSSProperties } from 'react';

/** 縞（y・高さ）と水平線で切る位置。46 = バナー・36 = ノード */
const SUN = {
  46: { glow: 18, stripes: [[19.52, 1.08], [23.28, 1.32], [26.72, 1.6]], cut: 29.92 },
  36: { glow: 12, stripes: [[15.39, 0.81], [18.21, 0.99], [20.79, 1.2]], cut: 23.19 },
} as const;

export function NySun({ size, left, top, full }: { size: 46 | 36; left: number; top: number; full?: boolean }) {
  const id = useId().replace(/:/g, '');
  const s = SUN[size], c = size / 2, g = size - 6;
  const color = full ? '#FFD86B' : '#E8323C';
  return (
    <span aria-hidden="true" style={{ position: 'absolute', left, top, width: size, height: size }}>
      <span
        style={{
          position: 'absolute', left: 3, top: 3, width: g, height: g, borderRadius: '50%',
          boxShadow: `0 0 ${full ? s.glow + 4 : s.glow}px rgba(255,138,60,.5)`,
          WebkitMaskImage: 'linear-gradient(180deg,#000 0 67%,transparent 67%)', maskImage: 'linear-gradient(180deg,#000 0 67%,transparent 67%)',
        }}
      />
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <defs>
          <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width={size} height={size}>
            <rect x="0" y="0" width={size} height={size} fill="#fff" />
            {!full && s.stripes.map(([y, h]) => <rect key={y} x="0" y={y} width={size} height={h} fill="#000" />)}
            <rect x="0" y={s.cut} width={size} height={size} fill="#000" />
          </mask>
        </defs>
        <g mask={`url(#${id})`}>
          <circle cx={c} cy={c} r={c} fill={color} fillOpacity=".22" />
          <circle cx={c} cy={c} r={c - 3} fill={color} />
        </g>
      </svg>
    </span>
  );
}

/** 筆の字「海を制す」（Yuji Boku の 4 字だけの部分集合・赤とシアンのずれ）。gl = ずれの幅（バナー 2・ノード 1）*/
export function NyBrush({ gl, style }: { gl: 1 | 2; style: CSSProperties }) {
  const f =
    gl === 2
      ? 'drop-shadow(2px 0 0 #E8323C) drop-shadow(-2px 0 0 rgba(0,229,255,.8)) drop-shadow(0 2px 0 #02050E) drop-shadow(0 0 8px rgba(0,229,255,.35))'
      : 'drop-shadow(1px 0 0 #E8323C) drop-shadow(-1px 0 0 rgba(0,229,255,.85)) drop-shadow(0 1px 0 #02050E)';
  return (
    <span
      aria-hidden="true"
      style={{ position: 'absolute', fontFamily: "'Yuji Boku', 'Hiragino Mincho ProN', serif", whiteSpace: 'nowrap', textAlign: 'center', color: '#FFFFFF', filter: f, ...style }}
    >
      海を制す
    </span>
  );
}
