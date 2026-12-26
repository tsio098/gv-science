/**
 * お正月「RULE THE WAVES」の API（Proxy src/newyear*.js・/tree/newyear/*）。先生用アカウントは Proxy が練習の盤面（event_id newyear-2027:staff）にする
 */
import { nyGet, nyPost } from '../../../../lib/treeApi';
import type { NyCond, NySession } from '../../../../lib/treeApi';

export type NyPhase = 'before' | 'apply' | 'closed' | 'draft' | 'play' | 'end';
export type NyBuff = 'speed' | 'wall' | 'link' | 'flank' | 'pioneer' | 'logi';

export interface NyTeam {
  slot: number;
  name: string;
  color: number;
  count: number;
  perDay: number;
  /** 学年の連合（代表なし・1 人 6 回）。古い Proxy は返さない */
  union?: boolean;
  checked: boolean;
  lv: number | null;
  /** ドラフトの順番（0 = 最初）*/
  no: number | null;
  buff: NyBuff | null;
  auto: boolean;
  /** バフを選んだ時刻 */
  at: number | null;
  start: number | null;
  lim: number | null;
  est: boolean | null;
  /** 先生だけ */
  power?: number | null;
}

export interface NyTeamView {
  ok: true;
  phase: NyPhase;
  /** 先生用の練習の盤面 */
  practice: boolean;
  times: { open: string; close: string; draft: string; start: string; end: string };
  eligible: boolean;
  /** how: apply / wait（おまかせの候補）/ fill（12/24 0:00 の補充）/ join */
  me: { slot: number | null; how: string; lead: boolean; deco: string | null } | null;
  teams: NyTeam[];
  can: 'apply' | 'join' | null;
  /** おまかせの候補の人数 */
  pool: number;
  mine?: { name: string; lead: boolean; me: boolean; how: string }[];
  draft?: { turn: number | null; myTurn: boolean; canPick: boolean; repUntil: number | null; buffs: { id: NyBuff; by: number | null }[] };
  /** 先生だけ（?staff=1）*/
  staff?: { slot: number; how: string; name: string; lead: boolean }[];
  fixed?: boolean;
}

export type NyCheck = 'ok' | 'none' | 'grade' | 'taken' | 'self' | 'dup';

/** staff = 先生の一覧・real = 先生が本番のチームを見る（ふだんの先生は練習の盤面）*/
export const nyTeam = (staff = false, real = false) => nyGet<NyTeamView>(`team?x=1${staff ? '&staff=1' : ''}${real ? '&real=1' : ''}`);
export const nyCheckNick = (n: string) => nyGet<{ ok: true; st: NyCheck; name: string | null }>(`team/check?n=${encodeURIComponent(n)}`);
export const nyApply = (name: string, members: string[]) => nyPost<{ ok: true; slot: number }>('team/apply', { name, members });
export const nyAddMembers = (members: string[]) => nyPost<{ ok: true; added: number }>('team/add', { members });
export const nyJoin = () => nyPost<{ ok: true; slot?: number; wait?: boolean; how?: string }>('team/join');
export const nyDraftPick = (buff: NyBuff) => nyPost<{ ok: true; buff: NyBuff }>('draft/pick', { buff });
export type NyStaffOp =
  | { op: 'tryout' }
  | { op: 'check'; slot: number; name?: string }
  | { op: 'lv'; slot: number; lv: number }
  | { op: 'order'; slots: number[] }
  | { op: 'fix' }
  | { op: 'demo' }
  | { op: 'reset' };
export const nyTeamStaff = (body: NyStaffOp, real = false) => nyPost<{ ok: true }>(`team/staff${real ? '?real=1' : ''}`, body);
/** 練習の盤面を確認用の時刻へ 1 段進める（Proxy nyPracticeTick・more: false まで繰り返す）*/
export const nyPracticeTick = () => nyPost<{ ok: true; more: boolean }>('practice/tick');

