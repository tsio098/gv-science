/**
 * クリスマスの効果音（ボード A01・A05・E06・P04 の sfx() を写したもの）。音源ファイルなしの WebAudio。
 * 音色: 'bell'（倍音つきの鐘）・'cbell'（教会の鐘）・'jingle'（鈴＝ノイズ・m は鈴の高さ）・'swell'（合唱のように膨らむ）・'splash' 'whoosh' 'boing' 'bubble'（ライブ A05b）・ほかは波形名（'triangle' など）。
 * 鳴らすかの決まりは trophy/sfx.ts と同じ（効果音 OFF の設定・prefers-reduced-motion で鳴らさない・最初のタップまで鳴らさない）。
 * trophy/sfx.ts は AudioContext を外に出していないので、同じ解錠の仕方でこちらも 1 つ持つ
 * 使い方: xmasSfx(XMAS_SEQ.lighting) / xmasSfx(seq, 0.2)。SEQ はボードの値そのまま
 */
import { reducedMotion, soundOn } from '../../trophy/sfx';

/** [midi, 開始秒, 長さ秒, 音色, 音量=1, グライド先の midi] */
export type XmasNote = [number, number, number, string, number?, number?];

let ac: AudioContext | null = null;
let unlocked = false;
let noise: AudioBuffer | null = null;
const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'touchend', 'click'] as const;
function unlock() {
  if (unlocked) return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ac = ac ?? new AC();
    const ok = () => {
      if (!ac || ac.state !== 'running' || unlocked) return;
      unlocked = true;
      for (const ev of UNLOCK_EVENTS) document.removeEventListener(ev, unlock, true);
    };
    if (ac.state !== 'running') void ac.resume().then(ok, () => {});
    ok();
  } catch {
    /* 音の出せない端末は無音 */
  }
}
if (typeof document !== 'undefined') for (const ev of UNLOCK_EVENTS) document.addEventListener(ev, unlock, true);

/** 戻り値 = その譜面を止める関数（鳴らさなかったときは undefined）*/
export function xmasSfx(seq: XmasNote[], delay = 0.05): (() => void) | undefined {
  if (!unlocked || !ac || !soundOn() || reducedMotion()) return;
  try {
    const c = ac;
    if (c.state !== 'running') void c.resume().catch(() => {});
    const t0 = c.currentTime + delay;
    const out = c.createGain();
    out.gain.value = 0.12;
    out.connect(c.destination);
    const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
    if (!noise) {
      noise = c.createBuffer(1, Math.floor(c.sampleRate * 0.5), c.sampleRate);
      const ch = noise.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    }
    const env = (g: GainNode, t: number, v: number, d: number) => {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(v, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    };
    const partials = (m: number, t: number, d: number, vv: number, P: [number, number, number][]) =>
      P.forEach(([r, a, k]) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(hz(m) * r, t);
        env(g, t, vv * a * 1.5, d * k);
        o.connect(g);
        g.connect(out);
        o.start(t);
        o.stop(t + d * k + 0.05);
      });
    for (const [m, s, d, type, v, m2] of seq) {
      const t = t0 + s;
      const vv = v == null ? 1 : v;
      if (type === 'bell') partials(m, t, d, vv, [[1, 0.95, 1], [2, 0.33, 0.55], [3.01, 0.13, 0.55], [4.2, 0.07, 0.55]]);
      else if (type === 'cbell') partials(m, t, d, vv, [[0.5, 0.3, 1], [1, 0.52, 0.85], [1.2, 0.3, 0.6], [1.5, 0.19, 0.5], [2, 0.43, 0.45], [2.5, 0.13, 0.3], [3.01, 0.1, 0.22]]);
      else if (type === 'swell') {
        for (const r of [1, 1.004]) {
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(hz(m) * r, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(vv * 0.7, t + d * 0.5);
          g.gain.linearRampToValueAtTime(0.0001, t + d);
          o.connect(g);
          g.connect(out);
          o.start(t);
          o.stop(t + d + 0.05);
        }
      } else if (type === 'pluck') {
        // 弦をはじく音（A06 の光の糸）
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(hz(m), t);
        env(g, t, vv * 1.2, d);
        o.connect(g);
        g.connect(out);
        o.start(t);
        o.stop(t + d + 0.05);
      } else if (type === 'noise') {
        // 紙・風・ビリッ（A06・A07）: 帯域ノイズの中心を m → m2 へ
        const src = c.createBufferSource();
        src.buffer = noise;
        const bp = c.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.value = 1.4;
        bp.frequency.setValueAtTime(hz(m), t);
        bp.frequency.exponentialRampToValueAtTime(hz(m2 || m), t + d);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vv * 2.2, t + Math.min(0.04, d / 3));
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(bp);
        bp.connect(g);
        g.connect(out);
        src.start(t, Math.random() * 0.2, d + 0.05);
      } else if (type === 'splash' || type === 'whoosh') {
        // ライブ（ボード A05b）: 水しぶき＝低くなっていくノイズ・ヒュッ＝高くなっていくノイズ。ノイズは 0.5 秒なので繰り返して鳴らす
        const src = c.createBufferSource();
        src.buffer = noise;
        src.loop = true;
        const f = c.createBiquadFilter();
        const g = c.createGain();
        if (type === 'splash') {
          f.type = 'lowpass';
          f.frequency.setValueAtTime(3200, t);
          f.frequency.exponentialRampToValueAtTime(380, t + d);
          env(g, t, vv * 1.6, d);
        } else {
          f.type = 'bandpass';
          f.Q.value = 1.4;
          f.frequency.setValueAtTime(600, t);
          f.frequency.exponentialRampToValueAtTime(5200, t + d);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(vv * 1.4, t + d * 0.7);
          g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        }
        src.connect(f);
        f.connect(g);
        g.connect(out);
        src.start(t, Math.random() * 0.4, d + 0.05);
      } else if (type === 'boing' || type === 'bubble') {
        // ライブ: 跳ねる（三角波で 1 オクターブ上へ）・泡（正弦波で上へ）
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = type === 'boing' ? 'triangle' : 'sine';
        o.frequency.setValueAtTime(hz(m), t);
        o.frequency.exponentialRampToValueAtTime(hz(m) * (type === 'boing' ? 2 : 1.8), t + d * 0.8);
        env(g, t, vv, d);
        o.connect(g);
        g.connect(out);
        o.start(t);
        o.stop(t + d + 0.03);
      } else if (type === 'jingle') {
        const n = d > 0.2 ? Math.round(d / 0.03) : 3;
        for (let i = 0; i < n; i++) {
          const st = t + (d > 0.2 ? i * 0.03 : [0, 0.011, 0.023][i]!) + Math.random() * 0.004;
          const src = c.createBufferSource();
          src.buffer = noise;
          const bp = c.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.value = hz(m) * (0.9 + Math.random() * 0.25);
          bp.Q.value = 3;
          const hp = c.createBiquadFilter();
          hp.type = 'highpass';
          // 低い鈴（鎖・ブリキ）は 600Hz から（ボード A04・B01・E04・P04。高い鈴だけのボードとも同じ結果）
          hp.frequency.value = m > 100 ? 4500 : 600;
          const g = c.createGain();
          env(g, st, vv * (d > 0.2 ? 1 - i / n : [1, 0.6, 0.8][i]!) * 3, 0.07);
          src.connect(bp);
          bp.connect(hp);
          hp.connect(g);
          g.connect(out);
          src.start(st, Math.random() * 0.38, 0.1);
        }
      } else {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = (type || 'triangle') as OscillatorType;
        o.frequency.setValueAtTime(hz(m), t);
        if (m2) o.frequency.exponentialRampToValueAtTime(hz(m2), t + d);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vv, t + 0.02);
        g.gain.setValueAtTime(vv, t + d * 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g);
        g.connect(out);
        o.start(t);
        o.stop(t + d + 0.03);
      }
    }
    // 予約済みの後ろの音もまとめて切る（場面を閉じたあと曲が鳴り続けない・12-07 Codex）
    return () => {
      try {
        out.disconnect();
      } catch {
        /* もう切れている */
      }
    };
  } catch {
    /* 鳴らせなくても演出は続ける */
  }
}

