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
  | { op: 'check'; slot: number; name?: string }
  | { op: 'lv'; slot: number; lv: number }
  | { op: 'order'; slots: number[] }
  | { op: 'fix' }
  | { op: 'demo' }
  | { op: 'reset' };
export const nyTeamStaff = (body: NyStaffOp, real = false) => nyPost<{ ok: true }>(`team/staff${real ? '?real=1' : ''}`, body);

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
  koma?: { cell: number; slot: number; name: string; me: boolean }[];
  me?: { cell: number | null; moves: number } | null;
  morning?: { day: number; counts: number[]; scores: number[] } | null;
  /** 今日の挑戦の残り・ボス・アイテム（束 D・F・G で Proxy が返す）*/
  left?: number;
  /** 出し終えたマス（1 マス 1 人 1 回・取られて挑み直せるマスは入らない）*/
  done?: number[];
  /** 始めて出していない挑戦のマス（いまの盤面で挑めなくても続きから）*/
  going?: number[];
  /** 落ちて書けていなかった挑戦を、この読み込みで書き終えた（点と効き目だけ）*/
  recovered?: { cell: number; kind: string; score: number; correct: number; total: number; effect: string } | null;
  boss?: number;
  items?: number;
}
export const nyBoard = () => nyGet<NyBoardView>('board');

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
}
export const nyPlayBrief = (cell: number, support: boolean) => nyPost<NyBrief>('play/brief', { cell, support });
export const nyPlayStart = (cell: number, support: boolean) => nyPost<NySession>('play/start', { cell, support });
