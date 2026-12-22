/**
 * お正月 iPad 横（ボード ⑯ iP01〜iP47・12-22）の寸法と座標の写し。
 * スマホ（390×844 の座標）のコードはそのまま。iPad のときだけ、置く直前にこの写しを通す。
 * 決まり: 900px 以上＝左に場面・右 400px の常設パネル（.tr-dock・クリスマスと同じ）。
 */
import { useEffect, useState } from 'react';

export const NY_WIDE_Q = '(min-width: 900px)';
export const NY_DOCK = 400;
/** 対戦の場面の設計の大きさ（iPad 横 1194×834 からパネルを除いた所）*/
export const NY_SCENE = { w: 794, h: 834 } as const;

/** iPad 横（≥900px）か。横のあいだは窓の大きさが変わるたびに描き直す（nyWideStage が窓の大きさを読む）*/
export function useNyWide(): boolean {
  const read = () => (typeof window !== 'undefined' && window.matchMedia?.(NY_WIDE_Q).matches ? window.innerWidth * 1e5 + window.innerHeight : 0);
  const [size, setSize] = useState(read);
  useEffect(() => {
    const f = () => setSize(read());
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return size > 0;
}

export interface NyFit { s: number; x: number; y: number }
/** 対戦の場面（794×834）を左の場所に収める。transform-origin は 0 0。余りは背景の絵で埋める（.nyd-wide-bg）*/
export function nySceneFit(vw: number, vh: number): NyFit {
  const w = Math.max(1, vw - NY_DOCK), h = Math.max(1, vh);
  const s = Math.min(w / NY_SCENE.w, h / NY_SCENE.h);
  return { s, x: (w - NY_SCENE.w * s) / 2, y: (h - NY_SCENE.h * s) / 2 };
}

export type NyBattle = 'boss' | 'duel';
/** [スマホの x, y] → [iPad の X, Y] と倍率。上（y < 400）＝相手・下＝自分 */
const MAP = {
  boss: { foe: [136, 112, 410, 104, 1.5], me: [8, 450, 56, 492, 4 / 3] },
  duel: { foe: [140, 128, 444, 150, 4 / 3], me: [8, 450, 56, 492, 4 / 3] },
} as const;
export function nyMap(kind: NyBattle, x: number, y: number): { x: number; y: number; k: number } {
  const [ox, oy, X, Y, k] = MAP[kind][y < 400 ? 'foe' : 'me'];
  return { x: X + (x - ox) * k, y: Y + (y - oy) * k, k };
}
/** 数字（pop）: 左上の位置を写し、字は 1.4 倍 */
export const NY_POP_K = 1.4;
export function nyPopAt(kind: NyBattle, p: { x: number; y: number; size: number }) {
  const q = nyMap(kind, p.x, p.y);
  return { x: Math.round(q.x), y: Math.round(q.y), size: p.size * NY_POP_K };
}
/** エフェクト（fx）: 中心を写し、大きさも同じ倍率。l・t は左上 */
export function nyFxAt(kind: NyBattle, e: { l: number; t: number; size: number }) {
  const q = nyMap(kind, e.l + e.size / 2, e.t + e.size / 2), size = Math.round(e.size * q.k);
  return { l: Math.round(q.x - size / 2), t: Math.round(q.y - size / 2), size };
}

/** 置き場所（794×834 の中の px）。体は 0×0 の入れ物に scale をかける（中の絵と動きはスマホのまま）*/
export const NY_POS = {
  boss: { left: 410, top: 104, scale: 1.5 },
  foe: { left: 444, top: 150, scale: 4 / 3 },
  me: { left: 56, top: 492, scale: 4 / 3 },
  /** 行動の枠（絵 156 角＝78 の 2 倍・入れ物 176×252）。1 つだけのとき（nSlots 1）は [0] だけ */
  slots: [{ left: 404, top: 540 }, { left: 596, top: 540 }],
  /** 一騎打ちの相手の枠（絵 78 角）*/
  foeSlots: [{ left: 184, top: 176 }, { left: 310, top: 176 }],
  /** ボスの予告（枠 104 角）*/
  tel: { left: 252, top: 150, width: 150 },
  /** チップの列: 相手は下へ・自分は上へ（下端 y=746）伸びる */
  chipsBoss: { left: 400, top: 462, width: 374 },
  chipsFoe: { left: 400, top: 388, width: 374 },
  chipsMe: { left: 22, bottom: 88, width: 374 },
  gauge: { left: 28, top: 64, width: 650, height: 10 },
  hp: { left: 28, bottom: 26, width: 330 },
  total: { left: 390, top: 210, width: 400, size: 78 },
  end: { top: 369, height: 96 },
  /** 説明の札。一覧（パッシブスキル）は幅 480・高さ 500 まで */
  tip: { width: 360, listWidth: 480, listMaxHeight: 500 },
} as const;

/** 状態の札・その場の知らせ（nyStatusFx）の位置。出る場所だけ写し、続けて出た分の段の間はスマホと同じ。
 *  side = 札は x（自分 122・相手 254〜256）・知らせは y（相手 214〜・自分 440〜）で分ける */
export function nyTagAt(kind: NyBattle, t: { x: number; y: number; note?: boolean }): { x: number; y: number } {
  const foe = t.note ? t.y < 400 : t.x >= 200, y0 = foe ? 214 : t.note ? 440 : 548, q = nyMap(kind, t.x, y0);
  return { x: Math.round(q.x), y: Math.min(800, Math.round(q.y + t.y - y0)) };
}