/** 友達をチームに誘う（12-20・ボード N02〜N04・Proxy src/newyear_invite.js）。チームの子ならだれでも・1 日 5 通・同じ子に 1 回 */
export interface NyInvitePerson { key: string; n: string; g: '高3' | '既卒'; /** おまかせで待っている子 */ auto: boolean; /** もう誘った */ done: boolean }
export interface NyInviteView {
  ok: true;
  phase: NyPhase;
  /** 誘える（受付中・チームに入っている・6 人に足りない）*/
  open: boolean;
  full: boolean;
  team: { slot: number; name: string; count: number; lead: string } | null;
  sent: number;
  joined: number;
  today: number;
  daily: number;
  people: NyInvitePerson[];
}
export const nyInvite = () => nyGet<NyInviteView>('invite');
export const nyInviteSend = (to: string) => nyPost<{ ok: true; today: number; daily: number }>('invite', { to });
export type NyInvitedState = 'ok' | 'mine' | 'other' | 'full' | 'closed' | 'grade' | 'self' | 'bad';
export interface NyInvitedView {
  ok: true;
  phase: NyPhase;
  state: NyInvitedState;
  from: string | null;
  team: { slot: number; name: string; count: number; members: { name: string; lead: boolean }[] } | null;
  mine?: { name: string };
}
export const nyInvited = (token: string) => nyGet<NyInvitedView>(`invited?t=${encodeURIComponent(token)}`);
export const nyInvitedJoin = (token: string) => nyPost<{ ok: true; slot: number }>('invited/join', { token });

/** 盤面（GET /tree/newyear/board・霧の外は ??????・先生は練習の盤面）*/
export interface NyBoardView {
  ok: true;
  /** 盤面ができる前（12/25 0:00 の cron まで）は false */
  ready: boolean;
  day: number;
  ver?: number;
  slot: number | null;
  teams: { slot: number; name: string; color: number }[];
  map: string;
  mapSha: string;
  cells?: string;
  top?: number[];
  isolated?: number[];
  marks?: { cell: number; kind: string; slot: number; until: number | null }[];
  /** hit = 今日もう一騎打ちを挑戦された相手チームの子（コマを灰に・古い Proxy は来ない）*/
  koma?: { cell: number; slot: number; name: string; me: boolean; hit?: boolean }[];
  /** マスの番号 → 占領した子の名前（null = 包囲で占領・記録の無いマスは入らない・古い Proxy は来ない）*/
  who?: Record<string, string | null>;
  /** got = 今日もらった動かせる数（Proxy D1 0032 の前は来ない）*/
  /** duelLeft / sparLeft = 一騎打ち・模擬戦の今日の残り（古い Proxy は来ない → 出さない）*/
  me?: { cell: number | null; moves: number; got?: number; duelLeft?: number; sparLeft?: number } | null;
  morning?: { day: number; counts: number[]; scores: number[] } | null;
  /** 今日の挑戦の残り・ボス・アイテム（束 D・F・G で Proxy が返す）*/
  left?: number;
  /** 今日の挑戦の回数の合計（増援・ダイオウイカも・古い Proxy は返さない）*/
  daily?: number;
  /** 出し終えたマス（1 マス 1 人 1 回・持ち主が変わって挑み直せるマスは入らない）*/
  done?: number[];
  /** 始めて出していない挑戦のマス（いまの盤面で挑めなくても続きから）*/
  going?: number[];
  /** 落ちて書けていなかった挑戦を、この読み込みで書き終えた（点と効果だけ）*/
  recovered?: { cell: number; kind: string; score: number; correct: number; total: number; effect: string } | null;
  boss?: number;
  items?: number;
  /** 偵察で霧が晴れている間（次の 5:00 の時刻）*/
  scout?: number | null;
}
export const nyBoard = () => nyGet<NyBoardView>('board');
/** 自分のコマを隣の自軍の海へ 1 つ動かす（I01）*/
export const nyKomaMove = (cell: number) => nyPost<{ ok: true; cell: number }>('koma/move', { cell });

/** 結果の画面（束 J4・Proxy src/newyear_result.js）。ready: false = 1/5 5:00 のあとトロフィーとチケットを渡し終えるまで */
export interface NyResultMvp { name: string; slot: number | null; score: number; cap: number; duel: number; boss: number; kill: number; wear: string[] }
export interface NyResultView {
  ok: true;
  ready: boolean;
  map?: string;
  /** 13 行（12/25 0:00・12/25〜1/5 の 5:00）。own = マスごとの持ち主（'-' = なし・'0'〜'9' = 枠）*/
  days?: { day: number; own: string; counts: number[] }[];
  /** 順位の順 */
  teams?: { slot: number; name: string; color: number; cells: number; plays: number; score: number }[];
  mvp?: NyResultMvp[];
  wmvp?: NyResultMvp[];
  me?: { slot: number; rank: number; score: number; days: number; cap: number; duel: number; boss: number; kill: number; tickets: { kind: 'otoshidama' | 'mini'; from: number; until: number; used: boolean }[] } | null;
  demo?: boolean;
}
/** demo = 先生の見本（練習の盤面は終わりまで進まないので）*/
export const nyResult = (demo = false) => nyGet<NyResultView>(demo ? 'result?demo=1' : 'result');

