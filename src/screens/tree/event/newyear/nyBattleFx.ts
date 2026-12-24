/**
 * 一騎打ち・模擬戦・ボス戦の効果音とスキルごとの絵（12-14 の試作 14d＝png_nb/newyear/vfx_codex_1214 の check_page と tools/fx10〜14d.js を写したもの）。
 * 音 = sfx8 の 8bit（public/tree/newyear/sfx/<名前>.mp3・決定 12-14 11:53）。絵 = public/tree/newyear/duel/fx_<名前>.png（60×60 × 6 コマ・1 ドット 1px）。
 * 鳴らすかの決まりはトーストの音と同じ（nySfx: 効果音 OFF・動きを減らす設定・最初のタップまで鳴らさない）
 */
import { nyAudio } from './nySfx';
import { NY_ASSET } from './nyTeams';

const bufs = new Map<string, Promise<AudioBuffer | null>>();
const done = new Map<string, AudioBuffer | null>();
function load(c: AudioContext, k: string) {
  let p = bufs.get(k);
  if (!p) {
    p = fetch(NY_ASSET + 'sfx/' + k + '.mp3')
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
      .then((b) => new Promise<AudioBuffer>((ok, ng) => { const q = c.decodeAudioData(b, ok, ng); if (q) q.catch(ng); }))   // 古い Safari はコールバックだけ
      .then((b) => { done.set(k, b); return b; }, () => { bufs.delete(k); return null; });
    bufs.set(k, p);
  }
  return p;
}
/** 対戦の画面を開いたときに読んでおく（最初のタップの前は読まない＝鳴らせないので）*/
export function nyBattlePreload(keys: string[]) {
  const c = nyAudio();
  if (c) for (const k of keys) void load(c, k);
}
/** 入口の画面（I03・M05）を出している間に、戦闘の画面の絵と音を先に読む（12-24）。スキルごとの絵 fx_* は使うときに読む */
const WARM = ['bas_sheet', 'bg', 'coin', 'fr_cyan', 'fr_gold', 'fr_steel', 'sk_tackle', 'sk_guard', 'sk_fang', 'sk_chain', 'debuff', 'debuff14', 'tide_back', 'tide_front', 'tide_spray', 'fx_tackle', 'fx_guard', 'fx_big', 'fx_zap'];
export function nyBattleWarm(extra: string[] = []) {
  for (const p of [...WARM.map((k) => 'duel/' + k), 'boss/buff14', ...extra]) new Image().src = NY_ASSET + p + '.png';
  nyBattlePreload(NY_BATTLE_SFX);
}
/** 音を ms 後に鳴らす（まだ読めていなければ読んでから・遅れすぎたら鳴らさない）*/
export function nyBattleSfx(k: string | null | undefined, ms = 0) {
  const c = nyAudio();
  if (!k || !c) return;
  const want = c.currentTime + Math.max(0, ms) / 1000;
  const go = (b: AudioBuffer | null) => {
    if (!b || c.currentTime > want + 0.15) return;
    try {
      const s = c.createBufferSource(), g = c.createGain();
      g.gain.value = 0.7;   // 試作 14d の snd() と同じ
      s.buffer = b;
      s.connect(g);
      g.connect(c.destination);
      s.start(Math.max(want, c.currentTime));
    } catch {
      /* 鳴らせなくても対戦は進める */
    }
  };
  const b = done.get(k);
  if (b !== undefined) go(b);
  else void load(c, k).then(go);
}

/**
 * スキルの絵と音（試作 14d の SER・MU・SKILLS の cast の引数）。fx = duel/fx_<fx>.png、s = 着地の音、fr = 1 コマの ms、d0 = 着地から 1 枚目の数字、dt = 数字の間。
 * elec = 空中でためる（音 charge・体が黄に点滅）。zap = チェインのように当たりごとに稲妻。self = 自分に効く（バスピスの上に絵・ダメージなし）。after = 効き目がつく音
 */
