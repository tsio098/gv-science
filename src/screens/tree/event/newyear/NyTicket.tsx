/**
 * お正月のチケット（ボード ⑩ R04・12-18 先生 OK）: お年玉（優勝チームで 6 日以上・赤）／ミニチケット（11 日すべて・優勝チーム以外・藍）。
 * ぽち袋の封を横へ引いて切る（70px を超えて離したら Proxy に使用を記録・1 回だけ）→ 封が飛び、中の札「海を制す」が出る。
 * スマホは縦（342×489・封は上）・iPad 横は横（780×231・封は右）。絵は public/tree/newyear/ticket/（ボードと同じ PNG を 3 倍）。
 * 寸法・文字の位置・動き・音はボードの r04.py（png_nb/newyear/codex/trophy_ticket_1218/make）をそのまま写した。CSS は tree-ny-ticket.css。
 * 使える日（1/7）より前・過ぎたら封は切れない（判定は Proxy の時刻・ここは目安）。使用済みは灰色＋USED（中の札は出さない）
 * Claude の仮: 本物のチケットは引いて切るだけ（ボードの「押すだけでも切れる」は先生用の見本だけ・押し間違いで使ってしまわないように）
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import type { TreeTicket } from '../../../../lib/treeApi';
import { TreeApiError, gradeLabel, redeemTreeTicket } from '../../../../lib/treeApi';
import { nySfx, type NyNote } from './nySfx';
import { teamColor } from './nyTeams';
import '../../../../styles/tree-ny-ticket.css';

const A = '/tree/newyear/ticket/';
/** 封を切る音（ボード R04 の SEQ.tear）*/
const TEAR: NyNote[] = [[84, 0, 0.34, 'noise', 0.9, 104], [38, 0.36, 0.35, 'taiko', 1], [79, 0.5, 0.4, 'koto', 0.7], [83, 0.58, 0.4, 'koto', 0.75], [86, 0.66, 0.4, 'koto', 0.8], [91, 0.76, 1.2, 'koto', 1], [83, 0.76, 1.2, 'koto', 0.5], [106, 0.76, 0.4, 'jingle', 0.6]];
/** これより引いて離したら切る（ボードの 70px・袋の寸法で）*/
const CUT_PX = 70;

const md = (ms: number | null | undefined) => {
  if (ms == null) return '';
  const d = new Date(ms + 9 * 3600e3);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
};

function Arrows({ c }: { c: string }) {
  return (
    <svg width={29} height={11} viewBox="0 0 54 22" fill="none" stroke={c} strokeWidth={4} aria-hidden="true">
      <path d="M4 3l8 8-8 8M22 3l8 8-8 8M40 3l8 8-8 8" />
    </svg>
  );
}

type Phase = 'idle' | 'drag' | 'sending' | 'tear' | 'open' | 'used';