/** 挑戦の前の画面（M02・POST /tree/newyear/play/brief）。初めて開いたときに科目と組が決まる */
export interface NyBrief {
  ok: true;
  cell: number;
  day: number;
  slot: number;
  cond: NyCond;
  subject: string;
  /** 途中の挑戦がある（始めると続きから・離れていれば終了）*/
  going: boolean;
  left: number | null;
  daily: number;
  /** 狙うマス＋隣 6 つの持ち主（地図の向き・null = 盤の外・'r' = 岩礁）*/
  nb: (number | 'r' | null)[];
  ownName: string | null;
  depot: boolean;
  /** 支援マークの最大の倍率（%・連携のバフ込み）*/
  supP: number;
  /** 総攻撃を持っている（攻めのときだけ付けられる）*/
  allout?: boolean;
}
export const nyPlayBrief = (cell: number, support: boolean) => nyPost<NyBrief>('play/brief', { cell, support });
export const nyPlayStart = (cell: number, support: boolean, allout = false) => nyPost<NySession>('play/start', allout ? { cell, support, allout: true } : { cell, support });

/** アイテム（束 F・Proxy src/newyear_item.js）。説明の文は nyItems.ts */
export type NyItemId = 'torpedo' | 'scout' | 'mine' | 'fortress' | 'reinforce' | 'resortie' | 'subvert' | 'bombard' | 'toride' | 'allout' | 'capture';
export interface NyItemsView {
  ok: true;
  slot: number;
  day: number;
  items: { item: NyItemId; n: number }[];
  /** 届いた（src = depot / aid / logi / boss / story / staff）・拿捕で奪われた（1 回だけ）*/
  news: { got: { item: NyItemId; src: string }[]; lost: { item: NyItemId; team: string }[] };
  /** 拿捕を持っているとき: 狙えるチーム */
  teams?: { slot: number; name: string; color: number }[];
  /** 調略を持っているとき: 移せる人（ニックネーム）*/
  people?: { slot: number; nick: string; team: string }[];
}
export interface NyUseResult {
  ok: true;
  item: NyItemId;
  left?: number;
  until?: number | null;
  team?: number;
  got?: NyItemId;
  nick?: string;
  cell?: number;
  before?: number;
  after?: number;
  neutral?: number;
  /** 艦砲射撃で中立に戻したマス */
  cells?: number[];
}
export const nyItems = () => nyGet<NyItemsView>('items');
export const nyUseItem = (body: { item: NyItemId; cell?: number; team?: number; nick?: string }) => nyPost<NyUseResult>('item/use', body);

/** 一騎打ち・模擬戦（束 E・Proxy src/newyear_duel.js）。hp は sim の単位（画面は 10 倍）*/
export type NyNb = (number | 'r' | null)[];
export interface NyDuelFoe {
  /** 名札（userId は出さない）*/
  h: string;
  name: string;
  slot: number;
  /** 霧の中は null */
  cell: number | null;
  home: boolean;
  /** 表面確率（%）*/
  p: number;
  /** 見た目（確認画面 I03 のバスピス・12-21）*/
  look?: NyLook;
  can: boolean;
  hit?: boolean;
  top?: boolean;
  /** 見えるコマだけ: コマのマス＋隣 6 つ（地図の向き）・勝てば取れる候補か・コマのマスの守備スコア */
  map?: { nb: NyNb; take: boolean[]; def: number } | null;
}
export interface NyDuelList {
  ok: true;
  day: number;
  open: boolean;
  slot: number;
  cell: number | null;
  top: boolean;
  duelLeft: number;
  sparLeft: number;
  foes: NyDuelFoe[];
  mates: NyDuelFoe[];
  /** 終わっていない対戦 */
  current: string | null;
  /** 自分の見た目（確認画面 I03）*/
  look?: NyLook;
  p: { duel: number; spar: number };
  counts: number[] | null;
  next: number | null;
}
export type NyDuelEv =
  | { k: 'act'; mv: string; coins: number[]; res: boolean[]; hits: number; d: number }
  | { k: 'skill'; mv: string; slot: number; guard: boolean; ok: boolean; dmg?: number; back?: number; hp: [number, number]; nulled?: string; /** [この番の子が相手に付けた毒, 相手がこの番の子に付けた毒]（この行動のあと）*/ /** 防御のコインごとの表裏（避型・擬態は 2 枚）*/ gres?: boolean[]; /** 守る側の知らせ */ dn?: { side: 'bas' | 'basd' | 'boss'; t: string; c: string; p?: 1 }[]; /** [この番の子, 相手] の状態 13 個（チップ用・ボス戦と同じ）*/ st?: [NyBossSt, NyBossSt]; psn?: [number, number]; /** [この番の子, 相手] の甲と型（この行動のあと）*/ bf?: [NyDuelBf, NyDuelBf] }
  | { k: 'counter2'; dmg: number; hp: [number, number] }
  | { k: 'skipped' }
  /** その場の知らせ（Proxy battle.js nt）。side: bas = 行動した側・basd = 守る側・boss = 相手。p = パッシブスキルの名前 */
  | { k: 'note'; side: 'bas' | 'basd' | 'boss'; t: string; c: string; p?: 1 }
  | { k: string; [x: string]: unknown };
