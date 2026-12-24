/**
 * ANCHOR TREE（/tree/*）クライアント。設計書 §7。
 *
 * - 送り先は Proxy Worker（GAS は経由しない）。
 * - Authorization: Bearer は LIFF なら id_token、外部ブラウザならセッション JWT。
 * - 問題画像は認証付き配信なので <img src> に直接書けない → fetch して blob URL にする。
 */
import { getLiffStatus } from './liff';
import { getTreeSessionToken } from './treeAuth';
import { withRetry, isTransientError } from './retry';

const BASE = (import.meta.env.VITE_TREE_ENDPOINT || 'https://gv-science-proxy.t-siotani.workers.dev').replace(/\/+$/, '');
const FETCH_TIMEOUT_MS = 30_000;

export type QType = 'tf' | 'calc' | 'reason';
/** ステージ: ROUTE（表・共通テスト型）/ ABYSS（裏・二次問題）。設計書 §5.6 */
export type TreeStage = 'front' | 'back';
export const QTYPES: QType[] = ['tf', 'calc', 'reason'];
export const QTYPE_LABEL: Record<QType, string> = { tf: '正誤問題', calc: '計算問題', reason: '考察問題' };
/**
 * 分野テスト（2026-10-24 先生決定）: 分野ノードの正誤・計算・考察から 10 問（分野の問題数の比率で配分・ROUTE だけ）。
 * セッションの qtype = 'mix'。スコア・マスター度は種別の挑戦と同じ（各問題はその種別のノードに入る）
 */
export const FIELD_TEST = 'mix';
export const FIELD_TEST_SIZE = 10;
export type PlayKind = QType | typeof FIELD_TEST;
export const playKindLabel = (k: PlayKind) => (k === FIELD_TEST ? '分野テスト' : QTYPE_LABEL[k]);

/**
 * 系統（分野色）。モック v31 で理論化学を 化学基礎範囲（basic）/ 化学応用範囲（applied）に分けた。
 * 旧 manifest の 'theory' は読み込み時に分野 ID で振り分ける（normalizeGroups）。
 */
export type FieldGroup =
  | 'basic' | 'applied' | 'inorganic' | 'organic' | 'polymer'
  // 生物（2026-10-15 Phase 6・教科書の編）: 生命現象と物質 / 遺伝情報と発生 / 環境応答 / 生態 / 進化と系統
  | 'matter' | 'gene' | 'response' | 'ecology' | 'evolution'
  // 化学基礎（2026-10-16 Phase 6・教科書の章）: 物質の構成 / 化学結合 / 物質量と濃度 / 酸と塩基 / 酸化還元
  | 'composition' | 'bonding' | 'mole' | 'acidbase' | 'redox'
  // 生物基礎（2026-10-16 Phase 6・教科書の章）: 生物の特徴 / 遺伝子とその働き / ヒトのからだの調節 / 植生と遷移 / 生態系とその保全
  | 'feature' | 'genefunc' | 'body' | 'vegetation' | 'ecosystem'
  // 生物のツリーに合流した「生態系（基礎）」だけの系統（2026-10-19 先生の指示: 生態と同じ黄色。名前は生物基礎の章のまま）
  | 'kecosystem'
  // 地学基礎（2026-10-16 Phase 6・教科書の編）: 固体地球 / 地球の歴史 / 大気と海洋 / 宇宙 / 自然との共生
  | 'solid' | 'history' | 'atmos' | 'space' | 'coexist';
type RawFieldGroup = FieldGroup | 'theory';

/** 理論化学のうち化学基礎範囲の分野（ブリーフ §2.1）。残りの理論は化学応用範囲 */
const THEORY_BASIC = new Set(['busshitsu', 'genshi', 'ketsugo', 'ryo', 'san', 'sanka']);

function normalizeGroups(m: TreeManifest): TreeManifest {
  const fields = m.fields.map((f) =>
    (f.group as RawFieldGroup) === 'theory' ? { ...f, group: (THEORY_BASIC.has(f.id) ? 'basic' : 'applied') as FieldGroup } : f,
  );
  return { ...m, fields };
}

export interface TreeField {
  id: string;
  name: string;
  group: FieldGroup;
  icon: string;
  pos: { x: number; layer: number };
  prereqs: string[];
  types: Record<QType, string[]>;
  total: number;
  /** 合流した生物基礎の分野（生物のツリーの「基」・2026-10-19）。アリーナには出ない */
  kiso?: boolean;
}

export interface TreeManifest {
  subject: string;
  /** ABYSS の manifest は 'back'（ROUTE は無いか 'front'）*/
  stage?: TreeStage;
  name: string;
  version: number;
  unlockPct: number;
  timeLimitSec: Record<QType, number>;
  /** kind = 'exam'（今年度に実施した演習）/ 'basic'（基本問題）。addedAt = その試験を初めて載せた日（新着の判定）*/
  exams: { exam: string; lastDate: string | null; count: number; kind?: string; addedAt?: string }[];
  fields: TreeField[];
}

export interface Dist {
  fresh: number;
  review: number;
  solved: number;
  mastered: number;
}

export interface NodeStats {
  total: number;
  score: number;
  max: number;
  /** 0〜1 */
  mastery: number;
  solved: number;
  dist: Dist;
  /** 新着（追加から 14 日以内の試験）のうち未出題の数。Phase 3 の Proxy では無い */
  newCount?: number;
}

/** 順位。rank = null は 0 点（まだ載っていない）。of = 載っている人数 */
export interface RankInfo {
  rank: number | null;
  of: number;
}

export interface FieldProgress extends NodeStats {
  pct: number;
  unlocked: boolean;
  /** この分野の挑戦（提出）回数と、全解答の正答率（%）。解放条件に使う（2026-10-15〜）*/
  play?: { count: number; rate: number };
  prereqs: { field: string; pct: number; plays?: number; rate?: number; done: boolean }[];
  types: Record<QType, NodeStats>;
}

export interface TreeProgress {
  subject: string;
  version: number;
  /** 解放に要る正答率（%）*/
  unlockPct: number;
  /** 解放に要る挑戦回数（2026-10-15〜。古い Proxy では無い）*/
  unlockPlays?: number;
  total: NodeStats & { pct: number };
  fields: Record<string, FieldProgress>;
  /** 解放した分野の新着の問題数（同じ問題のコピーは 1 問・2026-10-23。古い Proxy は無し）*/
  newUnlocked?: number;
  /** 科目・分野ごとの自分の順位（Phase 4）*/
  rank?: { total: RankInfo; fields: Record<string, RankInfo> };
  newDays?: number;
  stage?: TreeStage;
  /**
   * ABYSS が開いているか（先生は常に）。一度 ABYSS を開いた生徒は条件を割っても開いたまま。
   * 2026-10-25 から開放条件は画面に出さない（Proxy も返さない）。fragment = 招待状の欠片（Message in a Bottle・正解した人だけ）
   */
  abyss?: { open: boolean; fragment?: BottleFragment | null };
}

export interface TreeMe {
  userId: string;
  loginId: string;
  grade: string;
  subjects: string[];
  nickname: string;
  /** 自分に割り当てたカニの種名（ニックネーム未記入のときの名前・2026-10-17）。古い Proxy・未割り当ては null / 無し */
  crab?: string | null;
  /** 着せ替えの錨（季節イベントの kind・'halloween' など。null = いつもの錨・2026-10-20）。古い Proxy は無し */
  iconSkin?: string | null;
  /** AI塩谷β: 返事が届いて未読の数。null・無し = 使えない（AI_OPEN・D1 0024 の前・古い Proxy）*/
  aiUnread?: number | null;
}

/** ROUTE のマーク式。min: 0 は ⓪〜⑨ の数字マーク（Phase 5 の Proxy から。無ければ 1）*/
export interface ChoiceAnswer {
  kind: 'choice';
  /** labels = 選択肢の表示名（冊子の ⓪ⓐⓑ など。無ければ番号。2026-10-24）*/
  boxes: { n: number; choices: number; min?: number; labels?: string[] }[];
  group: 'unordered' | null;
}

/**
 * ABYSS の解答欄（正解は渡ってこない）。
 *   choice  … options（ア・(a) 等）。optionText = 作り変えた選択肢の文 / optionImg = 構造式の候補画像。multi = すべて選ぶ
 *   term    … 語句・化学式（端末キーボード + 記号バー）。equation = 反応式
 *   numeric … 専用キーパッド。sci = 仮数 × 10^指数 / plain = 整数・小数。fixedExp があれば仮数だけ
 */
export type AbyssPart =
  | { kind: 'choice'; label: string | null; options: string[]; multi: boolean; optionText?: Record<string, string>; optionImg?: Record<string, string> }
  | { kind: 'term'; label: string | null; equation: boolean }
  | { kind: 'numeric'; label: string | null; format: 'sci' | 'plain'; unit: string | null; fixedExp?: number };

export interface PartsAnswer {
  kind: 'parts';
  parts: AbyssPart[];
  /** 欄の順序を問わない（「3 つ答えよ」等）*/
  unordered: boolean;
  /** 一部の欄だけ順序を問わない（欄の番号 0〜 の組。例 [[0, 2]]。古い Proxy は付けない）*/
  unorderedGroups?: number[][];
}

export interface PlayQuestion {
  id: string;
  type: QType;
  field: string;
  answer: ChoiceAnswer | PartsAnswer;
  img: { lead: string | null; body: string | null };
  given: string[];
  text: string | null;
  /** ABYSS: 設問の見出し（例「1 問2 ア」）*/
  label?: string | null;
  /** ABYSS: 作り変えた問い（説明・構造式・式を答える問題を選択式にしたもの）。画像の問題文の代わりにこれに答える */
  prompt?: string | null;
  source: { kind: string; exam: string; n: number | string | null };
  set: string | null;
}

/** 欄の値: choice は記号（multi は配列）、term・numeric は文字列（numeric は '1.6e-3' の形）*/
export type PartValue = string | string[];

export interface PlayUnit {
  set: string | null;
  qids: string[];
  /** 制限時間（秒）。セットはセット固有の時間か小問の時間の合計（2026-11-03 先生決定）*/
  limitSec: number;
  /** タイムボーナスが減らない猶予（秒）。単独 25・セットは 20 × 小問の数（2026-11-03）。古い Proxy は無し（= 25）*/
  graceSec?: number;
  lead: string | null;
}

export interface TreeSession {
  sessionId: string;
  subject: string;
  stage?: TreeStage;
  field: string;
  /** 'mix' = 分野テスト */
  qtype: PlayKind;
  version: number;
  startedAt: number;
  units: PlayUnit[];
  questions: Record<string, PlayQuestion>;
}

export interface AnswerResult {
  qid: string;
  set: string | null;
  correct: boolean;
  /** ROUTE は選んだ番号、ABYSS は欄ごとの値 */
  value: PartValue[];
  /** 正解は返さない（2026-10-15〜）。古い Proxy の応答にだけある */
  answer?: string[];
  timeMs: number;
  bonus: number;
  gain: number;
  firstCorrect: boolean;
  bonusUp: number;
}

export interface SubmitResult {
  sessionId: string;
  stage?: TreeStage;
  nickname: string | null;
  results: AnswerResult[];
  summary: {
    gain: number;
    newCorrect: number;
    newCorrectPoints: number;
    bonusPoints: number;
    correct: number;
    total: number;
    elapsedMs: number;
    /** この挑戦で増やせた点の上限（問ごとに 100 − 挑戦前の自己ベスト）。古い Proxy は返さない */
    max?: number;
  };
  /** 分野テスト（qtype = 'mix'）は分野全体の値 */
  node: { field: string; qtype: PlayKind; before: NodeStats | null; after: NodeStats | null };
  /** 分野テストの種別ごとの前後（MASTER! の通知に使う・2026-10-24）*/
  typeNodes?: { qtype: QType; before: NodeStats | null; after: NodeStats | null }[];
  fieldScore: {
    before: (NodeStats & { pct: number; unlocked: boolean; play?: { count: number; rate: number } }) | null;
    after: (NodeStats & { pct: number; unlocked: boolean; play?: { count: number; rate: number } }) | null;
  };
  newlyUnlocked: string[];
  /** 分野の順位の前後（Phase 4）*/
  rank?: { before: RankInfo; after: RankInfo };
  /** 科目ランキング（ROUTE の科目合計）の前後（2026-10-23〜・季節イベント・ABYSS は null。古い Proxy では無い）*/
  subjectRank?: { before: RankInfo; after: RankInfo } | null;
  /** この提出で獲得したトロフィー（2026-10-19〜。古い Proxy では無い）*/
  trophies?: TrophyGet[];
  /** 数えるトロフィーが 80% に届いた（PROGRESS の通知。サーバが 1 回だけ返す）*/
  near?: TrophyNear[];
  /** この提出でその科目のトロフィーレベルがはじめて 30 に届いた（LV.30 チケット・2026-10-19。2026-10-22 から新しくは出ない）*/
  level30?: Level30Got | null;
  /** この提出でその科目のトロフィーレベルがはじめて 50 に届いた（LV.50 チケット・2026-10-22・?c=5）*/
  level50?: Level50Got | null;
  /** 季節イベントの挑戦のとき（2026-10-20）: イベントのマスター度の前後と、100% に届いたか */
  event?: SeasonEventSubmit;
}

