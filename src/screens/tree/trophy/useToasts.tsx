/**
 * 通知のキュー（TreeRoot に 1 つ）。出題中・演出中（paused）は出さず、終わったら続きを出す。
 * 表示を始めたら onShown（既読の送信・ヘッダーの点）と効果音。表示 4.5 秒（プラチナ 6・ファースト 7）で左へ畳む。
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { IPAD_MIN_W } from '../treeTheme';
import { playSfx, SFX_DELAY, type SfxName } from './sfx';
import { xmasSfx, type XmasNote } from '../event/xmas/xmasSfx';
import * as XT from '../event/xmas/xmasToastSeq';
import { toastSpeed } from './labSpeed';
import { ToastLayer } from './TrophyToast';
import { XmasWinScene } from './XmasToast';
import { isPartyToast, isStaleNy, mergeToasts, pickToast, seaToastN, toastMs, type ToastItem, type ToastPick } from './toastQueue';
import { reportRead } from '../event/xmas/xmasReportOpen';
import { NY_SEQ, nySfx } from '../event/newyear/nySfx';
import type { NyOpen } from './toastQueue';

const OUT_MS = 320;

export function sfxFor(t: ToastItem): SfxName {
  switch (t.kind) {
    case 'trophy':
      return t.grade === 'F' ? 'firstSelf' : t.grade === 'P' ? 'platinum' : t.grade === 'G' ? 'gold' : t.grade === 'S' ? 'silver' : t.grade === 'Z' ? 'oops' : 'bronze';
    case 'level30':
    case 'level50': // 効果音は LEVEL 30 と同じ（実装手順_LV50 §4.3）
      return 'level30';
    case 'evClear':
      return 'evClear';
    case 'evTicket':
      return 'evTicket';
    case 'bottleNew':
      return 'evBottle';
    case 'bottleMystery':
      return 'evMystery';
    case 'bottleClear':
      return 'evBottleClear';
    case 'bottleReturned':
      return 'silent';
    case 'node':
    case 'master':
      return 'node';
    case 'rank':
      return 'rank';
    case 'rankDown':
      return 'rankDown';
    case 'news':
      return 'news';
    case 'progress':
      return 'progress';
    case 'lastday':
    case 'arenaRank':
    case 'warn':
      return 'arena';
    case 'teacher':
      return 'teacher';
    case 'firstOther':
      return 'firstOther';
    // クリスマス: キャロルの音は xmasToastSeqFor（ここは譜面の無い通知の代わりの音）
    case 'xmasTrophy':
      return t.grade === 'F' ? 'firstSelf' : t.grade === 'Z' ? 'oops' : t.xmas?.stamp === 'SECRET' ? 'gold' : 'bronze';
    case 'xmasNote':
      return t.xmas?.icon === 'ticket' ? 'evTicket' : t.xmas?.icon === 'star' && t.xmas.stamp === '100%' ? 'evClear' : 'news';
    case 'xmasReport':
      return 'news';
    // お正月: 音は nySfx（R02 の譜面・playToastSfx）。ここは使われない
    case 'nyTrophy':
    case 'nyNote':
      return 'news';
  }
}

/** 節目の生き物（E14）のトーストを出した一番大きい節目（端末に記録）。shown はメモリだけなので、開き直した後の登場でトーストを出し直さないため */
const SEA_TOAST_KEY = 'gvTree.xmasSeaToast';
export function seaToastShown(): number {
  try {
    return Number(localStorage.getItem(SEA_TOAST_KEY)) || 0;
  } catch {
    return 0;
  }
}
function markSeaToast(list: ToastItem[]) {
  // 既読を送る本物の通知だけ（先生用の見本は seenKey が無い）
  const n = Math.max(0, ...list.map((t) => (t.xmas?.seenKey ? seaToastN(t) ?? 0 : 0)));
  if (n <= seaToastShown()) return;
  try {
    localStorage.setItem(SEA_TOAST_KEY, String(n));
  } catch {
    /* 保存できない端末は登場のたびに出る */
  }
}

