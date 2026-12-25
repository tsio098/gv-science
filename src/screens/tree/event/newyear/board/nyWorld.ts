// @ts-nocheck — ボード M01 の描画コード（three.js r128・素の JS）をほぼそのまま移したもの。型は付けない
/**
 * お正月の立体の盤面（束 C・ボード M01／見本 9rE5Kd1aGZmLfeQZhpv2ix・コマ 6jAJWD6cnDR4zKN3ETb7z6）
 *   - 色・形・水面・低い解像度の描き方・操作は M01 のまま。見本の 61 マスの代わりに Proxy GET /tree/newyear/board の盤面を描く
 *   - 霧（自軍から 2 マスより先）= 暗い水と枠だけ・建物も岩も出さない／まだ開いていないマスは格子なし
 *   - 盤面を取り直したら update(data) で建物・コマ・印を作り直す（カメラはそのまま）
 * Claude の仮（やること.md に 1 行）: 近くのボス x0〜x5 = §9 の表の順／占領されたボスは渦とボスを消してチームの色のマス＋錨（12-21）
 */
import * as THREE from 'three';
import { nyGl, nyRenderer } from './nyGl';

export interface NyWorldData {
  map: string;
  day: number;
  /** マスの数 × 6 文字（霧・まだ開いていないマスは ??????）*/
  cells: string;
  slot: number | null;
  isolated: number[];
  marks: { cell: number; kind: string; slot: number }[];
  koma: { cell: number; slot: number; name: string; me: boolean; hit?: boolean }[];
  /** 自分のコマを動かせる数（1 以上なら、コマの隣の自軍の海が緑の点線）*/
  moves?: number;
}
export interface NySheet {
  i: number;
  title: string; g: string; c: string; numK: string; num: string; numSub: string; numC: string;
  tags: { t: string; i: string; c: string; bd: string; bg: string }[];
  condK: string; cond: string; condC: string;
  /** 押せるボタン（attack / capture / reinforce / boss）と支援 */
  act: string; btn: string; sup: boolean; why: string;
  /** 自分のコマを動かせるマス（ボード I01）*/
  mv: boolean;
}

export const NY_BOSS_NAMES = ['ダイオウイカ', 'ミツクリザメ', 'リュウグウノツカイ', 'ダイオウグソクムシ', 'チョウチンアンコウ', 'デメニギス', 'フクロウナギ'];
const BOSS_BUFF = ['占領した子の 1 日の挑戦 +1', 'チームの攻撃の解答時間 −2 秒/問', '毎朝 チームの 1 人に 魚雷・偵察・機雷のどれか', '占領した子に要塞化 1', 'チームの守る側の支援 +3 秒/マス', '味方の支援 ×1.3', '挟撃・鶴翼 +15%'];
export const BOSS_IMG = ['boss_squid', 'boss_goblin', 'boss_oarfish', 'boss_isopod_v2_side', 'boss_anglerfish', 'boss_barreleye', 'boss_gulper'];