/** LV.30 チケットが出た（通知「LEVEL 30 REACHED!!」→ タップでチケット画面）*/
export interface Level30Got {
  subject: string;
  ticketId: string;
}
/** LV.50 チケットが出た（通知「LEVEL 50 REACHED!!」→ タップでチケット画面・2026-10-22）*/
export type Level50Got = Level30Got;

export interface RankRow {
  rank: number;
  grade: string;
  nickname: string;
  score: number;
  me: boolean;
}

export interface TreeRanking {
  subject: string;
  stage?: TreeStage;
  field: string;
  qtype: QType | '*';
  count: number;
  top: RankRow[];
  me: { rank: number | null; score: number; grade: string; nickname: string };
}

/** API のエラー。code は Worker の error（NOT_REGISTERED / LOCKED / TOO_MANY …）か HTTP_xxx */
export class TreeApiError extends Error {
  /** detail = エラーの応答の本文（ALREADY_SUBMITTED の result など・2026-10-23）*/
  constructor(public code: string, public status: number, public retryAfter?: number, public detail?: Record<string, unknown> | null) {
    super(code);
  }
}

/** 提出済みの挑戦を送り直したときに Proxy が付ける保存した採点（アリーナ・イベントのテスト・2026-10-23 不具合調査 ○16）*/
export const storedResultOf = <T>(e: unknown): T | null => {
  const r = e instanceof TreeApiError && e.code === 'ALREADY_SUBMITTED' ? e.detail?.result : null;
  return r && typeof r === 'object' ? (r as T) : null;
};

function bearer(): string | null {
  const s = getLiffStatus();
  if (s.mode === 'ready' && s.idToken) return s.idToken;
  return getTreeSessionToken();
}

/** read = 本文の読み取り（30 秒のタイムアウトを本文まで効かせる。前はヘッダーで解除され、本文が止まると提出・画像が待ち続けた・12-04 Codex）*/
async function rawFetch<T = Response>(path: string, init: RequestInit = {}, auth = true, read: (r: Response) => Promise<T> = async (r) => r as T): Promise<T> {
  const headers: Record<string, string> = { ...(init.headers as Record<string, string>) };
  if (auth) {
    const t = bearer();
    if (!t) throw new TreeApiError('UNAUTHORIZED', 401);
    headers.Authorization = 'Bearer ' + t;
  }
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), FETCH_TIMEOUT_MS);
  try {
    const v = await read(await fetch(BASE + path, { ...init, headers, credentials: 'omit', signal: ac.signal }));
    if (ac.signal.aborted) throw new Error('TIMEOUT'); // read が中断を握りつぶしても（json().catch）タイムアウトにする
    return v;
  } catch (e) {
    if (ac.signal.aborted) throw new Error('TIMEOUT');
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

async function call<T>(path: string, init: RequestInit = {}, auth = true): Promise<T> {
  const [res, data] = await rawFetch(path, init, auth, async (r) => [r, (await r.json().catch(() => null)) as ({ error?: string; retryAfter?: number } & T) | null] as const);
  if (!res.ok || !data || data.error) {
    const code = (data && data.error) || `HTTP ${res.status}`;
    throw new TreeApiError(code, res.status, data?.retryAfter, data as Record<string, unknown> | null);
  }
  return data;
}

/** 4xx（認証・未登録・LOCKED 等）は待っても直らないのでリトライしない */
const retryable = (e: unknown) =>
  e instanceof TreeApiError ? e.status === 429 || e.status >= 500 : isTransientError(e);

const get = <T>(path: string) => withRetry(() => call<T>(path), { retries: 2, shouldRetry: retryable });
const post = <T>(path: string, body: unknown, auth = true) =>
  call<T>(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }, auth);

export const treeLogin = (loginId: string) => post<{ token: string; exp: number }>('/tree/login', { loginId }, false);
export const fetchTreeMe = () => get<TreeMe>('/tree/me');
const stageQ = (stage: TreeStage) => (stage === 'back' ? '&stage=back' : '');
export const fetchTreeManifest = (subject: string, stage: TreeStage = 'front') =>
  get<TreeManifest>(`/tree/manifest?subject=${encodeURIComponent(subject)}${stageQ(stage)}`).then(normalizeGroups);
export const fetchTreeProgress = (subject: string, stage: TreeStage = 'front') =>
  get<TreeProgress>(`/tree/progress?subject=${encodeURIComponent(subject)}${stageQ(stage)}`);
export const startTreeSession = (subject: string, field: string, qtype: PlayKind, stage: TreeStage = 'front') =>
  post<TreeSession>('/tree/session/start', stage === 'back' ? { subject, field, qtype, stage } : { subject, field, qtype });
/**
 * c=2 = 残念トロフィー・LV.30 チケットに対応した LIFF（2026-10-19）。付けないと Proxy はそれらを返さない
 * （古い LIFF が Z のグレード・level30 のチケットを描けずに壊れないように）
 */
/**
 * c=4 = 季節イベント（EVENT トロフィー・イベントのチケット）に対応した LIFF（2026-10-20）。Proxy は c を数で比べるので、
 * c=4 でも残念トロフィー・LV.30 は返る（c=3 は MASTER100 の予約）。古い Proxy（c === '2' の完全一致）には c=2 として届かない →
 * Proxy を先に出すこと（実装手順 §4）
 */
/**
 * c=5 = トロフィー倍増・トロフィーレベル 50・LV.50 チケットに対応した LIFF（2026-10-22）。付けないと Proxy は新しいトロフィー・level50 を返さず、
 * レベルも前の式（Lv30）で返す。Proxy を先に出すこと（実装手順_LV50 §5）
 */
/**
 * c=6 = クリスマス「LET THERE BE LIGHT」に対応した LIFF（2026-12-03）。付けないと Proxy はクリスマスのトロフィー・ノード・バナー・
 * 抽選のチケットを返さない（古い LIFF が描けずに壊れないように・Proxy src/trophies.js xmasClient）。Proxy を先に出すこと
 */
/** c=7 = 警告のお知らせ（look: 'warn'・赤い札とオーナメント）を描ける（2026-12-12・Proxy warnClient）
 * c=8 = ライブのミニチケット（event_tickets の subject 'live'・variant 10・通知 xmas_mini:1）を描ける（2026-12-15・Proxy miniClient）
 * c=9 = お正月「RULE THE WAVES」のノード・バナー・画面を描ける（2026-12-18・Proxy newyearClient）*/
const C2 = 'c=9';
/**
 * 先生用アカウントの日付の確認（季節イベント・2026-10-20）: LIFF の URL に ?evnow=2026-10-22T09:00+09:00（%2B09:00 でも可）を付けて開くと、
 * イベントの API に now= を付ける（Proxy は先生のときだけ使い、生徒は無視する）。evnow= を空にすると消す。
 * 2026-10-21: ?evnow を外して開き直しても進めた日付のまま残った（LINE が画面を閉じずに残すと sessionStorage も残る）→
 * 覚えるのは 30 分まで・ツリーの下に「確認用の日付」の札を出して × で消せるようにした（clearSeasonEventNow）
 */
const EVNOW_KEY = 'gvTree.evnow';
const EVNOW_TTL_MS = 30 * 60_000;
function evNow(): string | null {
  try {
    // URL の + は空白として読まれる（?evnow=…T09:00+09:00 → "…T09:00 09:00" で日付にならず、Proxy は黙って本当の時刻を使っていた）→ + に戻す
    const raw = new URLSearchParams(window.location.search).get('evnow');
    const q = raw == null ? null : raw.trim().replace(/ (\d{2}:?\d{2})$/, '+$1');
    if (q != null) {
      if (q) sessionStorage.setItem(EVNOW_KEY, JSON.stringify({ v: q, at: Date.now() }));
      else sessionStorage.removeItem(EVNOW_KEY);
    }
    const saved = sessionStorage.getItem(EVNOW_KEY);
    if (!saved) return null;
    const o = JSON.parse(saved) as { v?: unknown; at?: unknown };
    if (typeof o?.v !== 'string' || typeof o.at !== 'number' || Date.now() - o.at > EVNOW_TTL_MS) {
      sessionStorage.removeItem(EVNOW_KEY);
      return null;
    }
    return o.v;
  } catch {
    try {
      sessionStorage.removeItem(EVNOW_KEY);
    } catch {
      /* noop */
    }
    return null;
  }
}
/** 先生の確認用の日付を消す（URL の ?evnow も外す。外さないと次に読んだとき URL から戻る）*/
export function clearSeasonEventNow() {
  try {
    sessionStorage.removeItem(EVNOW_KEY);
    const u = new URL(window.location.href);
    if (u.searchParams.has('evnow')) {
      u.searchParams.delete('evnow');
      window.history.replaceState(window.history.state, '', u.pathname + u.search + u.hash);
    }
  } catch {
    /* noop */
  }
}
/** 先生の確認用の日付（?evnow）。画面の「あと n 日」なども合わせる */
export const seasonEventNowParam = evNow;
/** 先生の確認用の日付を入れる（お正月の先生用の画面の「日付を進める」・30 分まで覚える＝evNow と同じ）。null で消す */
export function setSeasonEventNow(v: string | null) {
  try {
    // 先に URL の ?evnow も外す（残すと evNow() が読むたびに URL の日付で上書きし、ボタンが効かない・12-20 実機）
    clearSeasonEventNow();
    if (v) sessionStorage.setItem(EVNOW_KEY, JSON.stringify({ v, at: Date.now() }));
  } catch {
    /* sessionStorage が使えない */
  }
}
/** お正月（RULE THE WAVES）の道 /tree/newyear/*。型と呼び方は screens/tree/event/newyear/nyApi.ts（別チャンク）*/
export const nyGet = <T>(p: string) => get<T>(`/tree/newyear/${p}${p.includes('?') ? '&' : '?'}${C2}${evQ()}`);
export const nyPost = <T>(p: string, body: unknown = {}) => post<T>(`/tree/newyear/${p}${p.includes('?') ? '&' : '?'}${C2}${evQ()}`, body);

/** お正月の挑戦の条件（Proxy src/newyear_play.js pubCond）。def = 守り（点・砦込み）・thr = 正答率の線・mult = 攻めの倍率・dt = 解答時間の足し引き（秒/問）*/
export interface NyCond {
  kind: 'neu' | 'atk' | 'rei' | 'sup';
  own: number;
  def: number;
  defUp: number;
  /** 守る側のコマがいるマス +10%（ふつうの挑戦だけ）*/
  komaUp?: number;
  thr: number;
  mult: number;
  bonus: { t: string; p: number }[];
  time: { t: string; s: number }[];
  dt: number;
  iso: boolean;
  mark: number | null;
}
/** お正月の挑戦の出題（TreeSession + ny）。title = 画面の見出し（LIFF が付ける）*/
export interface NySession extends TreeSession {
  resumed: boolean;
  ended: boolean;
  ny: { cell: number; kind: NyCond['kind']; cond: NyCond; title?: string };
}
export type NyEffect = 'take' | 'steal' | 'reinforce' | 'hold' | 'support' | 'marked' | 'miss' | 'fail' | 'changed' | 'closed' | 'late' | 'pending' | 'confirm';
export interface NyPlayResult {
  sessionId: string;
  ny: true;
  cell: number;
  kind: NyCond['kind'];
  subject: string;
  /** 自分のチーム */
  slot: number;
  /** 支援: 強さ 1 のときの攻めの +%（連携込み）*/
  supP: number | null;
  summary: { score: number; max: number; correct: number; total: number; rate: number; elapsedMs: number };
  cond: NyCond;
  judge: { win: boolean; atk: number | null; s: number | null };
  /** before / after = マスの持ち主と守り（点）*/
  outcome: { effect: NyEffect; before?: { own: number; def: number }; after?: { own: number; def: number }; s?: number; depot?: boolean };
  /** 今日の残り回数 */
  left: number;
  /** チームのマスの数（海 1・ボス 5）・full = 開いている海の数 */
  team: { before: number; after: number; full: number } | null;
  results: (Omit<AnswerResult, 'set' | 'firstCorrect' | 'bonusUp'> & { type: string; field: string })[];
}
export const submitNyPlay = (sessionId: string, answers: { qid: string; value: PartValue[]; timeMs: number }[], opts: EndedSubmit = {}) =>
  postEnded<NyPlayResult>(`/tree/newyear/play/submit?${C2}${evQ()}`, { sessionId, answers }, opts);