export function NyTicket({ ticket, wide, onUsed, demo }: { ticket: TreeTicket & { team?: { slot: number; name: string } }; wide: boolean; onUsed: (id: string, usedAt: number) => void; demo: boolean }) {
  const win = ticket.subject !== 'mini';
  const v = !wide;
  const o = v ? 'v' : 'h';
  const n = win ? 'win' : 'mini';
  const W = v ? 342 : 780, H = v ? 489 : 231;
  const ink = win ? '#1B1420' : '#0E1E4A', ac = win ? '#A0142C' : '#17408A', sub = win ? '#4A3F4F' : '#3A4A72';
  const lin = win ? '#6E1020' : '#0F2A60', gold = win ? '#D9A63A' : '#B9C8E6';

  // 使用済みは開いたときだけ見る（このあと切ったら「開いた」まま見せる）
  const [phase, setPhase] = useState<Phase>(ticket.usedAt ? 'used' : 'idle');
  const [dx, setDx] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  const drag = useRef<{ id: number; x: number; k: number; m: number } | null>(null);
  const moved = useRef(false);

  // 画面の幅に合わせて縮める（袋の寸法のまま組んで transform で）
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setK(Math.min(1, (el.parentElement?.clientWidth || W) / W));
    fit();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    ro?.observe(el.parentElement ?? el);
    return () => ro?.disconnect();
  }, [W]);
  useEffect(() => () => { drag.current = null; }, []);
  // 使える日の判定は目安（Proxy が決める）: 開いたまま日をまたいだ・アプリに戻ったときに見直す
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const on = () => setNow(Date.now());
    document.addEventListener('visibilitychange', on);
    window.addEventListener('pageshow', on);
    // 使える時刻の始まりと終わりに見直す（24 時間より先は開き直しで）
    const ts = [ticket.usableFrom, ticket.usableUntil].map((at) => (at != null ? at - Date.now() : -1)).filter((ms) => ms > 0 && ms < 864e5).map((ms) => window.setTimeout(on, ms + 500));
    return () => {
      document.removeEventListener('visibilitychange', on);
      window.removeEventListener('pageshow', on);
      ts.forEach((t) => window.clearTimeout(t));
    };
  }, [ticket.usableFrom, ticket.usableUntil]);
  // 一覧を取り直して使用済みになった（別の端末で使った）
  useEffect(() => {
    if (ticket.usedAt) setPhase((p) => (p === 'idle' ? 'used' : p));
  }, [ticket.usedAt]);

  const used = phase === 'used';
  const early = !used && !demo && ticket.usableFrom != null && now < ticket.usableFrom;
  const expired = !used && !demo && ticket.usableUntil != null && now >= ticket.usableUntil;
  const canCut = (phase === 'idle' || phase === 'drag') && !early && !expired;
  const open = phase === 'tear' || phase === 'open' || used;

  const cut = async () => {
    setPhase('sending');
    setErr(null);
    const done = (usedAt: number) => {
      nySfx(TEAR, 0.02);
      setPhase('tear');
      window.setTimeout(() => setPhase('open'), 1000);
      onUsed(ticket.id, usedAt);
    };
    try {
      const r = demo ? await new Promise<{ usedAt: number }>((ok) => window.setTimeout(() => ok({ usedAt: Date.now() }), 250)) : await redeemTreeTicket(ticket.kind, ticket.id, ticket.sig);
      done(r.usedAt);
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      // もう使われていた（別の端末・前の通信）→ 開いた演出は出さず使用済みに
      if (code === 'TICKET_USED') {
        setDx(0);
        setPhase('used');
        onUsed(ticket.id, Date.now());
        return;
      }
      setErr(
        code === 'TICKET_INVALID' || code === 'NO_TICKET'
          ? 'このチケットは使えません。'
          : code === 'TICKET_NOT_YET'
            ? `このチケットは ${md(ticket.usableFrom)} だけ使えます。`
            : code === 'TICKET_EXPIRED'
              ? 'このチケットは期限切れです。'
              : '通信できませんでした。もう一度封を引いてください。',
      );
      setDx(0);
      setPhase('idle');
    }
  };

  const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!canCut) return;
    drag.current = { id: e.pointerId, x: e.clientX, k: k || 1, m: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* 古い WebView */
    }
    setErr(null);
    setPhase('drag');
  };
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const x = Math.max(0, (e.clientX - d.x) / d.k);
    d.m = Math.max(d.m, x);
    setDx(x);
  };
  const onUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    // 離した位置で決める（引いて戻したら切らない・既存のチケットと同じ）
    const pulled = Math.max(0, (e.clientX - d.x) / d.k);
    moved.current = d.m >= 4;   // 引いたあとの click は見本の「押すだけ」に数えない（いちばん引いた量で）
    if (e.type === 'pointerup' && pulled > CUT_PX) void cut();
    else {
      setDx(0);
      setPhase('idle');
    }
  };
  // 先生用の見本だけ: 押すだけでも切れる・もう一度押すと戻る（ボード R04）
  const onClick = () => {
    if (!demo || moved.current) {
      moved.current = false;
      return;
    }
    if (phase === 'open') {
      setPhase('idle');
      setDx(0);
    } else if (phase === 'idle') void cut();
  };

  const pts = v ? [[0, 56], [172, 130], [342, 53]] : [[684, 0], [619, 115], [691, 231]];
  const zig = v
    ? `polygon(0 5px,${Array.from({ length: 41 }, (_, i) => `${i * 2.5}% ${i % 2 ? 0 : 5}px`).join(',')},100% 100%,0 100%)`
    : `polygon(0 0,${Array.from({ length: 26 }, (_, i) => `${i % 2 ? '100%' : 'calc(100% - 5px)'} ${i * 4}%`).join(',')},0 100%)`;
  const note = used ? '' : early ? `${md(ticket.usableFrom)} になったら封を切れます` : expired ? '期限が過ぎました' : '先生へ提示してください';
  const flapStyle = { '--dx': `${phase === 'drag' ? dx : 0}px`, '--rt': `${phase === 'drag' ? Math.min(6, dx / 20) : 0}deg` } as CSSProperties;

  return (
    <>
      {/* 縦は切ったあと中の札が上へ 42px 出る → その分を空けておく */}
      <div ref={box} style={{ width: W * k, height: H * k, margin: '0 auto', marginTop: v ? 46 * k : 0 }}>
        <div
          className={`nyk ${o}${open ? ' open' : ''}${phase === 'tear' ? ' tear' : ''}${phase === 'drag' ? '' : ' snap'}${used ? ' used' : ''}${expired ? ' expired' : ''}`}
          style={{ width: W, height: H, transform: k === 1 ? undefined : `scale(${k})`, transformOrigin: '0 0' }}
          role="group"
          aria-label={`${win ? 'お年玉' : 'ミニチケット'}${used ? '（使用済み）' : ''}`}
        >
          <div className="nyk-gr">
            <div className="nyk-back" style={{ background: `repeating-linear-gradient(${v ? 0 : 90}deg,${lin} 0 12px,rgba(255,255,255,.07) 12px 14px),${lin}`, clipPath: zig }} />
            <div className="nyk-slip" style={v ? { left: 38, top: 24, width: 266, height: 150, borderColor: gold } : { left: 560, top: 36, width: 196, height: 159, borderColor: gold }}>
              <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', border: `1px solid ${gold}`, display: 'flex', ...(v ? { alignItems: 'flex-start', justifyContent: 'center', paddingTop: 16 } : { alignItems: 'center', justifyContent: 'flex-end', paddingRight: 16 }) }}>
                <span className="nyk-brush" style={{ color: ac, fontSize: v ? 34 : 30, lineHeight: 1.12, ...(v ? {} : { writingMode: 'vertical-rl', letterSpacing: '.04em' }) }}>海を制す</span>
              </div>
            </div>
            <img className="nyk-pix" src={`${A}${n}_${o}_body.png`} alt="" draggable={false} style={{ width: W, height: H }} />
            <div className="nyk-txt" style={{ left: 24, top: v ? 136 : 46, color: ink }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span className="nyk-brush" style={{ fontSize: v ? 62 : 60, lineHeight: 1.12 }}>{win ? 'お年玉' : '皆勤'}</span>
                <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 7 }}>
                  {win ? (
                    <span style={{ padding: '3px 9px', background: ac, color: '#FFF9F1', fontSize: 15, lineHeight: 1.2 }}>優勝</span>
                  ) : (
                    <span className="tt-arc" style={{ fontSize: 8, lineHeight: 1.5, color: ac }}>MINI<br />TICKET</span>
                  )}
                  {win ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 17, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
                      {ticket.team && <span style={{ width: 11, height: 11, background: teamColor(ticket.team.slot) }} />}
                      {ticket.team?.name ?? '優勝チーム'}
                    </span>
                  ) : (
                    <span style={{ fontSize: 16, lineHeight: 1.2, whiteSpace: 'nowrap' }}>全日 参戦</span>
                  )}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 14, color: sub, whiteSpace: 'nowrap' }}>{`${gradeLabel(ticket.grade)} · ${ticket.nickname}`}</span>
                <span style={{ padding: '4px 10px', border: `1.5px solid ${ac}`, color: ac, fontSize: 14, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{md(ticket.usableFrom)} のみ</span>
              </div>
              <span style={{ fontSize: 11, color: sub, whiteSpace: 'nowrap', minHeight: 13 }}>{note}</span>
            </div>
          </div>
          {!used && !early && !expired && (
            <svg className="nyk-dash" width={W} height={H} aria-hidden="true">
              <polyline points={pts.map(([a, b]) => `${a},${b}`).join(' ')} fill="none" stroke={ac} strokeWidth={2} strokeDasharray="6 5" />
            </svg>
          )}
          <div className="nyk-flap" style={flapStyle}>
            <img className="nyk-pix" src={`${A}${n}_${o}_flap.png`} alt="" draggable={false} style={{ width: W, height: H }} />
            {!early && !expired && (
              <span className="nyk-plate" style={{ ...(v ? { left: 111, top: 9, width: 120, height: 26 } : { left: 691, top: 176, width: 84, height: 42, flexDirection: 'column' }), background: ac }}>
                <Arrows c={win ? '#FFE9A0' : '#FFFFFF'} />
                <span className="tt-arc" style={{ fontSize: 8, lineHeight: 1, color: '#FFF9F1' }}>{phase === 'sending' ? '…' : 'SWIPE'}</span>
              </span>
            )}
          </div>
          {(canCut || (demo && phase === 'open')) && (
            <button
              type="button"
              className="nyk-hit"
              aria-label={phase === 'open' ? 'もう一度（見本）' : '封を横へ引いて切る'}
              style={v ? { left: 0, top: 0, width: 342, height: 130 } : { left: 606, top: 0, width: 174, height: 231 }}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onClick={onClick}
            />
          )}
          {used && (
            <span className="tt-arc nyk-used" style={{ ...(v ? { left: 96, top: 300 } : { left: 350, top: 88 }), borderColor: ac, color: ac }}>USED</span>
          )}
        </div>
      </div>
      {err && (
        <div className="tk-err" role="alert">
          {err}
        </div>
      )}
    </>
  );
}
