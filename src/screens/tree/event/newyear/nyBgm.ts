/**
 * 盤面と対戦の BGM（盤面・ボス戦・一騎打ち・模擬戦）。絵や音のファイルは無く、コードで鳴らす 8bit（矩形波のリード・和音・三角波のベース・ノイズの太鼓）。
 * 曲は Claude のオリジナル（先生 12-21「ポケモンのシロナ戦風」＝速い・短調・駆けるベースの雰囲気だけ。旋律は写していない）。ボス戦は 12-21 夜に荘厳な曲へ作り直した。
 * 鳴らすかの決まりは効果音と同じ（nyAudio: 効果音 OFF・動きを減らす設定・最初のタップまで鳴らさない・裏に回ったら止まる）
 */
import { nyAudio } from './nySfx';

/** 1 小節 = 16 分音符 16 個。lead: midi = 鳴らす・-1 = 伸ばす・0 = 休み。chord = [ベースの根音, 和音 3 つ]。drum: k キック・s スネア・h ハット・t ティンパニ（文字列 = 全小節同じ／配列 = 小節ごと）。
 * pad = 和音を伸ばす（無ければ 16 分の分散和音）・oct = 旋律を 1 オクターブ下でも鳴らす・sus = 長い音を最後まで保つ・fan = 2 つ目の声（ファンファーレ）・vol = 全体の音量（無ければ 0.05）。bass の null = 鳴らさない（盤面だけ） */
