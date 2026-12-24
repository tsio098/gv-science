/**
 * お正月のトーストの音（ボード ⑩ R02 の AUDIO を写したもの・譜面は seq_ny.json＝png_nb/newyear/codex/trophy_ticket_1218 のまま）。
 * 音色: koto（箏）・taiko（太鼓）・clack（拍子木）・conch（法螺貝）・shaku（尺八）・brass・bell・cbell・swell・jingle・splash・whoosh・noise・bubble・ほかは波形名。
 * 鳴らすかの決まりはクリスマスの音と同じ（効果音 OFF・prefers-reduced-motion で鳴らさない・最初のタップまで鳴らさない）
 */
import { reducedMotion, soundOn } from '../../trophy/sfx';
import SEQ from './seq_ny.json';

/** [midi, 開始秒, 長さ秒, 音色, 音量=1, 行き先の midi] */
export type NyNote = [number, number, number, string, number?, number?];
export type NySeqName = keyof typeof SEQ;
export const NY_SEQ = SEQ as unknown as Record<NySeqName, NyNote[]>;

let ac: AudioContext | null = null;
let unlocked = false;
let nb: AudioBuffer | null = null;
let last: GainNode | null = null;
const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'touchend', 'click'] as const;
function unlock() {
  if (unlocked && ac?.state === 'running') return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ac = ac ?? new AC();
    const ok = () => {
      if (ac?.state === 'running') unlocked = true;
    };
    if (ac.state !== 'running') void ac.resume().then(ok, () => {});
    ok();
  } catch {
    /* 音の出せない端末は無音 */
  }
}
// 外さない: iPhone・iPad は画面ロックや電話で音が止まったままになることがある → 戻ったとき・次に触れたときに動かし直す（12-24 Codex）
if (typeof document !== 'undefined') {
  for (const ev of UNLOCK_EVENTS) document.addEventListener(ev, unlock, true);
  document.addEventListener('visibilitychange', () => { if (unlocked && !document.hidden) unlock(); });
}

