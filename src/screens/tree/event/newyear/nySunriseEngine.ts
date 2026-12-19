// @ts-nocheck — ボード ⑩ R05 の sunrise.js（png_nb/newyear/codex/trophy_ticket_1218/make/sunrise.js・ボードの控え R05_ny_sunrise.dc.html と同じ）をそのまま写した。直すときはボードの方も
/* eslint-disable */
// 元日の初日の出。1 ドット = canvas の 1 px（CSS で 3〜4 倍）。t 秒の絵をそのまま描ける（render(t)）ので、止まっても最後の絵が残る
class Sunrise {
constructor(cv, kind, data, over) {
this.cv = cv; this.k = kind; this.D = data; this.over = over; const P = kind === 'p';
this.W = cv.width; this.H = cv.height; this.c = cv.getContext('2d'); this.img = this.c.createImageData(this.W, this.H); this.b = new Uint32Array(this.img.data.buffer);
const W = this.W, H = this.H; this.cx = P ? W >> 1 : (W >> 1) + 1; this.py = H - (P ? 191 : 200) - (P ? 0 : 0); if (P) this.py = H - 216 + 12; this.hy = this.py + (P ? 91 : 110);
this.px = P ? -5 : -((300 - W) >> 1); this.lv = new Float32Array(W * H);
const R = Math.hypot(W / 2, H - this.hy) * 1.05; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) this.lv[y * W + x] = Math.hypot(x - this.cx, (y - this.hy) * 1.1) / R * 3.4 - ((x + y) & 1 ? 0.18 : 0);
const rnd = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5; return s - Math.floor(s); }; this.rnd = rnd;
this.stars = []; for (let i = 0; i < (P ? 54 : 90); i++) this.stars.push([Math.floor(rnd(i) * W), Math.floor(rnd(i + 200) * (this.hy - 24)), rnd(i + 400)]);
this.fl = []; for (let i = 0; i < (P ? 26 : 44); i++) this.fl.push([rnd(i + 600) * W, rnd(i + 700) * H, rnd(i + 800)]);
this.sky = [this.ramp([[0, '02050E'], [0.6, '060E2A'], [1, '10204E']]), this.ramp([[0, '050B26'], [0.45, '1C2460'], [0.72, '5A2F7A'], [0.9, 'C2476B'], [1, 'FF8A5A']]), this.ramp([[0, '16307E'], [0.28, '3F49A6'], [0.48, '8E56A8'], [0.64, 'E2607E'], [0.78, 'FF8C52'], [0.9, 'FFC05C'], [1, 'FFEDB0']])];
}
hex(h) { return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
ramp(st) { const N = 28, o = []; for (let i = 0; i < N; i++) { const v = i / (N - 1); let k = 0; while (k < st.length - 2 && v > st[k + 1][0]) k++; const a = st[k], b = st[k + 1], u = (v - a[0]) / (b[0] - a[0]), A = this.hex(a[1]), B = this.hex(b[1]); o.push(A.map((x, j) => x + (B[j] - x) * u)); } return o; }
static mix(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
static u32(c) { return (255 << 24 | Math.round(c[2]) << 16 | Math.round(c[1]) << 8 | Math.round(c[0])) >>> 0; }
static load(src) { return Promise.all(Object.keys(src).map((k) => new Promise((ok, ng) => { const im = new Image(); im.onload = () => ok([k, Sunrise.layer(im)]); im.onerror = ng; im.src = src[k]; }))).then((a) => Object.fromEntries(a)); }
static layer(im) {
const w = im.naturalWidth, h = im.naturalHeight, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); c.drawImage(im, 0, 0); const d = c.getImageData(0, 0, w, h).data, L = [0, 1, 2, 3, 4, 5].map(() => new Uint32Array(w * h)), hot = new Uint8Array(w * h), memo = {}, M = Sunrise.mix;
for (let i = 0; i < w * h; i++) { if (d[i * 4 + 3] < 128) continue; const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2], key = r << 16 | g << 8 | b; let m = memo[key];
if (!m) { const C = [r, g, b], l = (0.3 * r + 0.59 * g + 0.11 * b) / 255, n = M([3, 7, 20], [44, 74, 150], Math.pow(l, 1.1)), p = l < 0.5 ? M([8, 10, 34], [78, 60, 138], l * 2) : M([78, 60, 138], [244, 150, 150], l * 2 - 1); m = memo[key] = [n, M(n, p, 0.55), p, M(p, C, 0.4), M(p, C, 0.75), C].map(Sunrise.u32); }
for (let k = 0; k < 6; k++) L[k][i] = m[k]; hot[i] = r > 205 ? 1 : 0; }
return { w, h, L, hot }; }
blit(s, X, Y, flip, add, wl) { const W = this.W, H = this.H, b = this.b; X = Math.round(X); Y = Math.round(Y); for (let y = 0; y < s.h; y++) { const yy = Y + y; if (yy < 0 || yy >= H || (wl && yy > wl)) continue; for (let x = 0; x < s.w; x++) { const xx = X + x; if (xx < 0 || xx >= W) continue; const i = y * s.w + (flip ? s.w - 1 - x : x); if (!s.L[5][i]) continue; const o = yy * W + xx; let k = Math.floor(this.p - this.lv[o] + (add || 0)); k = k < 0 ? 0 : k > 5 ? 5 : k; b[o] = s.L[k][i]; } } }
render(t) {
const { W, H, b, D, cx, hy, rnd } = this, P = this.k === 'p', U = Sunrise.u32, M = Sunrise.mix, cl = (v) => v < 0 ? 0 : v > 1 ? 1 : v, eo = (v) => 1 - Math.pow(1 - cl(v), 3), q = (v, n) => Math.floor(v * n) / n;
this.p = -0.4 + cl((t - 1) / 6) * 9.6;
const a = q(cl((t - 0.8) / 3.2), 14), z = q(cl((t - 3.8) / 3.4), 14), N = 28, cols = []; for (let i = 0; i < N; i++) cols.push(U(M(M(this.sky[0][i], this.sky[1][i], a), this.sky[2][i], z)));
for (let y = 0; y < hy + 2; y++) for (let x = 0; x < W; x++) { const dx = (x - cx) / W; let v = (y / hy) - dx * dx * (0.42 - 0.2 * z); v = v < 0 ? 0 : v; const f = v * (N - 1), i = Math.floor(f), r = f - i; b[y * W + x] = cols[Math.min(N - 1, i + (r > 0.66 && (y & 1) ? 1 : 0))]; }
const sf = cl((t - 1.2) / 3.2); this.stars.forEach(([x, y, r], i) => { if (r < sf * 1.2 - (1 - y / hy) * 0.2) return; const tw = Math.sin(t * (1.5 + r * 3) + i) > 0.5; b[y * W + x] = U(tw ? [255, 255, 255] : [130, 160, 220]); if (tw && r > 0.86 && x > 0 && x < W - 1 && y > 0) { const g = U([90, 120, 190]); b[y * W + x - 1] = b[y * W + x + 1] = b[(y - 1) * W + x] = b[(y + 1) * W + x] = g; } });
const sun = P ? D.sun_s : D.sun_l, sr = sun.h >> 1, rise = eo((t - 3.9) / 4.2), sy = hy + 1 - Math.round(rise * (P ? 2 * sr + 16 : 2 * sr + 4)); if (t > 3.9) { const s5 = sun.L[5]; for (let y = 0; y < sun.h; y++) { const yy = sy + y; if (yy < 0 || yy > hy + 1) continue; for (let x = 0; x < sun.w; x++) { const c = s5[y * sun.w + x]; if (c) b[yy * W + cx - (sun.w >> 1) + x] = c; } } }
const cp = P ? [[D.cl0, 4, hy - 58, -1, 5.4], [D.cl1, 72, hy - 34, 1, 5.8]] : [[D.cl0, 92, hy - 42, -1, 5.4], [D.cl1, 160, hy - 24, 1, 5.8], [D.cl2, 10, hy - 88, -1, 6.2]];
cp.forEach(([s, x, y, d, t0], i) => { const e = eo((t - t0) / 2.6); if (t > t0) this.blit(s, x + d * (1 - e) * W * 0.9 + Math.sin(t * 0.35 + i * 2) * 2.4, y, false, 1); });
const pl = P ? D.plate_p : D.plate_l, lit = cl((t - 4.2) / 3) * 1.15; for (let y = 0; y < pl.h; y++) { const yy = this.py + y; if (yy < 0 || yy >= H) continue; const sea = yy >= hy, dep = (yy - hy) / (H - hy), sh = sea ? Math.round(Math.sin(t * 1.25 + y * 0.31) * (0.5 + dep * 2) + Math.sin(t * 0.7 + y * 0.11) * dep * 1.6) : 0; for (let x = 0; x < W; x++) { let sx = x - this.px + sh; sx = sx < 0 ? 0 : sx >= pl.w ? pl.w - 1 : sx; const i = y * pl.w + sx; if (!pl.L[5][i]) continue; const o = yy * W + x; let k = Math.floor(this.p - this.lv[o]); k = k < 0 ? 0 : k > 5 ? 5 : k;
if (sea && pl.hot[i]) { const e = dep * 0.8 + Math.abs(x - cx) / W * 0.7; if (e > lit) { b[o] = U(M([8, 16, 44], [40, 58, 120], cl(this.p / 6))); continue; } if (lit > 0.3 && rnd(x * 3.1 + y * 17.3 + Math.floor(t * 5)) > 0.985) { b[o] = 0xFFFFFFFF; continue; } }
b[o] = pl.L[k][i]; } }
if (t > 6.2) { const fx = P ? [[91, hy - 79, 0], [3, hy - 73, 0.7]] : [[248, hy - 84, 0], [208, hy - 66, 0.6]]; const hd = [16, 11, 2, 2]; fx.forEach(([x, y, d], i) => { const e = eo((t - 6.2 - d) / 4.2); if (e <= 0) return; const ph = (t * (e < 0.96 ? 7 : 3.4) + i * 1.7) % 6, f = [0, 1, 2, 3, 2, 1][Math.floor(ph)], s = D['cr' + f]; this.blit(s, x - (1 - e) * W * 1.15 + Math.sin(t * 0.8 + i) * 1.6 + 36 - s.w, y + (1 - e) * 46 - hd[f] + Math.sin(t * 1.7 + i * 2) * 1.4, false, 1.2); }); }
{ const e = eo((t - 4.6) / 5), s = D.ship, x1 = P ? 10 : 62, by = hy + (P ? 64 : 58); if (t > 4.6) this.blit(s, -s.w - 4 + e * (x1 + s.w + 4), by - s.h + Math.sin(t * 1.9) * 1.3, false, 0.6); }
const j = (t - 8.5) / 1.25, wx = P ? 90 : 138, wy = H - (P ? 58 : 44), sa = D.saca; if (t > 8.5) { if (j < 1) { const u = cl(j); this.blit(sa, wx + 20 - u * 26 - sa.w / 2, wy - Math.sin(u * Math.PI) * (P ? 58 : 60), true, 2); } else this.blit(sa, wx - 6 - sa.w / 2 + Math.sin(t * 0.9) * 2, wy + 2 + Math.sin(t * 1.8) * 2 + Math.max(0, 1.25 - (t - 9.75)) * 14, true, 2, wy + 33); if (j >= 1.15) for (let x = -27; x < 24; x++) if ((x + Math.floor(t * 3) + 60) % 9 < 6) { const o = (wy + 33 + (Math.abs(x) > 18 ? -1 : 0) + ((x >> 2) & 1)) * W + wx - 6 + x; b[o] = 0xFFFFFFFF; if (x & 1) b[o + W] = U([196, 242, 250]); } }
const bob = (o, n) => Math.sin(t * 1.15 + o) * n; if (P) { this.wave(D.wave_p, bob(0, 4) - 4, H - 64 + 8 + bob(1.2, 2)); this.wave(D.wave_p, -66 + bob(2.4, 4), H - 64 + 22 + bob(3.1, 2)); } else { this.wave(D.wave_l, bob(0, 3) - 3, H - 96 + 34 + bob(1.2, 2)); }
[[8.52, 24], [9.72, 0]].forEach(([s0, ox], n) => { const u = t - s0; if (u < 0 || u > 0.9) return; for (let i = 0; i < 16; i++) { const vx = (rnd(i + n * 40) - 0.5) * 44, vy = -34 - rnd(i + 90) * 34, x = Math.round(wx - 6 + ox + vx * u), y = Math.round(wy + 6 + vy * u + 70 * u * u); if (x > 0 && x < W - 1 && y > 0 && y < H - 1) { b[y * W + x] = 0xFFFFFFFF; if (i % 3 === 0) b[y * W + x + 1] = b[(y + 1) * W + x] = U([196, 242, 250]); } } });
const ft = t - 8; if (ft > 0) this.fl.forEach(([x, y, r], i) => { const yy = Math.floor((y + ft * (9 + r * 10)) % (H + 20)) - 10, on = ft > r * 2 && (ft * (9 + r * 10) + 0 > y * 0.15); if (!on || yy < 0 || yy >= H - 1) return; const xx = Math.floor(x + Math.sin(t * (0.8 + r) + i) * 5 + W) % W, c = U(Math.sin(t * 4 + i) > 0 ? [255, 243, 196] : [255, 200, 70]); b[yy * W + xx] = c; if (r > 0.5 && xx < W - 1) b[yy * W + xx + 1] = c; });
this.c.putImageData(this.img, 0, 0);
const ov = this.over; if (ov) { ov.querySelectorAll('[data-t]').forEach((el) => { const u = (t - +el.dataset.t) / 0.28; el.style.opacity = u > 0 ? 1 : 0; el.style.transform = u >= 1 ? 'none' : `scale(${[1.9, 1.35, 0.92][Math.max(0, Math.min(2, Math.floor(u * 3)))]})`; }); }
}
wave(s, X, Y) { X = Math.round(X); Y = Math.round(Y); const W = this.W, H = this.H; for (let yy = Math.max(0, Y); yy < H; yy++) { const y = Math.min(s.h - 1, yy - Y); for (let x = 0; x < W; x++) { let sx = x - X; sx = sx < 0 ? 0 : sx >= s.w ? s.w - 1 : sx; const i = y * s.w + sx; if (!s.L[5][i]) continue; const o = yy * W + x; let k = Math.floor(this.p - this.lv[o] + 0.8); k = k < 0 ? 0 : k > 5 ? 5 : k; this.b[o] = s.L[k][i]; } } }
play(len) { cancelAnimationFrame(this.r); const t0 = performance.now(); let last = -1; const f = (n) => { const t = (n - t0) / 1000, q = Math.floor(t * 15) / 15; if (q !== last) { last = q; this.render(Math.max(0, q)); } if (t < len) this.r = requestAnimationFrame(f); }; this.render(0); this.r = requestAnimationFrame(f); }
stop() { cancelAnimationFrame(this.r); }
}
export { Sunrise };