interface Tune { bpm: number; lead: number[][]; chord: [number, number[]][]; drum: string | string[]; bass: (number | null)[]; vol?: number; pad?: boolean; oct?: boolean; sus?: boolean; fan?: number[][] }
const _ = -1;
const TUNES: Record<'boss' | 'duel' | 'spar' | 'board', Tune> = {
  // 盤面「海図の上で」: ホ短調・116・16 小節（先生 12-24・板 W03 の C）。Em | Em | C | D | Em | G | Am | B ／ C | D | Em | Em | Am | Bm | C | B
  board: {
    bpm: 116, vol: 0.05, bass: [0, null, null, 0, 7, null, null, 7],
    drum: Array.from({ length: 16 }, (_x, b) => (b % 4 === 3 ? 'k...h...s..ss.s.' : 'k...h...s...h...')),
    chord: [[40, [64, 67, 71]], [40, [64, 67, 71]], [36, [60, 64, 67]], [38, [62, 66, 69]], [40, [64, 67, 71]], [31, [62, 67, 71]], [33, [60, 64, 69]], [35, [63, 66, 71]], [36, [60, 64, 67]], [38, [62, 66, 69]], [40, [64, 67, 71]], [40, [64, 67, 71]], [33, [60, 64, 69]], [35, [62, 66, 71]], [36, [60, 64, 67]], [35, [63, 66, 71]]],
    lead: [
      [71, _, _, _, _, _, 76, _, _, _, _, _, 78, _, _, _],
      [79, _, _, _, 78, _, 76, _, 71, _, _, _, _, _, _, _],
      [72, _, _, _, _, _, 76, _, _, _, _, _, 79, _, _, _],
      [78, _, _, _, 76, _, 74, _, 69, _, _, _, _, _, _, _],
      [71, _, _, _, _, _, 76, _, _, _, _, _, 79, _, _, _],
      [83, _, _, _, 81, _, 79, _, 74, _, _, _, _, _, _, _],
      [76, _, _, _, 72, _, 76, _, 81, _, _, _, 79, _, _, _],
      [78, _, _, _, _, _, _, _, 75, _, _, _, 0, 0, 0, 0],
      [79, _, _, 79, _, _, 79, _, 76, _, _, _, 72, _, _, _],
      [81, _, _, 81, _, _, 81, _, 78, _, _, _, 74, _, _, _],
      [83, _, _, _, _, _, 81, _, 79, _, _, _, 76, _, _, _],
      [71, _, _, _, _, _, _, _, _, _, _, _, 0, 0, 0, 0],
      [72, _, _, _, 76, _, _, _, 81, _, _, _, _, _, _, _],
      [74, _, _, _, 78, _, _, _, 83, _, _, _, _, _, _, _],
      [84, _, _, _, 83, _, 79, _, 76, _, _, _, 79, _, _, _],
      [78, _, _, _, _, _, _, _, 75, _, _, _, 71, _, _, _],
    ],
  },
  // ボス戦「深い海の門・ファンファーレ」: ハ短調・148・16 小節（先生 12-21 夜「緊張感のある荘厳な曲に・ポケモンの四天王戦を参考」＝雰囲気だけ。板 W02 の A′）
  // 前奏 4（ティンパニの上でファンファーレだけ）Cm | Cm | A♭ | G ／ 主題 8（伸びる旋律＋合いの手）Cm | Cm | A♭ | G | Cm | E♭ | Fm | G ／ 山場 4（二声＋小太鼓）A♭ | B♭ | G | G
  boss: {
    bpm: 148, bass: [0, 0, 12, 0, 0, 12, 0, 0], pad: true, oct: true, sus: true,
    drum: ['t.......t.....tt', 't.......t.....tt', 't.......t.....tt', 't...t...s.sss.ss',
      'k..hs..tk.k.s.tt', 'k..hs..tk.k.s.tt', 'k..hs..tk.k.s.tt', 'k..hs..tk.k.s.tt', 'k..hs..tk.k.s.tt', 'k..hs..tk.k.s.tt', 'k..hs..tk.k.s.tt', 'k..sk.ssk..sksss',
      'k..sk.ssk..sksss', 'k..sk.ssk..sksss', 'k..sk.ssk..sksss', 'k.ssk.sss.sssstt'],
    chord: [[36, [60, 63, 67]], [36, [60, 63, 67]], [32, [60, 63, 68]], [31, [59, 62, 67]], [36, [60, 63, 67]], [36, [60, 63, 67]], [32, [60, 63, 68]], [31, [59, 62, 67]], [36, [60, 63, 67]], [39, [58, 63, 67]], [29, [60, 65, 68]], [31, [59, 62, 67]], [32, [60, 63, 68]], [34, [58, 62, 65]], [31, [59, 62, 67]], [31, [59, 62, 67]]],
    lead: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [67, _, _, _, _, _, 72, _, _, _, _, _, 74, _, _, _],
      [75, _, _, _, _, _, _, _, 74, _, _, _, 72, _, 74, _],
      [75, _, _, _, _, _, 80, _, _, _, _, _, 79, _, _, _],
      [79, _, _, _, 77, _, _, _, 74, _, _, _, 71, _, 74, _],
      [79, _, _, _, _, _, 84, _, _, _, _, _, 86, _, _, _],
      [87, _, _, _, _, _, _, _, 86, _, _, _, 82, _, 79, _],
      [80, _, _, _, _, _, 84, _, _, _, 80, _, 77, _, _, _],
      [79, _, _, _, _, _, _, _, 83, _, _, _, 86, _, _, _],
      [84, _, 84, 84, 87, _, _, _, _, _, _, _, 84, _, 80, _],
      [86, _, 86, 86, 89, _, _, _, _, _, _, _, 86, _, 82, _],
      [91, _, _, _, _, _, _, _, _, _, _, _, 86, _, 83, _],
      [79, _, _, _, _, _, _, _, 0, 0, 0, 0, 0, 0, 0, 0]
    ],
    fan: [
      [67, _, 67, 67, 72, _, _, _, _, _, _, _, 67, _, 67, 67],
      [75, _, _, _, _, _, _, _, 74, _, 72, _, 74, _, _, _],
      [68, _, 68, 68, 72, _, _, _, _, _, _, _, 72, _, 72, 72],
      [74, _, _, _, _, _, _, _, 71, _, 71, 71, 74, _, 79, _],
      [0, 0, 60, 60, 63, _, 0, 0, 0, 0, 63, 63, 67, _, _, 0],
      [0, 0, 67, 67, 72, _, _, _, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 60, 60, 63, _, 0, 0, 0, 0, 63, 63, 72, _, _, 0],
      [0, 0, 67, 67, 71, _, _, _, 0, 0, 62, 62, 67, _, _, _],
      [0, 0, 67, 67, 72, _, 0, 0, 0, 0, 72, 72, 79, _, _, 0],
      [0, 0, 70, 70, 75, _, _, _, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 65, 65, 68, _, 0, 0, 0, 0, 68, 68, 72, _, _, 0],
      [67, _, _, 67, 67, _, 67, 67, 71, _, _, 71, 71, _, 74, 74],
      [75, _, 75, 75, 80, _, _, _, _, _, _, _, 75, _, 72, _],
      [77, _, 77, 77, 82, _, _, _, _, _, _, _, 77, _, 74, _],
      [79, _, 79, 79, 83, _, _, 79, 79, _, 83, _, 86, _, _, _],
      [67, _, 67, 67, 71, _, 71, 71, 74, _, 74, 74, 79, _, 79, 79]
    ]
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
export function nyBgm(name: keyof typeof TUNES) {
  const T = TUNES[name], step = 60 / T.bpm / 4, N = T.lead.length * 16;
  let i = 0, next = 0, out: GainNode | null = null, nb: AudioBuffer | null = null;
  const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
  const cut = () => { if (out) { try { out.disconnect(); } catch { /* noop */ } } out = null; };
  const tick = () => {
    const c = nyAudio();
    if (!c || document.hidden) { next = 0; cut(); return; }   // 裏に回った（AudioContext が止まらない端末も）・まだタップしていない → 予約しない・予約済みの音も切る（戻ったとき頭と重ならない）
    if (!out || out.context !== c) { out = c.createGain(); out.gain.value = T.vol ?? 0.05; out.connect(c.destination); }
    if (!nb) { nb = c.createBuffer(1, c.sampleRate / 2, c.sampleRate); const ch = nb.getChannelData(0); for (let k = 0; k < ch.length; k++) ch[k] = Math.random() * 2 - 1; }
    if (next < c.currentTime) { next = c.currentTime + 0.08; i = 0; }
    const note = (type: OscillatorType, f: number, t: number, d: number, v: number, f1 = 0, sus = false) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v * 0.7, t + Math.min(0.04, d / 2));
      if (sus) g.gain.setValueAtTime(v * 0.7, t + d * 0.85);
      g.gain.linearRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(out!); o.start(t); o.stop(t + d + 0.02);
    };
    const hit = (t: number, d: number, v: number, hp: number) => {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = nb; f.type = 'highpass'; f.frequency.value = hp;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      s.connect(f); f.connect(g); g.connect(out!); s.start(t, Math.random() * 0.3, d + 0.02);
    };
    // 盤面の音 = やわらかく立ち上がる。keep = 最後まで保つ／無し = はじいて消える（板 W03 と同じ）
    const soft = (type: OscillatorType, f: number, t: number, d: number, v: number, at: number, keep = false, f1 = 0) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + at);
      if (keep) { g.gain.setValueAtTime(v, t + Math.max(at, d * 0.7)); g.gain.linearRampToValueAtTime(0.0001, t + d); }
      else g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(out!); o.start(t); o.stop(t + d + 0.02);
    };
    while (next < c.currentTime + 0.3) {
      const bar = Math.floor(i / 16), s = i % 16, t = next, L = T.lead[bar], [root, ch] = T.chord[bar];
      const m = L[s];
      if (name === 'board') {
        if (m > 0) { let n = 1; while (s + n < 16 && L[s + n] === -1) n++; soft('square', hz(m), t, step * n * 0.92, 0.26, 0.012, true); soft('triangle', hz(m - 12), t, step * n * 0.92, 0.26, 0.012, true); }
        if (s % 2 === 0) {
          soft('square', hz(ch[[0, 2, 1, 2][(s / 2) % 4]]), t, step * 3, 0.09, 0.004);
          const b = T.bass[s / 2];
          if (b != null) soft('triangle', hz(root + 12 + b), t, step * 2.4, 0.6, 0.01);
        }
        const d = T.drum[bar][s];
        if (d === 'k') soft('sine', 120, t, 0.12, 0.7, 0.002, false, 45);
        else if (d === 's') hit(t, 0.08, 0.22, 1800);
        else if (d === 'h') hit(t, 0.03, 0.14, 7000);
        next += step; i = (i + 1) % N;
        continue;
      }
      if (m > 0) { let n = 1; while (s + n < 16 && L[s + n] === -1) n++; note('square', hz(m), t, step * n * 0.92, 0.5, 0, T.sus); if (T.oct) note('square', hz(m - 12), t, step * n * 0.92, 0.26, 0, T.sus); }
      const F = T.fan?.[bar];
      if (F && F[s] > 0) { let n = 1; while (s + n < 16 && F[s + n] === -1) n++; note('square', hz(F[s]), t, step * n * 0.85, 0.32, 0, true); note('square', hz(F[s] + 12), t, step * n * 0.85, 0.14, 0, true); }
      if (s % 2 === 0) note('triangle', hz(root + 12 + (T.bass[s / 2] ?? 0)), t, step * 1.6, 1);   // 8 分で駆けるベース（スマホのスピーカーで聞こえるよう 1 オクターブ上）
      if (!T.pad) note('square', hz(ch[s % 3] + (s % 6 >= 3 ? 12 : 0)), t, step * 0.8, 0.16);   // 16 分の分散和音
      else if (s % 8 === 0) for (const p of ch) note('square', hz(p), t, step * 7.8, 0.09, 0, true);   // 半小節ごとに伸びる和音
      const d = (typeof T.drum === 'string' ? T.drum : T.drum[bar])[s];
      if (d === 'k') note('sine', 150, t, 0.09, 1.2, 45);
      else if (d === 's') hit(t, 0.1, 0.7, 1800);
      else if (d === 'h') hit(t, 0.03, 0.3, 7000);
      else if (d === 't') note('sine', hz(root + 12) * 1.3, t, 0.3, 1.3, hz(root + 12));
      next += step; i = (i + 1) % N;
    }
  };
  const id = window.setInterval(tick, 100);
  tick();
  document.addEventListener('visibilitychange', tick);
  return () => {
    window.clearInterval(id);
    document.removeEventListener('visibilitychange', tick);
    cut();
  };
}