/** 本番のチームに入った先生だけ: 確認待ち（outcome.effect = 'confirm'）の結果を使う（盤面に書く）／使わない（挑み直せる）*/
export const decideNyPlay = (sessionId: string, use: boolean) => nyPost<NyPlayResult | { ok: true; dropped: true }>('play/submit', { sessionId, use });
const evQ = () => {
  const n = evNow();
  return n ? `&now=${encodeURIComponent(n)}` : '';
};
export const submitTreeSession = (sessionId: string, answers: { qid: string; value: PartValue[]; timeMs: number }[]) =>
  // nearAck = PROGRESS の通知は表示してから既読にする（noticeKey・2026-10-23）
  post<SubmitResult>(`/tree/session/submit?${C2}${evQ()}`, { sessionId, answers, nearAck: true });
export const saveTreeNickname = (nickname: string) => post<{ nickname: string }>('/tree/profile', { nickname });
export const fetchTreeRanking = (subject: string, field = '*', qtype: QType | '*' = '*', stage: TreeStage = 'front') => {
  const q = new URLSearchParams({ subject });
  if (stage === 'back') q.set('stage', 'back');
  if (field !== '*') q.set('field', field);
  if (qtype !== '*') q.set('qtype', qtype);
  return get<TreeRanking>('/tree/ranking?' + q.toString());
};
/** 問題の報告（課題 #21）。文章と問題画像を先生の Google Chat に送る。1 人 1 問 1 回（2 回目は already: true）*/
export const reportTreeQuestion = (r: { sessionId: string; qid: string; message: string; label: string; img: string | null }) =>
  post<{ ok: boolean; already: boolean }>('/tree/report', r);

/* ── チャンピオンアリーナ（設計書 §5.7・2026-10-17）────────────
 * ROUTE の全分野それぞれのマスター度 70% 以上で開放。2 週間 1 シーズン・全員共通の 10 問・1 人 1 回。
 * スコアは 基礎 25 : タイムボーナス 75（不正解は 0）。自己ベスト・通常のランキングとは別。 */

export interface ArenaSeason {
  /** 番号（起点 2026-10-19 = 1。それより前は 0 以下）*/
  n: number;
  /** 開始日 'YYYY-MM-DD'（JST）*/
  key: string;
  start: number;
  end: number;
}

export interface ArenaInfo {
  subject: string;
  season: ArenaSeason;
  /** 開放済み（条件を満たした / 今シーズンに挑戦を始めた / 先生）*/
  open: boolean;
  /**
   * 開放条件。2026-10-17 夕方から basis = 'rate'（全分野それぞれ今年度の正答率 need% 以上・rate が未達の分野の正答率）。
   * 古い Proxy は basis なし（マスター度 need%・mastery）
   */
  cond: { basis?: 'rate' | 'mastery'; need: number; done: number; of: number; fields: { id: string; mastery: number; rate?: number }[] };
  entry: null | {
    status: 'started' | 'done';
    startedAt: number;
    score: number | null;
    correct: number | null;
    total: number | null;
    elapsedMs: number | null;
    rank: RankInfo;
  };
  /** 今シーズンの掲載人数 */
  count: number;
  /** 前シーズンのチャンピオン（1 位。同点なら複数）*/
  champion: null | { season: ArenaSeason; list: { grade: string; nickname: string; score: number }[] };
  /**
   * 先生のスコア（2026-10-17 先生決定・ランキングには入れない）。今シーズン最高・今の組の 2 シーズン合算（同じ先生アカウントで両方そろったときだけ）。
   * 先生の記録が無ければ null。古い Proxy（v1）は boolean（＝見ている人が先生か）を返していた
   */
  staff: null | boolean | { seasonBest: number | null; pairSum: number | null };
  /** 見ている人が先生用アカウント（v2〜）*/
  staffSelf?: boolean;
  /** 今の組（ボーナスチケットの 2 シーズン・v2〜）*/
  pair?: ArenaSeason[];
}

/** アリーナを置く科目（2026-10-17 先生決定: 化学・生物だけ）*/
export const ARENA_SUBJECTS: readonly string[] = ['chemistry', 'biology'];
/** 見ている人が先生か（v1 の boolean と v2 の staffSelf の両方に対応）*/
export const arenaIsStaffSelf = (a: ArenaInfo) => a.staffSelf ?? a.staff === true;
/** 先生のスコア行（v2 のオブジェクトのときだけ）*/
export const arenaStaffScore = (a: ArenaInfo) => (a.staff && typeof a.staff === 'object' ? a.staff : null);

export interface ArenaSession extends TreeSession {
  arena: true;
  /** 途中で閉じた挑戦の再開（開始時刻はそのまま＝時間は進み続ける）*/
  resumed: boolean;
  /** 始めて 15 秒より後の再開＝途中で画面を離れて終了（問題の画像なし・決定済みの解答を提出するだけ・2026-10-23）*/
  ended?: boolean;
  season: ArenaSeason;
}

export interface ArenaResult {
  sessionId: string;
  arena: true;
  nickname: string | null;
  results: { qid: string; type: QType; correct: boolean; value: PartValue[]; timeMs: number; bonus: number; gain: number }[];
  summary: { score: number; basePoints: number; bonusPoints: number; correct: number; total: number; elapsedMs: number; max: number };
  /** 先生用アカウント: 「記録として提出」を押せる（2026-10-18。押すまでアリーナ画面の先生のスコアに出ない）*/
  canRecord?: boolean;
  rank: RankInfo;
  /** シーズンが終わってから（猶予 30 分）の提出: 採点するが順位表に載らない（2026-11-02 先生）*/
  late?: boolean;
  season: ArenaSeason;
  /** この挑戦で獲得したトロフィー（2026-10-19〜）*/
  trophies?: TrophyGet[];
  level30?: Level30Got | null;
  level50?: Level50Got | null;
}

export interface ArenaRankRow extends RankRow {
  correct: number;
  elapsedMs: number;
}

export interface ArenaRanking {
  subject: string;
  season: ArenaSeason;
  /** 2 シーズン合算（season=pair）のときの 2 シーズン。ボーナスチケットはこの合算 1 位に配る（未実装）*/
  pair?: ArenaSeason[];
  count: number;
  top: ArenaRankRow[];
  me: { rank: number | null; score: number; played: boolean; grade: string; nickname: string };
  /**
   * 先生のスコア（2026-10-19）: 順位を付けない行として順位表に差し込む。1 シーズン = その最高（記録として提出したもの）・
   * 合算 = 同じ先生アカウントで両シーズンそろった和の最大。記録が無ければ null（古い Proxy は undefined）
   */
  staff?: { score: number; elapsedMs: number } | null;
}

export const fetchArena = (subject: string) => get<ArenaInfo>(`/tree/arena?subject=${encodeURIComponent(subject)}`);
/** season = 画面が読み込んだシーズン（切り替わっていたら 409 SEASON_CHANGED。前シーズンの途中は猶予内なら再開）*/
export const startArena = (subject: string, season?: string) => post<ArenaSession>('/tree/arena/start', { subject, season });
/**
 * 1 回だけの挑戦（アリーナ・イベントのテスト）を途中で終了した提出（ended = 決定済みの問題だけ・2026-10-23）。
 * keepalive = 画面が隠れた直後の提出（ページが止まっても送り切る）。画面が見えている間（中断・もう一度送る・開き直し）は付けない。
 * keepalive の送信そのものを断る古い WebView（preflight 付きの keepalive が未対応）では、付けずに 1 回送り直す（2026-10-23 不具合調査）
 */
export interface EndedSubmit {
  ended?: boolean;
  keepalive?: boolean;
  /** 始めてから最後に問題を決定するまで（端末の時計・ms）。Proxy は所要時間をこれより長く伸ばさない（2026-10-23）*/
  spanMs?: number;
}
const postEnded = async <T>(path: string, body0: Record<string, unknown>, opts: EndedSubmit): Promise<T> => {
  const body = opts.spanMs != null ? { ...body0, spanMs: opts.spanMs } : body0;
  if (!opts.ended) return post<T>(path, body);
  const json = JSON.stringify({ ...body, ended: true });
  const init = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: json };
  if (!opts.keepalive) return call<T>(path, init);
  try {
    return await call<T>(path, { ...init, keepalive: true });
  } catch (e) {
    if (e instanceof TypeError) return call<T>(path, init);
    throw e;
  }
};
export const submitArena = (sessionId: string, answers: { qid: string; value: PartValue[]; timeMs: number }[], opts: EndedSubmit = {}) =>
  postEnded<ArenaResult>(`/tree/arena/submit?${C2}`, { sessionId, answers }, opts);
/** 先生: 採点した挑戦を記録にする（何度押しても同じ）*/
export const recordArena = (sessionId: string) => post<{ ok: true }>('/tree/arena/record', { sessionId });
export type ArenaRankWhich = 'current' | 'prev' | 'pair';
export const fetchArenaRanking = (subject: string, season: ArenaRankWhich = 'current') =>
  get<ArenaRanking>(`/tree/arena/ranking?subject=${encodeURIComponent(subject)}${season === 'current' ? '' : `&season=${season}`}`);

/* ── ボーナスチケット・演出（2026-10-17 先生決定・実装手順_ロゴ・アリーナ・演出）────────────
 * チケット = 2 シーズン（組）の総合チャンピオンに 1 枚（先生の合算を超えたらプレミアム）。半券をスワイプで切ると使用済み（サーバで 1 回だけ）。
 * 演出 = ABYSS 解放 / アリーナ解放 / シーズン優勝 / 総合優勝 / 新シーズン開始。各 1 回だけ（既読はサーバ）。 */

export interface ArenaTicket {
  id: string;
  subject: string;
  /** 組の 2 シーズン [前半, 後半] */
  pair: ArenaSeason[];
  premium: boolean;
  grade: string;
  nickname: string;
  score: number;
  usedAt: number | null;
  /** クリスマスのチケット（K01）: 塾のツリーの完成度 %・その子の灯りの数（12-04 追加）*/
  xmas?: { tree: number; lights: number } | null;
  /** id の署名（使用のときに送り返す）*/
  sig: string;
}

export type TreeEventType = 'unlock_abyss' | 'unlock_arena' | 'champion' | 'grand' | 'season_start';

export interface TreeEvent {
  key: string;
  type: TreeEventType;
  subject: string;
  grade: string;
  nickname: string;
  season?: ArenaSeason;
  pair?: ArenaSeason[];
  score?: number;
  ticket?: { id: string; premium?: boolean; kind?: TreeTicketKind };
}

/** ホームのカード・バナー用（/tree/progress?home=1）*/
export interface TreeHomeFlags {
  abyssOpen: boolean;
  arenaOpen: boolean;
  season: ArenaSeason;
  /** 着せ替えの錨（季節イベント・2026-10-20）。古い Proxy は無し */
  iconSkin?: string | null;
  /** 開催中・予告中の季節イベント（バナー・2026-10-23・予告は 2026-10-25〜）。終わった後は null。古い Proxy は無し */
  event?: TreeHomeEvent | null;
}

/** ホームのバナーに出す季節イベント（end = 終わりの時刻 ms・含まない）。phase 'soon' = 予告（2026-10-25〜。古い Proxy は phase・start 無し = 開催中）*/
export interface TreeHomeEvent {
  id: string;
  kind: string;
  /** closed = 終わった後も出すイベント（クリスマスの完成したツリー・抽選の結果・12/25 まで）*/
  phase?: 'open' | 'soon' | 'closed';
  start?: number;
  end: number;
  /** クリスマス: 塾のツリーの数・抽選（予告の間は無い・2026-12-03）*/
  xmas?: { count: number; full: number; lottery: { done: boolean; won: boolean } } | null;
  /** お正月: バナー H01 の日・チーム・今日の残り回数／終わった後は順位（12/26 0:00 から・チームに入っている子だけ）*/
  ny?: NyHome | null;
}

