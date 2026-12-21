/**
 * ランキングのアイコンの飾り（クリスマスのシークレットサンタの中身 6 種・2026-11-26 決定・ボード E09）。
 * 絵は public/tree/brand/ev/xmas/gift_deco_paths.json（44×44 マスの SVG パス・タイルはセルの 11〜33 マス）を初めて要るときに 1 回だけ取る
 * （ランキングは本体のチャンクなので絵のデータを入れない）。タイルの外に 2 倍のセルを重ねる（外側 4 マスは空いている＝はみ出さない）
 */
import { useEffect, useState, type ReactNode } from 'react';
import '../../../../styles/tree-xmas-social.css';
import { decoArt } from '../newyear/nyTeams';

/** Proxy の中身の名前（src/xmas.js GIFT_ITEMS）→ 絵の名前 */
const ART: Record<string, string> = { holly: 'holly', snow: 'snow', bell: 'bell', santa_hat: 'hat', coral: 'coral', star_wreath: 'wreath' };
/** 名前・出やすさの札・札の色（ボード E09）*/
export const DECO_NAME: Record<string, string> = { santa_hat: 'サンタ帽', holly: 'ヒイラギ', snow: '雪の結晶', bell: '金の鐘', coral: '珊瑚と泡', star_wreath: '星のリース' };
export const DECO_RARE: Record<string, [string, string]> = {
  santa_hat: ['NICE · 15%', '#FF8A98'],
  holly: ['22%', '#A9D9C2'],
  snow: ['22%', '#CFF4FA'],
  bell: ['22%', '#FFE9A0'],
  coral: ['NICE · 15%', '#F9B3E4'],
  star_wreath: ['RARE · 4%', '#FFD86B'],
};

type Paths = Record<string, [string, string][]>;
let cache: Paths | null = null;
let loading: Promise<Paths | null> | null = null;
function loadPaths(): Promise<Paths | null> {
  if (cache) return Promise.resolve(cache);
  loading ??= fetch('/tree/brand/ev/xmas/gift_deco_paths.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => (cache = (j && j.items) || null))
    .catch(() => {
      loading = null; // 次に開いたときにもう一度
      return null;
    });
  return loading;
}
export function useDecoPaths(on: boolean) {
  const [p, setP] = useState<Paths | null>(cache);
  useEffect(() => {
    if (!on || p) return;
    let alive = true;
    void loadPaths().then((x) => alive && x && setP(x));
    return () => {
      alive = false;
    };
  }, [on, p]);
  return p;
}

/** 飾りの絵だけ（size = 44 マスのセルの px）*/
export function DecoArt({ item, size, paths }: { item: string; size: number; paths: Paths | null }) {
  // お正月のチームの飾り（'ny' + 枠・132px の絵 = 44 マス × 3）
  const ny = decoArt(item);
  if (ny) return <img src={ny.src} width={size} height={size} alt="" aria-hidden="true" style={{ display: 'block', imageRendering: size < 132 ? 'auto' : 'pixelated', filter: ny.filter }} />;
  const art = paths?.[ART[item] ?? ''];
  if (!art) return null;
  return (
    <svg viewBox="0 0 44 44" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block' }}>
      {art.map(([fill, d], i) => (
        <path key={i} fill={fill} d={d} />
      ))}
    </svg>
  );
}

/** タイル（頭文字の四角）に飾りを重ねる。tile = タイルの px（セルはその 2 倍・中心をそろえる）*/
export function DecoTile({ item, tile, paths, children }: { item: string | null | undefined; tile: number; paths: Paths | null; children: ReactNode }) {
  if (!item) return <>{children}</>;
  return (
    <span className="xm-deco" aria-label={`飾り: ${DECO_NAME[item] ?? (decoArt(item) ? 'チームの飾り' : item)}`}>
      {children}
      <span className="xm-deco-art" style={{ width: tile * 2, height: tile * 2, marginLeft: -tile, marginTop: -tile }}>
        <DecoArt item={item} size={tile * 2} paths={paths} />
      </span>
    </span>
  );
}