/* ── ボードの譜面（そのまま）── */
// 点灯式（E06）: 1 日 0.35 秒ごとに鐘（17 音）→ 灯り終わりに教会の鐘と和音
const SN = [79, 81, 79, 76, 79, 81, 79, 76, 86, 86, 83, 84, 84, 79, 81, 81, 84];
const LIGHTING: XmasNote[] = [
  ...SN.map((m, i): XmasNote => [m, 0.05 + i * 0.35, 0.9, 'bell', 0.55]),
  [55, 6.4, 3.6, 'cbell', 0.8], [72, 6.4, 3.4, 'cbell', 0.4], [60, 6.6, 2.6, 'triangle', 0.2], [64, 6.6, 2.6, 'triangle', 0.18], [67, 6.6, 2.6, 'triangle', 0.16], [72, 6.6, 2.6, 'triangle', 0.14],
];
// ほかの画面の譜面は xmasSeqData（xmas のチャンク）・通知は xmasToastSeq（TreeRoot）
export const XMAS_SEQ = { lighting: LIGHTING } satisfies Record<string, XmasNote[]>;

// 鐘（A03）: 押した鐘 i の音・5 人で鳴ったとき（教会の鐘で上り下り → 和音）。音の高さはボードの M
const BELL_M = [81, 79, 76, 74, 72];
export const bellTapSeq = (i: number): XmasNote[] => {
  const m = BELL_M[i] ?? 76;
  return [[m, 0, 2.2, 'cbell', 0.8], [m, 0.38, 1.2, 'cbell', 0.28]];
};
export const BELLS_RING: XmasNote[] = [
  [55, 0, 3.6, 'cbell', 1],
  ...BELL_M.map((m, k): XmasNote => [m, 0.6 + k * 0.28, 1.6, 'cbell', 0.7]),
  ...BELL_M.slice().reverse().map((m, k): XmasNote => [m, 2.0 + k * 0.28, 1.6, 'cbell', 0.7]),
  ...BELL_M.map((m): XmasNote => [m, 3.5, 2.6, 'cbell', 0.45]),
  [55, 3.5, 3.6, 'cbell', 0.9], [106, 3.5, 0.5, 'jingle', 0.8], [106, 4.1, 0.35, 'jingle', 0.5],
  ...[60, 64, 67, 72].map((m, k): XmasNote => [m, 3.5, 2.2, 'triangle', 0.22 - k * 0.03]),
];