/**
 * お正月のバナー H01・ノード T01b（Proxy nyHomeInfo）。day = 1〜12（13 = 終わった後）・slot / team = 自分のチーム（先生は無いことがある）・
 * left / total = 今日の残り回数と 1 日の回数（アイテムの分も）・rank / winner = 1/5 5:00 の集計の後だけ
 */
export interface NyHome {
  day: number;
  slot: number | null;
  team: string | null;
  left?: number | null;
  total?: number | null;
  rank?: number | null;
  winner?: string | null;
}

export const fetchArenaTickets = () => get<{ tickets: ArenaTicket[] }>('/tree/arena/tickets');

/**
 * チケット（ABYSS チケットと総合優勝のボーナスチケット）。2026-10-17 夕方〜
 * ABYSS チケット = 全分野マスター度 60% を初めて満たした科目ごとに 1 枚（化学・生物）。使い方はボーナスと同じ（半券を切る・1 回だけ）
 */
export type TreeTicketKind = 'abyss' | 'grand' | 'level30' | 'level50' | 'event';
export interface TreeTicket extends Omit<ArenaTicket, 'pair' | 'score'> {
  kind: TreeTicketKind;
  /** grand: 組の 2 シーズン / abyss・level30・level50・event: null */
  pair: ArenaSeason[] | null;
  score: number | null;
  issuedAt?: number;
  /** 季節イベントのチケット（kind = 'event'・2026-10-20）: イベント・テストの正答率（0〜1）・使える日（usableFrom〜usableUntil だけ）*/
  eventId?: string;
  eventKind?: string | null;
  eventName?: string | null;
  testRate?: number;
  usableFrom?: number | null;
  usableUntil?: number | null;
}
/** 両方のチケット。新しい Proxy が無い（404）ときは総合優勝のチケットだけ（/tree/arena/tickets）*/
export async function fetchTreeTickets(): Promise<TreeTicket[]> {
  try {
    return (await get<{ tickets: TreeTicket[] }>(`/tree/tickets?${C2}`)).tickets ?? [];
  } catch (e) {
    if (!(e instanceof TreeApiError && e.status === 404)) throw e;
    return ((await fetchArenaTickets()).tickets ?? []).map((t) => ({ ...t, kind: 'grand' as const }));
  }
}
/** 使用（総合優勝のチケットは古い Proxy でも通る /tree/arena/ticket/use）*/
export const redeemTreeTicket = (kind: TreeTicketKind, id: string, sig: string) =>
  kind === 'grand' ? redeemArenaTicket(id, sig) : post<{ ok: boolean; usedAt: number }>('/tree/ticket/use', { kind, id, sig });
export const redeemArenaTicket = (id: string, sig: string) => post<{ ok: boolean; usedAt: number }>('/tree/arena/ticket/use', { id, sig });
// 先生の ?evnow のときはその日付でボトルの通知を出す（11/1 より前に NEW BOTTLE! / ??? を確かめる・2026-10-25）
export const fetchTreeEvents = () => get<{ events: TreeEvent[]; bottle?: BottleNotice; xmas?: XmasNotices; ny?: NyNotices | null }>(`/tree/events?${C2}${evQ()}`);
export const markTreeEventsSeen = (keys: string[]) => post<{ ok: boolean }>('/tree/events/seen', { keys });
// 先生の ?evnow のときはその日付でイベントのバナーを出す（Proxy は先生だけ now= を使う・2026-10-23）
export const fetchTreeHome = (subject: string) =>
  get<TreeProgress & { home?: TreeHomeFlags }>(`/tree/progress?subject=${encodeURIComponent(subject)}&home=1&${C2}${evQ()}`);

/* ── トロフィー・通知（2026-10-19・実装手順_トロフィー）────────────
 * 科目ごとに別に獲得。グレード B / S / G / P（プラチナ）/ F（ファースト = 塾内で最初の 1 人だけ）。
 * 通知は左上のトースト（trophy/TrophyToast）。未通知の獲得と、アリーナ・ファーストのお知らせは /tree/trophies/pending。 */

/**
 * Z = 残念トロフィー（OOPS・pt 0・獲得するまで一覧に何も出さない。2026-10-19）。
 * E = 季節イベントの EVENT トロフィー（pt 0・レベル / プラチナに数えない・獲得するまで出さない。2026-10-20）
 */
export type TrophyGrade = 'B' | 'S' | 'G' | 'P' | 'F' | 'Z' | 'E';

/** 獲得した 1 件（通知用）*/
export interface TrophyGet {
  subject: string;
  id: string;
  grade: TrophyGrade;
  name: string;
  pt: number;
  first: boolean;
  /** 条件の文 */
  desc: string;
  /** 残念トロフィー（grade = 'Z'）*/
  oops?: boolean;
  /** 残念トロフィーの通知の札（何が起きたか。null なら「残念トロフィー」）*/
  note?: string | null;
  /** EVENT トロフィー（grade = 'E'）。通知は TROPHY GET! でなく EVENT CLEAR!! */
  event?: boolean;
  eventId?: string;
  /** イベントの種類（'halloween' など・札の絵柄）。古い Proxy は無い */
  eventKind?: string | null;
  /** アカウントで初めての 100%（錨のアイコンも一緒に手に入った）*/
  firstIcon?: boolean;
}

/** 数えるトロフィーが 80% に届いた（PROGRESS）*/
export interface TrophyNear {
  subject: string;
  id: string;
  grade: TrophyGrade;
  name: string;
  now: number;
  max: number;
}

export type TreeNotice =
  | { key: string; type: 'first_broadcast'; subject: string; holder: { grade: string; nickname: string }; trophy: { id: string; name: string; desc: string } }
  | {
      key: string;
      type: 'arena_rank';
      subject: string;
      season: ArenaSeason;
      rank: number;
      prevRank: number | null;
      of: number;
      leader: { grade: string; nickname: string } | null;
      leaderChanged: boolean;
    }
  | { key: string; type: 'teacher_record'; subject: string; season: ArenaSeason; score: number }
  | { key: string; type: 'arena_last_day'; subject: string; season: ArenaSeason }
  /** 先生からのお知らせ（2026-11-01・文面はサーバが決める）*/
  /** 先生からのお知らせ。look = 'warn' は赤の警告・オーナメント（2026-12-12・ボード X01）・sender = 見出しの右端 */
  | { key: string; type: 'message'; subject: string; head: string; main: string; sub: string; look?: 'warn'; sender?: string }
  /** 科目ランキングの順位ダウン（2026-10-19・ほかの人に抜かれた。ツリーを開いたとき 1 回）*/
  | { key: string; type: 'rank_down'; subject: string; rank: number; prevRank: number; of: number }
  /** 分野ランキングの順位ダウン（2026-10-23・1 分野 1 件。fieldName は manifest の分野名・読めなければ空）*/
  | { key: string; type: 'field_rank_down'; subject: string; field: string; fieldName: string; rank: number; prevRank: number; of: number }
  /** LV.30 チケット（まだ知らせていないもの・2026-10-19）*/
  | { key: string; type: 'level30'; subject: string; ticketId: string }
  /** LV.50 チケット（まだ知らせていないもの・2026-10-22）*/
  | { key: string; type: 'level50'; subject: string; ticketId: string }
  /** 季節イベントのチケット（TICKET GET! をまだ出していないもの・2026-10-20）*/
  | { key: string; type: 'event_ticket'; subject: string; eventId: string; ticketId: string; usableFrom: number | null; usableUntil: number | null };

export interface TrophyPending {
  trophies: TrophyGet[];
  notices: TreeNotice[];
}

export interface TrophyItem {
  id: string;
  grade: TrophyGrade;
  /** 隠し・未獲得は '???' */
  name: string;
  desc: string;
  source: string;
  original: string;
  /** 隠しトロフィーで未獲得（??? で出す）*/
  hidden: boolean;
  /** 隠しトロフィーか（獲得後も）*/
  secret: boolean;
  first: boolean;
  earnedAt: number | null;
  progress: { now: number; max: number } | null;
  /** 取得率 = n / of（of = 全生徒 = 在籍生徒・先生除く。その科目を選んでいない生徒も含む・2026-10-19）*/
  rarity: { n: number; of: number };
  firstHolder: { grade: string; nickname: string; at: number; me: boolean } | null;
  /** 試験が入るたびに 1 人（f_new_exam）→ 「受付終了」と出さない */
  repeat?: boolean;
  /** 残念トロフィー（獲得したものだけ items に入る）*/
  oops?: boolean;
  /** EVENT トロフィー（獲得したものだけ items に入る・2026-10-20）*/
  event?: boolean;
  /** EVENT トロフィーのイベントの種類（'halloween' / 'bottle'・絵を分ける・2026-10-25）。古い Proxy は無し（= ハロウィン）*/
  eventKind?: string | null;
  /** 関係する分野 ID（詳細のチップ）*/
  fields: string[];
  order: number;
  /** 先生用アカウントだけ（2026-10-20）: 獲得した生徒（古い順）。本名は key で GAS treeNames から */
  holders?: TrophyHolder[];
}

export interface TrophyHolder {
  key: string;
  grade: string;
  nickname: string;
  at: number;
}

export interface TrophyList {
  subject: string;
  /**
   * 科目ごとのトロフィーレベル Lv1〜max（2026-10-22 から 50）。into = 今のレベルに入ってからの pt、need = 次のレベルまでの幅（max では 0）。
   * full = 満点（Lv50 に要る pt）。満点・上限は Proxy が決める（LIFF は計算しない）
   */
  level: { lv: number; max?: number; pt: number; into: number; need: number; full?: number };
  /** レベルの上限（2026-10-22・?c=5）*/
  levelMax?: number;
  /** all / earned は件数、B〜F は獲得数 */
  counts: { all: number; earned: number; B: number; S: number; G: number; P: number; F: number; oops?: { earned: number }; event?: { earned: number } };
  /** LV.30 チケット（その科目で持っていれば）*/
  level30Ticket?: { id: string; used: boolean } | null;
  /** LV.50 チケット（その科目で持っていれば・2026-10-22）*/
  level50Ticket?: { id: string; used: boolean } | null;
  /** プラチナは隠し要素（2026-10-19）: 獲得するまで null。ファーストも獲得するまで items に入らない */
  platinum: { now: number; max: number; earned: boolean; name: string; id: string } | null;
  items: TrophyItem[];
  /** 先生用アカウントだけ: 本名を GAS から取るチケット（AGENT_KEY が無い環境では null）*/
  names?: StaffOverview['names'];
}

/**
 * 未通知の獲得とお知らせ。古い Proxy（404）・D1 0010 の前は空で available: false
 * （トロフィーのボタンを出さない → LIFF を Proxy より先に出しても生徒の画面は今までどおり）
 */
export async function fetchTrophyPending(): Promise<TrophyPending & { available: boolean }> {
  try {
    const r = await get<Partial<TrophyPending> & { ready?: boolean }>(`/tree/trophies/pending?${C2}`);
    return { trophies: r.trophies ?? [], notices: r.notices ?? [], available: r.ready !== false };
  } catch (e) {
    if (e instanceof TreeApiError && (e.status === 404 || e.status === 503)) return { trophies: [], notices: [], available: false };
    throw e;
  }
}
/** 通知を出した（表示を始めた）ものを既読に */
export const markTrophiesSeen = (trophies: { subject: string; id: string }[], keys: string[]) =>
  post<{ ok: boolean }>('/tree/trophies/seen', { trophies, keys });
export const fetchTrophies = (subject: string) => get<TrophyList>(`/tree/trophies?subject=${encodeURIComponent(subject)}&${C2}`);

/* ── 先生用 進捗一覧（2026-10-17）──────────────────────────
 * Proxy は生徒を key（userId のハッシュ）で返し、氏名は持たない。
 * 本名は先生のブラウザが GAS（action=treeNames）から { key: 氏名 } を直接もらう（Proxy を通さない）。 */

/** その日（JST）の挑戦の集計。gain = スコアの増加（自己ベストの増分）*/
export interface StaffDay {
  gain: number;
  plays: number;
  correct: number;
  total: number;
}

export interface StaffSubject {
  /** その日の終わりのスコア */
  score: number;
  /** いまのマスター度（%）。過去の日でもいまの値。古い Proxy には無い */
  mastery?: number;
  day: StaffDay;
  prev: StaffDay;
  /** 今年度の累計（いまの時点）*/
  season: { plays: number; correct: number; total: number };
  /** 分野ごと。season = その分野の今年度の累計 */
  fields: Record<string, { score: number; mastery?: number; day: StaffDay; prev: StaffDay; season: StaffSubject['season'] }>;
}