export interface NyMoveFx { fx: string; s: string; fr: number; d0: number; dt: number; elec?: boolean; zap?: boolean; self?: boolean; after?: string }
const M = (fx: string, s: string, fr = 100, d0 = fr * 2, dt = 150, o: Partial<NyMoveFx> = {}): NyMoveFx => ({ fx, s, fr, d0, dt, ...o });
const MOVES: Record<string, NyMoveFx> = {
  tackle: M('tackle', 'tackle', 90, 90),
  毒牙: M('fang', 'fang', 100, 200, 150, { after: 'poison' }),
  チェインライトニング: M('zap', 'zap1', 60, 60, 170, { elec: true, zap: true }),
  // 紅
  霹靂: M('hekireki', 'thunder', 100, 220, 150, { elec: true }),
  インパルス: M('impulse', 'pulse', 90, 90, 120, { elec: true }),
  クラーレ: M('curare', 'dart', 110, 40, 110, { after: 'skip' }),
  ヒドラ: M('hydra', 'bite', 110, 120, 130, { after: 'debuff' }),
  オールトの雲: M('oort', 'comet', 100, 220, 110),
  プロミネンス: M('prom', 'flare', 110, 250, 110),
  スーパーノヴァ: M('nova', 'nova', 110),
  ブラックホール: M('blackhole', 'hole', 120, 480, 220),
  メガスラスト: M('gekishin', 'quake', 100, 200, 150, { after: 'skip' }),
  スロースリップ: M('yoshin', 'quake', 100, 200, 150, { after: 'debuff' }),
  激震: M('gekishin', 'quake'),
  // 白
  イナーシャ: M('gravity', 'gravity', 100, 200, 150, { after: 'buff' }),
  万有引力: M('gravity', 'gravity'),
  反作用: M('gravity', 'gravity', 100, 200, 150, { after: 'shield' }),
  ソニックブーム: M('sonic', 'sonic', 100, 200, 120),
  レゾナンス: M('sonic', 'sonic', 100, 200, 150, { after: 'heal' }),
  固有振動: M('sonic', 'sonic', 100, 200, 150, { after: 'heal' }),
  倍音: M('sonic', 'sonic', 100, 200, 150, { after: 'buff' }),
  クラスレート: M('clath', 'ice', 100, 200, 150, { after: 'skip' }),
  フュージョン: M('clath', 'ice', 100, 200, 150, { after: 'heal' }),
  バインド: M('clath', 'ice', 100, 200, 150, { after: 'skip' }),
  メガツナミ: M('tsunami', 'wave', 100, 200, 130, { after: 'debuff' }),
  浅水変形: M('tsunami', 'wave', 100, 200, 120, { after: 'debuff' }),
  ローグウェーブ: M('tsunami', 'wave', 100, 200, 200, { after: 'self' }),
  ドローダウン: M('tsunami', 'wave', 100, 200, 150, { after: 'buff' }),
  // 金
  ソレノイド: M('solenoid', 'coil', 100, 200, 120),
  渦電流: M('solenoid', 'coil', 100, 200, 150, { after: 'mahi' }),
  磁界: M('solenoid', 'coil', 100, 200, 150, { after: 'buff' }),
  突然変異: M('mutation', 'dna', 100, 200, 150, { after: 'trait' }),
  メタモルフォーゼ: M('mutation', 'dna', 100, 200, 150, { after: 'trait' }),
  擬態: M('mutation', 'dna', 100, 200, 150, { after: 'trait' }),
  ブレイズ: M('inferno', 'fire'),
  インフェルノ: M('inferno', 'fire'),
  発火点: M('kasei', 'fire', 100, 200, 150, { after: 'debuff' }),
  クロロプラスト: M('fig', 'vine', 100, 200, 150, { after: 'heal' }),
  ストラングラーフィグ: M('fig', 'vine', 100, 200, 150, { after: 'debuff' }),
  ヤドリギ: M('ne', 'vine', 100, 200, 150, { after: 'debuff' }),
  // 無所属（試作 12・13）
  引っかけ: M('hikkake', 'hook', 110, 200, 160, { after: 'debuff' }),
  破魔: M('hama', 'arrow', 100, 120, 150, { after: 'debuff' }),
  ラミング: M('ramming', 'ram', 100, 100, 150),
  オールアウト: M('allout', 'oar', 120, 160, 480),
  瓶の封: M('binnofu', 'bottle', 120, 360, 150),
  号令: M('gorei', 'whistle', 117, 520, 0, { self: true, after: 'buff' }),
  かき集め: M('kakiA', 'rake', 117, 520, 0, { self: true }),
  浮力: M('furyoku', 'float', 117, 520, 0, { self: true }),
  粘り腰: M('nebarigoshi', 'mochi', 117, 520, 0, { self: true }),
  アンカー: M('anchor', 'anchor', 117, 520, 0, { self: true }),
};
/** 表に無いスキル（コインのあるスキルは 50 本とも表にある・12-21 nyPartText で確認）は体当たりの絵と音 */
export const nyMoveFx = (mv: string): NyMoveFx => MOVES[mv] ?? MOVES.tackle;
/** 1 コマの ms から帯 1 回の秒数（6 コマ）*/
export const fxSec = (f: NyMoveFx) => (f.fr * 6) / 1000;

/** ボスの攻撃の音（試作 14 の BSK の batk）。lead = 当たる何 ms 前に絵を出すか */
export const NY_BOSS_ATK_SFX: Record<string, { s: string; lead: number; fr: number }> = {
  haiyori: { s: 'crawl', lead: 220, fr: 110 }, noshikakari: { s: 'press', lead: 220, fr: 110 },
  uwame: { s: 'beam', lead: 220, fr: 110 }, midori: { s: 'flash', lead: 300, fr: 110 },
  sasoi: { s: 'lure', lead: 220, fr: 110 }, kiba: { s: 'cage', lead: 220, fr: 110 },
  nihon: { s: 'slap', lead: 220, fr: 130 }, shimetsuke: { s: 'squeeze', lead: 220, fr: 130 },
  namiutsu: { s: 'ripple', lead: 220, fr: 110 }, yochou: { s: 'quake', lead: 300, fr: 110 },
  kamitsuki: { s: 'bite', lead: 220, fr: 110 }, tsukidasu: { s: 'jaw', lead: 300, fr: 110 },
  onohi: { s: 'whip', lead: 220, fr: 110 }, hitonomi: { s: 'gulp', lead: 300, fr: 130 },
};

/** 時刻（試作 14d の T・K03c の大ジャンプ bigMove 1.2 秒）*/
export const NY_T = { lift: 288, air: 480, land: 940, impact: 420 } as const;

/** いま使う音をまとめて（画面を開いたときに読む）*/
export const NY_BATTLE_SFX = ['jump', 'tap', 'charge', 'heavy', 'defeat', 'boom', 'lunge', 'shield', 'clang', 'hurt', 'tide', 'buff', 'debuff', 'heal', 'self', 'skip', 'mahi', 'poison', 'zap1', 'zap2', 'zap3', 'zap4',
  ...new Set(Object.values(MOVES).flatMap((m) => (m.after ? [m.s, m.after] : [m.s]))), ...Object.values(NY_BOSS_ATK_SFX).map((b) => b.s)];