export interface NyDuelInfo {
  cells: { i: number; before: number; after: number }[];
  mine: [number, number];
  foe: [number, number];
  koma: number | null;
  map?: { nb: NyNb; took: boolean[]; def: (number | null)[] };
}
/** 甲と型（一騎打ち・模擬戦のチップ）*/
export interface NyDuelBf { koh: number; kata: string[] }
export interface NyDuelView {
  ok: true;
  id: string;
  /** ENGAGE で送り返す（古い画面からの ENGAGE は STALE）*/
  ver: number;
  /** 1 ラウンドの選ぶ時間（秒）*/
  limitSec: number;
  until?: number | null;
  /** 手の期限まで（ms・Proxy の時刻で）。untilAt = 受け取った端末の時刻＋これ（端末の時計のずれに左右されない・12-21 Codex）*/
  untilIn?: number | null;
  untilAt?: number | null;
  kind: 'duel' | 'spar';
  pa: number;
  pb: number;
  rnd: number;
  hp: { me: number; meMax: number; foe: number; foeMax: number };
  poison: { me: number; foe: number };
  bf?: { me: NyDuelBf; foe: NyDuelBf };
  /** 自分・相手が持っている状態（相手に付けたデバフと自分のバフ）*/
  st?: { me: NyBossSt; foe: NyBossSt };
  moves: string[];
  slots: { n: number; guard: boolean } | null;
  done: boolean;
  res: number | null;
  /** cont = 3 回目の行動を選んだあとの続き（その番でもう見せたスキルの数）*/
  log: { who: 'A' | 'B'; ev: NyDuelEv[]; hp: [number, number]; cont?: number }[];
  /** 霹靂などで増えた 3 回目の行動のスキルを選ぶところ（ボード M08b）。slots = このラウンドで ENGAGE した枠 */
  third?: { moves: string[]; slots: (string | null)[] };
  took?: number[];
  why?: string | null;
  info?: NyDuelInfo | null;
  next?: number | null;
  sparLeft?: number | null;
  mvp?: number;
  /** GET ?id= のときだけ */
  foe?: { name: string; slot: number; top: boolean };
  /** 始めたときのビルド（バスピスに着せるパーツ・12-21）*/
  wear?: { me: NyLook; foe: NyLook };
}
/** バスピスの見た目: 絵に出る枠のパーツ（アイテム枠は来ない）・five = シリーズ 5 つそろえ（姿のエフェクト）*/
export interface NyLook { parts: string[]; five: boolean; /** 自分だけ: 着けているパーツ全部（アイテム枠も）*/ all?: string[] }
export interface NyDuelNews { id: string; day: number; /** 終えた時刻 */ at: number; name: string; slot: number; res: 0 | 1; took: number[]; info: NyDuelInfo | null }
export const nyDuelList = () => nyGet<NyDuelList>('duel');
/** 期限を端末の時刻に直す（受け取った時刻＋残り）*/
export const nyAt = <T extends { untilIn?: number | null }>(r: T): T & { untilAt: number | null } => ({ ...r, untilAt: typeof r.untilIn === 'number' ? Date.now() + r.untilIn : null });
export const nyDuelGet = (id: string) => nyGet<NyDuelView>(`duel?id=${encodeURIComponent(id)}`).then(nyAt);
/** cell = 選んだときの相手のマス（一騎打ち・動いていれば MOVED）*/
export const nyDuelStart = (h: string, kind: 'duel' | 'spar', cell: number | null = null) => nyPost<NyDuelView>('duel/start', cell == null ? { h, kind } : { h, kind, cell }).then(nyAt);
/** third = 3 回目の行動のスキル（null = 3 回目があればそこで止めて選ばせる）*/
export const nyDuelStep = (id: string, slots: (string | null)[], giveup = false, ver?: number, third: string | null = null) => nyPost<NyDuelView>('duel/step', giveup ? { id, giveup: true } : { id, slots, ver, third }).then(nyAt);
/** 選ぶ 60 秒が切れた → Proxy がすぐ時間切れの負けにする（板 I04: すぐ TIME OVER → 結果・12-21）*/
export const nyDuelTimeout = (id: string, ver: number) => nyPost<NyDuelView>('duel/step', { id, timeout: true, ver }).then(nyAt);
export const nyDuelNews = () => nyGet<{ ok: true; news: NyDuelNews[] }>('duel/news');
export const nyDuelSeen = (ids: string[]) => nyPost<{ ok: true }>('duel/seen', { ids });

