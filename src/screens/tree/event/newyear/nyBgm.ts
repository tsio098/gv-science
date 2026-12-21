/**
 * 対戦の BGM（ボス戦・一騎打ち・模擬戦）。絵や音のファイルは無く、コードで鳴らす 8bit（矩形波のリード・和音・三角波のベース・ノイズの太鼓）。
 * 曲は Claude のオリジナル（先生 12-21「ポケモンのシロナ戦風」＝速い・短調・駆けるベースの雰囲気だけ。旋律は写していない）。
 * 鳴らすかの決まりは効果音と同じ（nyAudio: 効果音 OFF・動きを減らす設定・最初のタップまで鳴らさない・裏に回ったら止まる）
 */
import { nyAudio } from './nySfx';

/** 1 小節 = 16 分音符 16 個。lead: midi = 鳴らす・-1 = 伸ばす・0 = 休み。chord = [ベースの根音, 和音 3 つ]。drum: k キック・s スネア・h ハット */
interface Tune { bpm: number; lead: number[][]; chord: [number, number[]][]; drum: string; bass: number[] }
const _ = -1;
const TUNES: Record<string, Tune> = {
  // ボス戦: ニ短調・176。Dm | Dm | B♭ | C | Dm | Dm | Gm | A
  boss: {
    bpm: 176, drum: 'k.hhs.hkk.hhs.hs', bass: [0, 0, 12, 0, 0, 12, 0, 7],
    chord: [[38, [62, 65, 69]], [38, [62, 65, 69]], [34, [58, 62, 65]], [36, [60, 64, 67]], [38, [62, 65, 69]], [38, [62, 65, 69]], [31, [58, 62, 67]], [33, [61, 64, 69]]],
    lead: [
      [74, _, _, 77, _, _, 81, _, _, _, 79, _, 77, _, 76, _],
      [77, _, _, 74, _, _, 69, _, _, _, _, _, 0, 0, 72, 74],
      [77, _, _, 82, _, _, 81, _, 77, _, _, 74, _, _, 77, _],
      [76, _, _, 79, _, _, 84, _, _, _, 82, _, 79, _, 76, _],
      [74, _, 77, _, 81, _, _, 86, _, _, _, _, 84, _, 81, _],
      [82, _, 81, _, 77, _, 74, _, 77, _, _, 81, _, _, _, _],
      [79, _, _, 82, _, _, 86, _, 82, _, 79, _, 74, _, 79, _],
      [81, _, _, _, 85, _, _, _, 88, _, _, _, 85, _, 81, 85],
    ],
  },
  // 一騎打ち: ホ短調・168。Em | C | D | Em | Em | C | D | B
  duel: {
    bpm: 168, drum: 'k.h.s.hkk.k.s.hh', bass: [0, 12, 0, 12, 0, 12, 7, 12],
    chord: [[40, [64, 67, 71]], [36, [60, 64, 67]], [38, [62, 66, 69]], [40, [64, 67, 71]], [40, [64, 67, 71]], [36, [60, 64, 67]], [38, [62, 66, 69]], [35, [63, 66, 71]]],
    lead: [
      [76, _, 79, _, 83, _, _, 81, _, 79, _, _, 76, _, 79, _],
      [84, _, _, 83, _, _, 79, _, 76, _, _, _, 79, _, 76, _],
      [78, _, 81, _, 86, _, _, 84, _, 81, _, _, 78, _, 81, _],
      [83, _, _, _, 79, _, 76, _, 71, _, _, _, 0, 0, 71, 74],
      [76, _, 79, _, 83, _, _, 88, _, 86, _, _, 83, _, 79, _],
      [84, _, _, 88, _, _, 91, _, 88, _, 84, _, 79, _, 84, _],
      [86, _, _, 81, _, _, 86, _, 90, _, 86, _, 81, _, 78, _],
      [83, _, _, _, 87, _, _, _, 90, _, _, 87, _, _, 83, _],
    ],
  },
  // 模擬戦: ト長調・152（軽い手合わせ）。G | Em | C | D | G | Em | C D | G
  spar: {
    bpm: 152, drum: 'k.h.s.h.k.k.s.h.', bass: [0, 0, 7, 0, 12, 0, 7, 0],
    chord: [[43, [67, 71, 74]], [40, [64, 67, 71]], [36, [60, 64, 67]], [38, [62, 66, 69]], [43, [67, 71, 74]], [40, [64, 67, 71]], [36, [60, 64, 67]], [43, [67, 71, 74]]],
    lead: [
      [74, _, 79, _, 83, _, _, 81, _, _, 79, _, 74, _, _, _],
      [76, _, 79, _, 83, _, _, 79, _, _, 76, _, 71, _, _, _],
      [72, _, 76, _, 79, _, _, 84, _, _, 83, _, 79, _, 76, _],
      [78, _, _, 81, _, _, 86, _, 81, _, _, 78, _, 74, _, _],
      [79, _, 83, _, 86, _, _, 91, _, _, 86, _, 83, _, _, _],
      [88, _, 86, _, 83, _, 79, _, 83, _, _, 79, _, 76, _, _],
      [84, _, 79, _, 76, _, 79, _, 86, _, 81, _, 78, _, 81, _],
      [79, _, _, _, 83, _, 86, _, 91, _, _, _, 0, 0, 0, 0],
    ],
  },
};