export interface StaffStudent {
  key: string;
  grade: string;
  nickname: string;
  subjects: string[];
  lastAt: number | null;
  /** 科目キー（ABYSS は 'chemistry@back'）→ 集計。記録が無い科目は無い */
  subj: Record<string, StaffSubject>;
}

export interface StaffOverview {
  date: string;
  prevDate: string;
  today: string;
  minDate: string;
  students: StaffStudent[];
  names: { url: string; exp: number; sig: string } | null;
}

export const fetchStaffOverview = (date?: string) =>
  get<StaffOverview>('/tree/staff/overview' + (date ? '?date=' + encodeURIComponent(date) : ''));

/* ── 先生用 問題の確認（2026-10-20）──────────────────────── */

/** 先生用の正解。ROUTE = 欄ごとのマーク（'3' = ③。alts = 別の正しい組）・ABYSS = 欄ごと */
export type StaffSolution =
  | { kind: 'choice'; group: 'unordered' | null; boxes: { n: number; correct: string; min: number; labels?: string[] }[]; alts: string[][] }
  | {
      kind: 'parts';
      unordered: boolean;
      unorderedGroups?: number[][];
      parts: (
        | { kind: 'choice'; label: string | null; correct: string | string[] }
        | { kind: 'term'; label: string | null; accept: string[] }
        | { kind: 'numeric'; label: string | null; value: number; sig: number | null; unit: string | null; fixedExp?: number }
      )[];
    };

export interface StaffQuestion extends PlayQuestion {
  solution: StaffSolution;
  /** セットに入れた小問の元の種別・分野 */
  origType: QType | null;
  origField: string | null;
  standalone: boolean;
  /** 出る場所（分野 × 種別。分野へのコピー・alsoSolo も含む）*/
  places: { field: string; type: QType }[];
}

export interface StaffQuestions {
  subject: string;
  stage: TreeStage;
  version: number;
  exam: string;
  questions: StaffQuestion[];
  sets: Record<string, { id: string; field: string; lead: string | null; members: string[]; timeLimitSec: number | null }>;
}

export const fetchStaffQuestions = (subject: string, stage: TreeStage, exam: string) =>
  get<StaffQuestions>(`/tree/staff/questions?subject=${encodeURIComponent(subject)}${stageQ(stage)}&exam=${encodeURIComponent(exam)}`);

let namesMemo: { at: number; names: Record<string, string> } | null = null;
const NAMES_MEMO_MS = 10 * 60_000;

/** 本名 { key: 氏名 } を GAS から直接取る（Proxy を通さない）。10 分は覚えておく */
/** nameKey = SHA-256('gv-tree-name|' + userId) の先頭 16 桁（Proxy src/tree.js nameKey と同じ・先生用の画面で本名を引く）*/
export async function nameKeyOf(userId: string) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('gv-tree-name|' + userId));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}
export async function fetchStaffNames(ticket: NonNullable<StaffOverview['names']>): Promise<Record<string, string>> {
  if (namesMemo && Date.now() - namesMemo.at < NAMES_MEMO_MS) return namesMemo.names;
  const q = new URLSearchParams({ action: 'treeNames', exp: String(ticket.exp), sig: ticket.sig });
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), FETCH_TIMEOUT_MS);
  try {
    // ヘッダーを付けない単純な GET（GAS はプリフライトに答えない）
    const res = await fetch(ticket.url + '?' + q.toString(), { credentials: 'omit', signal: ac.signal });
    const data = (await res.json().catch(() => null)) as { names?: Record<string, string>; error?: string } | null;
    if (!res.ok || !data || data.error || !data.names) throw new TreeApiError(data?.error || `HTTP ${res.status}`, res.status);
    namesMemo = { at: Date.now(), names: data.names };
    return data.names;
  } finally {
    clearTimeout(timer);
  }
}

/* ── 季節イベント（ハロウィンチャレンジ・2026-10-20・vault 実装手順_季節イベント.md「先生の回答 3」）──────────────
 * 期間 10/22 0:00〜10/30 5:00（JST）。参加条件 = その科目の分野ノードを半分以上開放。科目ごとに全員共通の 70 題。
 * マスター度 = イベントの挑戦の解答だけ（2 回続けて正解で定着）。100% で錨（アイコン・アカウントに 1 つ）と EVENT トロフィー（科目ごと）。
 * 100% の後に 1 回だけテスト（20 問・90% で合格・2026-10-21 先生: 80% → 90%）→ イベント限定チケット（10/31 のみ使用可能）。
 * パスは /tree/season-event（/tree/events は演出のイベント）。古い Proxy・D1 0016 の前は event: null（ノードを出さない） */

export type SeasonEventPhase = 'soon' | 'open' | 'closed';

export interface SeasonEventInfo {
  id: string;
  kind: string;
  /** 遊び方（2026-10-25）: 'challenge' = 70 題（ハロウィン）/ 'bottle' = Message in a Bottle。古い Proxy は無し（= challenge）*/
  mode?: 'challenge' | 'bottle' | 'xmas' | 'newyear';
  name: string;
  startAt: number;
  endAt: number;
  ticketFrom: number | null;
  ticketUntil: number | null;
  phase: SeasonEventPhase;
  daysLeft: number;
  /** Proxy の時刻（先生の ?evnow のときはその時刻）*/
  now: number;
}

/** 70 題の状態。cells = 0 未着手 / 1 要復習 / 2 正解済み / 3 定着（70 個・全員共通の並び）*/
export interface SeasonEventProgress {
  total: number;
  /** 0〜1（表示は切り捨て）*/
  mastery: number;
  settled: number;
  correct: number;
  review: number;
  untouched: number;
  cells: number[];
}

export interface SeasonEventTest {
  status: 'locked' | 'ready' | 'started' | 'done';
  size: number;
  passAt: number;
  correct?: number;
  total?: number;
  pass?: boolean;
}

export interface SeasonEventState {
  event: SeasonEventInfo | null;
  /** 参加条件（その科目の分野ノードを半分以上開放）。予告の間は null */
  eligible?: { met: boolean; open: number; need: number; of: number } | null;
  progress?: SeasonEventProgress | null;
  cleared?: boolean;
  clearedAt?: number | null;
  /** trophyName = その科目の EVENT トロフィーの名前（科目ごと・2026-10-21。古い Proxy には無い）*/
  rewards?: { icon: boolean; trophy: boolean; trophyName?: string | null; ticket: { id: string; usedAt: number | null } | null } | null;
  test?: SeasonEventTest | null;
  staff?: boolean;
  /** Message in a Bottle のノードの札（mode = 'bottle' で開催中のとき）*/
  bottle?: BottleNode | null;
  /** クリスマスのノード（mode = 'xmas' で開催中のとき・?c=6）: 科目ごとの今日の残り回数（赤い「!」）*/
  /** goldPass = 金のおすそわけで選んだ科目（解き始めるまで・ノードに金のしるし・12-12 追加）*/
  xmas?: { todayLeft: Record<string, number>; goldPass?: string | null } | null;
  /** お正月のノード（mode = 'newyear'・?c=9）。practice = 先生用の練習の盤面 */
  newyear?: ({ practice: boolean } & Partial<NyHome>) | null;
}

/** 提出（/tree/session/submit）の event */
export interface SeasonEventSubmit {
  id: string;
  kind: string;
  name: string;
  endAt: number;
  daysLeft: number;
  before: SeasonEventProgress;
  after: SeasonEventProgress;
  settledGain: number;
  cleared: boolean;
  clearedNow: boolean;
  firstIcon?: boolean;
  /** イベントの記録を付けたか（期間の後の提出・100% の後の復習は false）*/
  recorded: boolean;
  rewards: ('icon' | 'trophy')[];
}

export interface SeasonEventSession extends TreeSession {
  event: { id: string; kind: string; review?: boolean };
}

export interface SeasonEventTestSession extends TreeSession {
  eventTest: true;
  resumed: boolean;
  /** 途中で画面を離れて終了（ArenaSession.ended と同じ）*/
  ended?: boolean;
  event: { id: string; kind: string };
  passAt: number;
}

export interface SeasonEventTestResult {
  sessionId: string;
  eventTest: true;
  results: { qid: string; type: QType; correct: boolean; value: PartValue[]; timeMs: number; bonus: number; gain: number }[];
  summary: { correct: number; total: number; rate: number; pass: boolean; passAt: number; elapsedMs: number };
  event: { id: string; kind: string; name: string };
  /** /test/submit が返すのは eventTicketPub の形だけ（sig・grade・nickname は無い → チケット画面には /tree/tickets で取り直したものを渡す・2026-10-22 デバッグで型を合わせた）*/
  ticket:
    | (Pick<TreeTicket, 'id' | 'subject' | 'eventId' | 'eventKind' | 'eventName' | 'testRate' | 'issuedAt' | 'usableFrom' | 'usableUntil'> & {
        kind: 'event';
        usedAt: number | null;
      })
    | null;
}

/** いまのイベント（その科目）。古い Proxy（404）・D1 0016 の前（503）は event: null */
export async function fetchSeasonEvent(subject: string): Promise<SeasonEventState> {
  try {
    return await get<SeasonEventState>(`/tree/season-event?subject=${encodeURIComponent(subject)}&${C2}${evQ()}`);
  } catch (e) {
    if (e instanceof TreeApiError && (e.status === 404 || e.status === 503)) return { event: null };
    throw e;
  }
}
export const startSeasonEventSession = (subject: string, eventId: string) =>
  post<SeasonEventSession>(`/tree/season-event/session/start?${C2}${evQ()}`, { subject, eventId });
export const startSeasonEventTest = (subject: string, eventId: string) =>
  post<SeasonEventTestSession>(`/tree/season-event/test/start?${C2}${evQ()}`, { subject, eventId });
/**
 * テストの提出で、始めた後に先生が外した問題があったときの応答（2026-10-23）。採点はまだ。
 * 代わりの問題（units・questions）を続けて解き、全部の答えでもう一度提出する。画面を離れた提出（ended）には返らない
 */
export interface SeasonEventTestMore {
  sessionId: string;
  eventTest: true;
  more: true;
  units: PlayUnit[];
  questions: Record<string, PlayQuestion>;
  passAt: number;
}

export const submitSeasonEventTest = (sessionId: string, answers: { qid: string; value: PartValue[]; timeMs: number }[], opts: EndedSubmit = {}) =>
  postEnded<SeasonEventTestResult | SeasonEventTestMore>(`/tree/season-event/test/submit?${C2}${evQ()}`, { sessionId, answers }, opts);

/**
 * 1 回だけの挑戦（アリーナ・イベントのテスト・ボトル・招待状）の 1 問目が画面に出た（2026-10-28 不具合: 開始の応答が CPU 上限で落ち、
 * 押し直したら問題を一度も見ないまま「画面を離れた」で 0 点になった）。Proxy はこの印があるときだけ、開き直しを終了扱いにする。
 * 何度送っても同じ。届かなくても出題は続ける（失敗は投げない）
 */
export const markPlayShown = (sessionId: string) =>
  withRetry(() => post<{ ok: true }>(`/tree/play/shown?${C2}`, { sessionId }), { retries: 2, shouldRetry: retryable }).catch(() => null);

/* ── 先生用 イベントの生徒の状況（2026-10-21）: 達成率・挑戦回数・テストの点数。生徒は key（本名は GAS treeNames から）── */

export interface SeasonEventStaffRow {
  key: string;
  grade: string;
  nickname: string;
  /** 達成率 = EVENT MASTER（%・切り捨て。100% の後は 100）*/
  mastery: number;
  settled: number;
  total: number;
  /** イベントの挑戦（5 問）の提出の回数・解いた問題数・正解数 */
  plays: number;
  answered: number;
  answeredCorrect: number;
  lastAt: number | null;
  clearedAt: number | null;
  test: { status: 'started'; startedAt: number } | { status: 'done'; correct: number; total: number; pass: boolean; submittedAt: number } | null;
  ticket: { usedAt: number | null } | null;
}

export interface SeasonEventStaff {
  event: SeasonEventInfo | null;
  mode?: undefined;
  subject?: string;
  size?: number;
  testSize?: number;
  passAt?: number;
  passRate?: number;
  students?: SeasonEventStaffRow[];
  names?: StaffOverview['names'];
}

