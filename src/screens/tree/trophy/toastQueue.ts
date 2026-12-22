/**
 * トロフィー・通知のキュー（実装手順_トロフィー §0・§6.3）。純粋関数だけ（テストは test/toastQueue.test.mjs）。
 *   並び = ファースト > プラチナ > ゴールド > シルバー > ブロンズ > RANK DOWN > 残念 > その他の通知（同じ順位は入った順）
 *   同時に 3 件以上は先頭 1 件 +「ほか n 件」に畳む（残りは出さずに既読）。2 件は 1 件ずつ（後ろの 1 件が下にのぞく）
 *   LEVEL 30（LV.30 チケット・2026-10-19）は畳まず、ほかの通知をすべて出した後に 1 件で出す
 *   季節イベントの EVENT CLEAR!! / TICKET GET!（2026-10-20）も畳まず最後に（同じ回なら LEVEL 30 → EVENT CLEAR!! → TICKET GET! の順）
 *   表示 4.5 秒（プラチナ・LEVEL 30・EVENT CLEAR!!・TICKET GET! は 6 秒・ファースト 7 秒）
 */
/** E = 季節イベントの EVENT トロフィー（通知は evClear にまとめるので、ふつうは trophy の通知にならない）*/
export type ToastGrade = 'B' | 'S' | 'G' | 'P' | 'F' | 'Z' | 'E';

/** 通知の種類（トロフィー以外はドットのアイコン）*/
export type ToastKind =
  | 'trophy'
  | 'node'
  | 'master'
  | 'rank'
  | 'rankDown'
  | 'news'
  | 'progress'
  | 'lastday'
  | 'arenaRank'
  | 'teacher'
  | 'firstOther'
  /** トロフィーレベル 30（LV.30 チケット）。タップでチケット画面 */
  | 'level30'
  /** トロフィーレベル 50（LV.50 チケット・2026-10-22）。LEVEL 30 と同じ扱い */
  | 'level50'
  /** 季節イベントの MASTER 100%（EVENT トロフィー ＋ 錨）。タップでイベント画面 */
  | 'evClear'
  /** 季節イベントのテスト合格（イベント限定チケット）。タップでチケット画面 */
  | 'evTicket'
  /**
   * Message in a Bottle（2026-10-25・ボード Nodes / FX_bottle / FX_trophy）: NEW BOTTLE!（未読のボトル・タップでイベント画面）/
   * ???（50 pt・招待状とは書かない・タップで招待状）/ RETURNED（相手が見つからず戻った）/ EVENT CLEAR!!（100 pt・金のボトル）。どれも畳まず最後に
   */
  | 'bottleNew'
  | 'bottleMystery'
  | 'bottleReturned'
  | 'bottleClear'
  /**
   * クリスマス「LET THERE BE LIGHT」（2026-12-05〜・ボード R02・E01 のトースト）: xmasTrophy = クリスマスのトロフィー（EVENT・SECRET・FIRST・OOPS・
   * ほかのトロフィーと同じ順位で畳む）/ xmasNote = 塾全体の出来事（節目・鐘・箱・扉・100%・ボス・抽選・光の糸・箱が届いた・ライブを見逃した。畳まず最後に）
   */
  | 'xmasTrophy'
  | 'xmasNote'
  /**
   * 5 日ごとの AI レポートが届いた（2026-12-05・ボード F01 の REPORT）: R02 と同じ枠の 7 種目。畳まず、ほかの通知をすべて出した後に 1 件で（押すと画面が変わるため）。
   * タップでふりかえりのその回（xmas.open = 'recap:<区切り>'）
   */
  | 'xmasReport'
  /** 先生からの警告のお知らせ（2026-12-12・ボード X01）: 赤の札・オーナメントのアイコン・見出しの右端に差出人。形と動きは arenaRank と同じ */
  | 'warn'
  /**
   * お正月「RULE THE WAVES」（ボード ⑩ R02・札は NyToast.tsx）: nyTrophy = お正月のトロフィー（EVENT・SECRET・FIRST・OOPS・ほかのトロフィーと同じ順位で畳む）/
   * nyNote = 海戦の出来事（ENTRY・TEAM・DRAFT・開戦・DAY・DUEL・TAKEN・BOSS・BOSS DOWN・SUPPLY・CAPTURED・終わりの RESULT ほか。畳まず最後に・来た順）
   */
  | 'nyTrophy'
  | 'nyNote';