/** パーツ（束 G・Proxy src/newyear_parts.js）。説明の文は nyPartText.ts */
export type NySlot = '頭' | '目体' | '持' | '環' | '隠';
export interface NyPart { skill: string; slot: NySlot; series: string | null; src: string; worn: boolean; new: boolean }
/** peek = 見るだけ（ボス戦の入口など。新しく入ったパーツを見せたことにしない）*/
export const nyParts = (peek = false) => nyGet<{ ok: true; parts: NyPart[] }>(peek ? 'parts?peek=1' : 'parts');
export const nyWearPart = (skill: string, on: boolean) => nyPost<{ ok: true; parts: NyPart[] }>('parts/wear', { skill, on });

/** ボス戦（束 G・Proxy src/newyear_boss.js）。数は画面の単位（HP 120 など）*/
export interface NyBossInfo {
  ok: true;
  boss: { k: number; key: string; cell: number; hp: number; left: number };
  hpMax: number;
  /** 仲間の航跡（最初の攻撃に足す）*/
  wake: number;
  can: boolean;
  why: string | null;
  until: number | null;
  /** 終わっていない自分の戦闘 */
  id: string | null;
}
export interface NyBossQ {
  id: string;
  type: string;
  field: string;
  answer: unknown;
  img: { lead: string | null; body: string | null };
  given: string[];
  text: string | null;
  label?: string | null;
  prompt?: string | null;
  source: { kind: string; exam: string; n: number | string | null };
  set: string | null;
  lead: string | null;
  limitSec: number;
}
export interface NyBossMove { mv: string; n: number; coins: number[] | null; chain?: boolean; again?: boolean[] }
export type NyBossNeed =
  | { k: 'plan'; slots: number; guard: boolean; atk: boolean; moves: NyBossMove[] }
  | { k: 'pick'; moves: NyBossMove[] }
  | { k: 'atk' | 'def'; mv: string | null; chain: boolean; n: number; got: number; again: boolean; twice: boolean[] | null; questions: NyBossQ[] };
export type NyBossEv =
  | { k: 'act'; mv: string; coins: number[]; res: boolean[]; hits: number; d: number; void?: boolean }
  | { k: 'def'; n: number; ok: boolean; dmg: number; taken: number }
  | { k: 'wake'; n: number }
  | { k: string; [x: string]: unknown };
export type NyBossLog =
  | { k: 'act'; mv: string; ev: NyBossEv[]; hp: number; st?: NyBossSt }
  | { k: 'boss'; ev: NyBossEv[]; /** ラウンドの終わりの知らせ */ endEv?: NyBossEv[]; strong: boolean; taken: number; end: { dmg: number; heal: number } | null; /** st0 = ラウンドの終わりの前・st = 終わりのあと */ st0?: NyBossSt; st?: NyBossSt };