/** いま音を鳴らせるか（最初のタップのあと・効果音 ON・動きを減らす設定でない）。初日の出が「タップで今の位置から鳴らす」かを決める */
export const nySfxReady = () => unlocked && !!ac && soundOn() && !reducedMotion();
/** 対戦の効果音（nyBattleFx）も同じ AudioContext で鳴らす。鳴らせないときは null */
export const nyAudio = () => (nySfxReady() && ac!.state === 'running' ? ac : null);   // 裏に回って止まっているあいだは予約しない（戻ったときにまとめて鳴らない）
/** 譜面を鳴らす（cut = 前に鳴らしていたトーストの音は切る・ボードの play と同じ）*/
export function nySfx(seq: NyNote[] | undefined, delay = 0.62, cut = true) {
  if (!seq || !unlocked || !ac || !soundOn() || reducedMotion()) return;
  try {
    const c = ac;
    if (c.state !== 'running') void c.resume().catch(() => {});
    if (cut && last) {
      try {
        last.disconnect();
      } catch {
        /* noop */
      }
    }
    const out = c.createGain();
    if (cut) last = out;
    out.gain.value = 0.16;
    out.connect(c.destination);
    const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
    const t0 = c.currentTime + delay;
    if (!nb) {
      nb = c.createBuffer(1, c.sampleRate, c.sampleRate);
      const ch = nb.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    }
    const noise = nb;
    const osc = (type: OscillatorType, f0: number, f1: number, t: number, d: number, v: number, at: number, dst?: AudioNode | null, glide?: number) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + (glide || d));
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(v, t + at);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g);
      g.connect(dst || out);
      o.start(t);
      o.stop(t + d + 0.05);
    };
    const nz = (type: BiquadFilterType, f0: number, f1: number, q: number, t: number, d: number, v: number, at: number) => {
      const s = c.createBufferSource();
      const f = c.createBiquadFilter();
      const g = c.createGain();
      s.buffer = noise;
      s.loop = true;
      f.type = type;
      f.Q.value = q;
      f.frequency.setValueAtTime(f0, t);
      f.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(v, t + at);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      s.connect(f);
      f.connect(g);
      g.connect(out);
      s.start(t, Math.random() * 0.4);
      s.stop(t + d + 0.05);
    };
    for (const [m, s, d, type, v0, m2] of seq) {
      const t = t0 + s;
      const f = hz(m);
      const v = v0 == null ? 1 : v0;
      if (type === 'taiko') {
        osc('sine', f * 2.1, f, t, d + 0.12, v * 1.9, 0.003, null, 0.07);
        osc('triangle', f * 3.2, f * 1.4, t, 0.08, v * 0.6, 0.002);
        nz('lowpass', 1400, 200, 0.7, t, 0.06, v * 0.7, 0.002);
      } else if (type === 'clack') {
        osc('triangle', f, f * 0.96, t, 0.07, v * 1.1, 0.001);
        osc('square', f * 1.51, 0, t, 0.035, v * 0.25, 0.001);
        nz('bandpass', 3400, 2600, 4, t, 0.03, v * 1.2, 0.001);
      } else if (type === 'koto') {
        osc('triangle', f * 1.012, f, t, d, v, 0.003, null, 0.05);
        osc('sawtooth', f, 0, t, d * 0.28, v * 0.16, 0.002);
        osc('sine', f * 2, 0, t, d * 0.5, v * 0.3, 0.002);
        osc('sine', f * 3.01, 0, t, d * 0.22, v * 0.16, 0.002);
      } else if (type === 'conch') {
        const bus = c.createGain();
        const dl = c.createDelay(1);
        const fb = c.createGain();
        const wet = c.createGain();
        const f2 = hz(m2 || m);
        const up = t + d * 0.34;
        bus.connect(out);
        bus.connect(dl);
        dl.delayTime.value = 0.23;
        dl.connect(fb);
        fb.gain.value = 0.42;
        fb.connect(dl);
        dl.connect(wet);
        wet.gain.value = 0.3;
        wet.connect(out);
        const env = c.createGain();
        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(v * 0.5, t + 0.16);
        env.gain.linearRampToValueAtTime(v * 0.42, up);
        env.gain.linearRampToValueAtTime(v, up + (d - d * 0.34) * 0.45);
        env.gain.setValueAtTime(v, t + d * 0.82);
        env.gain.exponentialRampToValueAtTime(0.0001, t + d);
        env.connect(bus);
        const lp = c.createBiquadFilter();
        lp.type = 'lowpass';
        lp.Q.value = 1.2;
        lp.frequency.setValueAtTime(380, t);
        lp.frequency.linearRampToValueAtTime(900, up);
        lp.frequency.linearRampToValueAtTime(2300, up + 0.35);
        lp.frequency.linearRampToValueAtTime(1200, t + d);
        lp.connect(env);
        const pk = c.createBiquadFilter();
        pk.type = 'peaking';
        pk.frequency.value = 820;
        pk.Q.value = 1.4;
        pk.gain.value = 9;
        pk.connect(lp);
        const lfo = c.createOscillator();
        const lg = c.createGain();
        lfo.frequency.value = 5.2;
        lg.gain.setValueAtTime(0, t);
        lg.gain.setValueAtTime(0, up + 0.2);
        lg.gain.linearRampToValueAtTime(16, t + d * 0.8);
        lfo.connect(lg);
        lfo.start(t);
        lfo.stop(t + d + 0.1);
        for (const [r, a, w] of [[1, 0.34, 'sawtooth'], [1.004, 0.2, 'sawtooth'], [0.5, 0.16, 'triangle'], [2, 0.07, 'square']] as [number, number, OscillatorType][]) {
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = w;
          o.frequency.setValueAtTime(f * r * 0.84, t);
          o.frequency.exponentialRampToValueAtTime(f * r, t + 0.15);
          o.frequency.setValueAtTime(f * r, up);
          o.frequency.exponentialRampToValueAtTime(f2 * r, up + 0.12);
          o.frequency.setValueAtTime(f2 * r, t + d * 0.86);
          o.frequency.exponentialRampToValueAtTime(f2 * r * 0.9, t + d);
          lg.connect(o.detune);
          g.gain.value = a;
          o.connect(g);
          g.connect(pk);
          o.start(t);
          o.stop(t + d + 0.1);
        }
        nz('bandpass', 700, 1500, 1.1, t, d * 0.9, v * 0.1, 0.06);
      } else if (type === 'shaku') {
        const g = c.createGain();
        const v0f = m2 ? hz(m2) : f * 0.955;
        const sl = Math.min(0.09, d * 0.3);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(v * 0.8, t + Math.min(0.07, d * 0.3));
        g.gain.linearRampToValueAtTime(v, t + d * 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.06);
        g.connect(out);
        const lfo = c.createOscillator();
        const lg = c.createGain();
        lfo.frequency.value = 4.6;
        lg.gain.setValueAtTime(0, t);
        lg.gain.setValueAtTime(0, t + Math.min(0.35, d * 0.5));
        lg.gain.linearRampToValueAtTime(d > 0.5 ? 26 : 0, t + d);
        lfo.connect(lg);
        lfo.start(t);
        lfo.stop(t + d + 0.1);
        for (const [r, a, w] of [[1, 0.9, 'sine'], [2, 0.2, 'sine'], [3, 0.13, 'sine'], [1, 0.12, 'triangle']] as [number, number, OscillatorType][]) {
          const o = c.createOscillator();
          const h = c.createGain();
          o.type = w;
          o.frequency.setValueAtTime(v0f * r, t);
          o.frequency.exponentialRampToValueAtTime(f * r, t + sl);
          lg.connect(o.detune);
          h.gain.value = a;
          o.connect(h);
          h.connect(g);
          o.start(t);
          o.stop(t + d + 0.1);
        }
        nz('bandpass', f * 2.2, f * 2, 2.2, t, Math.min(0.16, d), v * 0.7, 0.012);
        nz('bandpass', f * 1.5, f * 1.5, 3, t, d, v * 0.14, 0.05);
      } else if (type === 'brass') {
        const lp = c.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(900, t);
        lp.frequency.linearRampToValueAtTime(3200, t + 0.05);
        lp.connect(out);
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sawtooth';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(v, t + 0.018);
        g.gain.setValueAtTime(v * 0.8, t + d * 0.65);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g);
        g.connect(lp);
        o.start(t);
        o.stop(t + d + 0.05);
      } else if (type === 'bell') {
        for (const [r, a, k] of [[1, 0.95, 1], [2, 0.33, 0.55], [3.01, 0.13, 0.55], [4.2, 0.07, 0.55]]) osc('sine', f * r!, 0, t, d * k!, v * a! * 1.5, 0.004);
      } else if (type === 'cbell') {
        for (const [r, a, k] of [[0.5, 0.3, 1], [1, 0.52, 0.85], [1.2, 0.3, 0.6], [1.5, 0.19, 0.5], [2, 0.43, 0.45], [2.5, 0.13, 0.3]]) osc('sine', f * r!, 0, t, d * k!, v * a! * 1.5, 0.004);
      } else if (type === 'swell') {
        osc('sine', f, 0, t, d, v * 0.7, d * 0.5);
        osc('sine', f * 1.004, 0, t, d, v * 0.7, d * 0.5);
      } else if (type === 'jingle') {
        const n = d > 0.2 ? Math.round(d / 0.03) : 3;
        for (let i = 0; i < n; i++) nz('bandpass', f * (0.9 + Math.random() * 0.25), f, 3, t + i * (d > 0.2 ? 0.03 : 0.012), 0.07, v * (1 - i / (n + 1)) * 2.4, 0.003);
      } else if (type === 'splash') nz('lowpass', 3200, 380, 0.7, t, d, v * 1.6, 0.02);
      else if (type === 'whoosh') nz('bandpass', 600, 5200, 1.4, t, d, v * 1.4, d * 0.7);
      else if (type === 'noise') nz('bandpass', f, hz(m2 || m), 1.4, t, d, v * 2.2, 0.03);
      else if (type === 'bubble') osc('sine', f, f * 1.8, t, d, v, 0.004);
      else osc((type || 'triangle') as OscillatorType, f, m2 ? hz(m2) : 0, t, d, v, 0.02);
    }
  } catch {
    /* 鳴らせなくても通知は出す */
  }
}

/** コインが表で止まった音（ボード W01 の A「鈴のキン」を半音 2 つ下げた版・12-21 先生）。0.26 秒ごとに続けて止まるので前の音は切らない */
const COIN: NyNote[] = [[98, 0, 0.5, 'bell', 0.6], [108, 0, 0.06, 'jingle', 0.3]];
export const nyCoinSfx = () => nySfx(COIN, 0, false);