/** 節目の数（キー xmas_ms:25）→ A06-1 の曲（先生が節目を変えても近い方の曲）*/
const msSeq = (t: ToastItem): XmasNote[] | null => {
  const m = /xmas_ms:(\d+)/.exec(t.xmas?.seenKey ?? t.key);
  if (!m) return null;
  const n = Number(m[1]);
  // 80 はクジラの潮吹き入り・100 はタカアシガニ（ボード E14）
  return n <= 10 ? XT.toastMs10 : n <= 25 ? XT.toastMs25 : n <= 50 ? XT.toastMs50 : n <= 80 ? XT.toastMs80Whale : XT.toastMs100;
};

/** クリスマスの通知の曲（ボード R02・A06・B01 の T）。無ければ null → sfxFor の音 */
export function xmasToastSeqFor(t: ToastItem): XmasNote[] | null {
  if (t.kind === 'xmasTrophy') return t.grade === 'F' ? XT.toastFirst : t.grade === 'Z' ? XT.toastOops : t.xmas?.stamp === 'SECRET' ? XT.toastSecret : XT.toastEvent;
  // F01 REPORT: 第4回だけきよしこの夜
  if (t.kind === 'xmasReport') return t.xmas?.stamp === '第4回' ? XT.toastReportLast : XT.toastReport;
  // PARTY: 主役の着地に札「+1」とファンファーレ（場面の曲は集まる所と大団円だけ）
  if (isPartyToast(t)) return XT.toastParty;
  if (t.kind === 'xmasNote') {
    const i = t.xmas?.icon;
    return i === 'ticket' || i === 'ggift' ? XT.toastPresent : i === 'star' && t.xmas?.stamp === '100%' ? XT.toastFull : i === 'boss' ? XT.bossNotice : i === 'thread' ? XT.toastThread : i === 'star' ? msSeq(t) : null;
  }
  return null;
}
function playToastSfx(t: ToastItem, speed: number) {
  // お正月の 22 枚（ボード R02 の譜面・札の名前＝譜面の名前・0.62 秒から）
  if (t.ny) {
    nySfx(NY_SEQ[t.ny.look], 0.62 / speed);
    return;
  }
  const x = xmasToastSeqFor(t);
  // A06 の節目・THREAD は譜面の頭から（THREAD の「カチッ」= 通知が入るコマ 0.32 秒 − ボードの 0.1 秒）。ほかは 0.62 秒（R02 TIMING）
  const d = x === XT.toastThread ? 0.22 : x && msSeq(t) === x ? 0.05 : (SFX_DELAY.news ?? 0.62);
  if (x) xmasSfx(x, d / speed);
  else playSfx(sfxFor(t), speed);
}

/** 当選の通知（PRESENT）→ A07-6 の当選の場面を出す。通知の曲（約 4.2 秒）が終わってから */
const isXmasWin = (t: ToastItem) => t.kind === 'xmasNote' && t.xmas?.icon === 'ticket';
const WIN_AFTER_MS = 4200;