/**
 * 先生用 Message in a Bottle の生徒の状況（2026-10-30 先生「11/1 からイベントの状況をボトルのものに」）。
 * Proxy は 11/1 0:00 から mode 'bottle' を返す（科目に関係なく 1 人 1 行）
 */
export interface BottleStaffRow {
  key: string;
  grade: string;
  nickname: string;
  /** 流して届いた数（戻ってきたボトルは数えない）*/
  sent: number;
  /** 届いた数・そのうち解いた数・正解の数 */
  received: number;
  answered: number;
  correct: number;
  points: number;
  /** クリアのポイント（化学・生物の生徒は 100・基礎科目だけは 50）*/
  clearAt: number;
  clearedAt: number | null;
  /** none = 招待状なし（基礎科目だけ）/ locked = 50 pt 前 / ready = 届いた・未開封 / opened = 開いた・未回答 / correct / wrong */
  invite: { status: 'none' | 'locked' | 'ready' | 'opened' | 'correct' | 'wrong'; subject: string | null };
  lastAt: number | null;
}

export interface BottleEventStaff {
  event: SeasonEventInfo | null;
  mode: 'bottle';
  daily: number;
  inviteAt: number;
  clearAt: number;
  basicClearAt: number;
  students: BottleStaffRow[];
  names?: StaffOverview['names'];
}

export const fetchSeasonEventStaff = (subject: string) =>
  get<SeasonEventStaff | BottleEventStaff>(`/tree/season-event/staff?subject=${encodeURIComponent(subject)}${evQ()}`);

/** 着せ替え（錨のアイコンだけ・フレームは作らない）。kinds = 着せ替えの並び（いつもの + この順）*/
export interface TreeCosmetics {
  kinds: string[];
  icons: { item: string; eventId: string; awardedAt: number }[];
  selected: string | null;
}
export const fetchCosmetics = () => get<TreeCosmetics>('/tree/cosmetics');
export const saveIconSkin = (icon: string | null) => post<{ selected: string | null }>('/tree/cosmetics', { icon });

const imageCache = new Map<string, Promise<string>>();
/**
 * 覚えておく画像の数（古い順に捨てる）。捨てた blob URL は 10 分後に解放する（いま画面に出ている画像・画面が覚えている URL を壊さないように）
 * （2026-10-23 不具合調査 △22: 前は解放せず、長く解き続けると端末のメモリが増え続けた）
 */
const IMAGE_CACHE_MAX = 240;
const IMAGE_REVOKE_DELAY_MS = 10 * 60_000;

/** 認証付き画像 → blob URL（同じパスは 1 回だけ取る。失敗したら次回取り直す）*/
export function treeImage(path: string): Promise<string> {
  let p = imageCache.get(path);
  if (p) {
    imageCache.delete(path); // 使った順に並べ直す（LRU）
    imageCache.set(path, p);
    return p;
  }
  const job = withRetry(async () => {
    const blob = await rawFetch(path, {}, true, async (res) => {
      if (!res.ok) throw new TreeApiError(`HTTP ${res.status}`, res.status);
      return res.blob();
    });
    return URL.createObjectURL(blob);
  }, { retries: 2, shouldRetry: retryable });
  p = job;
  job.catch(() => {
    if (imageCache.get(path) === job) imageCache.delete(path);
  });
  imageCache.set(path, job);
  while (imageCache.size > IMAGE_CACHE_MAX) {
    const [k, old] = imageCache.entries().next().value as [string, Promise<string>];
    imageCache.delete(k);
    old.then((u) => window.setTimeout(() => URL.revokeObjectURL(u), IMAGE_REVOKE_DELAY_MS), () => {});
  }
  return p;
}

export const CIRCLED = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
export const circled = (v: string | number) => CIRCLED[Number(v)] ?? String(v);
export { choiceText, circledChoice } from './choiceLabel';

/** 学年の表示（D1 は 'H3' '既卒' など）*/
export const gradeLabel = (g: string) => {
  const m = /^([HJ])([1-3])$/i.exec(g || '');
  return m ? (m[1]!.toUpperCase() === 'H' ? '高' : '中') + m[2] : g || '';
};

/** '2025_河合_共通テストK-パック_化学' → '2025 河合 共通テストK-パック 化学' */
export const examLabel = (exam: string) => exam.replace(/_/g, ' ');

/* ── Message in a Bottle（2026-11-01 0:00〜12-04 5:00・vault 実装手順_ボトルメール.md・Proxy src/bottles.js）──────────────
 * 1 日 2 通、自分が解いた問題の ID を入れてボトルを流す（+1 pt）。届いたボトルに正解すると +2 pt。ポイントは科目をまたいで合計。
 * 50 pt で ???（ABYSS からの招待状・化学か生物の人に 1 通）・100 pt で EVENT トロフィー（基礎科目だけの人は 50 pt が上限でトロフィー）。解答は普段の記録に入らない */

/** 招待状の欠片: 条件の文 len 字のうち、自分の位置の文字（cells）だけ */
export interface BottleFragment {
  len: number;
  k: number;
  cells: { i: number; ch: string }[];
}

/** ツリーのノードの札（/tree/season-event の bottle）*/
export interface BottleNode {
  points: number;
  /** 未回答のボトルの数 */
  unread: number;
  /** 50 pt 以上・招待状をまだ開いていない（化学か生物の人だけ）*/
  mystery: boolean;
  cleared: boolean;
  /** ??? のポイント。基礎科目だけの生徒は null（招待状が無い）*/
  inviteAt: number | null;
  /** クリア（EVENT トロフィー）＝上限のポイント。化学・生物の生徒は 100・基礎科目だけの生徒は 50 */
  clearAt: number;
}

/** ツリーを開いたときの通知（/tree/events の bottle）。newKey・mysteryKey は見たら /tree/events/seen へ */
export interface BottleNotice {
  eventId: string;
  unread: number;
  /** 未読のボトルの科目 */
  subjects?: string[];
  newKey: string | null;
  mystery: boolean;
  mysteryKey: string;
}

export interface BottleInboxItem {
  id: string;
  subject: string;
  stage: TreeStage;
  qtype: QType;
  /** 宛先を指定して流したボトルだけ差出人のニックネーム。ランダムは null（「だれかから」）*/
  from: string | null;
  sentAt: number;
  state: 'new' | 'started' | 'answered';
  correct: boolean | null;
  unread: boolean;
  /** 流した人のひとこと（空欄なら null →「この問題、解ける？」）*/
  note?: string | null;
}

/** イベント画面（GET /tree/bottle）*/
export interface BottleState {
  event: (Omit<SeasonEventInfo, 'ticketFrom' | 'ticketUntil'> & { mode: 'bottle' }) | null;
  staff?: boolean;
  points: number;
  sent: number;
  solved: number;
  daily: number;
  todayLeft: number;
  /** 基礎科目だけの生徒は null（招待状なし・上限 50 pt）*/
  inviteAt: number | null;
  clearAt: number;
  cleared: boolean;
  inbox: BottleInboxItem[];
  mystery: boolean;
  invite: { state: 'opened' | 'correct' | 'wrong'; subject: string | null } | null;
  /** 招待状が届く科目（化学・生物のうち選んでいるもの）*/
  inviteSubjects: string[];
  fragment: BottleFragment | null;
}

/** 流す前の確認（GET /tree/bottle/preview）*/
export interface BottlePreview {
  qid: string;
  subject: string;
  stage: TreeStage;
  type: QType;
  field: string;
  fieldName: string;
  exam: string;
  n: string | null;
  label: string | null;
  img: string | null;
  /** 自分が一度でも解いたか（解いていない問題は流せない・先生はいつも true＝2026-11-04）*/
  solved: boolean;
  /** このイベントで流したことがある（同じ問題は 1 回だけ）*/
  sent: boolean;
  /** セットの小問なら一緒に届く前半の設問（2026-11-02 先生「後半だけでは解けない」）。先頭の小問・セットでなければ []。古い Proxy は無し */
  setBefore?: { qid: string; label: string | null; n: string | null }[];
}

export interface BottlePoints {
  before: number;
  after: number;
}

/** 流した結果（returned = その科目に相手がいなかった・ポイントも今日の数も減らない）*/
export interface BottleSendResult {
  ok: boolean;
  returned: boolean;
  bottleId?: string;
  subject: string;
  stage?: TreeStage;
  /** 宛先を指定したとき、その人のニックネーム */
  to?: string | null;
  points?: BottlePoints;
  todayLeft?: number;
  cleared?: boolean;
  trophies?: TrophyGet[];
  /** 今回で 50 pt に届いた（??? が出る）*/
  mysteryNow?: boolean;
  inviteAt?: number | null;
  clearAt?: number;
}

/** 届いたボトルの出題（TreeSession の形 + bottleId）。ended = 開いて 15 秒より後に開き直した（決定済みの解答だけで提出）*/
export interface BottleSession extends TreeSession {
  bottleId: string;
  /** 流された設問の ID（セットの小問なら前半も units に入るので、その中のどれか）。古い Proxy は無し */
  qid?: string;
  ended?: boolean;
  from: string | null;
  event: { id: string; kind: string; mode: 'bottle' };
}

export interface BottleResult {
  bottleId: string;
  /** 流された設問の ID。古い Proxy は無し */
  qid?: string;
  /** セットなら前半も含めて全部正解のときだけ true（2026-11-03 先生・招待状と同じ）*/
  correct: boolean;
  /** 採点（セットの小問なら前半の設問も入る）*/
  results: { qid: string; type: QType; correct: boolean; value: PartValue[]; timeMs: number; bonus: number; gain: number }[];
  points: BottlePoints;
  gained: number;
  cleared: boolean;
  trophies: TrophyGet[];
  mysteryNow?: boolean;
  inviteAt?: number | null;
  clearAt?: number;
  stored?: boolean;
}

/** 招待状の出題（ABYSS の 1 問）*/
export interface InviteSession extends TreeSession {
  invite: true;
  /** 選ばれた計算 / 考察の小問の ID。セットの小問ならセット全部が units に入り、全部正解で正解（2026-11-03 先生）。古い Proxy は無し */
  qid?: string;
  ended?: boolean;
  event: { id: string; kind: string; mode: 'bottle' };
}

export interface InviteResult {
  invite?: true;
  qid?: string;
  /** セットなら全部正解のときだけ true */
  correct: boolean;
  results: { qid: string; type: QType; correct: boolean; value: PartValue[]; timeMs: number; bonus: number; gain: number }[];
  fragment: BottleFragment | null;
  stored?: boolean;
}

/** イベント画面。古い Proxy（404）・D1 0020 の前（503）は event: null */
export async function fetchBottle(): Promise<BottleState | { event: null }> {
  try {
    return await get<BottleState | { event: null }>(`/tree/bottle?${C2}${evQ()}`);
  } catch (e) {
    if (e instanceof TreeApiError && (e.status === 404 || e.status === 503)) return { event: null };
    throw e;
  }
}
export const fetchBottlePreview = (qid: string) => call<BottlePreview>(`/tree/bottle/preview?qid=${encodeURIComponent(qid)}${evQ()}`);
/** 先生だけ: ランダムの問題 ID（ROUTE の計算 / 考察からまだ流していない問題・2026-11-04 先生）。生徒は 403 STAFF_ONLY・無ければ 404 NO_QUESTIONS */
export const fetchBottleRandom = () => call<{ qid: string; subject: string }>(`/tree/bottle/random?${C2}${evQ()}`);
export const sendBottle = (qid: string, to: string, note = '') => post<BottleSendResult>(`/tree/bottle/send?${C2}${evQ()}`, { qid, ...(to ? { to } : {}), ...(note ? { note } : {}) });
export const openBottle = (bottleId: string) => post<BottleSession>(`/tree/bottle/open?${C2}${evQ()}`, { bottleId });
export const submitBottle = (bottleId: string, answers: { qid: string; value: PartValue[]; timeMs: number }[], opts: EndedSubmit = {}) =>
  postEnded<BottleResult>(`/tree/bottle/submit?${C2}${evQ()}`, { bottleId, answers }, opts);
export const openInvite = () => post<InviteSession>(`/tree/bottle/invite/open?${C2}${evQ()}`, {});
export const submitInvite = (answers: { qid: string; value: PartValue[]; timeMs: number }[], opts: EndedSubmit = {}) =>
  postEnded<InviteResult>(`/tree/bottle/invite/submit?${C2}${evQ()}`, { answers }, opts);

/* ── AI塩谷β（Proxy src/ai.js・vault 実装手順_AI塩谷）──────────────────── */