/** チップ用の状態（Proxy battle.js stOf・古い Proxy は初めの 13 個だけ）*/
export type NyBossSt = Record<string, unknown>;
/** r = ラウンド・a = 何回目の出題か（M06 の並べ方・古い Proxy・古い戦闘には無い）*/
export interface NyBossMark { qid: string; k: 'atk' | 'def'; ok: boolean; again?: boolean; r?: number; a?: number }
export interface NyBossView {
  ok: boolean;
  id: string;
  ver: number;
  awaySeq: number;
  day: number;
  subject: string;
  boss: { k: number; key: string; cell: number; hp: number; left: number };
  me: { hp: number; hpMax: number; rnd: number; rmax: number; strong: boolean | null; st: NyBossSt };
  need: NyBossNeed | null;
  log: NyBossLog[];
  done: boolean;
  why: string | null;
  wakeIn: number;
  /** 手の期限（ms・終わったら null）。画面の 60 秒は untilAt − 15 秒で切る（untilIn・untilAt は一騎打ちと同じ）*/
  until?: number | null;
  untilIn?: number | null;
  untilAt?: number | null;
  /** 始めたときのビルド（バスピスに着せるパーツ・12-21）*/
  wear?: NyLook;
  /** 先生の練習の盤面: 問題を出さない（Proxy が 1 問 80% で正解にする）*/
  mock?: boolean;
  end?: { why: string; dealt: number; rounds: number; marks: NyBossMark[]; before: number; took: boolean; wake: number; back: number };
}
export type NyBossAnswer = { qid: string; value: unknown; timeMs: number };
export const nyBossInfo = (cell: number) => nyGet<NyBossInfo>(`boss/info?cell=${cell}`);
export const nyBossGet = (id: string) => nyGet<NyBossView>(`boss?id=${encodeURIComponent(id)}`).then(nyAt);
export const nyBossStart = (cell: number) => nyPost<NyBossView>('boss/start', { cell }).then(nyAt);
export type NyBossOp =
  | { op: 'plan'; slots: string[] }
  | { op: 'pick'; mv: string }
  | { op: 'answer'; answers: NyBossAnswer[] }
  | { op: 'retreat' }
  /** 枠・3 回目を選ぶ 60 秒が切れた（Proxy はすぐ「離れた」で終える・12-21）*/
  | { op: 'timeout' };
export const nyBossStep = (id: string, ver: number, o: NyBossOp) => nyPost<NyBossView>('boss/step', { id, ver, ...o }).then(nyAt);
export const nyBossAway = (id: string, op: 'leave' | 'back', seq: number) => nyPost<NyBossView>('boss/step', { id, op, seq }).then(nyAt);

/* ── 航海記（束 H・Proxy src/newyear_story.js）── */
export type NyRoute = '紅' | '白' | '金';
export type NyItemGot = 'fortress' | 'bombard' | 'toride' | 'torpedo' | 'mine';
export interface NyStoryChoice {
  /** 元の並び（本文 text.json の c[k]）*/
  k: number;
  flag?: boolean;
  route?: NyRoute;
  ending?: string;
  /** 試練（フラグでやさしくなったものは alt = 'trial'）*/
  trial?: string;
  /** 効果の文（「今日: …」「次の 1 回: …」「翌朝: 魚雷」）。選ぶときに送り返す */
  eff?: string | null;
  /** パーツ（スキル名・NY_PART の鍵）*/
  part?: string | null;
  alt?: 'trial' | 'part';
  lot?: string[];
  /** 休んだ日の場面（報酬なし・試練は送られてこない）*/
  late?: true;
}
export interface NyStoryStep { day: number; node: string; k: number | null; res: 'ok' | 'ng' | '-' | null }
export interface NyStoryView {
  ok: true;
  /** 出す場面の日。0 = 12/25 出航の朝 … 10 = 1/4（休んだ日が残っていれば、いちばん古い休んだ日）*/
  day: number;
  /** day が休んだ日のとき。today = 今日の日 */
  late?: true;
  today?: number;
  last: number;
  over: boolean;
  route: NyRoute | null;
  fish: string;
  flags: string[];
  path: NyStoryStep[];
  /** trial = 選んだときに見えていた試練 */
  prev: (NyStoryStep & { got: { item: NyItemGot | null; part: string | null; n: number | null; lot?: string } | null; trial: string | null; late?: boolean }) | null;
  /** 次の場面の時刻（ms）*/
  next: number | null;
  ending?: string;
  /** 昨日の試練の結果待ち・朝の処理待ち: 場面を出さない */
  pending?: true;
  node?: string;
  choices?: NyStoryChoice[];
  picked?: (NyStoryChoice & { at: number; now?: { state: 'ok' | 'ng' | 'wait'; got: number } }) | null;
  mates?: { 紅: number; 白: number; 金: number; wait: number };
}
export const nyStory = () => nyGet<NyStoryView>('story');
export const nyStoryPick = (body: { node: string; k: number; eff: string | null; name?: string; late?: true }) => nyPost<NyStoryView>('story/pick', body);