/** BGM を始める。返り値 = 止める（画面を離れるとき）。鳴らせないあいだは何もせず、鳴らせるようになったら曲の頭から */
export function nyBgm(name: 'boss' | 'duel' | 'spar') {
  const T = TUNES[name], step = 60 / T.bpm / 4, N = T.lead.length * 16;
  let i = 0, next = 0, out: GainNode | null = null, nb: AudioBuffer | null = null;
  const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
  const tick = () => {
    const c = nyAudio();
    if (!c || document.hidden) { next = 0; return; }   // 裏に回った（AudioContext が止まらない端末も）・まだタップしていない → 予約しない
    if (!out || out.context !== c) { out = c.createGain(); out.gain.value = 0.05; out.connect(c.destination); }
    if (!nb) { nb = c.createBuffer(1, c.sampleRate / 2, c.sampleRate); const ch = nb.getChannelData(0); for (let k = 0; k < ch.length; k++) ch[k] = Math.random() * 2 - 1; }
    if (next < c.currentTime) { next = c.currentTime + 0.08; i = 0; }
    const note = (type: OscillatorType, f: number, t: number, d: number, v: number, f1 = 0) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v * 0.7, t + Math.min(0.04, d / 2)); g.gain.linearRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(out!); o.start(t); o.stop(t + d + 0.02);
    };
    const hit = (t: number, d: number, v: number, hp: number) => {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = nb; f.type = 'highpass'; f.frequency.value = hp;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      s.connect(f); f.connect(g); g.connect(out!); s.start(t, Math.random() * 0.3, d + 0.02);
    };
    while (next < c.currentTime + 0.3) {
      const bar = Math.floor(i / 16), s = i % 16, t = next, L = T.lead[bar], [root, ch] = T.chord[bar];
      const m = L[s];
      if (m > 0) { let n = 1; while (s + n < 16 && L[s + n] === -1) n++; note('square', hz(m), t, step * n * 0.92, 0.5); }
      if (s % 2 === 0) note('triangle', hz(root + 12 + T.bass[s / 2]), t, step * 1.6, 1);   // 8 分で駆けるベース（スマホのスピーカーで聞こえるよう 1 オクターブ上）
      note('square', hz(ch[s % 3] + (s % 6 >= 3 ? 12 : 0)), t, step * 0.8, 0.16);   // 16 分の分散和音
      const d = T.drum[s];
      if (d === 'k') note('sine', 150, t, 0.09, 1.2, 45);
      else if (d === 's') hit(t, 0.1, 0.7, 1800);
      else if (d === 'h') hit(t, 0.03, 0.3, 7000);
      next += step; i = (i + 1) % N;
    }
  };
  const id = window.setInterval(tick, 100);
  tick();
  return () => {
    window.clearInterval(id);
    if (out) { try { out.disconnect(); } catch { /* noop */ } }
  };
}
