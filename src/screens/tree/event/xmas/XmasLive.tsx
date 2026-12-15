/**
 * クリスマス ライブ（12/23 23:00・ボード A05b・12-15 先生）の場面の層・ミニチケット・音とトーストの時刻。
 * 中身はボードのまま（liveScene.ts・tree-xmas-live.css＝png_nb/xmas/live/mk_live.py の自動生成）。
 * 層は描いた時点から 16 秒の動き（.xl-on）。止まり（xm-frozen）・reduced-motion では動きを外す＝最後の絵（tree-xmas-live.css）。
 * トースト: 10.6 秒 隠しトロフィー x_live（Proxy の pending から・13.0 秒で畳む）→ 15.55 秒 MINI TICKET（もらえる子だけ）。
 *   出したトーストは TreeRoot が既読にする（ツリーに戻ったときに二重に出ない）
 */
import { useEffect, useRef, useState } from 'react';
import { fetchTrophyPending } from '../../../../lib/treeApi';
import { xmasMiniToast, xmasTrophyToast } from '../../trophy/toastItems';
import type { ToastItem } from '../../trophy/toastQueue';
import { XMAS_ASSET } from './XmasParts';
import { LIVE_END, LIVE_HTML, LIVE_IMGS, LIVE_MINI_TOAST_AT, LIVE_TICKET_AT, LIVE_TROPHY_AT, LIVE_TROPHY_UNTIL, liveMusic, liveMusicMini } from './liveScene';
import { xmasSfx } from './xmasSfx';
import '../../../../styles/tree-xmas-live.css';

/** サンタの手（場面の px・プレゼントとチケットの出どころ）*/
const HAND = { x: 674, y: 630 };

/** 使う画像を読み終えたら true（1 枚でも読めなければ false）*/
export function loadLive(): Promise<boolean> {
  return Promise.all(
    LIVE_IMGS.map(
      (src) =>
        new Promise<boolean>((res) => {
          const i = new Image();
          i.onload = () => res(true);
          i.onerror = () => res(false);
          i.src = src;
        }),
    ),
  ).then((a) => a.every(Boolean));
}

/** 奥の層（本物の飾りの下）*/
export function LiveBack() {
  return <div className="xl-layer xl-on" aria-hidden="true" style={{ zIndex: 0 }} dangerouslySetInnerHTML={{ __html: LIVE_HTML.back }} />;
}

/** 前の層（場面のいちばん上）。手の位置の目印（見えない）はミニチケットの出どころ */
export function LiveFront() {
  return (
    <>
      <div className="xl-layer xl-on" aria-hidden="true" dangerouslySetInnerHTML={{ __html: LIVE_HTML.front }} />
      <i data-xl-hand="" aria-hidden="true" style={{ position: 'absolute', left: HAND.x, top: HAND.y, width: 1, height: 1 }} />
    </>
  );
}

/** ミニチケット（画面の真ん中の層）。サンタの手の位置から投げる（描いた時点の位置）*/
function LiveTicket() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const hand = document.querySelector('[data-xl-hand]')?.getBoundingClientRect();
    if (!el || !hand) return;
    el.style.setProperty('--xl-hx', `${hand.left - window.innerWidth / 2}px`);
    el.style.setProperty('--xl-hy', `${hand.top - window.innerHeight / 2}px`);
  }, []);
  return <div ref={ref} className="xl-tk xl-on" aria-hidden="true" dangerouslySetInnerHTML={{ __html: LIVE_HTML.ticket }} />;
}

/**
 * 16 秒の進行（曲・トースト・ミニチケット）。run = 始めた。
 * mini() = いまミニチケットをもらえる子か（13.0 秒で決める＝始まりの取り直しの後）。demo = 先生用の見本（トロフィーを取りに行かない・既読を外すのは FxLab の demo）。
 * showNow = キューを待たずに時刻どおり出す（TreeRoot の toasts.showNow・既読もそこで。12-15 Codex: 待っている通知の後ろ・「ほか n 件」に畳まれない）
 */
