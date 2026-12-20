/**
 * お正月のチームの色・しるし・飾り（ボード P00〜P04・チームの飾り R06・png_nb/newyear/team_deco）
 *   枠 0〜5 = 紅 白 金 青 翠 藤（本陣の色）・6〜9 = 予備 桃 橙 水色 黒（12-18 14:26 先生）・10 から = 形を使い回して色だけ変える（12-18 先生）
 */
import type { NyBuff } from './nyApi';

export const NY_ASSET = import.meta.env.BASE_URL + 'tree/newyear/';

const COLORS = ['#FF5068', '#EAF0FF', '#FFD84A', '#4F8BFF', '#3DF29A', '#C77DFF', '#FF9ECF', '#FF9A3D', '#59B3E0', '#5B6786'];
const COLOR_JA = ['紅', '白', '金', '青', '翠', '藤', '桃', '橙', '水色', '黒'];
// 5×5 のしるし（ボード P02・P04 の T）。7 チーム目からは 6 つを使い回す
const GLYPHS = [
  'M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z',
  'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v1H0zM1 3h3v1H1zM2 4h1v1H2z',
  'M2 0h1v1H2zM0 1h5v1H0zM1 2h3v1H1zM1 3h1v1H1zM3 3h1v1H3zM0 4h1v1H0zM4 4h1v1H4z',
  'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z',
  'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z',
  'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM1 2h3v1H1zM0 4h5v1H0z',
];
const DECO = ['ebi', 'hotate', 'tatsu', 'tobiuo', 'kame', 'tako', 'tai', 'hamaguri', 'iruka', 'konbu'];
/** 遠くの船（P00）の灯りの色の名前 */
export const FAR_KEYS = ['beni', 'haku', 'kin', 'ao', 'waka', 'fuji'];

/** 10 チームを超えた分の色（形は使い回し・色相を回す）。shortcut: 11 チーム目からの色は色相を回すだけ・決まった色にするならここに足す */
const hueTurn = (slot: number) => (slot < 10 ? 0 : (Math.floor(slot / 10) * 137) % 360);

function shift(hex: string, deg: number) {
  if (!deg) return hex;
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + deg + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return '#' + [r, g, b].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}

export const teamColor = (slot: number) => shift(COLORS[slot % 10], hueTurn(slot));
export const teamColorJa = (slot: number) => COLOR_JA[slot % 10] + (slot >= 10 ? String(Math.floor(slot / 10) + 1) : '');
export const teamGlyph = (slot: number) => GLYPHS[slot % 6];
/** 飾りの絵（132 マス）と、11 チーム目からの色の回し方（CSS の filter） */
export const decoArt = (item: string | null | undefined): { src: string; filter?: string } | null => {
  const m = /^ny(\d+)$/.exec(item || '');
  if (!m) return null;
  const slot = Number(m[1]), deg = hueTurn(slot);
  return { src: `${NY_ASSET}deco/${DECO[slot % 10]}.png`, filter: deg ? `hue-rotate(${deg}deg)` : undefined };
};

export const BUFFS: { id: NyBuff; name: string; lv: [string, string, string] }[] = [
  { id: 'speed', name: '速攻', lv: ['攻撃の解答時間 −1 秒/問', '攻撃の解答時間 −2 秒/問', '攻撃の解答時間 −3 秒/問'] },
  { id: 'wall', name: '鉄壁', lv: ['守る側の支援 +1 秒/マス', '守る側の支援 +2 秒/マス', '守る側の支援 +3 秒/マス'] },
  { id: 'link', name: '連携', lv: ['味方の支援 +5%', '味方の支援 +10%', '味方の支援 +15%'] },
  { id: 'flank', name: '包囲術', lv: ['挟撃・鶴翼 +5%', '挟撃・鶴翼 +10%', '挟撃・鶴翼 +15%'] },
  { id: 'pioneer', name: '開拓', lv: ['中立を取る正答率 55%', '中立を取る正答率 50%', '中立を取る正答率 45%'] },
  { id: 'logi', name: '兵站', lv: ['配布と同じアイテムが 4 日に 1 回', '配布と同じアイテムが 3 日に 1 回', '配布と同じアイテムが 2 日に 1 回'] },
];
export const buffName = (id: NyBuff | null | undefined) => BUFFS.find((b) => b.id === id)?.name ?? '';

/* 時刻（JST） */
const JST = 9 * 3600_000;
export const hm = (t: number) => {
  const d = new Date(t + JST);
  return `${d.getUTCHours()}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
};
export const mdhm = (t: number) => {
  const d = new Date(t + JST);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()} ${hm(t)}`;
};
/** あと n 日 h:mm（P00・P01 の右上）*/
export const leftText = (to: number, now: number) => {
  const ms = Math.max(0, to - now), d = Math.floor(ms / 86400_000), h = Math.floor((ms % 86400_000) / 3600_000), m = Math.floor((ms % 3600_000) / 60_000);
  return `あと ${d ? d + ' 日 ' : ''}${h}:${String(m).padStart(2, '0')}`;
};
/** 残り h:mm:ss（P03 のバンド）*/
export const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