function useWideToast() {
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.innerWidth >= IPAD_MIN_W);
  useEffect(() => {
    const f = () => setWide(window.innerWidth >= IPAD_MIN_W);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return wide;
}

export function useToasts({
  paused,
  onShown,
  onOpenTrophy,
  onOpenTickets,
  onOpenEvent,
  onOpenBottle,
  onOpenXmas,
  onOpenNy,
}: {
  paused: boolean;
  /** 表示を始めた（畳んで出さない分も含む）*/
  onShown?: (items: ToastItem[]) => void;
  /** トロフィーの通知をタップ（次が無いとき）→ 詳細 */
  onOpenTrophy?: (t: { subject: string; id: string }) => void;
  /** LEVEL 30・TICKET GET! の通知をタップ → チケット画面 */
  onOpenTickets?: () => void;
  /** EVENT CLEAR!! の通知をタップ → その科目のイベント画面（100% 達成）*/
  onOpenEvent?: (subject: string) => void;
  /** Message in a Bottle の通知をタップ → イベント画面 / 招待状 */
  onOpenBottle?: (to: 'event' | 'invite') => void;
  /** クリスマスの出来事の通知をタップ → クリスマスの画面（sub = 箱など・null = ツリー）/ 'tickets' = チケット画面 */
  onOpenXmas?: (open: string | null) => void;
  /** お正月の出来事の通知をタップ → お正月の画面（board）/ 道具（items）/ チケット（tickets）*/
  onOpenNy?: (open: NyOpen) => void;
}) {
  const [queue, setQueue] = useState<ToastItem[]>([]);
  const [cur, setCur] = useState<(ToastPick & { n: number }) | null>(null);
  const [out, setOut] = useState(false);
  const shown = useRef(new Set<string>());
  const [win, setWin] = useState<ToastItem | null>(null);
  const winTimer = useRef(0);
  const startWin = useCallback((item: ToastItem) => {
    window.clearTimeout(winTimer.current);
    if (isXmasWin(item)) winTimer.current = window.setTimeout(() => setWin(item), WIN_AFTER_MS / toastSpeed());
  }, []);
  useEffect(() => () => window.clearTimeout(winTimer.current), []);
  // 出題・演出が始まったら出さない（場面は消す）
  useEffect(() => {
    if (!paused) return;
    window.clearTimeout(winTimer.current);
    setWin(null);
  }, [paused]);
  const seq = useRef(0);
  const wide = useWideToast();
  const cb = useRef({ onShown, onOpenTrophy, onOpenTickets, onOpenEvent, onOpenBottle, onOpenXmas, onOpenNy });
  cb.current = { onShown, onOpenTrophy, onOpenTickets, onOpenEvent, onOpenBottle, onOpenXmas, onOpenNy };

  const push = useCallback((items: ToastItem[]) => {
    if (!items.length) return;
    setQueue((q) => mergeToasts(q, items, shown.current));
  }, []);

  // 次を出す
  useEffect(() => {
    if (cur || paused || !queue.length) return;
    // 待っている間にその回のレポートを読んだ（ふりかえりを開いた）REPORT は出さない
    // お正月の申請の通知は、待っている間に締め切りを過ぎたら出さない
    const live = queue.filter((t) => (t.kind !== 'xmasReport' || !reportRead.has(Number(t.xmas?.open?.slice(6)))) && !isStaleNy(t, queue, Date.now()));
    if (live.length !== queue.length) {
      setQueue(live);
      return;
    }
    const pick = pickToast(queue);
    if (!pick) return;
    for (const t of pick.consumed) shown.current.add(t.key);
    markSeaToast(pick.consumed);
    setQueue(pick.rest);
    setOut(false);
    setCur({ ...pick, n: ++seq.current });
    cb.current.onShown?.(pick.consumed);
    playToastSfx(pick.item, toastSpeed());
    startWin(pick.item);
  }, [cur, paused, queue, startWin]);

  // 出題・演出・読み込みが始まったら今の通知を下げ、キューの先頭に戻す（見せないまま消さない・2026-10-19 レビューで修正）
  // 閉じる途中（タップ・スワイプ・表示時間切れで畳んでいる 320ms の間）の通知は戻さず、そのまま閉じ切る
  // （2026-10-22 修正: 閉じる途中に科目の切替・出題が始まると、閉じた通知がキューに戻って効果音つきで再表示され、既読も 2 回送っていた）
  useEffect(() => {
    if (paused && cur) {
      const wasClosing = !!closing.current;
      if (closing.current) window.clearTimeout(closing.current);
      closing.current = 0;
      if (!wasClosing) {
        for (const t of cur.consumed) shown.current.delete(t.key);
        setQueue((q) => mergeToasts(cur.consumed, q, shown.current));
      }
      setCur(null);
      setOut(false);
    }
  }, [paused, cur]);

  // 閉じる処理は 1 回だけ（畳んでいる最中のスワイプで 2 回目のタイマーが次の通知を消さないように）
  const closing = useRef(0);
  const close = useCallback(() => {
    if (closing.current) return;
    setOut(true);
    closing.current = window.setTimeout(() => {
      closing.current = 0;
      setCur(null);
      setOut(false);
    }, OUT_MS / toastSpeed());
  }, []);

  // 表示時間が過ぎたら畳む
  useEffect(() => {
    if (!cur || out) return;
    const t = window.setTimeout(close, toastMs(cur.item) / toastSpeed());
    return () => window.clearTimeout(t);
  }, [cur, out, close]);

  /**
   * トロフィーの詳細の「再生」（2026-10-24 先生の依頼）: キューを通さず、いまの通知と入れ替えてすぐ出す。
   * 既読の送信（onShown）はしない（獲得済みのトロフィー）。キューに待っている通知はこの後に続けて出る
   */
  const replay = useCallback((item: ToastItem) => {
    if (closing.current) window.clearTimeout(closing.current);
    closing.current = 0;
    setOut(false);
    setCur({ item: { ...item, replay: true }, more: 0, peek: null, consumed: [], rest: [], n: ++seq.current });
    playToastSfx(item, toastSpeed());
    startWin(item);
  }, [startWin]);

  /**
   * ライブ（12-15）: キューを待たずにいま出す。ふつうに選んだときと同じ扱い（既読・onShown・タップの行き先）。
   * also = 同じ通知の別のキー（科目ごとの x_live）。キューから外して二度と出さない。表示中の通知は畳まずキューの先頭へ戻す
   */
  const showNow = useCallback((item: ToastItem, also: string[] = []) => {
    if (shown.current.has(item.key)) return; // ライブをもう一度開いても同じ通知は出さない
    const keys = [item.key, ...also];
    const back = cur && !closing.current && !cur.item.replay ? cur.consumed : [];
    if (closing.current) window.clearTimeout(closing.current);
    closing.current = 0;
    for (const t of back) shown.current.delete(t.key);
    for (const k of keys) shown.current.add(k);
    setQueue((q) => mergeToasts(back, q, shown.current).filter((t) => !keys.includes(t.key)));
    setOut(false);
    setCur({ item, more: 0, peek: null, consumed: [item], rest: [], n: ++seq.current });
    cb.current.onShown?.([item]);
    playToastSfx(item, toastSpeed());
    startWin(item);
  }, [cur, startWin]);

  const tap = useCallback(() => {
    if (!cur || out) return;
    if (cur.item.replay) {
      close();
      return;
    }
    if (cur.item.bottle) cb.current.onOpenBottle?.(cur.item.bottle.open);
    // 演出の確認の見本は open を外してある（タップで移動しない）
    else if (cur.item.kind === 'xmasNote' || cur.item.kind === 'xmasReport') {
      if (cur.item.xmas?.open !== undefined) {
        // 通知からチケットへ移ったら当選の場面は出さない
        window.clearTimeout(winTimer.current);
        cb.current.onOpenXmas?.(cur.item.xmas.open);
      }
    }
    else if (cur.item.kind === 'nyNote') {
      if (cur.item.ny?.open) cb.current.onOpenNy?.(cur.item.ny.open);
    }
    else if (cur.item.kind === 'evClear' && cur.item.ev) cb.current.onOpenEvent?.(cur.item.ev.subject);
    else if (!cur.peek && cur.item.trophy) cb.current.onOpenTrophy?.(cur.item.trophy);
    else if (cur.item.ticket) cb.current.onOpenTickets?.();
    close();
  }, [cur, out, close]);

  const toast = cur && !paused ? (
    <ToastLayer key={cur.n} item={cur.item} more={cur.more} peek={cur.peek} wide={wide} out={out} onTap={tap} onSwipe={close} />
  ) : null;
  const layer = win && !paused ? (
    <>
      <XmasWinScene
        item={win}
        onClose={(open) => {
          setWin(null);
          // 演出の確認の見本（open を外してある）は移動しない
          if (open && win.xmas?.open === 'tickets') cb.current.onOpenXmas?.('tickets');
        }}
      />
      {toast}
    </>
  ) : toast;

  return { layer, push, replay, showNow };
}