export type AiKind = 'feedback' | 'self_check' | 'need_own_idea' | 'first_step';
export interface AiReply {
  wrong: { quote: string; why: string }[];
  read: { quote: string; how: string }[];
  next: string;
}
export interface AiItem {
  id: string;
  subject: string;
  qid: string | null;
  /** 「問 14」・写真なら「写真の問題」*/
  label: string;
  exam: string | null;
  text: string;
  problemImg: boolean;
  thoughtImg: boolean;
  /** draft（先生の確認中）も pending で届く */
  status: 'pending' | 'answered' | 'dropped' | 'expired';
  kind: AiKind | null;
  reply: AiReply | null;
  photoNote: string | null;
  createdAt: number;
  answeredAt: number | null;
  read: boolean;
  /** 自分が付けた評価（送った返事だけ付けられる）*/
  myRating: AiRating | null;
  myReason: string | null;
}
export type AiRating = '◎' | '○' | '△' | '×';
export interface AiList {
  items: AiItem[];
  unread: number | null;
  /** 今日あと何回（先生は null）*/
  remaining: number | null;
}
export interface AiAskResult {
  id: string;
  status: 'pending' | 'rejected';
  reason?: 'answer_request' | 'no_own_idea';
  message?: string;
  hint?: string;
  remaining?: number | null;
}
export interface AiQuestionPreview {
  qid: string;
  subject: string;
  label: string;
  exam: string;
  img: { lead: string | null; body: string | null };
}

/** 質問を送る（写真は JPEG の Blob・multipart。送り直すと 2 回数えるのでリトライしない）*/
export function askAi(input: { cid?: string; subject: string; qid?: string; text?: string; problemImg?: Blob | null; thoughtImg?: Blob | null }): Promise<AiAskResult> {
  const fd = new FormData();
  fd.append('subject', input.subject);
  if (input.cid) fd.append('cid', input.cid);
  if (input.qid) fd.append('qid', input.qid);
  if (input.text) fd.append('text', input.text);
  if (input.problemImg) fd.append('problemImg', input.problemImg, 'problem.jpg');
  if (input.thoughtImg) fd.append('thoughtImg', input.thoughtImg, 'thought.jpg');
  return call<AiAskResult>('/tree/ai/ask', { method: 'POST', body: fd });
}
export const fetchAiQuestion = (subject: string, qid: string) =>
  call<AiQuestionPreview>(`/tree/ai/q?subject=${encodeURIComponent(subject)}&qid=${encodeURIComponent(qid)}`);