export function LiveStage({ run, mini, pushToasts, showNow, demo = false }: { run: boolean; mini: () => boolean; pushToasts: (items: ToastItem[]) => void; showNow?: (item: ToastItem, also?: string[]) => void; demo?: boolean }) {
  const [ticket, setTicket] = useState(true);
  const miniRef = useRef(mini);
  miniRef.current = mini;
  const cb = useRef({ pushToasts, showNow });
  cb.current = { pushToasts, showNow };
  useEffect(() => {
    if (!run) return;
    const t0 = Date.now();
    const stops: ((() => void) | undefined)[] = [xmasSfx(liveMusic, 0)];
    const timers: number[] = [];
    const at = (sec: number, fn: () => void) => timers.push(window.setTimeout(fn, Math.max(0, t0 + sec * 1000 - Date.now())));
    let off = false;
    const show = (t: ToastItem) => {
      const now = cb.current.showNow;
      if (!now) return cb.current.pushToasts([t]);
      now(t, (t.moreTrophies ?? []).map((m) => `trophy:${m.subject}:${m.id}`));
    };
    // 隠しトロフィー: 始まりの取り直し（x_live が付く）の後に取りに行く（無ければ 9 秒にもう 1 回）。
    // 10.6〜13.0 秒に出す。間に合わなかったら出さない（既読にならず、ツリーに戻ったときの通知で出る）
    let trophy: ToastItem | null = null;
    let shownT = false;
    const showTrophy = () => {
      const sec = (Date.now() - t0) / 1000;
      if (off || shownT || !trophy || sec < LIVE_TROPHY_AT || sec > LIVE_TROPHY_UNTIL - 1) return;
      shownT = true;
      show({ ...trophy, ms: Math.round(t0 + LIVE_TROPHY_UNTIL * 1000 - Date.now()) });
    };
    const fetchTrophy = () =>
      void (demo
        ? Promise.resolve(xmasTrophyToast({ subject: 'chemistry', id: 'x_live', grade: 'E', name: '姿が見えなくなる前に、|その声を聞いた', pt: 6, desc: '12/23 23:00〜24:00 にツリーを開いた' }))
        : fetchTrophyPending()
            .then((p) => {
              // 科目ごとの x_live は 1 枚の通知にまとめて全部既読に
              const [first, ...rest] = p.trophies.filter((t) => t.id === 'x_live');
              return first ? { ...xmasTrophyToast(first), moreTrophies: rest.map((t) => ({ subject: t.subject, id: t.id })) } : null;
            })
            .catch(() => null)
      ).then((t) => {
        if (t && !trophy) trophy = t;
        showTrophy();
      });
    at(3, fetchTrophy);
    at(9, () => !trophy && fetchTrophy());
    at(LIVE_TROPHY_AT, showTrophy);
    // ミニチケット: もらえない子（先生・記録できなかった）は投げる前に層ごと外す
    at(LIVE_TICKET_AT - 0.2, () => {
      if (!miniRef.current()) return setTicket(false);
      stops.push(xmasSfx(liveMusicMini.map(([m, s, ...r]) => [m, s - LIVE_TICKET_AT, ...r] as typeof liveMusicMini[number]), 0.2));
      at(LIVE_MINI_TOAST_AT, () => show(xmasMiniToast()));
    });
    return () => {
      off = true;
      timers.forEach((t) => window.clearTimeout(t));
      stops.forEach((s) => s?.());
    };
  }, [run, demo]);
  return run && ticket ? <LiveTicket /> : null;
}

/** 先生用「演出の確認」: ライブを画面に合わせて流す（記録しない・ミニチケットは渡さない・タップか終わりで閉じる）*/
export function LivePreview({ onClose, onToasts }: { onClose: () => void; onToasts: (items: ToastItem[]) => void }) {
  const [ok, setOk] = useState<boolean | null>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    let off = false;
    void loadLive().then((r) => !off && setOk(r));
    return () => void (off = true);
  }, []);
  useEffect(() => {
    if (!ok) return;
    const t = window.setTimeout(() => close.current(), LIVE_END * 1000 + 1500);
    return () => window.clearTimeout(t);
  }, [ok]);
  const k = Math.min(window.innerWidth / 1074, window.innerHeight / 1704);
  return (
    <div role="dialog" aria-label="ライブの見本（タップで閉じる）" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 250, background: '#040B1A', overflow: 'hidden' }}>
      {ok && (
        <div style={{ position: 'absolute', left: (window.innerWidth - 1074 * k) / 2, top: 0, width: 1074, height: 1704, transform: `scale(${k})`, transformOrigin: '0 0', overflow: 'hidden' }}>
          <img className="xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 1074, height: 1704 }} />
          <LiveBack />
          <LiveFront />
        </div>
      )}
      {ok && <LiveStage run mini={() => true} pushToasts={onToasts} demo />}
      {ok === false && <div style={{ color: '#fff', padding: 24 }}>画像を読み込めませんでした</div>}
    </div>
  );
}