type BootOpt = { onSelect: (s: NySheet | null) => void; teamName: (slot: number) => string };
/** 盤面を立ち上げる。途中で失敗したら、作りかけの描画のメモリも返してから投げ直す */
export function bootWorld(stage: HTMLElement, asset: string, OPT: BootOpt) {
  const made = [];
  try { return boot(stage, asset, OPT, made); } catch (e) { made.forEach((r) => { r.dispose(); r.domElement.remove(); }); throw e; }
}
function boot(stage: HTMLElement, asset: string, OPT: BootOpt, made) {
  const LITE = nyGl.lite, FLAT = nyGl.flat;
  const T = THREE;
  // ---------- 色（48 色。この中にない色は出さない）
  const TEAM = [ // 明るい・中・暗い・海（明）・海（暗）
   ['#FF5068','#C8304A','#8E2238','#45142E','#2A0C22'], ['#EAF0FF','#C6CEDF','#6E7896','#2E3552','#1C2238'], ['#FFD84A','#C9952E','#8A6A1C','#3A2E1A','#241C12'],
   ['#4F8BFF','#3460C0','#24407A','#142C66','#0C1C45'], ['#3DF29A','#22B070','#1A7A52','#0E3A3A','#0A2628'], ['#C77DFF','#7A44B0','#3A1F5C','#2A1648','#1A0E30']];
  const PAL = [...new Set(['#02050F','#050B1E','#0A1530','#0F1F45','#16305E','#1E4A7A','#2A6E9A','#3FA7C9','#7FE3F0','#00E5FF',
   '#3A0F2A','#6E1430','#B01E36','#E8364A','#FF5A3C','#FF8A3A','#FFC15A','#FFE9A8',
   '#4A5373','#98A2BC','#EEF2FA','#2A1A16','#4A2E22','#6E4630','#9A6A44','#FFFFFF', ...TEAM.flat()])];
  while (PAL.length < 64) PAL.push(PAL[0]);
  const W3 = (q, r) => [43.30127 * (q + r / 2), 37.5 * r];
  const K = (q, r) => q + ',' + r;
  const DIRS = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
  const N = 36, OFF = 18;   // マスの表（地図は q, r = −17〜17）

  // ---------- 地図（形は固定・中身は update で）
  let cells = new Map(), list = [], M = null, iso = new Set(), KOMA = [], dayNow = 1;
  function parseMap(map) {
    list = map.split(';').map((s, i) => { const [q, r, t, d] = s.split(','); return { i, q: +q, r: +r, t, day: +d,
      kind: t === 's' ? '' : t === 'r' ? 'rock' : t[0] === 'b' ? 'hq' : 'boss', base: t[0] === 'b' ? +t.slice(1) : -1, boss: t === 'c' ? 0 : t[0] === 'x' ? +t.slice(1) + 1 : -1,
      own: -1, def: 0, vis: 0, ch: 0, mk: '' }; });
    cells = new Map(list.map((c) => [K(c.q, c.r), c]));
  }
  const nb = (c, k) => cells.get(K(c.q + DIRS[k][0], c.r + DIRS[k][1])) || null;
  const nbrs = (c, f) => DIRS.map((_, k) => nb(c, k)).filter((n) => n && f(n));

  // ---------- 形を作る道具（色つき・平らな面）
  const M4 = (x, y, z, ry, rx, rz, s, sy, sz) => new T.Matrix4().compose(new T.Vector3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new T.Vector3(s == null ? 1 : s, sy == null ? (s == null ? 1 : s) : sy, sz == null ? (s == null ? 1 : s) : sz));
  const LAMB = new T.MeshLambertMaterial({ vertexColors: true });
  class B {
    constructor() { this.p = []; this.c = []; }
    add(g, col, m) { const gg = g.index ? g.toNonIndexed() : g; if (m) gg.applyMatrix4(m); const a = gg.attributes.position.array, c = new T.Color(col); for (let i = 0; i < a.length; i += 3) { this.p.push(a[i], a[i + 1], a[i + 2]); this.c.push(c.r, c.g, c.b); } return this; }
    mesh(mat = LAMB) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m; }
  }
  const box = (w, h, d) => new T.BoxGeometry(w, h, d).translate(0, h / 2, 0);
  const cyl = (rt, rb, h, seg) => new T.CylinderGeometry(rt, rb, h, seg || 6).translate(0, h / 2, 0);
  const cone = (r, h, seg) => new T.ConeGeometry(r, h, seg || 4).translate(0, h / 2, 0);
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  function keep(b, x, y, z, s, t) {
    const tc = TEAM[t];
    b.add(cyl(11 * s, 14.5 * s, 7 * s, 4), '#98A2BC', M4(x, y, z, Math.PI / 4));
    b.add(cyl(14.6 * s, 14.9 * s, 1.2 * s, 4), '#6E7896', M4(x, y, z, Math.PI / 4));
    let yy = y + 7 * s; const tiers = [[17, 8, 14], [12.5, 6.5, 10.5], [8.5, 5.5, 7]];
    tiers.forEach(([w, h, d], i) => {
      b.add(box(w * s, h * s, d * s), '#EEF2FA', M4(x, yy, z));
      for (let k = -1; k <= 1; k += 2) { b.add(box(1.6 * s, 2.2 * s, 0.4 * s), '#1C2238', M4(x + k * w * s * 0.24, yy + h * s * 0.45, z + d * s / 2)); b.add(box(0.4 * s, 2.2 * s, 1.6 * s), '#1C2238', M4(x + w * s / 2, yy + h * s * 0.45, z + k * d * s * 0.24)); }
      yy += h * s;
      const rw = Math.hypot(w + 5, d + 5) / 2 * s;
      b.add(cyl(i === 2 ? 0.8 * s : rw * 0.45, rw, (i === 2 ? 6 : 4.2) * s, 4), '#2E3552', M4(x, yy - 0.6 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
      b.add(cyl(rw * 1.02, rw * 1.02, 0.7 * s, 4), '#4A5373', M4(x, yy - 0.9 * s, z, Math.PI / 4, 0, 0, 1, 1, (d + 5) / (w + 5)));
      if (i === 0) for (let k = -1; k <= 1; k += 2) b.add(box(2.6 * s, 5 * s, 0.4 * s), tc[0], M4(x + k * 4.5 * s, yy - 6.4 * s, z + d * s / 2 + 0.3 * s));
      if (i < 2) yy += 2.2 * s;
      else { b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x - 2.6 * s, yy + 4 * s, z)); b.add(box(1.2 * s, 2 * s, 1.2 * s), '#FFD84A', M4(x + 2.6 * s, yy + 4 * s, z)); }
    });
    return yy;
  }
  function flag(b, x, y, z, h, t) {
    b.add(cyl(0.45, 0.45, h, 5), '#C6CEDF', M4(x, y, z));
    b.add(box(7, 4.4, 0.5), TEAM[t][0], M4(x + 3.7, y + h - 4.8, z));
    b.add(box(7, 1.2, 0.55), TEAM[t][1], M4(x + 3.7, y + h - 4.8, z));
    b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(x, y + h + 0.4, z));
  }
  function dock(b, x, z, t) {
    b.add(cyl(21.8, 23, 4, 6), '#2E3552', M4(x, -3, z));
    b.add(cyl(20.6, 21.8, 5.5, 6), '#6E7896', M4(x, 1, z));
    b.add(new T.CircleGeometry(20.6, 6, Math.PI / 2).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 6.52, z));
    for (let k = 0; k < 3; k++) b.add(box(10, 1.8, 3), k % 2 ? '#6E7896' : '#4A5373', M4(x, 4.7 - k * 1.8, z + 19 + k * 2.6));
    for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i + 30) * Math.PI / 180; b.add(cyl(1.1, 1.3, 2.4, 6), '#1C2238', M4(x + Math.cos(a) * 16.5, 6.5, z + Math.sin(a) * 16.5)); }
    flag(b, x - 15.5, 6.5, z + 6, 20, t);
  }
  function beam(b, x0, y0, z0, x1, y1, z1, r, col, seg) {
    const d = new T.Vector3(x1 - x0, y1 - y0, z1 - z0), L = d.length();
    const g = new T.CylinderGeometry(r, r, L, seg || 4).translate(0, L / 2, 0);
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    b.add(g, col, new T.Matrix4().compose(new T.Vector3(x0, y0, z0), q, new T.Vector3(1, 1, 1)));
  }
  let GLOWS = [], BEAMS = [];
  function lightFort(b, x, z, t) {
    const tc = TEAM[t];
    b.add(cyl(17.5, 19, 4, 12), '#2E3552', M4(x, -3, z));
    b.add(cyl(16, 17.5, 8, 12), '#6E7896', M4(x, 1, z));
    b.add(new T.CircleGeometry(15.8, 12).rotateX(-Math.PI / 2), '#98A2BC', M4(x, 9.02, z));
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; if (i % 2) b.add(box(2.6, 2.2, 1.6), '#98A2BC', M4(x + Math.cos(a) * 15.6, 9, z + Math.sin(a) * 15.6, -a + Math.PI / 2)); }
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 8; b.add(new T.CylinderGeometry(0.8, 1, 5, 6).rotateZ(Math.PI / 2), '#1C2238', M4(x + Math.cos(a) * 15.2, 10.2, z + Math.sin(a) * 15.2, -a)); }
    for (let k = 0; k < 2; k++) { const a = k ? 2.2 : 0.9; b.add(box(3.6, 5.4, 0.4), tc[0], M4(x + Math.cos(a) * 17.2, 2.6, z + Math.sin(a) * 17.2, -a + Math.PI / 2)); }
    b.add(box(8, 4.6, 6.4), '#C6CEDF', M4(x - 7.5, 9, z + 5)); b.add(new T.CylinderGeometry(3.6, 3.6, 8.6, 3).rotateZ(Math.PI / 2).rotateX(Math.PI), '#4A5373', M4(x - 7.5, 15.3, z + 5, 0, 0, 0, 1, 0.65, 1));
    b.add(box(1.8, 2.8, 0.3), '#2A1A16', M4(x - 7.5, 9, z + 8.3));
    const tx = x + 2.5, tz = z - 2.5; let y = 9;
    [[7.4, 6.8, 10, '#EEF2FA'], [6.8, 6.5, 2.6, tc[0]], [6.5, 5.8, 10, '#EEF2FA'], [5.8, 5.6, 2, '#98A2BC']].forEach(([rb, rt, h, col]) => { b.add(cyl(rt, rb, h, 10), col, M4(tx, y, tz)); y += h; });
    for (let k = 0; k < 3; k++) b.add(box(1.3, 2, 0.4), '#1C2238', M4(tx, 12 + k * 7, tz + 7 - k * 0.6));
    b.add(cyl(7.2, 7.2, 1.2, 10), '#1C2238', M4(tx, y, tz)); y += 1.2;
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; b.add(box(0.45, 2.2, 0.45), '#1C2238', M4(tx + Math.cos(a) * 6.8, y, tz + Math.sin(a) * 6.8)); }
    GLOWS.push([tx, y + 2.6, tz, 3.8, 5.2]); BEAMS.push([tx, y + 2.6, tz, 90]);
    b.add(cyl(4.6, 4.6, 0.8, 10), '#2E3552', M4(tx, y + 5.2, tz)); b.add(cone(5, 3.8, 10), '#2E3552', M4(tx, y + 6, tz));
    b.add(new T.IcosahedronGeometry(0.9, 0), '#FFD84A', M4(tx, y + 10.2, tz));
    flag(b, x + 11, 9, z + 8, 12, t);
  }
  function lightToride(b, x, z, t) {
    const tc = TEAM[t];
    for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; b.add(cyl(1.3, 1.5, 11, 6), '#4A5373', M4(x + Math.cos(a) * rr, -4, z + Math.sin(a) * rr)); }
    for (let k = -3; k <= 3; k++) b.add(box(3.2, 1.6, 27 - Math.abs(k) * 2.6), k % 2 ? '#98A2BC' : '#6E7896', M4(x + k * 3.3, 6, z));
    for (const i of [0, 3, 4]) { const a0 = (-90 + 60 * i) * Math.PI / 180, a1 = (-90 + 60 * (i + 1)) * Math.PI / 180, rr = 13;
      for (let k = 0; k < 4; k++) { const f = (k + 0.5) / 4; b.add(cyl(0.8, 0.9, 3.4, 5), '#6E7896', M4(x + Math.cos(a0) * rr * (1 - f) + Math.cos(a1) * rr * f, 7.6, z + Math.sin(a0) * rr * (1 - f) + Math.sin(a1) * rr * f)); } }
    const cx = x - 1.5, cz = z - 1.5, H = 17, y0 = 7.6, R0 = 5.4, R1 = 2.4;
    const leg = (i, h) => { const a = Math.PI / 4 + i * Math.PI / 2, r = R0 + (R1 - R0) * h / H; return [cx + Math.cos(a) * r, y0 + h, cz + Math.sin(a) * r]; };
    for (let i = 0; i < 4; i++) { const [a0, b0, c0] = leg(i, 0), [a1, b1, c1] = leg(i, H); beam(b, a0, b0, c0, a1, b1, c1, 0.7, '#6E7896');
      const [p0, q0, r0] = leg(i, 1.5), [p1, q1, r1] = leg((i + 1) % 4, 9), [p2, q2, r2] = leg((i + 1) % 4, 1.5), [p3, q3, r3] = leg(i, 9);
      beam(b, p0, q0, r0, p1, q1, r1, 0.35, '#98A2BC'); beam(b, p2, q2, r2, p3, q3, r3, 0.35, '#98A2BC'); }
    b.add(box(6.6, 1, 6.6), '#C6CEDF', M4(cx, y0 + H, cz));
    b.add(box(5.8, 1.4, 0.4), tc[1], M4(cx, y0 + H - 1.4, cz + 3.4));
    GLOWS.push([cx, y0 + H + 2.2, cz, 1.9, 2.6, tc[0]]);
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; b.add(box(0.5, 2.8, 0.5), '#4A5373', M4(cx + Math.cos(a) * 2.6, y0 + H + 1, cz + Math.sin(a) * 2.6)); }
    b.add(cone(4.4, 2.8, 4), tc[1], M4(cx, y0 + H + 3.8, cz, Math.PI / 4));
    flag(b, x + 8, 7.6, z + 5, 14, t);
  }
  function euroCastle(b, x, y, z, t) {
    const tc = TEAM[t];
    b.add(box(18, 9, 18), '#98A2BC', M4(x, y, z));
    for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const a = i * Math.PI / 2, f = (k - 1.5) * 4.2; b.add(box(2, 2, 1.6), '#C6CEDF', M4(x + Math.cos(a) * 8.6 - Math.sin(a) * f, y + 9, z + Math.sin(a) * 8.6 + Math.cos(a) * f, -a + Math.PI / 2)); }
    b.add(box(10, 14, 10), '#C6CEDF', M4(x - 1, y + 9, z - 1));
    for (let k = 0; k < 3; k++) { b.add(box(1.4, 2.4, 0.4), '#1C2238', M4(x - 4 + k * 3, y + 17, z + 4.1)); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; b.add(box(1.8, 1.8, 1.8), '#EEF2FA', M4(x - 1 + Math.cos(a) * 5, y + 23, z - 1 + Math.sin(a) * 5, -a)); }
    b.add(cone(5.8, 7, 8), '#2E3552', M4(x - 1, y + 24.8, z - 1));
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, px = x + Math.cos(a) * 11.5, pz = z + Math.sin(a) * 11.5;
      b.add(cyl(3.4, 3.8, 15, 8), '#C6CEDF', M4(px, y, pz)); b.add(cyl(4, 4, 1, 8), '#98A2BC', M4(px, y + 15, pz)); b.add(cone(4.4, 6.5, 8), '#2E3552', M4(px, y + 16, pz));
      b.add(box(0.9, 1.8, 0.3), '#1C2238', M4(px + Math.cos(a) * 3.6, y + 10, pz + Math.sin(a) * 3.6, -a + Math.PI / 2)); }
    b.add(box(5, 6.4, 0.6), '#2A1A16', M4(x, y, z + 9)); b.add(cyl(2.5, 2.5, 0.6, 8).rotateX(Math.PI / 2), '#2A1A16', M4(x, y + 6.4, z + 9.3));
    for (let k = -1; k <= 1; k += 2) b.add(box(2.6, 5.4, 0.4), tc[0], M4(x + k * 5.5, y + 2.5, z + 9.2));
    flag(b, x - 1, y + 31.8, z - 1, 8, t);
  }
  // 本陣の型 6 つ（11-12 先生・12-07「型 6 つをチームにランダム」）: 0 天守・1 西洋の城 = 上の M01 の形／2 五重塔・3 神殿・4 観測ドーム = 11-12 のデモ（play_sea/world.js の keep() st 3〜5 をそのまま）／5 神社（鳥居と社殿・12-18 先生）
  const roof4 = (rb, rt, h) => cyl(rt, rb, h, 4).rotateY(Math.PI / 4);
  const ico = (r, d) => new T.IcosahedronGeometry(r, d || 0);
  const dome = (r) => new T.SphereGeometry(r, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2);
  /** 切妻の屋根（幅 w を x 方向・奥行き d・高さ h・底が y = 0） */
  const gable = (w, d, h) => { const r = d / 1.732; return new T.CylinderGeometry(r, r, w, 3).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).translate(0, r / 2, 0).scale(1, h / (1.5 * r), 1); };
  const hexv = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const tint = (a, c, f) => { const A = hexv(a), C = hexv(c); return '#' + A.map((v, i) => Math.round(v + (C[i] - v) * f).toString(16).padStart(2, '0')).join(''); };
  const WIN = '#FFE9A8', GOLD = '#FFD84A', ICE = '#BFF4FF', CARD = '#0A1328', SHU = '#E8364A';
  const STY = [null, null, { s: '#6A5F86', sd: '#473F60', sl: '#8F84AE' }, { s: '#93836C', sd: '#665947', sl: '#BBAA8E' }, { s: '#4F6C8E', sd: '#344A66', sl: '#7FA0C4' }];
  function keepStyle(b, gb, st, x, y, z, sc, t) {
    const col = TEAM[t][0], P = STY[st], roof = tint(col, CARD, 0.12), roofD = tint(col, CARD, 0.38);
    const WALL = hexv(col).reduce((a, v) => a + v, 0) > 660 ? '#8492BE' : '#F4F7FF';
    const O = M4(x, y, z, 0, 0, 0, sc), at = (bb) => ({ add: (g, c, m) => bb.add(g, c, m ? O.clone().multiply(m) : O) }), L = at(b), Gl = at(gb);   // Gl = 光る所（窓・金・氷色）は影のつかない材質（デモと同じ）
    const win4 = (d, yy, xs, w, h) => { for (let s = 0; s < 4; s++) { const ry = s * Math.PI / 2; for (const dx of xs) Gl.add(box(w || 1.8, h || 2.4, 0.5), WIN, M4(Math.sin(ry) * d + Math.cos(ry) * dx, yy, Math.cos(ry) * d - Math.sin(ry) * dx, ry)); } };
    if (st === 2) {   // 五重塔
      L.add(roof4(13.8, 11.6, 4), P.sd); let yy = 4;
      [15, 12.6, 10.4, 8.4, 6.6].forEach((wd, i) => { L.add(box(wd, 3.8, wd), i % 2 ? P.sl : WALL, M4(0, yy, 0)); win4(wd / 2 + 0.05, yy + 0.9, wd > 9 ? [-wd / 4, wd / 4] : [0], 1.3, 1.8); yy += 3.8; L.add(box(wd * 1.44, 0.6, wd * 1.44), roofD, M4(0, yy - 0.3, 0)); L.add(roof4(wd * 0.98, wd * 0.5, 2.6), roof, M4(0, yy, 0)); yy += 2.6; });
      Gl.add(cyl(0.45, 0.45, 8, 5), GOLD, M4(0, yy, 0)); for (let i = 0; i < 3; i++) Gl.add(cyl(1.5 - i * 0.3, 1.5 - i * 0.3, 0.6, 6), GOLD, M4(0, yy + 1.6 + i * 2, 0));
    } else if (st === 3) {   // 神殿（段の上の祠）
      let yy = 0; [[17, 14.2, 7], [13, 10.6, 6.5], [9.4, 7.4, 6], [6.2, 4.8, 5]].forEach(([rb, rt, hh], i) => { L.add(roof4(rb, rt, hh), i % 2 ? P.s : P.sd, M4(0, yy, 0)); yy += hh; L.add(box(rt * 1.5, 0.8, rt * 1.5), roof, M4(0, yy, 0)); yy += 0.8; });
      for (let i = 0; i < 9; i++) L.add(box(4.6, 1.2, 1.9), P.sl, M4(0, i * 2.9, 12.4 - i * 1.25));
      L.add(box(5, 4.4, 5), WALL, M4(0, yy, 0)); L.add(roof4(4.8, 3.6, 1.4), roof, M4(0, yy + 4.4, 0)); Gl.add(box(1.6, 2.6, 0.5), WIN, M4(0, yy + 0.4, 2.55));
      Gl.add(cyl(0, 2.2, 5.4, 5), GOLD, M4(0, yy + 5.8, 0)); Gl.add(ico(1.5), '#FF9A3D', M4(0, yy + 6.6, 0));
      for (const dx of [-9.5, 9.5]) { L.add(cyl(1.3, 1.6, 9, 5), P.sd, M4(dx, 0, 11.5)); Gl.add(ico(1.3), '#FF9A3D', M4(dx, 10, 11.5)); }
    } else if (st === 4) {   // 観測ドーム
      L.add(cyl(12, 13.4, 8, 10), P.s); L.add(cyl(12.7, 12.7, 1.6, 10), roof, M4(0, 8, 0)); L.add(dome(11.6), P.sd, M4(0, 9.6, 0)); L.add(box(2.6, 1.2, 13), P.sl, M4(0, 19.6, 3.5, 0, 0.62));
      for (let i = 0; i < 10; i++) { const a = (i + 0.5) * Math.PI / 5; Gl.add(box(1.5, 2.2, 0.5), WIN, M4(Math.cos(a) * 12.6, 2.8, Math.sin(a) * 12.6, Math.PI / 2 - a)); }
      Gl.add(new T.TorusGeometry(11.9, 0.35, 5, 20).rotateX(Math.PI / 2), ICE, M4(0, 10, 0));
      L.add(cyl(0.6, 0.9, 13, 5), P.sl, M4(0, 20.8, 0)); Gl.add(new T.TorusGeometry(4.2, 0.4, 5, 16).rotateX(Math.PI / 2), ICE, M4(0, 30, 0, 0, 0.4)); Gl.add(ico(1.5, 1), ICE, M4(0, 34.8, 0));
      for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + 0.5; L.add(cyl(3.4, 3.9, 4.4, 8), P.s, M4(Math.cos(a) * 14.6, 0, Math.sin(a) * 14.6)); L.add(dome(3.5), roof, M4(Math.cos(a) * 14.6, 4.4, Math.sin(a) * 14.6)); }
    } else {   // 神社: 石の基壇・白い壁と朱の柱の社殿・チームの色の切妻屋根に千木と鰹木・しめ縄と鈴・前に朱の鳥居
      L.add(box(20, 2, 15), '#98A2BC', M4(0, 0, -3)); L.add(box(6, 1, 3), '#6E7896', M4(0, 0, 5.6));
      L.add(box(14, 6.5, 9), '#EEF2FA', M4(0, 2, -4));
      for (const px of [-7, -2.4, 2.4, 7]) for (const pz of [0.6, -8.6]) L.add(cyl(0.6, 0.6, 6.5, 6), SHU, M4(px, 2, pz));
      L.add(box(15, 0.8, 0.6), '#B01E36', M4(0, 7.4, 0.6)); Gl.add(box(3.2, 3.6, 0.4), WIN, M4(0, 2.4, 0.4));
      L.add(gable(19, 15, 6), roof, M4(0, 8.5, -4)); L.add(box(18, 0.9, 1.2), roofD, M4(0, 14.3, -4));
      for (const sx of [-1, 1]) for (const k of [-1, 1]) L.add(box(0.5, 4.2, 0.5), '#C9952E', M4(sx * 9.2, 13.6, -4, 0, 0, k * 0.45));
      for (const kx of [-4.5, 0, 4.5]) L.add(cyl(0.6, 0.6, 3.2, 6).rotateX(Math.PI / 2).translate(0, 0, -1.6), '#C9952E', M4(kx, 15.4, -4));
      L.add(box(12, 0.8, 0.8), WIN, M4(0, 6.6, 1.1)); for (const sx of [-4, 0, 4]) L.add(box(0.7, 1.8, 0.2), '#FFFFFF', M4(sx, 4.9, 1.4)); Gl.add(ico(0.8), GOLD, M4(1.6, 5.4, 1.4));
      for (const sx of [-1, 1]) { L.add(cyl(0.75, 0.85, 11, 8), SHU, M4(sx * 5.2, 0, 10)); L.add(box(2.4, 0.9, 1.6), '#2A1A16', M4(sx * 7.4, 11.75, 10, 0, 0, -sx * 0.22)); }
      L.add(box(12.6, 1.1, 1.6), '#2A1A16', M4(0, 11.6, 10)); L.add(box(13.2, 0.9, 1.4), SHU, M4(0, 10.7, 10)); L.add(box(11.6, 0.8, 0.8), SHU, M4(0, 8.4, 10)); L.add(box(0.9, 2.1, 0.5), SHU, M4(0, 9, 10.1));
      for (const sx of [-1, 1]) Gl.add(ico(0.9), col, M4(sx * 3.2, 1.2, 7));   // 灯籠の灯 = チームの色
    }
  }
  /** チームの型（6 チームで重ならない・チーム名から決まるので全員の画面で同じ）*/
  function stylesFor(names) {
    let h = 2166136261; for (const ch of names.join('|')) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    let sd2 = (h >>> 0) % 2147483646 + 1; const a = [0, 1, 2, 3, 4, 5];
    for (let i = 5; i > 0; i--) { sd2 = (sd2 * 16807) % 2147483647; const j = sd2 % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  /**
   * 本陣にいるコマの置き場（本陣の中心からのずれ）。型ごとに建物だけを原点に作り、上から見た 1 単位の格子に塗る（台より上の三角形＋船着き場の旗）。
   * 船着き場の中の格子点から、「建物までの距離」と「もう置いたコマまでの距離の半分」の小さい方がいちばん大きい所を 1 人ずつ選ぶ（建物の中はほかに場所が無いときだけ）
   */
  const ROOM = new Map(), SPOTS = new Map(), KR = 7.6 * 0.5;   // KR = 0.5 倍のコマの台の半径＝この台が船着き場からはみ出さない範囲に置く（0.6 倍でも 1 弱しか出ない）
  function roomOf(st) {
    if (ROOM.has(st)) return ROOM.get(st);
    const bb = new B(); baseKeep(bb, new B(), st, 0, 0, 0);
    const R = 22, W = 2 * R + 1, occ = new Uint8Array(W * W), p = bb.p, mark = (gx, gz) => { if (gx >= -R && gx <= R && gz >= -R && gz <= R) occ[(gz + R) * W + gx + R] = 1; };
    const side = (ax, az, bx, bz, px, pz) => (bx - ax) * (pz - az) - (bz - az) * (px - ax);
    for (let i = 0; i < p.length; i += 9) {
      if (Math.max(p[i + 1], p[i + 4], p[i + 7]) < 8) continue;   // 台（高さ 6.5）より上にある所だけ
      const ax = p[i], az = p[i + 2], bx = p[i + 3], bz = p[i + 5], qx = p[i + 6], qz = p[i + 8];
      for (let gz = Math.floor(Math.min(az, bz, qz)); gz <= Math.ceil(Math.max(az, bz, qz)); gz++) for (let gx = Math.floor(Math.min(ax, bx, qx)); gx <= Math.ceil(Math.max(ax, bx, qx)); gx++) {
        const d1 = side(ax, az, bx, bz, gx, gz), d2 = side(bx, bz, qx, qz, gx, gz), d3 = side(qx, qz, ax, az, gx, gz);
        if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) mark(gx, gz);
      }
    }
    for (let gx = -17; gx <= -8; gx++) for (let gz = 4; gz <= 8; gz++) mark(gx, gz);   // 船着き場の旗（dock の flag）
    const occL = []; for (let i = 0; i < occ.length; i++) if (occ[i]) occL.push([(i % W) - R, Math.floor(i / W) - R]);
    const cand = [], lim = 17.8 - KR;   // 船着き場（角が ±z の六角形・辺まで 17.8）から台がはみ出さない所
    for (let gz = -20; gz <= 20; gz++) for (let gx = -18; gx <= 18; gx++) {
      if (Math.abs(gx) > lim || Math.abs(gx) * 0.5 + Math.abs(gz) * 0.866 > lim) continue;
      let cl = Infinity; for (const [ox, oz] of occL) cl = Math.min(cl, Math.hypot(gx - ox, gz - oz));
      cand.push([gx, gz, cl - 0.5]);   // 格子が 1 単位なので建物までの距離は少し短めに見る
    }
    ROOM.set(st, cand); return cand;
  }
  function hqSpots(st, n) {
    const key = st + ':' + n; if (SPOTS.has(key)) return SPOTS.get(key);
    const cand = roomOf(st), out = [];
    let room = Infinity;   // 選んだ置き場でいちばん狭い所の空き（半径）
    while (out.length < n && out.length < cand.length) {
      let best = null, bs = -1;
      for (const c of cand) { if (out.includes(c)) continue; let r = c[2]; for (const o of out) r = Math.min(r, Math.hypot(o[0] - c[0], o[1] - c[1]) / 2); if (r > bs) { bs = r; best = c; } }
      out.push(best); room = Math.min(room, bs);
    }
    // 倍率 = 体と頭（いちばん太い襟の半径 4.6）がその空きに収まる大きさ・0.4〜0.6（台の縁どうしは少し重なることがある）
    const r = { pts: out.map((c) => [c[0], c[1]]), sc: Math.max(0.4, Math.min(0.6, room / 4.6)) }; SPOTS.set(key, r); return r;
  }
  function baseKeep(b, gb, st, x, z, t) {
    if (st === 0) keep(b, x + 2, 6.5, z - 2, 1, t);
    else if (st === 1) euroCastle(b, x, 6.5, z, t);
    else keepStyle(b, gb, st, x + 1.5, 6.5, z - 1.5, st === 5 ? 1.1 : 0.85, t);
  }
  function rocks(b, x, z, seed) {
    sd = seed; for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, rr = i ? 5 + rnd() * 10 : 0, h = i ? 0.6 + rnd() * 0.8 : 1.6, s = i ? 3 + rnd() * 4 : 7.5;
      b.add(new T.DodecahedronGeometry(s, 0), rnd() > 0.5 ? '#4A5373' : '#2E3552', M4(x + Math.cos(a) * rr, -1, z + Math.sin(a) * rr, rnd() * 6, rnd() * 0.6, rnd() * 0.6, 1, h * 1.4, 1)); }
  }

  // ---------- three.js の準備
  // 平面の盤面: WebGL を作らず 2D の canvas に描く。マスの判定・シート・操作は立体と同じものを使う（描く所だけ drawFlat）
  const FD = Math.min(2, window.devicePixelRatio || 1), fcv = FLAT ? document.createElement('canvas') : null, f2 = fcv && fcv.getContext('2d');
  if (FLAT && !f2) throw new Error('2d');   // 平面も描けない端末 → NyBoard が「描けませんでした」を出す（毎フレーム落ち続けない）
  const renderer = FLAT ? { domElement: fcv, shadowMap: {}, setPixelRatio() {}, getPixelRatio: () => 1, setSize(w, h) { fcv.width = Math.round(w * FD); fcv.height = Math.round(h * FD); }, getContext: () => ({ isContextLost: () => false }), setRenderTarget() {}, render() {}, dispose() {} }
    : nyRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' }); made.push(renderer);
  renderer.setPixelRatio(LITE ? 1 : Math.min(3, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = !LITE; renderer.shadowMap.type = T.BasicShadowMap;
  stage.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', touchAction: 'none' });
  const scene = new T.Scene(); scene.background = new T.Color('#050B1E'); scene.fog = new T.Fog('#0A1530', 900, 2600);
  const camera = new T.PerspectiveCamera(30, 1, 10, 6000);
  const SUN = new T.Vector3(-0.42, 0.34, -0.84).normalize();
  const KEY = new T.Vector3(-0.5, 0.78, 0.38).normalize();
  scene.add(new T.HemisphereLight('#8EA4DA', '#241A3A', 0.62));
  const rim = new T.DirectionalLight('#FF6A4A', 0.55); rim.position.copy(SUN).multiplyScalar(400); scene.add(rim);
  const sun = new T.DirectionalLight('#FFE6D0', 0.72); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 10, far: 1200 }); sun.shadow.bias = -0.0015; scene.add(sun); scene.add(sun.target);
  const sky = new T.Mesh(new T.SphereGeometry(4000, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
    uniforms: { sun: { value: SUN } },
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vD; uniform vec3 sun;
    void main(){ float h = vD.y; vec2 a = normalize(vD.xz), s = normalize(sun.xz); float az = max(dot(a,s),0.);
      vec3 c = mix(vec3(.04,.08,.19), vec3(.008,.02,.06), smoothstep(0.,.5,h));
      float g = pow(az, 18.) * exp(-max(h,0.)*16.); c = mix(c, vec3(.69,.12,.21), clamp(g*1.4,0.,1.)); c = mix(c, vec3(1.,.35,.24), clamp(g*g*1.3,0.,1.));
      float st = step(.5, fract(h*90.)); c = mix(c, vec3(.43,.08,.19), g*.5*st*step(.01,h));
      if (h < 0.) c = vec3(.02,.04,.12);
      gl_FragColor = vec4(c,1.); }` }));
  sky.renderOrder = -1; scene.add(sky);

  // ---------- 海（マス・持ち主・霧・波・泡・渦の穴はここで描く）
  // マスの表: r = 持ち主 + 1（霧は 0）・g = 挑める・b = 岩礁 1／コマを動かせる 2／一騎打ちで取れる 3・a = 255 見える／128 霧／0 地図の外・まだ開いていない
  const OWN_D = new Uint8Array(N * N * 4);
  const ownTex = new T.DataTexture(OWN_D, N, N, T.RGBAFormat); ownTex.magFilter = ownTex.minFilter = T.NearestFilter;
  const NF = LITE ? 24 : 64, NH = 7;   // shortcut: 泡は 64 か所まで（霧なしの先生の画面では遠くの岩礁の泡が出ないことがある）
  const FOAM = Array.from({ length: NF }, () => new T.Vector4(0, 0, -99, 0));
  const HOLES = Array.from({ length: NH }, () => new T.Vector4(0, 0, 0, 0));
  const U = { uT: { value: 0 }, uOwn: { value: ownTex }, uSun: { value: SUN }, uFoam: { value: FOAM }, uHole: { value: HOLES },
    uTeamA: { value: TEAM.map((t) => new T.Color(t[0])) }, uTeamM: { value: TEAM.map((t) => new T.Color(t[2])) }, uTeamS: { value: TEAM.map((t) => new T.Color(t[3])) }, uTeamD: { value: TEAM.map((t) => new T.Color(t[4])) } };
  const waterMat = new T.MeshLambertMaterial({ color: '#0A1530' });
  waterMat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
  varying vec3 vW; uniform float uT; uniform sampler2D uOwn; uniform vec3 uSun; uniform vec4 uFoam[${NF}]; uniform vec4 uHole[${NH}]; uniform vec3 uTeamA[6]; uniform vec3 uTeamM[6]; uniform vec3 uTeamS[6]; uniform vec3 uTeamD[6];
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
  vec2 hround(vec2 a){ vec3 c=vec3(a.x,-a.x-a.y,a.y), rc=floor(c+.5), d=abs(rc-c); if(d.x>d.y&&d.x>d.z) rc.x=-rc.y-rc.z; else if(d.y>d.z) rc.y=-rc.x-rc.z; else rc.z=-rc.x-rc.y; return vec2(rc.x,rc.z); }
  vec4 cellAt(vec2 h){ vec2 uv=(h+${OFF}.5)/${N}.; if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) return vec4(0.); return texture2D(uOwn, uv)*255.; }
  vec3 wCol; vec3 wGlint;`).replace('vec4 diffuseColor = vec4( diffuse, opacity );', `vec4 diffuseColor = vec4( diffuse, opacity );
  { vec2 p = vW.xz; float t = uT;
    for (int i = 0; i < ${NH}; i++) if (uHole[i].z > 0. && length(p - uHole[i].xy) < uHole[i].z) discard;
    vec2 hf = vec2((0.57735*p.x - p.y/3.)/25., (2./3.*p.y)/25.); vec2 h = hround(hf);
    vec2 cc = vec2(43.30127*(h.x+h.y/2.), 37.5*h.y), l = p - cc;
    float a0 = l.x, a1 = dot(l, vec2(.5,.8660254)), a2 = dot(l, vec2(-.5,.8660254));
    float m = max(abs(a0), max(abs(a1), abs(a2))); float ed = 21.6506 - m;
    vec2 nd = abs(a0)>=m-1e-4 ? vec2(sign(a0),0.) : abs(a1)>=m-1e-4 ? vec2(0.,sign(a1)) : vec2(-sign(a2), sign(a2));
    vec4 me = cellAt(h), nb = cellAt(h + nd);
    float fw = max(fwidth(ed), .02);
    float inB = step(254., me.a), inF = step(100., me.a) * (1. - inB);
    float dist = length(cameraPosition - vW);
    float sw = n2(p*.011 + vec2(t*.02, -t*.015)) * .6 + n2(p*.045 - vec2(t*.05, 0.)) * .4;
    int ow = int(me.r + .5) - 1;
    vec3 tA = vec3(0.), tM = vec3(0.), tS = vec3(0.), tD = vec3(0.);
    for (int i = 0; i < 6; i++) if (i == ow) { tA = uTeamA[i]; tM = uTeamM[i]; tS = uTeamS[i]; tD = uTeamD[i]; }
    vec3 c = sw < .42 ? vec3(.020,.043,.118) : sw < .7 ? vec3(.039,.082,.188) : vec3(.059,.122,.271);
    if (ow >= 0) c = sw < .64 ? tD : tS;
    if (inB < .5) c = sw < .62 ? vec3(.020,.043,.118) : vec3(.039,.082,.188);
    if (inF > .5) c = vec3(.008,.02,.059);
    float fz = max(fwidth(p.y), .05), ln = p.y / 8.;
    float lane = floor(ln), ly = (fract(ln) - .5) * 8.;
    float ph = h21(vec2(lane, 3.));
    float segx = fract(p.x / 46. + ph * 9. + t * (.035 + ph * .05) + sin(lane * .9 + t * .5) * .08);
    float wmask = (1. - step(fz * .9, abs(ly - sin(p.x*.05 + lane)*1.2))) * step(.74, segx) * step(.35, n2(vec2(p.x*.02 - t*.1, lane*1.3))) * (1. - inF);
    vec3 crest = ow >= 0 ? tM : (n2(vec2(lane, p.x*.01)) > .5 ? vec3(.118,.29,.478) : vec3(.165,.431,.604));
    c = mix(c, crest, wmask * (1. - step(1300., dist)));
    int no = int(nb.r + .5) - 1;
    float fade = 1. - step(1500., dist);
    if (inF > .5) c = mix(c, vec3(.039,.082,.188), (1. - step(fw*1.05, ed)) * fade);   // 霧: 暗い枠だけ
    if (inB > .5) {
      float edgeL = 1. - step(fw*1.05, ed);
      vec3 lc = ow >= 0 ? (no == ow ? tS : tM) : vec3(.059,.122,.271);
      c = mix(c, lc, edgeL * fade);
      if (ow >= 0 && no != ow) { float gl = 1. - smoothstep(0., 7., ed); c = mix(c, tM, step(.5, gl) * fade); c = mix(c, tA, (1. - step(fw*1.05, ed)) * fade); }   // にじむ帯（12-07 13:34 先生）
    }
    if (inB > .5 || inF > .5) {   // 流れる点線は霧の中のマスにも（艦砲射撃は霧の中にも撃てる）
      if (me.g > .5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 - t*.35));
        float band = step(fw*2.2, ed) * (1. - step(fw*4.2, ed)); c = mix(c, vec3(0.,.898,1.), band * dsh); }
      if (me.b > 1.5) { float ang = atan(l.y, l.x); float dsh = step(.5, fract(ang * 3.8197 + (me.b > 2.5 ? -t : t)*.5));
        float band = step(fw*2.2, ed) * (1. - step(fw*4.8, ed)); c = mix(c, me.b > 2.5 ? vec3(1.,.757,.353) : vec3(.239,.949,.604), band * dsh); }
    }
    float fo = 0.;
    for (int i = 0; i < ${NF}; i++) { vec4 f = uFoam[i]; if (f.z < 0.) continue; float d = length(p - f.xy) - f.z; if (abs(d) > 16.) continue;
      float wdt = f.w > .5 ? 1.4 : 2.2; float br = step(.5, n2(vec2(atan(p.y-f.y, p.x-f.x)*(f.w>.5?2.:7.), t*.8) + p*.06));
      fo = max(fo, (1. - step(wdt, d)) * step(-.6, d) * br);
      if (f.w < .5) { float rp = fract(t*.18 + float(i)*.37); fo = max(fo, step(abs(d - 4. - rp*10.), .7) * (1. - rp) * step(.55, n2(vec2(atan(p.y-f.y,p.x-f.x)*9., float(i))))); } }
    c = mix(c, vec3(.867,.957,1.), fo * .95);
    vec2 vd = normalize(vW.xz - cameraPosition.xz); float al = dot(vd, normalize(uSun.xz));
    float col = smoothstep(.93, .995, al) * smoothstep(80., 420., dist);
    float dash = step(.62, fract(p.x*.06 + h21(vec2(floor(p.y/3.), 9.))*5. + t*.25)) * step(.5, h21(vec2(floor(p.y/3.), floor(t*1.5))));
    wGlint = col * dash * mix(vec3(.69,.12,.21), vec3(1.,.54,.23), smoothstep(.97,.995,al));
    vec2 sg = floor(p / 7.); float sk = h21(sg); vec2 sl = (fract(p / 7.) - .5) * 7.; float on = step(.93, sk) * step(.7, fract(t*.5 + sk*13.)) * (1. - step(max(fwidth(p.x), fz) * .7, max(abs(sl.x), abs(sl.y))));
    wGlint += on * (1. - smoothstep(300., 1200., dist)) * (sk > .993 ? vec3(.9) : vec3(.3,.75,.85)) * (1. - inF);
    wCol = c; }`).replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', 'gl_FragColor = vec4( wCol * mix(.6, 1., getShadowMask()) + wGlint, 1. );');
  };
  waterMat.extensions = { derivatives: true };
  const water = new T.Mesh(new T.PlaneGeometry(9000, 9000, 1, 1).rotateX(-Math.PI / 2), waterMat); water.receiveShadow = true; scene.add(water);

  // ---------- 作り直す部分（建物・岩・灯浮標・ボス・コマ・札）
  let dyn = new T.Group(); scene.add(dyn);
  let BUOY = null, CAP = null;   // 灯浮標（M10 でそのマスの分を隠す）・占領の演出
  const ov = new T.Scene(); let ovDyn = new T.Group(); ov.add(ovDyn);
  const TEXC = new Map();
  const ctex = (key, w, h, paint) => { let t = TEXC.get(key); if (t) return t; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); paint(x, w, h); t = new T.CanvasTexture(cv); t.minFilter = T.LinearFilter; t.generateMipmaps = false; TEXC.set(key, t); return t; };
  const HALO_TEX = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const imgCache = new Map();
  let vortexTex = null;   // 渦の絵は 1 枚を使い回す（取り直しのたびに作らない）
  const loadImg = (name) => { let p = imgCache.get(name); if (!p) { p = new Promise((ok, ng) => { const im = new Image(); im.onload = () => ok(im); im.onerror = ng; im.src = asset + 'board/' + name + '.png'; }); imgCache.set(name, p); } return p; };
  // 味方の支援マーク（ボード Q01 ④＝12-19 先生「輪 B＋矢印 B」・Codex の絵）: 盤面を作り直しても使い回す・絵が届くまでは出さない
  const supMat = (name, Mat) => { const m = new Mat({ transparent: true, alphaTest: 0.5, depthWrite: false, fog: false }); m.visible = false;
    loadImg(name).then((im) => { if (!alive) return; const t = new T.Texture(im);   // alive は下の let（then は bootWorld が返った後に走る）
      t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; m.map = t; m.visible = true; m.needsUpdate = true; }).catch(() => {}); return m; };
  const SUP_M = [supMat('support_ring', T.MeshBasicMaterial), supMat('support_arrow', T.SpriteMaterial)];
  let beams = [], bosses = [];
  const freeGroup = (g) => g.traverse((o) => { if (o.isInstancedMesh) o.dispose(); if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== LAMB && !SUP_M.includes(o.material)) [].concat(o.material).forEach((m) => m.dispose()); });

  // ボス: M11 と同じ形 = Codex の渦を漏斗に貼って回す＋ボスのドット絵を縁から厚くした立体。海は渦の所だけくり抜く
  function makeBoss(c, hole) {
    const [bx, bz] = W3(c.q, c.r);
    const g = new T.Group(); g.position.set(bx, 0, bz); dyn.add(g);
    const vtx = new T.Group(); g.add(vtx);
    const pts = []; for (let i = 0; i <= 14; i++) { const f = i / 14; pts.push(new T.Vector2(Math.max(0.6, 21.6 * (1 - f)), -16 * Math.pow(f, 1.7) + 0.05)); }
    const lg = new T.LatheGeometry(pts, 48); { const pa = lg.attributes.position, uv = lg.attributes.uv; for (let i = 0; i < pa.count; i++) uv.setXY(i, 0.5 + pa.getX(i) / 43.2, 0.5 - pa.getZ(i) / 43.2); uv.needsUpdate = true; }
    const funMat = new T.MeshBasicMaterial({ side: T.DoubleSide, alphaTest: 0.5, fog: false, color: '#050B1E' });
    const fun = new T.Mesh(lg, funMat); vtx.add(fun);
    const ring = new T.Mesh(new T.RingGeometry(21.9, 23.6, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.9 })); ring.position.y = 0.2; vtx.add(ring);
    const vox = new T.Group(); g.add(vox); let voxH = 40;
    const spray = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#FFFFFF' }), 22); spray.frustumCulled = false; g.add(spray);
    const SP = Array.from({ length: 22 }, (_, i) => ({ a: i / 22 * Math.PI * 2, ph: (i * 0.37) % 1, s: 0.8 + (i % 3) * 0.35 }));
    const alive = () => bosses.includes(B0);
    loadImg('vortex64').then((im) => { if (!alive()) return; if (!vortexTex) { vortexTex = new T.Texture(im); vortexTex.magFilter = vortexTex.minFilter = T.NearestFilter; vortexTex.generateMipmaps = false; vortexTex.needsUpdate = true; } funMat.map = vortexTex; funMat.color.set('#FFFFFF'); funMat.needsUpdate = true; }).catch(() => {});
    loadImg(BOSS_IMG[c.boss]).then((im) => {
      if (!alive()) return;
      const W = 48, BS = 0.98, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, W, W);
      const d = x.getImageData(0, 0, W, W).data, on = (i, j) => i >= 0 && j >= 0 && i < W && j < W && d[(j * W + i) * 4 + 3] > 127;
      const dist = new Int8Array(W * W), q = [];
      for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j) && (!on(i - 1, j) || !on(i + 1, j) || !on(i, j - 1) || !on(i, j + 1))) { dist[j * W + i] = 1; q.push(i, j); }
      for (let k = 0; k < q.length; k += 2) { const i = q[k], j = q[k + 1], v = dist[j * W + i]; if (v >= 3) continue;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const ii = i + a, jj = j + b; if (on(ii, jj) && !dist[jj * W + ii]) { dist[jj * W + ii] = v + 1; q.push(ii, jj); } }); }
      const vv = []; let minY = W, maxY = 0;
      for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (on(i, j)) { const tt = Math.min(3, dist[j * W + i] || 3), o = (j * W + i) * 4; minY = Math.min(minY, j); maxY = Math.max(maxY, j);
        for (let z = -tt; z < tt; z++) vv.push([i, j, z, d[o], d[o + 1], d[o + 2]]); }
      const imh = new T.InstancedMesh(new T.BoxGeometry(BS, BS, BS), new T.MeshLambertMaterial(), vv.length); imh.castShadow = true; const col = new T.Color();
      vv.forEach(([i, j, z, r, gg, b], k) => { imh.setMatrixAt(k, M4((i - 23.5) * BS, (maxY - j) * BS, (z + 0.5) * BS)); col.setRGB(r / 255, gg / 255, b / 255); imh.setColorAt(k, col); });
      imh.instanceMatrix.needsUpdate = true; if (imh.instanceColor) imh.instanceColor.needsUpdate = true; vox.add(imh); voxH = (maxY - minY + 1) * BS;
    }).catch(() => {});
    hole.set(bx, bz, 21.4, 0);
    // o = 撃破の演出（M09・makeBossDown が入れる）: のたうつ thrash・沈む sink・傾く tilt・渦が閉じる close・消す hide。無ければいつもの動き
    const B0 = { c, o: null, tick(t, dt) {
      const o = B0.o || {}, vs = Math.max(0.001, 1 - (o.close || 0)), sk = o.sink || 0;
      g.visible = !o.hide; vtx.scale.set(vs, 1, vs); hole.z = o.hide ? 0 : 21.4 * vs;
      fun.rotation.y -= dt * 0.9; ring.material.opacity = 0.55 + 0.4 * (Math.floor(t * 2.5) % 2);
      vox.position.y = -voxH * 0.26 + Math.sin(t * 1.3) * 1.2 * (1 - sk) - 60 * sk;
      vox.rotation.y = Math.sin(t * 0.7) * 0.28 + Math.sin(t * 21) * 0.25 * (o.thrash || 0); vox.rotation.z = Math.sin(t * 1.1) * 0.03 + (o.tilt || 0);
      SP.forEach((p, i) => { const u = (t * 0.35 + p.ph) % 1, a = p.a - t * 1.6 - u * 3, rr = 22 * (1 - u * 0.85) * vs, y = -14 * Math.pow(u, 1.7) + 0.6 + Math.sin(u * Math.PI) * 2.5;
        spray.setMatrixAt(i, M4(Math.cos(a) * rr, y, Math.sin(a) * rr, a, 0, 0, p.s * (1 - u * 0.6))); });
      spray.instanceMatrix.needsUpdate = true; } };
    return B0;
  }

  // コマ（ポーン・12-12 18:47 先生）: 基本はグレー・襟の下の環と台の縁は自チームの色・光るのは頭の宝石だけ（あなたはシアン）
  const PAWN = (() => { const V = (a) => a.map(([x, y]) => new T.Vector2(x, y)); return {
    base: V([[0, -1.2], [7.4, -1.2], [7.6, 0.2], [7.2, 1.2], [6.6, 1.6]]),
    skirt: V([[6.6, 1.6], [6.4, 2.6], [5, 3.4], [4.4, 4.4]]),
    body: V([[4.4, 4.4], [3.4, 6.4], [2.7, 9.5], [2.3, 12.4], [2.3, 13.2]]),
    collar: V([[2.3, 13.2], [4.3, 13.6], [4.6, 14.6], [3.7, 15.2], [2.2, 15.5], [0, 15.5]]) }; })();
  function komaMesh(k) {
    const g = new T.Group(), tc = TEAM[k.slot] || TEAM[1], halos = [];
    // 今日もう挑戦された子は宝石を消して全体を灰に（板 M01 の kCols）
    const c = k.hit ? { head: '#4A5373', body: '#4A5373', metal: '#6E7896', base: '#2E3552', band: '#4A5373', gem: '#2E3552' } : { head: '#C6CEDF', body: '#98A2BC', metal: '#C6CEDF', base: '#6E7896', band: tc[1], gem: k.me ? '#00E5FF' : tc[0] }, gem = c.gem;
    const b = new B();
    b.add(new T.LatheGeometry(PAWN.base, 14), c.base);
    b.add(new T.LatheGeometry(PAWN.skirt, 14), c.metal);
    b.add(new T.LatheGeometry(PAWN.body, 14), c.body);
    b.add(new T.LatheGeometry(PAWN.collar, 14), c.metal);
    b.add(new T.IcosahedronGeometry(4.3, 1), c.head, M4(0, 19.6, 0));
    b.add(new T.TorusGeometry(7.45, 0.42, 4, 20).rotateX(Math.PI / 2), c.band, M4(0, 0.5, 0));
    b.add(new T.TorusGeometry(2.75, 0.55, 4, 14).rotateX(Math.PI / 2), c.band, M4(0, 12.6, 0));
    g.add(b.mesh());
    const gm = new T.Mesh(new T.OctahedronGeometry(1.5, 0), new T.MeshBasicMaterial({ color: gem })); gm.position.y = 25.1; g.add(gm);
    g.userData.halos = halos;
    if (k.hit) return g;
    const h = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: gem, opacity: 1, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
    h.position.set(0, 25.1, 0); h.scale.set(16, 16, 1); h.renderOrder = 5; g.add(h); halos.push(h);
    g.userData.halos = halos;
    return g;
  }

  // 陣形の効果の見せ方（§13-5）
  const PIXI = { gyorin: 'M3 0h1v1H3zM2 1h3v1H2zM1 2h2v1H1zM4 2h2v1H4zM3 3h1v1H3zM2 4h3v1H2zM1 5h2v1H1zM4 5h2v1H4z', tsuru: 'M0 1h1v1H0zM6 1h1v1H6zM1 2h1v1H1zM5 2h1v1H5zM2 3h3v1H2zM3 4h1v2H3z', hasami: 'M0 1h1v5H0zM1 2h1v3H1zM6 1h1v5H6zM5 2h1v3H5zM2 3h3v1H2z', iso: 'M1 1h2v1H1zM0 2h1v3H0zM1 5h2v1H1zM4 1h2v1H4zM6 2h1v3H6zM4 5h2v1H4z', shield: 'M0 0h7v4H0zM1 4h5v1H1zM2 5h3v1H2zM3 6h1v1H3z', tower: 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM6 0h1v1H6zM0 1h7v1H0zM1 2h5v5H1z', buff: 'M3 0h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM2 2h3v3H2zM3 5h1v2H3z' };
  const TG = ['M1 0h3v1H1zM0 1h5v3H0zM1 4h3v1H1z', 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v1H0zM1 3h3v1H1zM2 4h1v1H2z', 'M2 0h1v1H2zM0 1h5v1H0zM1 2h3v1H1zM1 3h1v1H1zM3 3h1v1H3zM0 4h1v1H0zM4 4h1v1H4z', 'M0 0h5v1H0zM0 2h5v1H0zM0 4h5v1H0z', 'M2 0h1v1H2zM1 1h3v2H1zM0 3h5v2H0z', 'M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM1 2h3v1H1zM0 4h5v1H0z'];
  const EYE = 'M2 1h3v1H2zM1 2h1v1H1zM5 2h1v1H5zM0 3h1v1H0zM6 3h1v1H6zM1 4h1v1H1zM5 4h1v1H5zM2 5h3v1H2zM3 3h1v1H3zM1 6h1v1H1zM3 6h1v1H3zM5 6h1v1H5z';
  const PIXR = { tsuru: ['X.....X', 'XX...XX', '.XX.XX.', '..XXX..', '...X...'], hasami: ['X.....X', 'XX...XX', 'XXX.XXX', 'XX...XX', 'X.....X'], gyorin: ['...X...', '..XXX..', '.XX.XX.', '...X...', '..XXX..', '.XX.XX.'],
    iso: ['.XX.XX.', 'X.....X', '.......', 'X.....X', '.XX.XX.'], shield: ['XXXXXXX', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], tower: ['X.X.X.X', 'XXXXXXX', '.XXXXX.', '.XXXXX.', '.XXXXX.', 'XXXXXXX'], dot: ['.......', '..XXX..', '..XXX..', '..XXX..'] };
  const pixDraw = (x, rows, ox, oy, px, col) => { x.fillStyle = col; rows.forEach((r, yy) => { for (let xx = 0; xx < r.length; xx++) if (r[xx] === 'X') x.fillRect(ox + xx * px, oy + yy * px, px, px); }); };
  const iconTex = (kind, col) => ctex('i' + kind + col, 64, 64, (x) => { x.fillStyle = 'rgba(2,5,14,.88)'; x.fillRect(4, 4, 56, 56); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(5.5, 5.5, 53, 53); const rows = PIXR[kind]; pixDraw(x, rows, 32 - 3.5 * 6, 32 - rows.length * 3, 6, col); });
  const tagTex = (str, col, kind) => ctex('t' + col + str, 512, 64, (x, w, h) => { x.font = '34px DotGothic16, "Hiragino Sans", sans-serif'; const tw = Math.min(w - 90, x.measureText(str).width), bw = tw + 76, x0 = (w - bw) / 2, rows = PIXR[kind] || PIXR.dot; x.fillStyle = 'rgba(2,5,14,.9)'; x.fillRect(x0, 6, bw, h - 12); x.strokeStyle = col; x.lineWidth = 3; x.strokeRect(x0 + 1.5, 7.5, bw - 3, h - 15); pixDraw(x, rows, x0 + 12, h / 2 - rows.length * 2.5, 5, col); x.fillStyle = col; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(str, x0 + 58, h / 2 + 2, w - 90); });
  const chevGeo = (() => { const rows = ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX', '..XXX..', '..XXX..', '..XXX..'], sz = 2.2, v = []; rows.forEach((r, yy) => { for (let xx = 0; xx < 7; xx++) if (r[xx] === 'X') { const x0 = (xx - 3.5) * sz, x1 = x0 + sz, z1 = (3.5 - yy) * sz, z0 = z1 - sz; v.push(x0, 0, z0, x1, 0, z0, x1, 0, z1, x0, 0, z0, x1, 0, z1, x0, 0, z1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); return g; })();
  const chevM = new T.MeshBasicMaterial({ color: '#FFFFFF', side: T.DoubleSide, depthTest: false, depthWrite: false, fog: false });
  const fillGeo = new T.CircleGeometry(21.2, 6, Math.PI / 2).rotateX(-Math.PI / 2), colGeo = new T.CylinderGeometry(22.6, 20.8, 1, 6, 1, true).translate(0, 0.5, 0), ringGeo = new T.RingGeometry(19.8, 22.4, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
  const FXC = { iso: '#B8C4E8' };
  const tintH = (a, b, f) => { const A = new T.Color(a), B2 = new T.Color(b); return '#' + A.lerp(B2, f).getHexString(); };
  let fxObjs = [];
  function clearFx() { fxObjs.forEach((o) => { if (o.parent) o.parent.remove(o); if (o.material && o.material !== chevM) o.material.dispose(); }); fxObjs = []; }
  function spr(tex, x, y, z, w, h) { const m = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(w, h, 1); ov.add(m); fxObjs.push(m); }
  // 占領のしるし = 錨（先生 12-14）: 鋼の柄と腕・チームの色の横木と鎖。pre = 置く場所（盤面に置くとき）
  const anchor = (b0, ZC, pre) => { const ST = '#C6CEDF', SD = '#6E7896', b = { add: (g, col, m) => b0.add(g, col, pre ? pre.clone().multiply(m) : m) };
    b.add(box(2.8, 31, 2.8), ST, M4(0, -5, 0));
    b.add(box(1, 31, 3), SD, M4(1.4, -5, 0));
    b.add(new T.TorusGeometry(3.4, 1, 6, 12), ST, M4(0, 29.6, 0));
    b.add(box(17, 2.6, 2.6), ZC[0], M4(0, 21.4, 0));
    b.add(box(17, 0.8, 2.7), ZC[1], M4(0, 21.4, 0));
    [-1, 1].forEach((k) => b.add(new T.IcosahedronGeometry(1.7, 0), ZC[1], M4(k * 9, 22.7, 0)));
    b.add(new T.TorusGeometry(10.5, 1.6, 6, 16, Math.PI), ST, M4(0, 6, 0, 0, 0, Math.PI));
    [-1, 1].forEach((k) => { b.add(new T.ConeGeometry(3.2, 6.5, 4).translate(0, 3.25, 0), ST, M4(k * 10.5, 5, 0, Math.PI / 4, 0, -k * 0.55, 1, 1, 0.45)); });
    b.add(new T.IcosahedronGeometry(2.6, 0), SD, M4(0, -4.4, 0));
    for (let k = 0; k < 9; k++) { const f = k / 8, x = 3.6 + f * 13 + Math.sin(f * 3) * 1.5, y = 27 - f * 27 - Math.sin(f * Math.PI) * 4;
      b.add(new T.TorusGeometry(1.5, 0.5, 4, 8).scale(1, 1.5, 1), k % 2 ? ZC[1] : ZC[0], M4(x, y, 0.4, k % 2 ? Math.PI / 2 : 0, 0, -0.9 + f * 0.6)); }
  };
  function addTo(par, o) { par.add(o); fxObjs.push(o); return o; }
  const isFort = (c) => c.mk === 'fort';
  // 攻撃されるときの守備スコアの上乗せ（Proxy nyCond と同じ・足し算）: 砦 +20%・隣の同じチームの海に砦 +5%（いくつあっても 5%）・守る側のコマ +10%
  // shortcut: 航海記の守備スコア +10%（guard の印）は自分のチームの分だけ入る（相手チームの印は見えない）、見せると決めたら Proxy の PUBLIC_MARKS に足す
  const defUp = (c) => ({
    tor: TORIDES.has(c.i) ? 0.2 : 0,
    near: DIRS.some((_, k) => { const n = nb(c, k); return n && n.vis === 2 && n.kind === '' && n.own === c.own && TORIDES.has(n.i); }) ? 0.05 : 0,
    koma: LAST && LAST.koma.some((k) => k.cell === c.i && k.slot === c.own) ? 0.1 : 0,
    gd: LAST && LAST.marks.some((m) => m.kind === 'guard' && m.cell === c.i && m.slot === c.own) ? 0.1 : 0,
  });
  /** 上乗せの札（good = 自軍の分）と、3D の札 */
  const upTags = (up, good, team) => (up.tor ? [tg('砦 守備スコア +20%', 'tower', good, team)] : []).concat(up.near ? [tg('砦の隣 守備スコア +5%', 'tower', good, team)] : []).concat(up.koma ? [tg('コマ 守備スコア +10%', 'shield', good, team)] : []).concat(up.gd ? [tg('航海記 守備スコア +10%', 'shield', good, team)] : []);
  const fxOf = (c) => {
    const E = c.own, ns = DIRS.map((_, k) => nb(c, k)), mine = (n) => n && n.vis === 2 && n.own === M && n.kind !== 'boss';
    const myN = ns.filter(mine).length, tsuru = myN >= 4, hasami = !tsuru && [0, 1, 2].some((i) => mine(ns[i]) && mine(ns[i + 3])), isoC = iso.has(c.i);
    const atk = [], tm = [];
    if (tsuru) atk.push(['鶴翼', 10, 'tsuru']); else if (hasami) atk.push(['挟撃', 10, 'hasami']);
    if (isoC) atk.push(['孤立', 10, 'iso']);
    const dn = tsuru || isoC ? 0 : ns.filter((n) => n && n.own === E).length;
    if (dn) tm.push(['守る側の支援', Math.min(10, dn * 2), 'shield']);
    const lit = [], seen = new Set(), add = (n, kind, to) => { if (n && !seen.has(n)) { seen.add(n); lit.push({ n, kind, to }); } };
    if (tsuru) ns.forEach((n) => { if (mine(n)) add(n, 'tsuru', c); });
    else if (hasami) [0, 1, 2].forEach((i) => { if (mine(ns[i]) && mine(ns[i + 3])) { add(ns[i], 'hasami', c); add(ns[i + 3], 'hasami', c); } });
    let gy = false;
    DIRS.forEach(([dq, dr], i) => { const n2 = cells.get(K(c.q + 2 * dq, c.r + 2 * dr)); if (mine(ns[i]) && mine(n2)) { gy = true; add(ns[i], 'gyorin', c); add(n2, 'gyorin', ns[i]); } });
    if (gy) tm.push(['魚鱗', -4, 'gyorin']);
    if (!isoC && !tsuru) ns.forEach((n) => { if (n && n.own === E) add(n, 'shield', c); });
    const mult = 1 + Math.min(50, atk.reduce((s, a) => s + a[1], 0)) / 100;
    const up = defUp(c), tor = up.tor + up.near + up.gd, def = Math.round(c.def * (1 + tor + up.koma));   // Proxy と同じ順に足す（丸めをそろえる）
    return { atk, tm, mult, def, up, need: (Math.floor(def / mult + 1e-6) + 1) / 10, lit };   // 守り（内部は 10 倍）を超えるのに要る攻めのスコア（点・0.1 刻み）
  };
  function showFx(c) {
    clearFx();
    if (FLAT) return;   // 平面は drawFlat が陣形のマスを塗る
    if (M == null || !(c.own >= 0) || c.own === M || c.kind || isFort(c)) return;
    const f = fxOf(c), [x, z] = W3(c.q, c.r);
    f.lit.forEach(({ n, kind, to }) => {
      const [nx, nz] = W3(n.q, n.r), [tx, tz] = W3(to.q, to.r), col = TEAM[n.own][0];
      const fm = addTo(dyn, new T.Mesh(fillGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42, depthWrite: false }))); fm.position.set(nx, 0.5, nz); fm.renderOrder = 3;
      const cm = addTo(dyn, new T.Mesh(colGeo, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false }))); cm.position.set(nx, 0.6, nz); cm.scale.set(1, 16, 1); cm.renderOrder = 4;
      const rm = addTo(dyn, new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: tintH(col, '#FFFFFF', 0.45) }))); rm.position.set(nx, 0.7, nz);
      const ar = addTo(ov, new T.Mesh(chevGeo, chevM)); ar.position.set((nx + tx) / 2, 13, (nz + tz) / 2); ar.rotation.y = Math.atan2(tx - nx, tz - nz); ar.renderOrder = 6;
      spr(iconTex(kind, col), nx, 21, nz, 8, 8);
    });
    const tags = f.atk.map((a) => [a[0] + ' +' + a[1] + '%', a[2], a[2] === 'iso' ? FXC.iso : TEAM[M][0]])
      .concat(f.tm.map((t) => [t[0] + (t[1] < 0 ? ' ' : ' +') + t[1] + ' 秒', t[2], t[1] < 0 ? TEAM[M][0] : TEAM[c.own][0]]))
      .concat(f.up.tor ? [['砦 +20%', 'tower', TEAM[c.own][0]]] : []).concat(f.up.near ? [['砦の隣 +5%', 'tower', TEAM[c.own][0]]] : []).concat(f.up.koma ? [['コマ +10%', 'shield', TEAM[c.own][0]]] : []);
    tags.forEach(([str, kind, col], i) => spr(tagTex(str, col, kind), x, 34 + i * 8.4, z, 60, 7.5));
  }

  // ---------- マスのシート（M01 の sheetOf）
  const tg = (t, i, good, team) => good ? { t, i: PIXI[i] || PIXI.buff, c: TEAM[M ?? 0][0], bd: TEAM[M ?? 0][2], bg: '#1E0E22' } : { t, i: PIXI[i] || PIXI.buff, c: team != null ? TEAM[team][0] : '#FFB4C0', bd: team != null ? TEAM[team][2] : '#6E1430', bg: '#0A1328' };
  const shown = (d) => { const v = Math.round(d) / 10; return Number.isInteger(v) ? String(v) : v.toFixed(1); };   // 守りは 10 倍で持つ
  function sheetOf(c) {
    const s = { i: c.i, title: '', g: 'M0 0h5v5H0z', c: '#3C6FA8', numK: '', num: '', numSub: '', numC: '#FFFFFF', tags: [], condK: '', cond: '', condC: '#E8EEFF', act: '', btn: '', sup: false, why: '', mv: MV.has(c.i) };
    if (c.kind === 'rock') return Object.assign(s, { title: '岩礁', g: 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v3H0z', c: '#8A96BC', cond: '島 · 隣の数に入らない', why: '通れない・挑戦できない' });
    if (c.kind === 'boss') {
      const name = NY_BOSS_NAMES[c.boss];
      if (c.own >= 0) return Object.assign(s, { title: name, g: TG[c.own], c: TEAM[c.own][0], tags: [tg('占領で ' + BOSS_BUFF[c.boss], 'buff', c.own === M, c.own)], condK: '状態', cond: OPT.teamName(c.own) + ' が占領 · 包囲が解けたら占領も解ける', why: c.ch ? '' : 'まだ包囲していない', act: c.ch ? 'boss' : '', btn: 'ボス戦' });
      return Object.assign(s, { title: name, g: EYE, c: '#B8F6FF', tags: [tg('占領で ' + BOSS_BUFF[c.boss], 'buff', true)], condK: '状態', cond: c.ch ? 'ABYSSからの使者 · 包囲中 · 撃破したチームが占領（5 マス分）' : 'ABYSSからの使者 · 隣 6 マスがすべて自軍のとき挑戦できる', condC: '#C8D2F0',
        act: c.ch ? 'boss' : '', btn: 'ボス戦', why: c.ch ? '' : 'まだ包囲していない' });
    }
    if (c.kind === 'hq') return Object.assign(s, { title: (c.own >= 0 ? OPT.teamName(c.own) : '空き') + ' の本陣', g: TG[c.base], c: c.own >= 0 ? TEAM[c.own][0] : '#6E7896', why: c.own === M ? '奪えない · 隣のマスに挑戦できる' : '奪えない' });
    if (c.own < 0) return Object.assign(s, { title: '中立のマス', tags: c.depot ? [tg('補給拠点', 'buff', true)] : [], condK: '条件', cond: '正解 6 問以上（正答率 60%）· スコアがそのまま守備スコアに', act: c.ch ? 'capture' : '', btn: '占領', why: c.ch ? '' : 'まだ隣に自軍のマスがない' });
    const t = TEAM[c.own][0], isoTag = iso.has(c.i) ? [tg('孤立', 'iso', false, c.own === M ? null : c.own)] : [];
    if (c.own === M) {
      if (isFort(c)) return Object.assign(s, { title: '自軍のマス · 要塞', g: TG[M], c: t, numK: '守備スコア', num: shown(c.def), tags: [tg('要塞 · 取られない', 'tower', true)], why: '要塞は補強できない' });
      const up = defUp(c), ex = up.tor + up.near + up.gd + up.koma;   // Proxy と同じ順に足して丸める
      return Object.assign(s, { title: '自軍のマス' + (c.mk === 'toride' ? ' · 砦' : ''), g: TG[M], c: t, numK: '守備スコア', num: shown(Math.round(c.def * (1 + up.tor + up.near + up.gd + up.koma))), numSub: ex ? '（' + shown(c.def) + '）' : '',
        tags: isoTag.concat(upTags(up, true)).concat(c.enc >= 0 && c.enc !== M ? [tg('包囲 1 回目', 'iso', false, c.enc)] : []).concat(MINES.has(c.i) ? [tg('機雷', 'buff', true)] : []),
        condK: '補強', cond: 'スコア ' + shown(c.def) + ' を超えれば守備スコアを書き換え · 低ければそのまま', act: 'reinforce', btn: '補強' });
    }
    const tn = OPT.teamName(c.own);
    if (isFort(c)) return Object.assign(s, { title: tn + ' のマス · 要塞', g: TG[c.own], c: t, numK: '守備スコア', num: shown(c.def), tags: [tg('要塞 · 取られない', 'tower', false, c.own)], why: '要塞は奪えない' });
    if (M == null) return Object.assign(s, { title: tn + ' のマス', g: TG[c.own], c: t, numK: '守備スコア', num: shown(c.def), tags: isoTag });
    const f = fxOf(c), need = f.need, no = need > 1000;
    const tags = f.atk.map((a) => tg(a[0] + ' +' + a[1] + '%', a[2], true)).concat(f.tm.map((x) => x[1] < 0 ? tg(x[0] + ' ' + x[1] + ' 秒', x[2], true) : tg(x[0] + ' +' + x[1] + ' 秒', x[2], false, c.own)));
    tags.push(...upTags(f.up, false, c.own));
    if (SUPS.has(c.i)) tags.push(tg('支援マーク', 'buff', true));
    return Object.assign(s, { title: tn + ' のマス', g: TG[c.own], c: t, numK: '守備スコア', num: shown(f.def), numSub: f.def !== c.def ? '（' + shown(c.def) + '）' : '', tags,
      condK: '条件', cond: '正解 6 問以上 · スコア ' + (no ? '満点でも届かない' : need.toFixed(1) + ' 以上') + (f.mult > 1 ? '（×' + f.mult.toFixed(2) + '）' : ''), condC: no ? '#FFB4C0' : '#E8EEFF',
      // 見積もり（陣形だけ）で届かなくても止めない: 支援マーク・バフ・総攻撃で届くことがある（決めるのは挑戦の前の画面 = Proxy の条件）
      act: c.ch ? 'attack' : '', btn: '攻撃', sup: !!c.ch, why: c.ch ? '' : '隣に自軍のマスがない' });
  }

  // ---------- 盤面を入れ替える
  const selHex = new T.Group(); selHex.visible = false; scene.add(selHex);
  selHex.add(new T.Mesh(new T.RingGeometry(19.6, 23.2, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2).translate(0, 0.9, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })));
  const selGem = new T.Mesh(new T.OctahedronGeometry(3.4, 0), new T.MeshBasicMaterial({ color: '#FFFFFF' })); selGem.scale.set(1, 1.5, 1); selHex.add(selGem);
  let selC = null;
  // アイテムでマスを選ぶ（M13・束 F）: PICK = 使えるマスか（挑めるマスと同じ流れる点線で光る）。艦砲射撃は選んだマスと隣を黄の点線
  let PICK = null, PICK_ID = '', LAST = null, MINES = new Set(), TORIDES = new Set(), RESORT = new Set(), MV = new Set(), SUPS = new Set();
  const own0 = (c) => c.kind === '' && c.own === M;
  const PICKS = {
    torpedo: (c) => c.kind === '' && c.own >= 0 && c.own !== M && !isFort(c) && nbrs(c, (n) => n.own === M && n.kind !== 'boss').length > 0,
    mine: (c) => own0(c) && !MINES.has(c.i),
    fortress: (c) => own0(c) && c.mk !== 'fort',
    toride: (c) => own0(c) && !TORIDES.has(c.i),   // 要塞化と両方のマスは c.mk が fort になる
    bombard: (c) => c.kind !== 'rock',
    resortie: (c) => c.kind === '' && RESORT.has(c.i),
  };
  /** 艦砲射撃の 7 マス（開いている海だけ中立に戻る）*/
  const rangeOf = (c) => [c, ...DIRS.map((_, k) => nb(c, k))].filter((n) => n && n.kind === '' && n.day <= Math.min(dayNow, 12));
  let RNG = null;
  function paintB(rng) {
    RNG = rng || null;
    for (const c of list) { const o = ((c.r + OFF) * N + (c.q + OFF)) * 4; OWN_D[o + 2] = c.kind === 'rock' ? 1 : rng && rng.has(c) ? 3 : MV.has(c.i) ? 2 : 0; }
    ownTex.needsUpdate = true;
  }
  // 選んでいたマスはそのまま（中身は新しく）
  function keepSel() {
    if (selC && PICK) { const c = list[selC.i]; if (c && c.ch) select(c); else select(null); }   // 取り直して使えなくなったマスは外す
    else if (selC) { const c = list[selC.i]; if (c && c.vis === 2) { selC = c; showFx(c); OPT.onSelect(sheetOf(c)); } else select(null); }
  }
  function update(data) {
    LAST = data;
    if (!list.length) parseMap(data.map);
    M = data.slot; dayNow = data.day; iso = new Set(data.isolated);
    const mk = new Map();   // 建物を決める印は 要塞化・砦化 だけ（同じマスにほかの印があっても消さない・両方なら要塞）
    for (const m of data.marks) if (m.kind === 'fort' || (m.kind === 'toride' && !mk.has(m.cell))) mk.set(m.cell, m.kind);
    MINES = new Set(data.marks.filter((m) => m.kind === 'mine').map((m) => m.cell));
    TORIDES = new Set(data.marks.filter((m) => m.kind === 'toride').map((m) => m.cell));
    SUPS = new Set(data.marks.filter((m) => m.kind === 'sup' + M).map((m) => m.cell));   // 味方の支援マーク（Proxy は自分のチームの分だけ返す）
    if (data.done) RESORT = new Set(data.done);   // 再出撃で選べるマス（取り直すたびに）
    for (const c of list) {
      const s = data.cells.slice(c.i * 6, c.i * 6 + 6), open = c.day <= Math.min(dayNow, 12);
      c.vis = !open ? 0 : s === '??????' ? 1 : 2;
      c.own = c.vis === 2 && s[0] !== '-' ? +s[0] : -1; c.def = c.vis === 2 ? parseInt(s.slice(1, 4), 36) : 0; c.mk = mk.get(c.i) || ''; c.ch = 0;
      c.enc = c.vis === 2 && s[4] !== '-' ? +s[4] : -1; c.depot = c.vis === 2 && (parseInt(s[5], 36) & 1) === 1;   // 包囲 1 回目のチーム・補給拠点
    }
    if (M != null) for (const c of list) {
      if (c.vis !== 2 || c.own === M || c.kind === 'rock' || c.kind === 'hq' || isFort(c)) continue;
      if (c.kind === 'boss') c.ch = DIRS.every((_, k) => { const n = nb(c, k); return n && n.own === M && (n.kind === '' || n.kind === 'hq'); }) ? 1 : 0;   // Proxy の holds() と同じ（隣 6 つが自軍の海か本陣）
      else c.ch = nbrs(c, (n) => n.own === M && n.kind !== 'boss').length ? 1 : 0;   // 自軍のマスか本陣の隣（孤立したマスの隣でもよい）
    }
    // 艦砲射撃は霧の中のマスにも撃てる（Proxy は開いているマスならどこでも）
    if (PICK) for (const c of list) c.ch = (c.vis === 2 || (PICK_ID === 'bombard' && c.vis === 1)) && PICK(c) ? 1 : 0;
    // コマを動かせるマス = 自分のコマの隣の自軍の海（Proxy の komaCanMove と同じ・アイテムを選ぶ間は出さない）
    const myK = !PICK && (data.moves || 0) > 0 ? data.koma.find((k) => k.me) : null, kc = myK ? list[myK.cell] : null;
    MV = new Set(kc ? nbrs(kc, (n) => n.vis === 2 && own0(n)).map((n) => n.i) : []);
    OWN_D.fill(0);
    for (const c of list) { const o = ((c.r + OFF) * N + (c.q + OFF)) * 4; OWN_D[o] = c.vis === 2 ? c.own + 1 : 0; OWN_D[o + 1] = c.ch && (PICK || !RESORT.has(c.i)) ? 1 : 0;   /* 挑戦済みは光らせない（アイテムで選ぶ間は PICK の条件どおり）*/ OWN_D[o + 2] = c.kind === 'rock' ? 1 : MV.has(c.i) ? 2 : 0; OWN_D[o + 3] = c.vis === 2 ? 255 : c.vis === 1 ? 128 : 0; }
    ownTex.needsUpdate = true;
    if (FLAT) { KOMA = data.koma.filter((k) => list[k.cell]); keepSel(); return; }   // 平面は立体の建物・コマの形を作らない（古い端末のメモリ）
    // 作り直す
    clearFx(); freeGroup(dyn); scene.remove(dyn); dyn = new T.Group(); scene.add(dyn);
    freeGroup(ovDyn); ov.remove(ovDyn); ovDyn = new T.Group(); ov.add(ovDyn);
    GLOWS = []; BEAMS = []; beams = []; bosses = [];
    FOAM.forEach((f) => f.set(0, 0, -99, 0)); HOLES.forEach((h) => h.set(0, 0, 0, 0));
    let nf = 0; const foam = (x, z, rad, w = 0) => { if (nf < NF) FOAM[nf++].set(x, z, rad, w); };
    const STYLE = stylesFor([0, 1, 2, 3, 4, 5].map((i) => OPT.teamName(i)));
    const b = new B(), gb = new B();   // gb = 光る所
    for (const c of list) {
      if (c.vis !== 2) continue;
      const [x, z] = W3(c.q, c.r);
      if (c.kind === 'rock') { rocks(b, x, z, 3 + c.i * 7); foam(x, z, 13); }
      else if (c.kind === 'hq' && c.own >= 0) { dock(b, x, z, c.own); baseKeep(b, gb, STYLE[c.own], x, z, c.own); foam(x, z, 22.6); }
      else if (c.kind === 'boss' && c.own < 0) bosses.push(makeBoss(c, HOLES[c.boss]));
      else if (c.kind === 'boss') { anchor(b, TEAM[c.own] || TEAM[0], new T.Matrix4().compose(new T.Vector3(x, 2.5, z), new T.Quaternion().setFromEuler(new T.Euler(0, -0.25, 0.1)), new T.Vector3(1.6, 1.6, 1.6))); foam(x, z, 16); }   // 占領されたボスのマスに錨（撃破の演出 M09 の最後と同じ姿）
      else if (c.own >= 0 && c.mk === 'fort') { lightFort(b, x, z, c.own); foam(x, z, 18.6); }
      else if (c.own >= 0 && c.mk === 'toride') { lightToride(b, x, z, c.own); for (let i = 0; i < 7; i++) { const a = (i * 60 + 30) * Math.PI / 180, rr = i === 6 ? 0 : 12.5; foam(x + Math.cos(a) * rr, z + Math.sin(a) * rr, 1.6, 1); } }
    }
    if (b.p.length) dyn.add(b.mesh());
    // 補給拠点 = 中立のマスから金の光の柱・味方の支援マーク = マスの面にチームの色の輪（ボード B03）
    for (const c of list) {
      if (c.vis !== 2 || c.kind) continue;
      const [x, z] = W3(c.q, c.r);
      if (c.depot && c.own < 0) { const m = new T.Mesh(new T.CylinderGeometry(7, 9, 1, 6, 1, true).translate(0, 0.5, 0), new T.MeshBasicMaterial({ color: '#FFD84A', transparent: true, opacity: 0.32, side: T.DoubleSide, depthWrite: false, fog: false })); m.position.set(x, 0.6, z); m.scale.set(1, 14, 1); m.renderOrder = 4; m.castShadow = false; dyn.add(m); }
      if (SUPS.has(c.i) && M != null) { const m = new T.Mesh(new T.PlaneGeometry(26, 26).rotateX(-Math.PI / 2), SUP_M[0]); m.position.set(x, 1.1, z); m.renderOrder = 4; dyn.add(m);
        const a = new T.Sprite(SUP_M[1]); a.position.set(x, 16, z); a.scale.set(11, 11, 1); a.renderOrder = 5; dyn.add(a); }
    }
    if (gb.p.length) { const m = gb.mesh(new T.MeshBasicMaterial({ vertexColors: true })); m.castShadow = false; dyn.add(m); }
    // 灯浮標（マスの角に 6 つ。守り 1000 で 6 つ点く）
    const pts = []; list.forEach((c) => { if (c.vis !== 2 || c.own < 0 || c.kind || isFort(c)) return; const n = Math.round(Math.min(1000, c.def / 10) / 1000 * 6), [x, z] = W3(c.q, c.r);
      for (let i = 0; i < 6; i++) { const a = (-90 + 60 * i) * Math.PI / 180; pts.push([x + Math.cos(a) * 18.6, z + Math.sin(a) * 18.6, i < n]); } });
    if (pts.length) {
      const body = new T.InstancedMesh(new T.CylinderGeometry(1.3, 1.8, 3.6, 6).translate(0, 0.6, 0), new T.MeshLambertMaterial({ color: '#2E3552' }), pts.length);
      const lamp = new T.InstancedMesh(new T.BoxGeometry(1.7, 1.7, 1.7), new T.MeshBasicMaterial({ color: '#ffffff' }), pts.length);
      pts.forEach(([x, z, lit], i) => { body.setMatrixAt(i, M4(x, 0, z)); lamp.setMatrixAt(i, M4(x, 3.3, z, Math.PI / 4)); lamp.setColorAt(i, new T.Color(lit ? '#FFC15A' : '#16305E')); });
      body.castShadow = true; dyn.add(body, lamp);
      BUOY = { body, lamp, pts };
    } else BUOY = null;
    if (CAP) CAP.hide();   // 演出の途中で取り直した（盤面は新しい形・演出のマスは演出のまま）
    // 灯台の灯と回る光
    const lm = new T.MeshBasicMaterial({ color: '#FFE9A8' });
    GLOWS.forEach(([x, y, z, r, h, col]) => { const g = new T.Mesh(new T.CylinderGeometry(r, r, h, 10), col ? new T.MeshBasicMaterial({ color: col }) : lm); g.position.set(x, y, z); dyn.add(g);
      if (col) { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: col, opacity: 0.8, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.position.set(x, y, z); m.scale.set(14, 14, 1); m.renderOrder = 5; dyn.add(m); } });
    const bm = new T.MeshBasicMaterial({ color: '#FFE9A8', transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide, fog: false });
    BEAMS.forEach(([x, y, z, L]) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, L, -6, -7, L, -6, 7, 0, 0, 0, -L, -6, 7, -L, -6, -7], 3));
      const m = new T.Mesh(g, bm); m.position.set(x, y, z); m.renderOrder = 4; dyn.add(m); beams.push(m); });
    // 孤立したマスには盤面に「Help!」の札（12-13 先生）
    iso.forEach((i) => { const c = list[i]; if (!c || c.vis !== 2 || c.own < 0) return; const [x, z] = W3(c.q, c.r), col = TEAM[c.own][0];
      const m = new T.Sprite(new T.SpriteMaterial({ map: ctex('help' + col, 160, 64, (g, w, h) => { g.fillStyle = 'rgba(2,5,14,.9)'; g.fillRect(4, 6, w - 8, h - 12); g.strokeStyle = col; g.lineWidth = 3; g.strokeRect(5.5, 7.5, w - 11, h - 15); g.font = '34px DotGothic16, sans-serif'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Help!', w / 2, h / 2 + 2); }), transparent: true, depthTest: false, depthWrite: false, fog: false }));
      m.position.set(x, 26, z); m.scale.set(19, 7.6, 1); ovDyn.add(m); });
    // コマ（同じマスに 4 人まではずらして置く）
    const at = new Map();
    const nAt = new Map(); data.koma.forEach((k) => nAt.set(k.cell, (nAt.get(k.cell) || 0) + 1));
    KOMA = data.koma.map((k, n) => {
      const c = list[k.cell]; if (!c) return null;
      const j = at.get(k.cell) || 0; at.set(k.cell, j + 1);
      const [x, z] = W3(c.q, c.r), g = komaMesh(k);
      if (c.kind === 'hq' && c.own >= 0) { const sp = hqSpots(STYLE[c.own], nAt.get(k.cell)), [ox, oz] = sp.pts[j % sp.pts.length]; g.position.set(x + ox, 6.5, z + oz); g.scale.setScalar(sp.sc); }   // 本陣は建物に埋まらないよう小さく空いた所に（12-18 先生）
      else { const base = c.mk === 'fort' ? [-7, 9, -8] : c.mk === 'toride' ? [6, 7.6, -6] : [0, 0, 0], off = [[0, 0], [10, 5], [-10, 5], [0, -11]][j % 4]; g.position.set(x + base[0] + off[0], base[1], z + base[2] + off[1]); }
      g.rotation.y = Math.atan2(-g.position.x, -g.position.z); dyn.add(g);
      return { ...k, g, ph: n * 1.3 };
    }).filter(Boolean);
    keepSel();
  }
  function select(c) {
    clearFx(); selC = c; selHex.visible = !!c;
    if (PICK) paintB(c && PICK_ID === 'bombard' ? new Set(rangeOf(c)) : null);
    if (!c) { OPT.onSelect(null); return; }
    const [x, z] = W3(c.q, c.r); selHex.position.set(x, 0, z);
    if (!PICK) showFx(c);
    OPT.onSelect(sheetOf(c));
  }
  /** アイテムのモード（null で戻す）。tried = 再出撃で選べるマス（一度挑んだマス）*/
  function pick(id: string | null, tried: number[] = []) {
    if (!id && !PICK) return;   // 立ち上げのとき、盤面を 2 回作らない
    PICK = id ? PICKS[id] || null : null; PICK_ID = PICK ? id : ''; RESORT = new Set(tried);
    select(null);
    if (LAST) update(LAST);
    if (!PICK) { paintB(null); return; }
    // カメラ: 使えるマスの真ん中へ（シートに隠れないよう少し手前）・艦砲射撃は広く
    const el = PICK_ID === 'bombard' ? list.filter((c) => c.vis === 2 && c.own === M && c.kind !== 'boss') : list.filter((c) => c.ch);   // 艦砲射撃は自軍のまわりを広く
    if (el.length) { let sx = 0, sz = 0; el.forEach((c) => { const [x, z] = W3(c.q, c.r); sx += x; sz += z; }); fly({ tx: sx / el.length, tz: sz / el.length + 40, d: PICK_ID === 'bombard' ? 640 : 520 }); }
  }
  /** シートの「使うと」に出すもの（守備スコアは点・艦砲射撃は 7 マスの持ち主）*/
  const cellInfo = (i) => { const c = list[i]; return c ? { own: c.own, def: c.def / 10, mk: c.mk, fog: c.vis !== 2, rng: rangeOf(c).map((n) => (n.vis === 2 ? n.own : null)) } : null; };
  function hexAt(x, z) {
    const r = z / 37.5, q = x / 43.30127 - r / 2, s = -q - r; let rq = Math.round(q), rr = Math.round(r); const rs = Math.round(s);
    const dq = Math.abs(rq - q), dr = Math.abs(rr - r), ds = Math.abs(rs - s);
    if (dq > dr && dq > ds) rq = -rr - rs; else if (dr > ds) rr = -rq - rs;
    return cells.get(K(rq, rr));
  }
  const RC = new T.Raycaster(), NDC = new T.Vector2(), SEA = new T.Plane(new T.Vector3(0, 1, 0), 0);
  function tapAt(e) {
    if (CAP && CAP.skip()) return;   // 演出の途中のタップ = 最後まで飛ばす
    const rr = renderer.domElement.getBoundingClientRect(); NDC.set((e.clientX - rr.left) / rr.width * 2 - 1, -((e.clientY - rr.top) / rr.height) * 2 + 1);
    applyCam(); camera.updateMatrixWorld(); RC.setFromCamera(NDC, camera);
    // コマに当たればそのコマのマス（コマは背が高いので海面だけで決めると隣のマスになる）
    const hit = FLAT ? null : RC.intersectObjects(KOMA.map((k) => k.g), true).find((h) => h.object.isMesh);
    const hk = hit && KOMA.find((k) => { for (let o = hit.object; o; o = o.parent) if (o === k.g) return true; return false; });
    const pt = new T.Vector3(), c = hk ? list[hk.cell] : RC.ray.intersectPlane(SEA, pt) ? hexAt(pt.x, pt.z) : null;
    if (PICK) { if (c && c.ch) select(c); return; }   // アイテム: 光るマスだけ（選び直しはシートのボタン）
    if (!c || c.vis !== 2 || selC === c) { select(null); return; }   // 霧の中・まだ開いていないマスは選べない
    select(c);
  }

  // ---------- 低い解像度で描いて、輪郭と色をそろえて拡大する（ドット 1.5・名前札なし）
  let rt = null, CW = 1, CH = 1; const PX = 1.5;
  const post = new T.ShaderMaterial({
    uniforms: { tC: { value: null }, tD: { value: null }, res: { value: new T.Vector2() }, nf: { value: new T.Vector2(10, 6000) }, pal: { value: PAL.map((h) => new T.Color(h)) } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D tC, tD; uniform vec2 res, nf; uniform vec3 pal[64];
    float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2. - 1.; return 2.*nf.x*nf.y / (nf.y + nf.x - z*(nf.y - nf.x)); }
    float bay(vec2 p){ int x = int(mod(p.x,4.)), y = int(mod(p.y,4.)); int i = x + y*4; float m[16];
      m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
      float v = 0.; for (int k = 0; k < 16; k++) if (k == i) v = m[k]; return v/16.; }
    void main(){ vec2 px = floor(vUv*res), uv = (px + .5)/res; vec3 c = texture2D(tC, uv).rgb;
      float d0 = lin(uv), th = max(1.4, d0*.022); vec2 e = 1./res; float far = 0.;
      far = max(far, lin(uv+vec2(e.x,0.)) - d0); far = max(far, lin(uv-vec2(e.x,0.)) - d0); far = max(far, lin(uv+vec2(0.,e.y)) - d0); far = max(far, lin(uv-vec2(0.,e.y)) - d0);
      if (far > th && d0 < 3000.) c = mix(c, vec3(.008,.02,.059), .88);
      c += (bay(px) - .47) * .016; float best = 1e9; vec3 bc = c;
      for (int i = 0; i < 64; i++) { vec3 d = c - pal[i]; float ee = dot(d*d, vec3(.35,.5,.15)); if (ee < best) { best = ee; bc = pal[i]; } } c = bc;
      gl_FragColor = vec4(c, 1.); }` });
  const pScene = new T.Scene(), pCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); pScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), post));
  function makeRT() {
    if (FLAT) return;
    if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
    const dpr = renderer.getPixelRatio(), blk = Math.max(2, Math.round(PX * dpr)), w = Math.max(60, Math.round(CW * dpr / blk)), h = Math.max(60, Math.round(CH * dpr / blk));
    rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    rt.depthTexture = new T.DepthTexture(w, h); rt.depthTexture.type = T.UnsignedIntType;
    post.uniforms.tC.value = rt.texture; post.uniforms.tD.value = rt.depthTexture; post.uniforms.res.value.set(w, h);
  }
  const cam = { tx: 0, tz: 0, az: 0, el: FLAT ? 88 : 50, d: 470 };
  function applyCam() { const e = cam.el * Math.PI / 180, a = cam.az * Math.PI / 180;
    camera.position.set(cam.tx + Math.sin(a) * Math.cos(e) * cam.d, Math.sin(e) * cam.d, cam.tz + Math.cos(a) * Math.cos(e) * cam.d); camera.lookAt(cam.tx, 0, cam.tz);
    sun.target.position.set(cam.tx, 0, cam.tz); sun.position.copy(KEY).multiplyScalar(400).add(sun.target.position); }   // 影はいま見ている所のまわりに
  function resize() { const r = stage.getBoundingClientRect(); CW = Math.max(1, r.width); CH = Math.max(1, r.height); renderer.setSize(CW, CH, false); camera.aspect = CW / CH; camera.updateProjectionMatrix(); makeRT(); }
  // ---------- 平面の盤面（真上から・マスは六角形の塗りと記号だけ）
  const FV = new T.Vector3(), FP = (x, z) => { FV.set(x, 0, z).project(camera); return [(FV.x + 1) / 2 * CW, (1 - FV.y) / 2 * CH]; };
  const HXC = [0, 1, 2, 3, 4, 5].map((i) => { const a = (-90 + 60 * i) * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; });
  const P2 = new Map(), p2 = (d) => { let p = P2.get(d); if (!p) P2.set(d, p = new Path2D(d)); return p; };
  const ROCK = 'M2 0h1v1H2zM1 1h3v1H1zM0 2h5v3H0z';
  function drawFlat(t) {
    const g = f2; g.setTransform(FD, 0, 0, FD, 0, 0); g.fillStyle = '#050B1E'; g.fillRect(0, 0, CW, CH);
    // 1 マス分の向きと大きさ（真上からなので、マスの中は平行移動と回転だけで足りる）
    const O = FP(cam.tx, cam.tz), X = FP(cam.tx + 1, cam.tz), Z = FP(cam.tx, cam.tz + 1), ax = X[0] - O[0], ay = X[1] - O[1], bx = Z[0] - O[0], by = Z[1] - O[1], S = Math.hypot(ax, ay), m = 30 * S;
    const at = (p, x, z) => [p[0] + x * ax + z * bx, p[1] + x * ay + z * by];
    const hex = (p, r) => { g.beginPath(); HXC.forEach(([hx, hz]) => { const [x, y] = at(p, hx * r, hz * r); g.lineTo(x, y); }); g.closePath(); };
    const glyph = (d, n, p, size, col) => { g.save(); g.translate(p[0] - size / 2, p[1] - size / 2); g.scale(size / n, size / n); g.fillStyle = col; g.fill(p2(d)); g.restore(); };
    const dash = (p, col, r) => { hex(p, r); g.setLineDash([5 * S, 4 * S]); g.lineDashOffset = -t * 14 * S; g.lineWidth = Math.max(1.5, 1.6 * S); g.strokeStyle = col; g.stroke(); g.setLineDash([]); };
    const vis = [];
    for (const c of list) { if (!c.vis) continue; const [x, z] = W3(c.q, c.r), p = FP(x, z); if (p[0] > -m && p[0] < CW + m && p[1] > -m && p[1] < CH + m) vis.push([c, p]); }
    const lit = selC && !PICK && M != null && selC.own >= 0 && selC.own !== M && !selC.kind && !isFort(selC) ? new Set(fxOf(selC).lit.map((l) => l.n)) : null;
    g.lineJoin = 'round';
    for (const [c, p] of vis) {   // 海（持ち主の色）と格子
      const tm = c.vis === 2 && c.own >= 0 ? TEAM[c.own] : null;
      hex(p, 24.2); g.fillStyle = c.vis !== 2 ? '#070F26' : c.kind === 'boss' && !tm ? '#1C0C2A' : tm ? (c.kind === 'hq' ? tm[2] : tm[3]) : '#0F1F45'; g.fill();
      if (lit && tm && lit.has(c)) { g.globalAlpha = 0.42; g.fillStyle = tm[0]; g.fill(); g.globalAlpha = 1; }
      g.lineWidth = Math.max(1, 0.9 * S); g.strokeStyle = c.vis !== 2 ? '#0F1F45' : tm ? tm[1] : '#1E4A7A'; g.stroke();
    }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const [c, p] of vis) {   // 記号（岩・本陣・ボス・要塞と砦・チーム・守備スコアの灯・補給拠点・支援マーク）
      if (c.vis !== 2) continue;
      const tm = c.own >= 0 ? TEAM[c.own] : null;
      if (c.kind === 'rock') glyph(ROCK, 5, p, 22 * S, '#4A5373');
      else if (c.kind === 'hq') { if (tm) { hex(p, 20); g.lineWidth = Math.max(1.5, 2.4 * S); g.strokeStyle = tm[0]; g.stroke(); } glyph(TG[c.base], 5, p, 20 * S, tm ? '#FFFFFF' : '#4A5373'); }
      else if (c.kind === 'boss') glyph(EYE, 7, p, 26 * S, tm ? tm[0] : '#B8F6FF');
      else if (tm) {
        const fort = isFort(c), tor = c.mk === 'toride';
        if (fort) { hex(p, 19); g.lineWidth = Math.max(1.5, 2.4 * S); g.strokeStyle = tm[0]; g.stroke(); }
        if (fort || tor) glyph(PIXI.tower, 7, p, 17 * S, tm[0]); else glyph(TG[c.own], 5, at(p, 0, -8), 9 * S, tm[1]);
        if (!fort && S > 0.3) { const n = Math.round(Math.min(1000, c.def / 10) / 1000 * 6); HXC.forEach(([hx, hz], i) => { const [x, y] = at(p, hx * 18.6, hz * 18.6), r = Math.max(1.2, 1.7 * S); g.fillStyle = i < n ? '#FFC15A' : '#16305E'; g.fillRect(x - r, y - r, r * 2, r * 2); }); }
      } else if (c.depot) { hex(p, 10); g.lineWidth = Math.max(1.5, 2 * S); g.strokeStyle = '#FFD84A'; g.stroke(); }
      if (SUPS.has(c.i) && M != null) { g.beginPath(); g.arc(p[0], p[1], 13 * S, 0, Math.PI * 2); g.lineWidth = Math.max(1.5, 2 * S); g.strokeStyle = TEAM[M][0]; g.stroke(); }
    }
    for (const [c, p] of vis) {   // 選べるマスの点線（挑戦 = 水色・コマを動かす = 緑・艦砲射撃の 7 マス = 金）
      if (RNG && RNG.has(c)) dash(p, '#FFD84A', 21.5);
      else if (c.ch && (PICK || !RESORT.has(c.i))) dash(p, '#00E5FF', 21.5);
      else if (MV.has(c.i)) dash(p, '#3DF29A', 21.5);
    }
    const seen = new Map();
    for (const k of KOMA) {   // コマ（同じマスに 4 人まではずらす・自分は白い輪）
      const c = list[k.cell], j = seen.get(k.cell) || 0; seen.set(k.cell, j + 1); if (!c || c.vis !== 2) continue;
      const [x, z] = W3(c.q, c.r), off = [[0, 6], [10, 0], [-10, 0], [0, -10]][j % 4], p = at(FP(x, z), off[0], off[1]), r = Math.max(3, 5.2 * S);
      g.beginPath(); g.arc(p[0], p[1], r, 0, Math.PI * 2); g.fillStyle = (TEAM[k.slot] || TEAM[0])[0]; g.fill(); g.lineWidth = Math.max(1, 1.4 * S); g.strokeStyle = '#02050F'; g.stroke();
      if (k.me) { g.beginPath(); g.arc(p[0], p[1], r + Math.max(2, 2.6 * S) + Math.sin(t * 2.6) * S, 0, Math.PI * 2); g.lineWidth = Math.max(1.5, 1.6 * S); g.strokeStyle = '#FFFFFF'; g.stroke(); }
    }
    if (S > 0.3) for (const [c, p] of vis) if (iso.has(c.i) && c.vis === 2 && c.own >= 0) {   // 孤立したマスの「Help!」
      const q = at(p, 0, 0), w = 34, h = 15, y = q[1] - 15 * S - h; g.fillStyle = 'rgba(2,5,14,.9)'; g.fillRect(q[0] - w / 2, y, w, h); g.strokeStyle = TEAM[c.own][0]; g.lineWidth = 1; g.strokeRect(q[0] - w / 2 + 0.5, y + 0.5, w - 1, h - 1);
      g.font = '11px DotGothic16, sans-serif'; g.fillStyle = TEAM[c.own][0]; g.fillText('Help!', q[0], y + h / 2 + 1);
    }
    if (selC) { const [x, z] = W3(selC.q, selC.r); hex(FP(x, z), 22.6); g.lineWidth = Math.max(2.5, 3 * S); g.strokeStyle = '#FFFFFF'; g.stroke(); }
  }
  let last = 0; const t0 = performance.now(); let alive = true, raf = 0, paused = false;
  function frame(now) {
    if (!alive) return; raf = requestAnimationFrame(frame);
    if (paused || document.hidden || now - last < 33 || renderer.getContext().isContextLost()) return; last = now;   // 描画が失われた間は描かない（three.js がシェーダーの組み立てで落ちる・作り直しは NyBoard）
    const t = (now - t0) / 1000; U.uT.value = t;
    if (FLAT) { applyCam(); camera.updateMatrixWorld(); drawFlat(t); return; }
    bosses.forEach((b) => b.tick(t, 0.033));
    beams.forEach((m) => { m.rotation.y = t * 0.7; });
    KOMA.forEach((k) => k.g.userData.halos.forEach((h, i) => { const s = 16 * (1 + 0.12 * Math.sin(t * 2.6 + k.ph + i)); h.scale.set(s, s, 1); }));
    if (selHex.visible) selGem.position.y = 17 + Math.sin(t * 3) * 1.6;
    if (CAP) CAP.tick(t, now);
    applyCam(); if (CAP) camera.position.add(CAP.shk);
    renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(pScene, pCam);
    renderer.autoClear = false; renderer.render(ov, camera); renderer.autoClear = true;
  }
  // ---------- 操作（ドラッグ = 動かす・✥ で回すに切り替え／2 本指 = つまんで拡大・ひねって回す・そろえて動かす／右ドラッグ・Shift = 回す）
  const clampCam = () => { cam.el = FLAT ? 88 : Math.max(22, Math.min(88, cam.el)); cam.d = Math.max(220, Math.min(1800, cam.d)); cam.tx = Math.max(-900, Math.min(900, cam.tx)); cam.tz = Math.max(-900, Math.min(900, cam.tz)); };
  let tw = 0, tt = 0; const stopFly = () => { cancelAnimationFrame(tw); clearTimeout(tt); };
  const fly = (to) => { const from = { ...cam }, s = performance.now(); stopFly();
    // 止まった WebView でも時間で最後の位置になる（§13-3）
    const step = (n) => { const f = Math.min(1, (n - s) / 320), e = 1 - Math.pow(1 - f, 3); for (const k in to) cam[k] = from[k] + (to[k] - from[k]) * e; clampCam(); if (f < 1) tw = requestAnimationFrame(step); }; tw = requestAnimationFrame(step);
    tt = setTimeout(() => { Object.assign(cam, to); clampCam(); }, 360); };
  const ptr = new Map(); let pinch = null, btn = 0, dragMode = 'pan', down = null;
  const el = renderer.domElement;
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  const pinchOf = () => { const [p1, p2] = [...ptr.values()]; return { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), ang: Math.atan2(p2[1] - p1[1], p2[0] - p1[0]), mx: (p1[0] + p2[0]) / 2, my: (p1[1] + p2[1]) / 2 }; };
  const panBy = (dx, dy) => { const a = cam.az * Math.PI / 180, k = cam.d / 900; cam.tx -= (Math.cos(a) * dx - Math.sin(a) * dy * 1.2) * k; cam.tz -= (-Math.sin(a) * dx - Math.cos(a) * dy * 1.2) * k; };
  el.addEventListener('pointerdown', (e) => { stopFly(); try { el.setPointerCapture(e.pointerId); } catch (er) { /* 古い WebView */ } ptr.set(e.pointerId, [e.clientX, e.clientY]); btn = e.button; down = ptr.size === 1 ? [e.clientX, e.clientY, performance.now()] : null; pinch = ptr.size === 2 ? pinchOf() : null; });
  el.addEventListener('pointermove', (e) => { if (!ptr.has(e.pointerId)) return; const [px, py] = ptr.get(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptr.size === 1) { const dx = e.clientX - px, dy = e.clientY - py;
      if (dragMode === 'rotate' || btn === 2 || e.shiftKey) { cam.az += dx * 0.35; cam.el += dy * 0.25; } else panBy(dx, dy); }
    else if (ptr.size === 2 && pinch) { const n = pinchOf(); if (n.d > 8 && pinch.d > 8) cam.d *= pinch.d / n.d;
      let da = n.ang - pinch.ang; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2; cam.az += da * 180 / Math.PI;
      panBy(n.mx - pinch.mx, n.my - pinch.my); pinch = n; }
    clampCam(); });
  const up = (e) => { if (down && e.type === 'pointerup' && ptr.size === 1 && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 500) tapAt(e); down = null; ptr.delete(e.pointerId); pinch = ptr.size === 2 ? pinchOf() : null; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', (e) => { e.preventDefault(); cam.d *= Math.exp(e.deltaY * 0.001); clampCam(); }, { passive: false });
  const ro = new ResizeObserver(resize);
  resize(); ro.observe(stage); applyCam(); raf = requestAnimationFrame(frame);

  // ---------- マスを占領・奪取したときの演出（ボード M10）: 縁が光る → 持ち上がって裏返る（元の色 → 自軍の色）→ 着地で水柱・しぶき・波紋・六角の輪と火花 → 灯浮標が新しい守りの数だけ点く
  //   時間だけで決まる（止まっても飛ばしても最後の形にそろう）。from / to = { own, def（点）}。done() = 「結果へ」を出してよい
  function makeCapture(i, from, to, done) {
    const C = list[i]; if (!C) { done(); return null; }
    const ZC = TEAM[to.own] || TEAM[0], ZEND = 2.4, ZLAND = 0.95, ZDONE = 1.75, ZOLD = from.own, ZOLDDEF = from.def, ZNEWDEF = to.def;
    const [ZBX, ZBZ] = W3(C.q, C.r);
    const zcl = (v) => Math.max(0, Math.min(1, v)), zseg = (t, a, b) => zcl((t - a) / (b - a)), zsm = (f) => f * f * (3 - 2 * f);
    const zIn = (f) => f * f * f, zOut = (f) => 1 - Math.pow(1 - f, 3);
    const ZS = { s: performance.now(), userCam: false, told: false };
    const SHK = new T.Vector3(), grp = new T.Group(); scene.add(grp);
    let zsd = 53; const zr = () => (zsd = (zsd * 16807) % 2147483647) / 2147483647;
    const OI = ((C.r + OFF) * N + (C.q + OFF)) * 4;
    const setOwn = (o) => { if (OWN_D[OI] !== o + 1 || OWN_D[OI + 3] !== 255) { OWN_D[OI] = o + 1; OWN_D[OI + 3] = 255; ownTex.needsUpdate = true; } };
    const tell = () => { if (!ZS.told) { ZS.told = true; done(); } };
    // 灯浮標: 盤面のそのマスの 6 つは隠し、持ち上がるマスに乗せた古い 6 つ（裏返って消える）と、着地のあと立つ新しい 6 つに置き換える
    const hide = () => { if (!BUOY) return; let n = 0; BUOY.pts.forEach(([x, z], k) => { if (Math.hypot(x - ZBX, z - ZBZ) < 20) { BUOY.body.setMatrixAt(k, new T.Matrix4().makeScale(0, 0, 0)); BUOY.lamp.setMatrixAt(k, new T.Matrix4().makeScale(0, 0, 0)); n++; } });
      if (n) { BUOY.body.instanceMatrix.needsUpdate = true; BUOY.lamp.instanceMatrix.needsUpdate = true; } };
    hide();
    const zBodyG = new T.CylinderGeometry(1.3, 1.8, 3.6, 6).translate(0, 0.6, 0), zLampG = new T.BoxGeometry(1.7, 1.7, 1.7), zBodyM = new T.MeshLambertMaterial({ color: '#2E3552' });
    const zLit = new T.MeshBasicMaterial({ color: '#FFC15A' }), zDim = new T.MeshBasicMaterial({ color: '#16305E' });
    const zBuoy = (parent, k, lit, y) => { const g = new T.Group(), a = (-90 + 60 * k) * Math.PI / 180; g.position.set(Math.cos(a) * 18.6, y, Math.sin(a) * 18.6);
      const b = new T.Mesh(zBodyG, zBodyM); b.castShadow = true; g.add(b); const l = new T.Mesh(zLampG, lit ? zLit : zDim); l.position.y = 3.3; l.rotation.y = Math.PI / 4; g.add(l); parent.add(g); g.userData.l = l; return g; };
    // 持ち上がるマス（上 = 元の色・下 = 自チームの色）
    const zTile = new T.Group(); zTile.visible = false; grp.add(zTile);
    const zTop = ZOLD >= 0 ? TEAM[ZOLD][4] : '#0A1530', zTopRim = ZOLD >= 0 ? TEAM[ZOLD][0] : '#16305E';
    const zTileM = new T.Mesh(new T.CylinderGeometry(23.4, 23.4, 3.4, 6, 1), [new T.MeshLambertMaterial({ color: ZOLD >= 0 ? TEAM[ZOLD][3] : '#16305E' }), new T.MeshLambertMaterial({ color: zTop }), new T.MeshLambertMaterial({ color: ZC[0] })]);
    zTileM.castShadow = true; zTile.add(zTileM);
    const zRim = (r0, r1, col, y, down) => { const m = new T.Mesh(new T.RingGeometry(r0, r1, 6, 1, Math.PI / 2).rotateX(down ? Math.PI / 2 : -Math.PI / 2), new T.MeshBasicMaterial({ color: col })); m.position.y = y; zTile.add(m); return m; };
    zRim(21, 23.2, zTopRim, 1.75, false);
    zRim(18.4, 22.6, '#FFFFFF', -1.75, true); zRim(7.4, 12.6, ZC[1], -1.75, true);
    if (ZOLD >= 0) { const n = Math.round(Math.min(1000, ZOLDDEF) / 1000 * 6); for (let k = 0; k < 6; k++) zBuoy(zTile, k, k < n, 1.7); }
    const zNew = new T.Group(); zNew.position.set(ZBX, 0, ZBZ); zNew.visible = false; grp.add(zNew);
    const ZNEWN = Math.round(Math.min(1000, ZNEWDEF) / 1000 * 6), zNewB = Array.from({ length: 6 }, (_, k) => zBuoy(zNew, k, false, 0));
    // 選んだマスの縁（最初に光る）
    const zEdge = new T.Mesh(new T.RingGeometry(20.6, 23.6, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#FFFFFF' })); zEdge.position.set(ZBX, 0.9, ZBZ); grp.add(zEdge);
    // しぶき・火花
    const zBox = new T.BoxGeometry(1, 1, 1), zMat = new T.MeshBasicMaterial({ color: '#FFFFFF' });
    const SPL = Array.from({ length: 46 }, () => { const a = zr() * 6.283, sp = 22 + zr() * 46; return { s: ZLAND + zr() * 0.1, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: 50 + zr() * 70, sz: 1.3 + zr() * 1.9, x: Math.cos(a) * (6 + zr() * 12), z: Math.sin(a) * (6 + zr() * 12) }; });
    const zSpl = new T.InstancedMesh(zBox, zMat, SPL.length); zSpl.frustumCulled = false; grp.add(zSpl);
    SPL.forEach((p, k) => { zSpl.setColorAt(k, new T.Color(['#FFFFFF', '#EEF2FA', '#7FE3F0', '#00E5FF', '#3FA7C9'][k % 5])); zSpl.setMatrixAt(k, new T.Matrix4().makeScale(0, 0, 0)); });
    const SPK = Array.from({ length: 22 }, (_, k) => { const a = k / 22 * 6.283 + zr() * 0.2; return { s: ZLAND + 0.03 + zr() * 0.14, L: 0.5 + zr() * 0.3, a, up: 26 + zr() * 30, out: 20 + zr() * 22, col: k % 3 ? '#FFD84A' : (k % 2 ? '#FFFFFF' : ZC[0]) }; });
    const zSpk = SPK.map((p) => { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: p.col, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.renderOrder = 6; m.visible = false; grp.add(m); return m; });
    // 水柱（泡の粒の柱・低め）
    const zCol = new T.Group(); zCol.position.set(ZBX, 0, ZBZ); zCol.visible = false; grp.add(zCol);
    const zIco = new T.IcosahedronGeometry(1, 0), zWh = new T.MeshBasicMaterial({ color: '#FFFFFF' }), zCy = new T.MeshBasicMaterial({ color: '#7FE3F0' }), zBl = new T.MeshBasicMaterial({ color: '#3FA7C9' });
    const FROTH = Array.from({ length: 12 }, (_, k) => { const m = new T.Mesh(zIco, k % 4 === 3 ? zBl : k % 2 ? zCy : zWh); zCol.add(m); return { m, h: k / 11, a: zr() * 6.283, o: 1 + zr() * 2.4, r: 6 - k * 0.28 + zr() * 1.6, ph: zr() * 6 }; });
    const zCrown = new T.Mesh(zIco, zWh); zCol.add(zCrown);
    // 波紋・自チームの輪・着地の光
    const zRingG = (r, w) => new T.RingGeometry(r, r + w, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
    const zRings = [0, 0.2].map((d, k) => { const m = new T.Mesh(zRingG(24, 2), new T.MeshBasicMaterial({ color: k ? '#EEF2FA' : '#7FE3F0' })); m.position.set(ZBX, 0.7, ZBZ); m.visible = false; m.userData.d = d; m.userData.r = -1; grp.add(m); return m; });
    const zTeamRing = new T.Mesh(zRingG(21, 3.2), new T.MeshBasicMaterial({ color: ZC[0], side: T.DoubleSide })); zTeamRing.position.set(ZBX, 1, ZBZ); zTeamRing.visible = false; grp.add(zTeamRing);
    const zFlick = (f, fr) => f < fr || Math.floor(f * 30) % 2 === 0;
    const zGlow = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: ZC[0], transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); zGlow.position.set(ZBX, 5, ZBZ); zGlow.renderOrder = 6; zGlow.visible = false; grp.add(zGlow);
    const zM4 = new T.Matrix4(), zQt = new T.Quaternion(), zV = new T.Vector3(), zSc = new T.Vector3();
    const zSet = (inst, k, x, y, z, sc) => { zSc.set(sc, sc, sc); zV.set(x, y, z); inst.setMatrixAt(k, zM4.compose(zV, zQt, zSc)); };
    const ZAZ = cam.az;
    stopFly(); selHex.visible = false;
    function tick(t, now) {
      const s = Math.min(ZEND + 1, (now - ZS.s) / 1000);
      zEdge.visible = s < 0.36 && Math.floor(s / 0.09) % 2 === 0;
      const up = zOut(zseg(s, 0.3, 0.68)), fall = zIn(zseg(s, 0.74, ZLAND)), rot = zsm(zseg(s, 0.42, 0.84));
      zTile.visible = s >= 0.3 && s < 1.75;
      zTile.position.set(ZBX, -1.8 + up * 24 - fall * 22 - zsm(zseg(s, 1.3, 1.7)) * 6, ZBZ);
      zTile.rotation.set(rot * Math.PI, 0, Math.sin(rot * Math.PI) * 0.16);
      const sq = s > ZLAND ? Math.sin(zseg(s, ZLAND, ZLAND + 0.16) * Math.PI) : 0; zTile.scale.set(1 + sq * 0.1, 1 - sq * 0.4, 1 + sq * 0.1);
      setOwn(s >= ZLAND ? to.own : ZOLD);
      const sh = 0.55 * (1 - zseg(s, ZLAND, ZLAND + 0.3)) * (s > ZLAND ? 1 : 0);
      SHK.set((Math.sin(now * 0.091) + Math.sin(now * 0.057)) * 1.6 * sh, Math.sin(now * 0.073) * 1.2 * sh, 0);
      const cf = zseg(s, ZLAND, ZLAND + 0.85), ch = cf <= 0 || cf >= 1 ? 0 : (cf < 0.24 ? zOut(cf / 0.24) : 1 - zsm((cf - 0.24) / 0.76)) * 48;
      zCol.visible = ch > 0.5;
      FROTH.forEach((q) => { const sp = 1 + cf * 0.9; q.m.position.set(Math.cos(q.a + t * 4) * q.o * sp, q.h * ch, Math.sin(q.a + t * 4) * q.o * sp); q.m.scale.setScalar(Math.max(0.01, q.r * (0.75 + 0.25 * Math.sin(t * 9 + q.ph)) * (1 - q.h * 0.35) * Math.min(1, ch / 14))); q.m.rotation.set(t * 2 + q.ph, t * 3, 0); });
      zCrown.position.y = ch + 3; zCrown.scale.setScalar(Math.max(0.01, (cf < 0.24 ? cf / 0.24 : 1) * (1 - cf) * 8)); zCrown.rotation.y = t * 3;
      SPL.forEach((p, k) => { const u = s - p.s; if (u <= 0) { zSet(zSpl, k, 0, -99, 0, 0); return; } const y = p.vy * u - 170 * u * u;
        if (y < -1) { zSet(zSpl, k, 0, -99, 0, 0); return; } zSet(zSpl, k, ZBX + p.x + p.vx * u, y, ZBZ + p.z + p.vz * u, p.sz); });
      zSpl.instanceMatrix.needsUpdate = true;
      zRings.forEach((m) => { const f = zseg(s, ZLAND + m.userData.d, ZLAND + m.userData.d + 1.0); m.visible = f > 0 && f < 1 && zFlick(f, 0.7); if (!m.visible) return;
        const r = Math.round(24 + zOut(f) * 44); if (r !== m.userData.r) { m.geometry.dispose(); m.geometry = zRingG(r, 2 * (1 - f * 0.5)); m.userData.r = r; } });
      { const f = zseg(s, ZLAND + 0.02, ZLAND + 0.55); zTeamRing.visible = f > 0 && f < 1 && zFlick(f, 0.6); zTeamRing.scale.setScalar(1 + zOut(f) * 0.7); zTeamRing.position.y = 1 + f * 12; }
      { const f = zseg(s, ZLAND, ZLAND + 0.6); zGlow.visible = f > 0 && f < 1; const g = 26 + zOut(f) * 60; zGlow.scale.set(g, g, 1); zGlow.material.opacity = 0.85 * (1 - f); }
      SPK.forEach((p, k) => { const f = (s - p.s) / p.L, m = zSpk[k]; m.visible = f > 0 && f < 1; if (!m.visible) return; const e = zOut(f);
        m.position.set(ZBX + Math.cos(p.a) * (20 + p.out * e), 2 + p.up * e - 26 * f * f, ZBZ + Math.sin(p.a) * (18 + p.out * e)); const z2 = 4 * (1 - f) + 1; m.scale.set(z2, z2, 1); m.material.opacity = (Math.floor(f * 8) % 2 ? 0.5 : 1) * (1 - f * 0.6); });
      zNew.visible = s >= ZLAND + 0.1;
      zNewB.forEach((g, k) => { const f = zseg(s, ZLAND + 0.1 + k * 0.03, ZLAND + 0.4 + k * 0.03); g.position.y = -5 + 5 * zOut(f) + Math.sin(f * Math.PI) * 1.4; g.userData.l.material = k < ZNEWN && s >= 1.25 + k * 0.08 ? zLit : zDim; });
      if (!ZS.userCam && s <= ZEND) { const a1 = zsm(zseg(s, 0, ZLAND)), a2 = zsm(zseg(s, ZLAND, ZEND));
        cam.tx = ZBX; cam.tz = ZBZ - 6 + 6 * a2; cam.az = ZAZ - 6 * a1 - 6 * a2; cam.el = 30 + 4 * a1 + 6 * a2; cam.d = 250 - 15 * a1 + 50 * a2; }
      if (s >= ZDONE) tell();
    }
    const go = (at) => { ZS.s = performance.now() - at * 1000; };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) go(ZEND);
    // 止まった WebView でも「結果へ」は出す（演出は時間で最後の形になる）
    const tm = setTimeout(tell, ZDONE * 1000 + 600);
    const grab = () => { ZS.userCam = true; };   // 指で動かしたらカメラは追わない
    el.addEventListener('pointerdown', grab, { once: true });
    return {
      shk: SHK, tick, hide,
      skip: () => { if ((performance.now() - ZS.s) / 1000 >= ZDONE) return false; ZS.userCam = false; go(ZEND); return true; },
      end: () => { clearTimeout(tm); el.removeEventListener('pointerdown', grab); scene.remove(grp); freeGroup(grp); [zBodyG, zLampG, zBodyM, zLit, zDim, zBox, zMat, zIco, zWh, zCy, zBl].forEach((x) => x.dispose()); },
    };
  }
  // ---------- ボス撃破の演出（ボード M09 の seqTick をそのまま）: 最後の一撃 → ボスが沈む → マスが持ち上がって裏返る → 着地で水柱・しぶき・波紋・六角の輪と火花 → 錨
  //   i = ボスのマス（update にはボスがまだいる形＝持ち主なしで渡す）・own = 占領したチーム・flash() = 白く光らせる要素・done() = BOSS DOWN! を出してよい（3.35 秒）
  function makeBossDown(i, own, flash, done) {
    const C = list[i], BC = bosses.find((b) => b.c === C); if (!C) { done(); return null; }
    const ZC = TEAM[own] || TEAM[0], ZEND = 4.8, ZLAND = 3.0, ZDONE = 3.35;
    const [ZBX, ZBZ] = W3(C.q, C.r);
    const zcl = (v) => Math.max(0, Math.min(1, v)), zseg = (t, a, b) => zcl((t - a) / (b - a)), zsm = (f) => f * f * (3 - 2 * f);
    const zIn = (f) => f * f * f, zOut = (f) => 1 - Math.pow(1 - f, 3);
    const ZS = { s: performance.now(), userCam: false, told: false };
    const SHK = new T.Vector3(), grp = new T.Group(); scene.add(grp);
    const OI = ((C.r + OFF) * N + (C.q + OFF)) * 4;
    const setOwn = (o) => { if (OWN_D[OI] !== o + 1) { OWN_D[OI] = o + 1; ownTex.needsUpdate = true; } };
    const tell = () => { if (!ZS.told) { ZS.told = true; done(); } };
    // 持ち上がるマス（上 = 渦の海・下 = 自チームの色）
    const zTile = new T.Group(); zTile.visible = false; grp.add(zTile);
    const zTileM = new T.Mesh(new T.CylinderGeometry(23.4, 23.4, 3.4, 6, 1), [new T.MeshLambertMaterial({ color: '#16305E' }), new T.MeshLambertMaterial({ color: '#0A1530' }), new T.MeshLambertMaterial({ color: ZC[0] })]);
    zTileM.castShadow = true; zTile.add(zTileM);
    const zRim = (r0, r1, col, y, down) => { const m = new T.Mesh(new T.RingGeometry(r0, r1, 6, 1, Math.PI / 2).rotateX(down ? Math.PI / 2 : -Math.PI / 2), new T.MeshBasicMaterial({ color: col })); m.position.y = y; zTile.add(m); };
    zRim(19.6, 22.2, '#00E5FF', 1.75, false); zRim(8, 9.6, '#1E4A7A', 1.75, false);
    zRim(18.4, 22.6, '#FFFFFF', -1.75, true); zRim(7.4, 12.6, ZC[1], -1.75, true);
    // 泡（沈むときに上がる）・しぶき・火花
    const zBox = new T.BoxGeometry(1, 1, 1), zMat = new T.MeshBasicMaterial({ color: '#FFFFFF' });
    const zInst = (n) => { const m = new T.InstancedMesh(zBox, zMat, n); m.frustumCulled = false; for (let k = 0; k < n; k++) m.setMatrixAt(k, new T.Matrix4().makeScale(0, 0, 0)); grp.add(m); return m; };
    let zsd = 91; const zr = () => (zsd = (zsd * 16807) % 2147483647) / 2147483647;
    const BUB = Array.from({ length: 44 }, (_, k) => ({ s: 0.95 + k * 0.03 + zr() * 0.1, L: 0.8 + zr() * 0.5, a: zr() * 6.283, r: 4 + zr() * 20, sz: 1.2 + zr() * 1.6, w: zr() * 6 }));
    const zBub = zInst(BUB.length); BUB.forEach((b, k) => zBub.setColorAt(k, new T.Color(k % 3 ? '#7FE3F0' : '#EEF2FA')));
    const SPL = Array.from({ length: 84 }, () => { const a = zr() * 6.283, sp = 26 + zr() * 58; return { s: ZLAND + zr() * 0.12, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: 60 + zr() * 90, sz: 1.4 + zr() * 2.2, x: Math.cos(a) * (6 + zr() * 14), z: Math.sin(a) * (6 + zr() * 14) }; });
    const zSpl = zInst(SPL.length); SPL.forEach((p, k) => zSpl.setColorAt(k, new T.Color(['#FFFFFF', '#EEF2FA', '#7FE3F0', '#00E5FF', '#3FA7C9'][k % 5])));
    const SPK = Array.from({ length: 30 }, (_, k) => { const a = k / 30 * 6.283 + zr() * 0.2; return { s: ZLAND + 0.04 + zr() * 0.16, L: 0.55 + zr() * 0.35, a, up: 34 + zr() * 40, out: 26 + zr() * 30, col: k % 3 ? '#FFD84A' : (k % 2 ? '#FFFFFF' : ZC[0]) }; });
    const zSpk = SPK.map((p) => { const m = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: p.col, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.renderOrder = 6; m.visible = false; grp.add(m); return m; });
    // 水柱と頂のしぶき
    const zCol = new T.Group(); zCol.position.set(ZBX, 0, ZBZ); zCol.visible = false; grp.add(zCol);
    const zIco = new T.IcosahedronGeometry(1, 0), zWh = new T.MeshBasicMaterial({ color: '#FFFFFF' }), zCy = new T.MeshBasicMaterial({ color: '#7FE3F0' }), zBl = new T.MeshBasicMaterial({ color: '#3FA7C9' });
    const FROTH = Array.from({ length: 16 }, (_, k) => { const m = new T.Mesh(zIco, k % 4 === 3 ? zBl : k % 2 ? zCy : zWh); zCol.add(m); return { m, h: k / 15, a: zr() * 6.283, o: 1 + zr() * 3, r: 7.5 - k * 0.28 + zr() * 2, ph: zr() * 6 }; });
    const zCrown = new T.Mesh(zIco, zWh); zCol.add(zCrown);
    // 波紋（六角の輪が 3 つ）・着地の光・広がる自チームの輪
    const zRingG = (r, w) => new T.RingGeometry(r, r + w, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2);
    const zRings = [0, 0.2, 0.42].map((d, k) => { const m = new T.Mesh(zRingG(24, 2), new T.MeshBasicMaterial({ color: k ? '#EEF2FA' : '#7FE3F0' })); m.position.set(ZBX, 0.7, ZBZ); m.visible = false; m.userData.d = d; m.userData.r = -1; grp.add(m); return m; });
    const zTeamRing = new T.Mesh(zRingG(21, 3.2), new T.MeshBasicMaterial({ color: ZC[0], side: T.DoubleSide })); zTeamRing.position.set(ZBX, 1, ZBZ); zTeamRing.visible = false; grp.add(zTeamRing);
    const zFlick = (f, fr) => f < fr || Math.floor(f * 30) % 2 === 0;
    const zGlow = new T.Sprite(new T.SpriteMaterial({ map: HALO_TEX, color: ZC[0], transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); zGlow.position.set(ZBX, 6, ZBZ); zGlow.renderOrder = 6; zGlow.visible = false; grp.add(zGlow);
    // 占領のしるし = 錨（先生 12-14）: 鋼の柄と腕・自チームの色の横木と鎖
    const zMon = new T.Group(); zMon.position.set(ZBX, 0, ZBZ); zMon.scale.setScalar(1.6); zMon.visible = false; grp.add(zMon);
    const zMonIn = new T.Group(); zMon.add(zMonIn);
    { const b = new B(); anchor(b, ZC);
      zMonIn.add(b.mesh()); zMonIn.rotation.set(0, -0.25, 0.1); }
    const zM4 = new T.Matrix4(), zQt = new T.Quaternion(), zV = new T.Vector3(), zSc = new T.Vector3();
    const zSet = (inst, k, x, y, z, sc) => { zSc.set(sc, sc, sc); zV.set(x, y, z); inst.setMatrixAt(k, zM4.compose(zV, zQt, zSc)); };
    stopFly(); selHex.visible = false;
    function tick(t, now) {
      const s = Math.min(ZEND + 1, (now - ZS.s) / 1000);
      // ボス: 最後の一撃でのたうつ → 渦に沈む → 渦が閉じる
      if (BC) BC.o = { thrash: 1 - zseg(s, 0.1, 1.1), sink: zIn(zseg(s, 0.9, 2.1)), tilt: zseg(s, 1.0, 2.0) * 0.45, close: zsm(zseg(s, 1.0, 2.2)), hide: s >= 2.25 };
      // 光と揺れ（最後の一撃・着地）
      const fl = Math.max(1 - zseg(s, 0, 0.22), 0.55 * (1 - zseg(s, 0.42, 0.62)) * (s > 0.42 ? 1 : 0), 0.35 * (1 - zseg(s, ZLAND, ZLAND + 0.2)) * (s > ZLAND ? 1 : 0));
      const fe = flash && flash(); if (fe) fe.style.opacity = fl.toFixed(3);
      const sh = Math.max(1 - zseg(s, 0, 0.7), 0.7 * (1 - zseg(s, ZLAND, ZLAND + 0.35)) * (s > ZLAND ? 1 : 0));
      SHK.set((Math.sin(now * 0.091) + Math.sin(now * 0.057)) * 2.2 * sh, Math.sin(now * 0.073) * 1.6 * sh, 0);
      BUB.forEach((b, k) => { const f = (s - b.s) / b.L; if (f <= 0 || f >= 1) { zSet(zBub, k, 0, -99, 0, 0); return; }
        zSet(zBub, k, ZBX + Math.cos(b.a) * b.r + Math.sin(f * 9 + b.w) * 1.5, f * 34, ZBZ + Math.sin(b.a) * b.r * 0.85, b.sz * (f < 0.15 ? f / 0.15 : 1 - (f - 0.7) / 0.3 * (f > 0.7 ? 1 : 0))); });
      zBub.instanceMatrix.needsUpdate = true;
      // マス: 持ち上がる → 裏返る → 落ちて着地（つぶれて戻る）→ 水に沈む
      const up = zOut(zseg(s, 2.1, 2.6)), fall = zIn(zseg(s, 2.72, ZLAND)), rot = zsm(zseg(s, 2.3, 2.85));
      zTile.visible = s >= 2.1 && s < 4.3;
      zTile.position.set(ZBX, -1.8 + up * 34 - fall * 32 - zsm(zseg(s, 3.6, 4.25)) * 6, ZBZ);
      zTile.rotation.set(rot * Math.PI, 0, Math.sin(rot * Math.PI) * 0.18);
      const sq = s > ZLAND ? Math.sin(zseg(s, ZLAND, ZLAND + 0.18) * Math.PI) : 0; zTile.scale.set(1 + sq * 0.12, 1 - sq * 0.45, 1 + sq * 0.12);
      setOwn(s >= ZLAND ? own : -1);
      const cf = zseg(s, ZLAND, ZLAND + 1.05), ch = cf <= 0 || cf >= 1 ? 0 : (cf < 0.22 ? zOut(cf / 0.22) : 1 - zsm((cf - 0.22) / 0.78)) * 78;
      zCol.visible = ch > 0.5;
      FROTH.forEach((q) => { const sp = 1 + cf * 0.9; q.m.position.set(Math.cos(q.a + t * 4) * q.o * sp, q.h * ch, Math.sin(q.a + t * 4) * q.o * sp); q.m.scale.setScalar(Math.max(0.01, q.r * (0.75 + 0.25 * Math.sin(t * 9 + q.ph)) * (1 - q.h * 0.35) * Math.min(1, ch / 20))); q.m.rotation.set(t * 2 + q.ph, t * 3, 0); });
      zCrown.position.y = ch + 4; zCrown.scale.setScalar(Math.max(0.01, (cf < 0.22 ? cf / 0.22 : 1) * (1 - cf) * 11)); zCrown.rotation.y = t * 3;
      SPL.forEach((p, k) => { const u = s - p.s; if (u <= 0) { zSet(zSpl, k, 0, -99, 0, 0); return; } const y = p.vy * u - 170 * u * u;
        if (y < -1) { zSet(zSpl, k, 0, -99, 0, 0); return; } zSet(zSpl, k, ZBX + p.x + p.vx * u, y, ZBZ + p.z + p.vz * u, p.sz); });
      zSpl.instanceMatrix.needsUpdate = true;
      zRings.forEach((m) => { const f = zseg(s, ZLAND + m.userData.d, ZLAND + m.userData.d + 1.25); m.visible = f > 0 && f < 1 && zFlick(f, 0.7); if (!m.visible) return;
        const r = Math.round(24 + zOut(f) * 62); if (r !== m.userData.r) { m.geometry.dispose(); m.geometry = zRingG(r, 2.2 * (1 - f * 0.5)); m.userData.r = r; } });
      { const f = zseg(s, ZLAND + 0.02, ZLAND + 0.62); zTeamRing.visible = f > 0 && f < 1 && zFlick(f, 0.6); zTeamRing.scale.setScalar(1 + zOut(f) * 0.9); zTeamRing.position.y = 1 + f * 16; }
      { const f = zseg(s, ZLAND, ZLAND + 0.7); zGlow.visible = f > 0 && f < 1; const g = 30 + zOut(f) * 80; zGlow.scale.set(g, g, 1); zGlow.material.opacity = 0.9 * (1 - f); }
      SPK.forEach((p, k) => { const f = (s - p.s) / p.L, m = zSpk[k]; m.visible = f > 0 && f < 1; if (!m.visible) return; const e = zOut(f);
        m.position.set(ZBX + Math.cos(p.a) * (20 + p.out * e), 2 + p.up * e - 30 * f * f, ZBZ + Math.sin(p.a) * (18 + p.out * e)); const z2 = 4.5 * (1 - f) + 1; m.scale.set(z2, z2, 1); m.material.opacity = (Math.floor(f * 8) % 2 ? 0.5 : 1) * (1 - f * 0.6); });
      // 錨: 着地のあと水から勢いよく上がる
      { const f = zseg(s, 3.5, 3.95); zMon.visible = f > 0; zMonIn.position.y = 2.5 - 42 * (1 - zOut(f)) + Math.sin(f * Math.PI) * 3; }
      if (!ZS.userCam && s <= ZEND) { const a1 = zsm(zseg(s, 0, 2.2)), a2 = zsm(zseg(s, 2.2, 3.3)), a3 = zsm(zseg(s, 3.3, ZEND));
        cam.tx = ZBX + 6 * a3; cam.tz = ZBZ - 14 + 12 * a2 + 14 * a3; cam.az = -6 - 12 * a1 + 4 * a2 - 10 * a3; cam.el = 22 + 10 * a2 + 8 * a3; cam.d = 250 - 25 * a1 + 75 * a2 + 70 * a3; }
      if (s >= ZDONE) tell();
    }
    const go = (at) => { ZS.s = performance.now() - at * 1000; };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) go(ZEND);
    const tm = setTimeout(tell, ZDONE * 1000 + 600);   // 止まった WebView でも「結果へ」は出す
    const grab = () => { ZS.userCam = true; };   // 指で動かしたらカメラは追わない
    el.addEventListener('pointerdown', grab, { once: true });
    return {
      shk: SHK, tick, hide: () => {},
      skip: () => { if ((performance.now() - ZS.s) / 1000 < ZDONE) { ZS.userCam = false; go(ZEND); } return true; },   // 演出の画面ではマスを選ばせない
      end: () => { clearTimeout(tm); el.removeEventListener('pointerdown', grab); scene.remove(grp); freeGroup(grp); },
    };
  }
  /** いちばん初めに見る所: 自分の本陣（中央を奥に）。チームのない先生は全体 */
  function home() {
    const c = M != null ? list.find((x) => x.kind === 'hq' && x.base === M) : null;
    if (!c) { fly({ tx: 0, tz: 0, d: 1500, el: 60 }); return; }
    const [x, z] = W3(c.q, c.r), az = Math.atan2(x, z) * 180 / Math.PI;
    fly({ tx: x * 0.75, tz: z * 0.75, az, el: 50, d: 520 });
  }
  return {
    update, home, select: (i) => select(i == null ? null : list[i] || null), pick, cellInfo,
    me: () => { const k = KOMA.find((x) => x.me); if (!k) return; const c = list[k.cell], [x, z] = FLAT ? W3(c.q, c.r) : [k.g.position.x, k.g.position.z]; fly({ tx: x, tz: z, d: Math.min(cam.d, 420) }); },
    rl: () => fly({ az: cam.az - 60 }), rr: () => fly({ az: cam.az + 60 }), tl: () => fly({ el: cam.el > 70 ? 30 : cam.el > 40 ? 82 : 48 }), zi: () => fly({ d: cam.d * 0.78 }), zo: () => fly({ d: cam.d / 0.78 }),
    // 平面は演出なし（すぐ「結果へ」・BOSS DOWN! を出す）
    capture: (i, from, to, done) => { if (FLAT) { done(); return; } CAP?.end(); CAP = makeCapture(i, from, to, done); },
    bossDown: (i, own, flash, done) => { if (FLAT) { const c = list[i]; if (c) { const [x, z] = W3(c.q, c.r); fly({ tx: x, tz: z, d: 520 }); } done(); return; } CAP?.end(); CAP = makeBossDown(i, own, flash, done); },
    dg: () => { dragMode = dragMode === 'pan' ? 'rotate' : 'pan'; return dragMode; },
    flat: FLAT,
    isLost: () => renderer.getContext().isContextLost(),
    pause: (on) => { paused = !!on; },   // 盤面を隠している間（挑戦・一騎打ち・ボス戦など）は描かない
    dispose: () => { alive = false; bosses = []; CAP?.end(); cancelAnimationFrame(raf); stopFly(); ro.disconnect(); clearFx(); freeGroup(scene); freeGroup(ov); freeGroup(pScene);
      [ownTex, HALO_TEX, vortexTex, ...TEXC.values()].forEach((t) => t && t.dispose()); [LAMB, chevM, ...SUP_M].forEach((m) => { m.map?.dispose(); m.dispose(); }); [chevGeo, fillGeo, colGeo, ringGeo].forEach((g) => g.dispose()); try { rt && rt.dispose(); renderer.dispose(); } catch (er) { /* もう消えている */ } if (el.parentNode) el.parentNode.removeChild(el); },
  };
}