export interface ToastItem {
  /** 一意のキー（同じキーは 2 回入れない）*/
  key: string;
  kind: ToastKind;
  /** トロフィーのグレード（kind = 'trophy'）*/
  grade?: ToastGrade;
  /** 見出し（Press Start 2P）*/
  head: string;
  /** 名前・本文（DotGothic16）*/
  main: string;
  /** 3 行目 */
  sub?: string;
  /** 見出しの右端の差出人（kind = 'warn'・管理AIより）*/
  sender?: string;
  /** トロフィーの pt（+30PT）*/
  pt?: number;
  /** PROGRESS のバー */
  prog?: { now: number; max: number };
  /** ABYSS の画面で出すトロフィー（地を深海に）*/
  abyss?: boolean;
  /** タップで詳細を開くトロフィー（科目・id）*/
  trophy?: { subject: string; id: string };
  /** 表示したら既読にする notice の key（/tree/trophies/seen）*/
  noticeKey?: string;
  /** タップでチケット画面（LEVEL 30・TICKET GET!）*/
  ticket?: boolean;
  /** 季節イベント（EVENT CLEAR!! / TICKET GET!）: イベントの kind・科目・札（「10/31」「100%」）。タップでイベント画面（evClear）*/
  ev?: { kind: string; subject: string; stamp: string; firstIcon?: boolean };
  /** トロフィーの詳細の「再生」で出し直した通知（2026-10-24）: 既読・ヘッダーの点・タップの移動をしない */
  replay?: boolean;
  /** Message in a Bottle の通知: スタンプ（x2・50PT・100PT）・タップの行き先・表示したら /tree/events/seen に送るキー */
  bottle?: { stamp?: string; open: 'event' | 'invite'; seenKey?: string };
  /**
   * クリスマスの通知（札は XmasToast.tsx）: 絵・札（SECRET・1ST・100% など）・タップの行き先（クリスマスの画面 / 'tickets'）・
   * 表示したら /tree/events/seen に送るキー（xmas_ms:25 など）
   */
  xmas?: { icon: XmasToastIcon; stamp?: string; open?: string | null; seenKey?: string };
  /** 一緒に既読にするトロフィー（EVENT CLEAR!! を科目ごとにまとめた分・ボトル）*/
  moreTrophies?: { subject: string; id: string }[];
  /**
   * お正月の通知（札は NyToast.tsx・ボード R02 の 22 枚）: look = 札の種類（絵・動き・音）・right = 右下の小さな字・stamp = 札の判・
   * open = タップの行き先（null = 移動しない）・seenKeys = 表示したら /tree/events/seen に送るキー・img = 絵（道具・ボス）・lamps = MINI の灯りの数
   */
  ny?: { look: NyLook; right?: string; stamp?: string; open?: NyOpen | null; seenKeys?: string[]; img?: string; lamps?: number; /** この時刻を過ぎたら出さない（申請の締め切り）*/ until?: number };
  /** 表示の長さ（ミリ秒）を決め打ちする（ライブの隠しトロフィー＝ボード A05b の 10.6〜13.0 秒）。無ければ toastMs の決まり */
  ms?: number;
}

/** お正月のトーストの 22 枚（ボード R02・last は R09 の札の名前・音の譜面 seq_ny.json の名前と同じ）*/
export type NyLook =
  | 'event' | 'secret' | 'first' | 'oops'
  | 'result' | 'victory' | 'ticket' | 'mini'
  | 'entry' | 'last' | 'team' | 'draft'
  | 'start' | 'taken' | 'taken3' | 'day' | 'lose' | 'held' | 'boss' | 'down' | 'supply' | 'captured';
/** お正月の通知のタップの行き先: board = お正月の画面（時期に合う画面）／items = 道具の一覧／tickets = チケット */
export type NyOpen = 'board' | 'items' | 'tickets';

export type XmasToastIcon = 'trophy' | 'star' | 'bell' | 'box' | 'door' | 'boss' | 'gift' | 'thread' | 'live' | 'ticket' | 'report' | 'ggift' | 'mini';