/** 自分の直近 20 件。read = 開いた件（既読にする・20 件の外でも返る）*/
export const fetchAiList = (read?: string | null) => get<AiList>(`/tree/ai/list${read ? `?read=${encodeURIComponent(read)}` : ''}`);
/** 返事の評価（付け直しは上書き・理由は 200 字まで）*/
export const rateAi = (id: string, rating: AiRating, reason: string) =>
  call<{ ok: boolean; rating: AiRating; reason: string | null }>('/tree/ai/rate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, rating, reason }) });
/** 自分の写真（共用の画像キャッシュに入れない。呼んだ側が object URL を作って解放する）*/
export async function fetchAiPhoto(id: string, p: 'p' | 't'): Promise<Blob> {
  const res = await rawFetch(`/tree/ai/img/${id}/${p}`);
  if (!res.ok) throw new TreeApiError(`HTTP ${res.status}`, res.status);
  return res.blob();
}

/* ── クリスマス「LET THERE BE LIGHT」（2026-12-05 0:00〜12-24 0:00・vault 実装手順_クリスマス §14・Proxy src/xmas.js が正本）──────────
 * 共テ模試（40 分・1 回だけ）→ 80% 以上でオーナメント（95% 以上で金）を塾全体の 1 本のツリーに飾る。謎 1〜3・最後の扉・ボス・
 * シークレットサンタ・友達を誘う・ライブ（12/23 23:00〜）・点灯式（12/24）・抽選（12/25 5:00）。答え（鍵のことば・合言葉）はクライアントに来ない */
export type XmasSubject = 'chemistry' | 'biology' | 'chemistry-basic' | 'biology-basic' | 'earth-basic';
/** 箱の順（錠前・合言葉の LIGHT はこの順に読む）*/
export const XMAS_SUBJECTS: XmasSubject[] = ['chemistry', 'biology', 'chemistry-basic', 'biology-basic', 'earth-basic'];
export type XmasPhase = 'soon' | 'open' | 'closed';
export interface XmasEventInfo {
  id: string;
  kind: 'xmas';
  mode: 'xmas';
  name: string;
  startAt: number;
  endAt: number;
  showUntil: number;
  ticketFrom: number | null;
  ticketUntil: number | null;
  phase: XmasPhase;
  now: number;
}
/** 先生が直せる線（S01）と時刻（答えは入らない）*/
export interface XmasConfig {
  full: number;
  orn: number;
  gold: number;
  small: number;
  lockNeed: Record<string, number>;
  lockCap: Record<string, number>;
  milestones: number[];
  giftRate: number;
  rareRate: number;
  liveFrom: number;
  liveUntil: number;
  notes: string[];
  daily: number;
  limitMs: number;
  tries: number;
}
export type XmasLockState = 'locked' | 'unlock' | 'open';
export interface XmasLock {
  subject: XmasSubject;
  golds: number;
  need: number;
  state: XmasLockState;
  /** 開いた錠前の鍵穴に残る 1 文字 */
  letter: string | null;
}
export interface XmasWho {
  grade: string;
  nickname: string;
}
export interface XmasTicketInfo {
  id: string;
  /** 1〜9（①星 … ⑨サンタの錨）*/
  variant: number | null;
  usableFrom: number;
  usableUntil: number;
  usedAt: number | null;
}
/** 飾り 6 種（ランキングのアイコンに付ける）*/
export type XmasGiftItem = 'holly' | 'snow' | 'bell' | 'santa_hat' | 'coral' | 'star_wreath';
export interface XmasState {
  event: XmasEventInfo | null;
  config?: XmasConfig;
  subjects?: XmasSubject[];
  staff?: boolean;
  /** 以下は予告（soon）のときは無い */
  tree?: { lights: number; count: number; golds: number; tree: string; smalls: string; threads: string; /** 末尾のこの本数が 24 時間以内の糸（無い＝前の Proxy → 全部見せる）*/ threadsNew?: number; tickets: number; star: boolean; fullAt: number | null };
  locks?: XmasLock[];
  box?: { open: boolean; hint: string | null };
  bells?: { rung: boolean; letters: string | null };
  door?: { visible: boolean; opened: boolean; triesLeft: number; firstOpened: boolean };
  boss?: { can: boolean; state: 'started' | 'correct' | 'wrong' | string | null; cleared: boolean; clearedBy: XmasWho | null };
  me?: {
    color: number;
    group: number;
    letter: { pos: number; of: number; char: string | null } | null;
    lights: number;
    smalls: number;
    /** 自分の灯りの通し番号（tree の何番目か・1 始まり）*/
    mine: number[];
    /** 自分の小さな光の番号（smalls の何番目か・0 始まり・12-05 から。前の分は入っていない）*/
    mineSmalls?: number[];
    tried: number;
    bests: Record<string, number>;
    firstLight: boolean;
    /** 金を取った科目の鍵のなぞかけ */
    riddles: Record<string, string>;
    lockTriesLeft: number;
    live: boolean;
    /** 誘ってくれた人（E08 WELCOME・12-04 追加・無ければ undefined）*/
    invitedBy?: XmasWho | null;
  } | null;
  /** 友達を誘う（E08 入口）: 誘った人数・つながった（挑戦した）人数（12-04 追加）*/
  invites?: { sent: number; joined: number };
  /** 「マーク演習を解く」で始まる科目（null = 今日の分は終わり）*/
  next?: XmasSubject | null;
  plays?: { subject: XmasSubject; today: number; todayLeft: number; pending: { sessionId: string; startedAt: number } | null }[];
  /** to = 自分が贈った相手（sent のとき・点灯式 E09-5「あなたが贈った相手」・12-04 追加）*/
  /** unsent = 手元に残っている箱の数・sent = 贈った相手全員（古い Proxy には無い）・to = 最初に贈った相手 */
  gift?: { state: 'unsent' | 'sent' | 'expired'; unsent?: number; sent?: (XmasWho & { key: string })[]; to?: XmasWho | null } | null;
  received?: { id: string; note: number | null; opened: boolean; item: XmasGiftItem | null; sentAt: number }[];
  /** 金のおすそわけ（ボード G01/G02・12-12 追加・開催中の生徒だけ）: golds = 送るのに使える金・recv = 届いてまだ使っていない 1 つ（started = 選んだ科目を解き始めた）*/
  goldGift?: { golds: number; cost: number; line: number; recv: { id: string; from: XmasWho; subject: XmasSubject | null; started: boolean } | null } | null;
  /** seen = ライブを見た人数（ライブが終わってから・12-04 追加）*/
  live?: { from: number; until: number; now: boolean; here: boolean; seen?: number };
  ceremony?: boolean;
  /** フィードバック（Y01・12-18 追加）: 点灯式のあと・送るまで true（古い Proxy は無い）*/
  feedback?: boolean;
  /** 点灯式（E06）: 開催日ごとに飾られた灯りの数（[0] = 開始日・12/24 と終わった後だけ・12-04 追加）*/
  days?: number[];
  /** ふりかえり「みんなで」（E07）: 塾全体の数字（12/24 と終わった後だけ・12-04 追加）。rateFirst/Last = 初日と最終日の正答率 % */
  stats?: { questions: number; plays: number; minutes: number; rares: number; rateFirst: number | null; rateLast: number | null; gifts: number };
  reveal?: { id: string; from: XmasWho | null }[];
  lottery?: { done: false } | { done: true; winners: number; won: XmasTicketInfo | null };
  /** まだ開いていない AI レポートのうち新しい回（ふりかえりのボタンの NEW・F05・12-05 追加・古い Proxy は無い）*/
  reportNew?: { period: number; label: string } | null;
}
export interface XmasSession extends TreeSession {
  resumed: boolean;
  ended: boolean;
  xmas: { setNo: number; limitMs: number; endsAt: number; saved: number; now?: number };
}
export type XmasJudgeKind = 'gold' | 'orn' | 'small' | 'none';
export interface XmasResult {
  sessionId: string;
  xmas: true;
  results: (Omit<AnswerResult, 'set' | 'firstCorrect' | 'bonusUp'> & { type: string; field: string })[];
  /** score / max = 得点と満点（1 回分 100 点・12-04 判定は得点）。古い組は正解数・問題数 */
  summary: { correct: number; total: number; score?: number; max?: number; rate: number; elapsedMs: number };
  judge: { kind: XmasJudgeKind; oops: boolean; rate: number; recorded: boolean };
  /** 飾った灯り（seq = 飾った順・1 始まり / bubble = 400 個を超えた分＝光の泡）・小さな光は kind 'small' */
  /** small = 小さな光の番号（smalls の何番目か・12-05 から）*/
  light: { seq?: number; small?: number; kind: 'orn' | 'gold' | 'small'; first?: boolean; rare?: 's' | 'j' | 'c' | null; bubble?: boolean; color: number } | null;
  best: { before: number; after: number } | null;
  riddle: { subject: string; text: string } | null;
  gift: boolean;
  /** before = 飾る前の塾の数（E04「137 → 138」・12-04 追加）*/
  tree: { count: number; tickets: number; star: boolean; before?: number } | null;
  /** 自分の小さな光の数（増えた後・E13「小さな光（あなた）2→3」・12-04 追加）*/
  smalls?: number;
  trophies: TrophyGet[];
  level50?: Level50Got | null;
}
/** 左上のトーストにする出来事（GET /tree/events の xmas）*/
export type XmasNoticeItem =
  | { key: string; type: 'milestone'; n: number; count: number; full: number }
  | { key: string; type: 'bells' | 'box' | 'door' | 'full' | 'tower'; /** full: 満点の個数（12-05 追加・古い Proxy は無い）*/ full?: number }
  /** seen = 見た人数（12-04 追加）*/
  | { key: string; type: 'live_missed'; seen?: number }
  /** ライブのミニチケット（ライブ中に解いていて画面を見なかった子・?c=8）*/
  | { key: string; type: 'mini' }
  /** 光の糸（A06-8）: who = 相手・side = 自分が誘った側か誘われた側か（12-04 追加・古い Proxy は無い）*/
  | { key: string; type: 'thread'; who?: XmasWho | null; side?: 'inviter' | 'invited' }
  | { key: string; type: 'boss'; by: XmasWho | null }
  | { key: string; type: 'lottery'; winners: number; won: XmasTicketInfo | null }
  | { key: string; type: 'gift'; id: string }
  /** 金のおすそわけが届いた（12-12 追加）*/
  | { key: string; type: 'ggift'; id: string; from: XmasWho | null }
  /** 5 日ごとの AI レポートが届いた（F01 の REPORT・12-05 追加）*/
  | { key: string; type: 'report'; period: number; label: string };
/** お正月の左上のトーストにする出来事（GET /tree/events の ny・Proxy src/newyear_notice.js）。team = 自分のチーム */
export type NyNoticeTeam = { slot: number; name: string };
export type NyNoticeItem =
  | { key: string; type: 'entry'; until: number; /** 締め切りの日の LAST CALL */ last?: boolean }
  | { key: string; type: 'team'; how: 'assigned'; team: NyNoticeTeam; size: number; lv: number | null }
  | { key: string; type: 'team'; how: 'added'; team: NyNoticeTeam; lead: string }
  | { key: string; type: 'draft' | 'start'; team: NyNoticeTeam; until: number }
  /** also = DAY と一緒に既読にするキー（朝の集計より前に奪われた分）*/
  | { key: string; type: 'day'; day: number; team: NyNoticeTeam; rank: number; count: number; plus: number; minus: number; also?: string[] }
  | { key: string; type: 'duel'; foe: { name: string; team: string }; lost: boolean; took: number }
  /** one = 1 マスだけのとき（取った子・守りの点 ×10 で表示）*/
  | { key: string; type: 'taken'; team: NyNoticeTeam; n: number; by: { slot: number; team: string; n: number }[]; one?: { team: string; slot: number; name: string; before: number | null; after: number | null } }
  | { key: string; type: 'boss6' }
  | { key: string; type: 'bossdown'; boss: number; took: boolean; by: string; me: boolean }
  | { key: string; type: 'supply'; items: string[]; held: number }
  | { key: string; type: 'captured'; items: string[] }
  /** 元日の初日の出（1/1 0:00 のあと最初に開いたとき・札でなく R05 の場面で出す）*/
  | { key: string; type: 'sunrise' }
  /** 終わり（1/5 5:00 のあと・束 J3）: rank = 自分のチームの順位・winner = 優勝チーム・mvp = 自分の MVP スコア・days = 参加した日 */
  | { key: string; type: 'result'; team: NyNoticeTeam; rank: number; count: number; winner: NyNoticeTeam & { count: number }; mvp: number; days: number }
  | { key: string; type: 'victory'; team: NyNoticeTeam }
  /** お年玉（優勝チームで 6 日以上）・ミニ（11 日すべて・優勝チーム以外）。from〜until = 使える時刻 */
  | { key: string; type: 'ticket'; from: number; until: number }
  | { key: string; type: 'mini'; days: number; from: number; until: number };
export interface NyNotices {
  items: NyNoticeItem[];
}
export interface XmasNotices {
  items: XmasNoticeItem[];
}
export interface XmasRecap {
  plays: { subject: XmasSubject; setNo: number; at: number; correct: number; total: number; score?: number; max?: number; judge: XmasJudgeKind }[];
  /** 苦手（E07）: 12-04 から科目ごとに 5 つまで（それまでは全体で 5 つ）*/
  weak: { subject: XmasSubject; field: string; name: string; correct: number; total: number }[];
  types: Record<string, { correct: number; total: number }>;
  /** 科目ごとの種類（E07 のタブ・12-04 追加）*/
  typesBySubject?: Record<string, Record<string, { correct: number; total: number }>>;
  overall: { correct: number; total: number; rate: number };
  lines: { orn: number; gold: number };
  /** 5 日ごとの AI レポート（先生が送った分・新しい順・Proxy src/xreport.js・2026-12-05）。古い Proxy は無い */
  reports?: XmasReport[];
}
/** 問題の種類（F02 の札）*/
export type XmasReportType = '知識' | '計算' | '考察';
/** 正解 / 問題数 */
export interface XmasOkN {
  ok: number;
  n: number;
}
/** 分野 × 種類（時間がかかっている・さっと答えて落とした）*/
export interface XmasReportCombo extends XmasOkN {
  subject: string;
  field: string;
  type: XmasReportType;
  /** 1 問の平均（3:05）*/
  avg: string;
  note: string;
}
/** 5 日ごとの AI レポート（ボード F02 の DATA・Proxy src/xreport.js cleanReport）。数字は Mac の集計・文は AI と先生 */
export interface XmasReportBody {
  summary: string;
  subjects: {
    /** 科目の日本語名（化学）*/
    name: string;
    /** 点数の流れ（63 → 75 → 86）*/
    scores: string;
    plays: number;
    weak: (XmasOkN & { field: string; note: string })[];
    cross: (XmasOkN & { field: string; type: XmasReportType; note: string })[];
    types: (XmasOkN & { type: XmasReportType })[];
    /** 演習ごとの得点と平均（その演習を解いた生徒だけの得点率の平均を自分の満点に直した値・n 人）。date = 12/7・k = その科目の何回目（12-05 先生・古い下書きは無い）*/
    exams?: { date: string; k: number; score: number; max: number; /** null = 解いた人が 3 人未満で出さない */ avg: number | null; n: number }[];
  }[];
  time: { avg: string; fast: XmasOkN; slow: XmasOkN; heavy: XmasReportCombo[]; quick: XmasReportCombo[] };
  habits: string[];
  next: { subject: string; field: string; note: string; q: number }[];
  advice: string;
}
export interface XmasReport {
  period: number;
  label: string;
  sentAt: number;
  /** その回を開いたことがある（タブの未読の点・12-05 追加）*/
  opened?: boolean;
  report: XmasReportBody;
}
export interface XmasBossSession extends TreeSession {
  boss: true;
  /** 出した問題（先生用アカウントは提出に qid を付ける＝Proxy handleXmasBossSubmit）*/
  qid: string;
}
export interface XmasBossResult {
  correct: boolean;
  results: { qid: string; type: string; correct: boolean; value: PartValue[]; timeMs: number; bonus: number; gain: number }[];
  cleared: boolean;
  trophies?: TrophyGet[];
}

const xq = () => `?${C2}${evQ()}`;
export async function fetchXmas(): Promise<XmasState> {
  try {
    return await get<XmasState>(`/tree/xmas${xq()}&th=2`); // th=2: 光の糸の '~' の形を読める（12-05）
  } catch (e) {
    // D1 の表がまだ無い（EVENT_NOT_READY）・古い Proxy（404）→ イベントなし。ほかの 503 は読み込みエラー（再読み込みボタン・12-04 Codex）
    if (e instanceof TreeApiError && (e.status === 404 || e.code === 'EVENT_NOT_READY')) return { event: null };
    throw e;
  }
}
/** 科目は Proxy が自動で決める（{} を送る）。subject を渡すとその科目（先生の確認用）*/
// endsAt を端末の時計に直す（残り時間は endsAt − 端末の Date.now()。端末の時計がずれていても 40 分にする・now の無い古い Proxy はそのまま・12-04）
export const startXmas = (subject?: XmasSubject) =>
  post<XmasSession>(`/tree/xmas/start${xq()}`, subject ? { subject } : {}).then((s) => {
    if (s.xmas?.now) s.xmas.endsAt += Date.now() - s.xmas.now;
    return s;
  });
/** 決定済みの解答を丸ごと途中保存（送れなくても止めない）*/
export const saveXmasProgress = (sessionId: string, answers: { qid: string; value: PartValue[]; timeMs: number }[]) =>
  call<{ ok: boolean; saved?: number }>(`/tree/xmas/progress${xq()}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sessionId, answers }) });
export const submitXmas = (sessionId: string, answers: { qid: string; value: PartValue[]; timeMs: number }[], opts: EndedSubmit = {}) =>
  postEnded<XmasResult>(`/tree/xmas/submit${xq()}`, { sessionId, answers }, opts);
export const ringXmasBell = (bell: number) => post<{ ok: boolean; rung: boolean; ringer?: boolean }>(`/tree/xmas/bell${xq()}`, { bell });
export const tryXmasLock = (subject: XmasSubject, word: string) =>
  post<{ correct: boolean; triesLeft: number; lock: XmasLock | null; box: { open: boolean; hint: string | null } | null }>(`/tree/xmas/lock${xq()}`, { subject, word });
export const tryXmasDoor = (w1: string, w2: string, w3: string) =>
  post<{ correct: boolean; triesLeft: number; first: boolean; trophies?: TrophyGet[] }>(`/tree/xmas/door${xq()}`, { w1, w2, w3 });
export const startXmasBoss = () => post<XmasBossSession>(`/tree/xmas/boss/start${xq()}`, {});
export const submitXmasBoss = (answers: { qid: string; value: PartValue[]; timeMs: number }[], opts: EndedSubmit = {}, qid?: string) =>
  postEnded<XmasBossResult>(`/tree/xmas/boss/submit${xq()}`, qid ? { answers, qid } : { answers }, opts);
export const fetchXmasGiftTargets = () => get<{ targets: { key: string; grade: string; nickname: string; full?: boolean }[] }>(`/tree/xmas/gift/targets${xq()}`);
export const sendXmasGift = (to: string, note: number) => post<{ ok: boolean }>(`/tree/xmas/gift/send${xq()}`, { to, note });
export const fetchXmasGoldTargets = () => get<{ targets: { key: string; grade: string; nickname: string; full?: boolean }[] }>(`/tree/xmas/goldgift/targets${xq()}`);
/** id = 送る id（確認画面で作る・押し直しても同じ id なら金は 1 回分）*/
export const sendXmasGold = (to: string, id: string) => post<{ ok: boolean; golds: number }>(`/tree/xmas/goldgift/send${xq()}`, { to, id });
export const chooseXmasGold = (id: string, subject: XmasSubject) => post<{ ok: boolean; subject: XmasSubject }>(`/tree/xmas/goldgift/use${xq()}`, { id, subject });
export const openXmasGift = (id: string) => post<{ item: XmasGiftItem }>(`/tree/xmas/gift/open${xq()}`, { id });
export const sendXmasInvite = (to: string) => post<{ ok: boolean; sentToday: number; daily: number }>(`/tree/xmas/invite${xq()}`, { to });
export const markXmasInvited = (token: string) => post<{ ok: boolean }>(`/tree/xmas/invited${xq()}`, { token });
/** アイコンの飾り: 持っている飾り（開けた箱の中身）と付けている飾り・付ける（null = 外す）。イベントの後もずっと使える */
export const fetchXmasDeco = () => get<{ items: string[]; deco: string | null }>(`/tree/xmas/deco${xq()}`);
export const setXmasDeco = (deco: string | null) => post<{ deco: string | null }>(`/tree/xmas/deco${xq()}`, { deco });
export const fetchXmasRecap = () => get<{ recap: XmasRecap | null }>(`/tree/xmas/recap${xq()}`);
/** フィードバック（Y01）: picks = fun 面白かった・enjoy 楽しめた・bored つまらなかった（いくつでも）・text = 次回への希望（200 字まで）*/
export const sendXmasFeedback = (body: { picks: string[]; text: string }) => post<{ ok: boolean }>(`/tree/xmas/feedback${xq()}`, body);
export const markXmasSeen = (body: { ceremony?: true; reveal?: string[] }) => post<{ ok: boolean }>(`/tree/xmas/seen${xq()}`, body);
export const fetchXmasStaff = () => get<Record<string, unknown>>(`/tree/xmas/staff${xq()}`);
/** 先生用 1 人の演習ごと（GET /tree/xmas/staff/plays・Proxy handleXmasStaffPlays・2026-12-04）。ms = 提出 − 開始（途中で閉じて再開した分も入る）*/
export interface XmasStaffPlay {
  subject: string;
  setNo: number;
  startedAt: number;
  at: number;
  ms: number;
  score: number;
  max: number;
  correct: number;
  total: number;
  judge: string | null;
  fields: { field: string; name: string; correct: number; total: number }[];
}
export const fetchXmasStaffPlays = (user: string) => get<{ plays: XmasStaffPlay[] }>(`/tree/xmas/staff/plays${xq()}&user=${encodeURIComponent(user)}`);
export const swapXmasColors = (body: { a: string; b: string } | { a: string; color: number }) => post<{ ok: boolean }>(`/tree/xmas/staff/swap${xq()}`, body);