const GRADE_RANK: Record<ToastGrade, number> = { F: 0, P: 1, G: 2, S: 3, B: 4, Z: 6, E: 8 };
/** 畳まずに最後に 1 件ずつ出す通知（LEVEL 30 → EVENT CLEAR!! → TICKET GET!）*/
const LATE: Partial<Record<ToastKind, number>> = { level30: 9, level50: 9, evClear: 10, bottleClear: 10, evTicket: 11, bottleNew: 12, bottleReturned: 12, bottleMystery: 13, xmasNote: 12, xmasReport: 14, nyNote: 12 };
/** Message in a Bottle の通知か（札は BottleToast.tsx）*/
export const isBottleToast = (t: Pick<ToastItem, 'kind'>) => t.kind === 'bottleNew' || t.kind === 'bottleMystery' || t.kind === 'bottleReturned' || t.kind === 'bottleClear';
/** LEVEL 30 / LEVEL 50（同じ見た目・大きさ）*/
export const isLevelToast = (t: Pick<ToastItem, 'kind'>) => t.kind === 'level30' || t.kind === 'level50';
export const isLateToast = (t: ToastItem) => LATE[t.kind] != null;
/** お正月の終わりの RESULT・VICTORY: 畳まず、ほかの通知より先に 1 件ずつ（R02: RESULT → VICTORY → トロフィー → OTOSHIDAMA）*/
export const isEarlyToast = (t: ToastItem) => t.kind === 'nyNote' && (t.ny?.look === 'result' || t.ny?.look === 'victory');
/** RANK DOWN は残念（順位の残念と同時に出る）より前 */
export const toastRank = (t: ToastItem) => ((t.kind === 'trophy' || t.kind === 'xmasTrophy' || t.kind === 'nyTrophy') && t.grade ? GRADE_RANK[t.grade] : t.kind === 'rankDown' ? 5 : LATE[t.kind] ?? 7);

/** 並べ替え（安定）*/
export function sortToasts(list: ToastItem[]): ToastItem[] {
  return list
    .map((t, i) => ({ t, i }))
    .sort((a, b) => toastRank(a.t) - toastRank(b.t) || a.i - b.i)
    .map((x) => x.t);
}

/** 既にあるキーを除いて足す */
/** お正月の件数のキー（ny_taken:{枠}-{件数}・ny_supply:{件数}・ny_captured:{件数}）→ [まとまり, 件数] */
const nyCount = (k: string): [string, number] | null => {
  const m = /^(ny_taken:\d+-|ny_supply:|ny_captured:)(\d+)$/.exec(k);
  return m ? [m[1]!, Number(m[2])] : null;
};
export function mergeToasts(queue: ToastItem[], add: ToastItem[], shown: Set<string> = new Set()): ToastItem[] {
  const have = new Set(queue.map((t) => t.key));
  const out = [...queue];
  for (const t of add) {
    if (have.has(t.key) || shown.has(t.key)) continue;
    have.add(t.key);
    out.push(t);
  }
  // お正月: 件数の札（TAKEN 3 件）は、ほかの札が同じまとまりの同じ数以上を既読にするなら外す（TAKEN 5 件・DAY の also が含む）。
  // 件数の札どうしで同じ数はキーが同じ＝上で 1 枚なので、互いに外し合わない
  const covers = (t: ToastItem) => (t.ny?.seenKeys ?? []).map(nyCount).filter((c): c is [string, number] => !!c);
  if (!out.some((t) => t.ny)) return out;
  return out.filter((q) => {
    const d = nyCount(q.key);
    if (!d) return true;
    return !out.some((t) => t !== q && covers(t).some(([g, n]) => g === d[0] && n >= d[1]));
  });
}

/** 待っている間に古くなったお正月の通知か: 締め切りを過ぎた ENTRY OPEN・LAST CALL／LAST CALL が来たあとの ENTRY OPEN（2 枚続けて出さない）*/
export const isStaleNy = (t: ToastItem, queue: ToastItem[], now: number) =>
  (t.ny?.until != null && now >= t.ny.until) || (t.ny?.look === 'entry' && queue.some((q) => q.ny?.look === 'last'));

export interface ToastPick {
  /** いま出す 1 件 */
  item: ToastItem;
  /** 「ほか n 件」（0 なら出さない）*/
  more: number;
  /** 下にのぞく次の 1 件（2 件のときだけ）*/
  peek: ToastItem | null;
  /** 一緒に既読にするもの（畳んで出さない分も含む）*/
  consumed: ToastItem[];
  /** 残りのキュー */
  rest: ToastItem[];
}

/** キューから次に出すものを選ぶ。3 件以上は先頭 + ほか n 件に畳み、全部を消費する */
export function pickToast(queue: ToastItem[]): ToastPick | null {
  if (!queue.length) return null;
  const early = queue.filter(isEarlyToast);
  if (early.length) {
    const item = early[0]!;   // 届いた順（Proxy が RESULT → VICTORY の順に返す）
    return { item, more: 0, peek: null, consumed: [item], rest: queue.filter((t) => t !== item) };
  }
  // LEVEL 30・EVENT CLEAR!!・TICKET GET! は畳まない: ほかの通知が残っている間は後ろに置いておき、なくなってから 1 件ずつ出す
  const late = sortToasts(queue.filter(isLateToast));
  const main = sortToasts(queue.filter((t) => !isLateToast(t)));
  if (!main.length) {
    const [item, ...rest] = late as [ToastItem, ...ToastItem[]];
    return { item, more: 0, peek: null, consumed: [item], rest };
  }
  const [item, ...others] = main as [ToastItem, ...ToastItem[]];
  if (main.length >= 3) return { item, more: others.length, peek: null, consumed: main, rest: late };
  return { item, more: others.length, peek: others[0] ?? null, consumed: [item], rest: [...others, ...late] };
}

/** 節目の生き物の登場の長さ（秒・ボード E14）。節目のトーストもこの長さだけ出して、終わりの 0.32 秒で畳む（12-06 先生）*/
export const SEA_SECS: Record<number, number> = { 10: 11.5, 25: 9, 50: 11, 80: 13, 100: 12.5 };
/** 節目の通知（キー xmas_ms:n）で生き物のいる n。ほかは null */
export function seaToastN(t: Pick<ToastItem, 'kind' | 'key' | 'xmas'>): number | null {
  if (t.kind !== 'xmasNote') return null;
  const m = /xmas_ms:(\d+)/.exec(t.xmas?.seenKey ?? t.key);
  return m && SEA_SECS[Number(m[1])] ? Number(m[1]) : null;
}

/** チケットの節目の PARTY のトーストの長さ（秒）: 主役が跳ね上がる 7.2 秒（partyScene の PARTY_TOAST_AT）に出して、演出の終わり 16.2 秒まで（12-06 23:25 先生「トーストを豪華に」）*/
export const PARTY_TOAST_SECS = 9;
/** PARTY のトースト（キー xmas_party:n・端末だけで出す）*/
export const isPartyToast = (t: Pick<ToastItem, 'kind' | 'key'>) => t.kind === 'xmasNote' && /xmas_party:\d+/.test(t.key);

/** 表示の長さ（ミリ秒）*/
export const toastMs = (t: ToastItem) =>
  t.ms != null ? t.ms
  : seaToastN(t) != null ? SEA_SECS[seaToastN(t)!]! * 1000 - 320
  : isPartyToast(t) ? PARTY_TOAST_SECS * 1000 - 320
  : (t.kind === 'trophy' || t.kind === 'xmasTrophy' || t.kind === 'nyTrophy') && t.grade === 'F' ? 7000
    // お正月: 開戦は法螺貝 2 声のあと 3.4 秒で「開戦」（R02）・VICTORY はルール・ブリタニア 3.8 秒
    : t.kind === 'nyNote' && (t.ny?.look === 'start' || t.ny?.look === 'victory') ? 7000
    : t.kind === 'nyTrophy' && t.ny?.look === 'secret' ? 6000
    : t.kind === 'xmasReport' ? 7000
    : t.kind === 'xmasNote' && (t.xmas?.icon === 'star' || t.xmas?.icon === 'ticket' || t.xmas?.icon === 'boss') ? 7000
      : (t.kind === 'trophy' && t.grade === 'P') || isLateToast(t) || (t.kind === 'xmasTrophy' && t.xmas?.stamp === 'SECRET') ? 6000 : 4500;

/** 名前の文字サイズ（px）: 12 字まで 14・13 字は 13（プラチナ 15・iPad 14）*/
export function toastNameSize(t: Pick<ToastItem, 'kind' | 'grade' | 'main'>, wide = false): number {
  // EVENT CLEAR!! は 13 字の名前を 13px・TICKET GET! は 14px（ボード「獲得の演出と効果音」）
  if (t.kind === 'evClear' || isBottleToast(t) || t.kind === 'xmasTrophy' || t.kind === 'xmasNote' || t.kind === 'xmasReport') return 13;
  if (t.kind === 'nyTrophy' || t.kind === 'nyNote') return 14;
  if (t.kind === 'evTicket') return 14;
  if ((t.kind === 'trophy' && t.grade === 'P') || isLevelToast(t)) return 15;
  if (wide) return 14;
  return [...t.main].length >= 13 ? 13 : 14;
}

/** 通知の幅（px）*/
export function toastWidth(t: Pick<ToastItem, 'kind' | 'grade'>, wide = false): number {
  if ((t.kind === 'trophy' && t.grade === 'P') || isLevelToast(t) || t.kind === 'evClear' || t.kind === 'evTicket' || isBottleToast(t)) return 272;
  if (t.kind === 'xmasTrophy' || t.kind === 'xmasNote' || t.kind === 'xmasReport' || t.kind === 'nyTrophy' || t.kind === 'nyNote') return 300;
  if (t.kind === 'trophy' && t.grade === 'F') return 260;
  return wide ? 264 : 248;
}
