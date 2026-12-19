/**
 * ANCHOR TREE — チケット（2026-10-17 先生決定・実装手順_ロゴ・アリーナ・演出 §5.5）。
 * 2 種類: ABYSS チケット（ABYSS の開放条件を初めて満たした科目ごとに 1 枚・ボード TicketAbyss の深海配色）と、
 * 総合優勝のボーナスチケット（下）・LV.30 チケット（2026-10-19・トロフィーレベルがはじめて 30 に届いた科目ごとに 1 枚・
 * プラチナの面の配色・ロゴのボード「LV.30 チケット」）。使い方はどれも同じ（半券を切る・サーバで 1 回だけ）。
 * 2 シーズン（組）の総合チャンピオンに 1 枚。先生の 2 シーズン合算を超えていればプレミアム。
 * 表記は「SEASON n–n+1 総合チャンピオン」・学年 · ニックネーム・小さく「先生へ提示してください」だけ（特典・番号・期限は出さない）。
 * 使い方: 先生の前で半券（横向きは右端・縦向きは下端の点線から先）を横へスワイプして切り取る →
 * 半券の幅の 60% を超えて離したらサーバに使用を記録（1 回だけ）→ 半券が飛んでいき、以後はギザギザの切り口・グレー・USED。
 * 途中で離した・通信に失敗したら半券は元に戻る。使用済み（409 TICKET_USED）なら使用済みの表示にする。
 * 季節イベントのチケット（kind = 'event'・2026-10-20・季節イベントのボード Tickets）: ハロウィンの配色・「{科目} CLEAR」・MASTER 100% · TEST n%。
 * 使える日（usableFrom〜usableUntil・ハロウィンは 10/31 だけ）より前は半券を出さず「10/31 のみ使用可能」の札、過ぎたら期限切れ（判定は Proxy の時刻）
 */
import { useEffect, useRef, useState } from 'react';
import type { TreeTicket } from '../../lib/treeApi';
import { TreeApiError, gradeLabel, redeemTreeTicket } from '../../lib/treeApi';
import { Ico } from './TreeIcons';
import { rootClass } from './treeTheme';
import { EV_ASSET } from './event/evTheme';
import { EvDayTag } from './event/EvParts';
import { XMAS_MINI, XMAS_TICKET_AC, XmasTicketArt, XmasTicketLogo, xmasVariant } from './XmasTicketArt';
import { xmasSfx } from './event/xmas/xmasSfx';
import { ticketUse } from './event/xmas/xmasToastSeq';
import { NyTicket } from './event/newyear/NyTicket';
import '../../styles/tree-xmas-notice.css';
import '../../styles/tree-ticket.css';
import '../../styles/tree-event.css';

const BRAND = '/tree/brand/';
/** 半券をこれ以上引いて離したら切り取る（半券の幅に対する割合）*/
const CUT_RATIO = 0.6;
/** クリスマスのチケットの 2 つ目の差し色（ボード K01 の ac2・「TREE 34% · LIGHT x2」の行）*/
const XMAS_AC2: Record<number, string> = { 1: '#9FE6F2', 2: '#9FE6F2', 3: '#FFB3BD', 4: '#FFE9A0', 5: '#CFF4FA', 6: '#FF8A98', 7: '#FFE9A0', 8: '#3FD46A', 9: '#FFE9A0' };

interface Props {
  tickets: TreeTicket[];
  subjectName: (subject: string) => string;
  onUsed: (id: string, usedAt: number) => void;
  onBack: () => void;
  /**
   * 先生用のテスト（2026-10-17 先生の依頼）: 渡したチケットは見本。半券を切ってもサーバには記録せず、
   * 「もう一度試す」で元に戻せる（本物のチケットは先生アカウントには配られない）
   */
  demo?: boolean;
}

/** 幅 600px 以上は横向きのチケット（半券は右端）、それより狭いと縦向き（半券は下端）*/
function useWide() {
  const q = '(min-width: 600px)';
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(q).matches);
  useEffect(() => {
    if (!window.matchMedia) return;
    const m = window.matchMedia(q);
    const on = () => setWide(m.matches);
    m.addEventListener?.('change', on);
    return () => m.removeEventListener?.('change', on);
  }, []);
  return wide;
}

export function ArenaTicketScreen({ tickets, subjectName, onUsed, onBack, demo = false }: Props) {
  const wide = useWide();
  /** テストのやり直し（チケットを作り直して半券を戻す）*/
  const [round, setRound] = useState(0);
  // ABYSS チケットだけなら深海の画面・見出しは錨 + 「{科目} · ABYSS」、LV.30 / LV.50 だけなら ROUTE の画面・見出しはトロフィー +「{科目} · TROPHY」、
  // それ以外（総合優勝のチケットがある・混ざっている）はアリーナの画面
  const abyssOnly = tickets.length > 0 && tickets.every((t) => t.kind === 'abyss');
  const lvOnly = tickets.length > 0 && tickets.every((t) => t.kind === 'level30' || t.kind === 'level50');
  const evOnly = tickets.length > 0 && tickets.every((t) => t.kind === 'event');
  const subjects = [...new Set(tickets.map((t) => t.subject))];
  return (
    <div className={rootClass('tk-screen') + (abyssOnly ? ' is-abyss' : lvOnly ? ' is-lv30' : evOnly ? ' is-arena is-evtk' : ' is-arena')}>
      <div className="tr-ar-head">
        {evOnly && tickets[0]!.eventKind === 'xmas' ? (
          <XmasTicketLogo />
        ) : evOnly && tickets[0]!.eventKind === 'newyear' ? (
          // お正月: 見出しの絵は無い → トーストのぽち袋＋OTOSHIDAMA（Claude の仮）
          <>
            <img className="crown" src="/tree/newyear/toast/win.png" alt="" style={{ width: 20, imageRendering: 'pixelated' }} />
            <span className="tt-arc" style={{ fontSize: 12, color: '#FFE9A0', letterSpacing: '.08em' }}>OTOSHIDAMA</span>
          </>
        ) : evOnly ? (
          <>
            <img className="crown" src={EV_ASSET(tickets[0]!.eventKind ?? 'halloween').icon2x} alt="" style={{ width: 28, imageRendering: 'pixelated' }} />
            <img className="logo" src={EV_ASSET(tickets[0]!.eventKind ?? 'halloween').text} alt={tickets[0]!.eventName ?? 'EVENT'} style={{ height: 18, width: 'auto' }} />
          </>
        ) : lvOnly ? (
          <>
            <img className="crown" src={BRAND + 'icon_trophy_platinum.svg'} alt="" style={{ width: 24 }} />
            <span className="tk-lv30-head">{subjects.length === 1 ? `${subjectName(subjects[0]!)} · TROPHY` : 'TROPHY'}</span>
          </>
        ) : abyssOnly ? (
          <>
            <img className="crown" src={BRAND + 'icon_abyss.svg'} alt="" style={{ width: 26 }} />
            <span className="tk-abyss-head">{subjects.length === 1 ? `${subjectName(subjects[0]!)} · ABYSS` : 'ABYSS'}</span>
          </>
        ) : (
          <>
            <img className="crown" src={BRAND + 'icon_crown.svg'} alt="" style={{ width: 28 }} />
            <img className="logo" src={BRAND + 'arena_logo-1line.svg'} alt="CHAMPION ARENA" style={{ width: 160 }} />
          </>
        )}
        <button type="button" className="tr-ar-close" aria-label="閉じる" onClick={onBack}>
          <Ico id="i-close" size={16} />
        </button>
      </div>
      <div className="tk-body">
        {demo && <div className="tk-demo-note">先生用のテスト表示です。半券を切っても記録されません。</div>}
        {tickets.map((t) => (
          <div key={`${t.id}:${round}`} className="tk-item">
            {(tickets.length > 1 || demo) && (
              <div className="tk-cap">
                {demo
                  ? t.kind === 'abyss' ? 'ABYSS（見本）' : t.kind === 'level30' ? 'LV.30（見本）' : t.kind === 'level50' ? 'LV.50（見本）' : t.kind === 'event' ? 'イベント（見本）' : t.premium ? 'プレミアム（見本）' : '通常（見本）'
                  : t.eventKind === 'newyear' ? `${t.subject === 'mini' ? 'ミニチケット' : 'お年玉'} · ${t.eventName ?? 'RULE THE WAVES'}`
                  : `${t.subject === 'live' ? 'LIVE' : subjectName(t.subject)} · ${t.kind === 'abyss' ? 'ABYSS' : t.kind === 'level30' ? 'LV.30' : t.kind === 'level50' ? 'LV.50' : t.kind === 'event' ? (t.eventName ?? 'EVENT') : '総合優勝'}`}
              </div>
            )}
            {t.kind === 'event' && t.eventKind === 'newyear' ? (
              <NyTicket ticket={t} wide={wide} onUsed={onUsed} demo={demo} />
            ) : (
              <Ticket ticket={t} wide={wide} onUsed={onUsed} demo={demo} subjectName={subjectName(t.subject)} />
            )}
          </div>
        ))}
        {demo && (
          <button type="button" className="tr-ar-btn2" onClick={() => setRound((n) => n + 1)}>
            もう一度試す
          </button>
        )}
      </div>
    </div>
  );
}

/** ABYSS チケットの泡（小さな円・静止）*/
function Bubbles() {
  return (
    <div className="tk-bubbles" aria-hidden="true">
      <i style={{ left: '62%', top: '18%', width: 9, height: 9, borderColor: 'rgba(0,229,255,0.5)' }} />
      <i style={{ left: '78%', top: '52%', width: 6, height: 6, borderColor: 'rgba(208,139,255,0.55)' }} />
      <i style={{ left: '84%', top: '26%', width: 12, height: 12, borderColor: 'rgba(79,195,255,0.45)' }} />
    </div>
  );
}

/**
 * LV.30 / LV.50 チケットのレベルバー（シアン系 → ピンク系・ボードの pips）。n マスを 4 色に等分（マス i に C[min(3, floor(i / (n / 4)))]）。
 * LV.50 は横長 1 列・マス 6×7px／スマホ 25 マス × 2 段（2026-10-22 ボード「LV.50 チケット」・tree-ticket.css .tk-pips.is-50）
 */
const PIP_C = ['#D9FFF6', '#4FC3FF', '#B05BD6', '#FFB8E6'];
function Pips({ n }: { n: 30 | 50 }) {
  return (
    <div className={`tk-pips${n === 50 ? ' is-50' : ''}`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} style={{ background: PIP_C[Math.min(3, Math.floor(i / (n / 4)))] }} />
      ))}
    </div>
  );
}

/** LV.30 / LV.50 チケットのキラ（ドットの十字・静止）*/
const SPARK = 'M2 0h1v2h2v1H3v2H2V3H0V2h2z';
function Sparks() {
  return (
    <div className="tk-sparks" aria-hidden="true">
      <svg viewBox="0 0 5 5" width="12" height="12" style={{ left: '66%', top: 30 }}><path d={SPARK} fill="#D9FFF6" /></svg>
      <svg viewBox="0 0 5 5" width="8" height="8" style={{ left: '84%', top: 74 }}><path d={SPARK} fill="#FFB8E6" /></svg>
      <svg viewBox="0 0 5 5" width="10" height="10" style={{ left: '89%', top: 30 }}><path d={SPARK} fill="#B05BD6" /></svg>
    </div>
  );
}

function Arrows() {
  return (
    <svg className="tk-arrows" width="54" height="22" viewBox="0 0 54 22" fill="none" strokeWidth="3" aria-hidden="true">
      <path d="M4 3l8 8-8 8M22 3l8 8-8 8M40 3l8 8-8 8" />
    </svg>
  );
}

type Phase = 'idle' | 'drag' | 'snap' | 'sending' | 'fly' | 'used';

function Ticket({ ticket, wide, onUsed, demo, subjectName }: { ticket: TreeTicket; wide: boolean; onUsed: (id: string, usedAt: number) => void; demo: boolean; subjectName: string }) {
  const [phase, setPhase] = useState<Phase>(ticket.usedAt ? 'used' : 'idle');
  const [dx, setDx] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  /** 半券の幅（引き始めに測る）*/
  const [stubW, setStubW] = useState(1);
  const stub = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; w: number } | null>(null);

  useEffect(() => {
    if (ticket.usedAt) setPhase('used');
  }, [ticket.usedAt]);

  const used = phase === 'used';
  const abyss = ticket.kind === 'abyss';
  // LV.30 と LV.50 は同じ見た目（文字・マスの数だけ違う・2026-10-22）
  const lv50 = ticket.kind === 'level50';
  const lv30 = ticket.kind === 'level30' || lv50;
  const ev = ticket.kind === 'event';
  /** クリスマスの抽選のチケット（①〜⑨の絵・ボード K01）*/
  const xm = ev && ticket.eventKind === 'xmas';
  const xv = xm ? xmasVariant((ticket as { variant?: number | null }).variant) : 0;
  /** ライブのミニチケット（ボード K02・抽選とは別に 1 枚）*/
  const mini = xv === XMAS_MINI;
  const premium = ticket.kind === 'grand' && ticket.premium;
  const [s1, s2] = ticket.pair ?? [];
  const title = abyss
    ? `${subjectName} ABYSS 開放`
    : lv30
      ? `${subjectName} トロフィーレベル ${lv50 ? 50 : 30} 達成`
      : xm
        ? mini ? 'ライブを見た' : xv === 9 ? '扉の奥の難問 CLEAR' : 'サンタさんからのプレゼント'
      : ev
        ? `${subjectName} CLEAR`
        : `SEASON ${s1?.n ?? ''}–${s2?.n ?? ''} 総合チャンピオン`;
  // 季節イベント: 使える日だけ半券を出す（表示は目安・使えるかは Proxy の時刻で決まる）
  const now = Date.now();
  const evEarly = ev && !used && ticket.usableFrom != null && now < ticket.usableFrom && !demo;
  const evExpired = ev && !used && ticket.usableUntil != null && now >= ticket.usableUntil && !demo;
  const evAsset = ev && !xm ? EV_ASSET(ticket.eventKind ?? 'halloween') : null;
  const who = `${gradeLabel(ticket.grade)} · ${ticket.nickname}`;

  // クリスマスのチケットだけ、半券が飛ぶときに紙を裂く「ビリッ」・はんこの「ドン」・鐘（ボード A07-7）
  const flySfx = () => {
    if (xm) xmasSfx(ticketUse, 0.05);
  };
  const cut = async () => {
    setPhase('sending');
    try {
      // 先生用のテストはサーバに送らない（通信の間を少しだけ再現）
      const r = demo ? await new Promise<{ usedAt: number }>((ok) => window.setTimeout(() => ok({ usedAt: Date.now() }), 250)) : await redeemTreeTicket(ticket.kind, ticket.id, ticket.sig);
      flySfx();
      setPhase('fly');
      window.setTimeout(() => {
        setPhase('used');
        onUsed(ticket.id, r.usedAt);
      }, 460);
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      if (code === 'TICKET_USED') {
        flySfx();
        setPhase('fly');
        window.setTimeout(() => {
          setPhase('used');
          onUsed(ticket.id, Date.now());
        }, 460);
        return;
      }
      setErr(
        code === 'TICKET_INVALID' || code === 'NO_TICKET'
          ? 'このチケットは使えません。'
          : code === 'TICKET_NOT_YET'
            ? 'このチケットはまだ使えません（使える日だけ切り取れます）。'
            : code === 'TICKET_EXPIRED'
              ? 'このチケットは期限切れです。'
              : '通信できませんでした。もう一度切り取ってください。'
      );
      setDx(0);
      setPhase('snap');
    }
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== 'idle' && phase !== 'snap') return;
    const el = stub.current;
    if (!el) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, w: el.offsetWidth || 1 };
    setStubW(el.offsetWidth || 1);
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* 古い WebView */
    }
    setErr(null);
    setPhase('drag');
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    setDx(Math.max(0, e.clientX - d.x));
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const pulled = Math.max(0, e.clientX - d.x);
    if (e.type === 'pointerup' && pulled > d.w * CUT_RATIO) {
      setDx(pulled);
      void cut();
    } else {
      setDx(0);
      setPhase('snap');
    }
  };

  // 引いた量に応じて少し傾ける（横向き 9°・縦向き 6° まで）。飛ぶときは画面の外へ
  const w = stubW;
  const tilt = Math.min(1, dx / w) * (wide ? 9 : 6);
  const stubStyle: React.CSSProperties =
    phase === 'fly'
      ? { transform: `translate(${Math.max(dx, w) * 1.6}px, ${wide ? 40 : 60}px) rotate(${wide ? 28 : 22}deg)` }
      : { transform: dx ? `translateX(${dx}px) rotate(${tilt}deg)` : undefined };

  return (
    <>
      <div
        className={`tk ${wide ? 'tk--h' : 'tk--v'}${premium ? ' is-premium' : ''}${abyss ? ' is-abyss' : ''}${lv30 ? ' is-lv30' : ''}${ev ? ' is-event' : ''}${xm ? ` is-xmas${xv === 9 ? ' is-boss' : ''}` : ''}${ev && (evEarly || evExpired) ? ' no-stub' : ''}${used ? ' is-used' : ''}${evExpired ? ' is-expired' : ''}`}
        style={xm ? ({ '--xn-ac': XMAS_TICKET_AC[xv] } as React.CSSProperties) : undefined}
        role="group"
        aria-label={`${abyss ? 'ABYSS チケット' : lv30 ? `LV.${lv50 ? 50 : 30} チケット` : mini ? 'ミニチケット' : ev ? 'イベントのボーナスチケット' : 'ボーナスチケット'} ${title}${used ? '（使用済み）' : evExpired ? '（期限切れ）' : ''}`}
      >
        <div className="tk-main">
          <div className="tk-face">
            {premium && <div className="tk-shine" aria-hidden="true" />}
            {abyss && <Bubbles />}
            {lv30 && !used && <Sparks />}
            <div className="tk-content">
              <div className="tk-brand">
                {xm ? (
                  <span style={mini ? { display: 'flex', alignItems: 'center', gap: 10 } : { display: 'contents' }}>
                    <XmasTicketArt variant={xv} size={wide ? 56 : 72} className="tk-crown xn-tart" />
                    {mini && (
                      <span style={{ alignSelf: 'center', padding: '6px 7px', background: '#FF3B53', color: '#1A0004', fontFamily: "'Press Start 2P', monospace", fontSize: 8, lineHeight: 1 }}>
                        LIVE
                      </span>
                    )}
                  </span>
                ) : (
                  <img className="tk-crown" src={evAsset ? evAsset.icon2x : BRAND + (abyss ? 'icon_abyss.svg' : lv30 ? 'icon_trophy_platinum.svg' : 'icon_crown.svg')} alt="" />
                )}
                <div className="tk-words">
                  {xm ? <XmasTicketLogo /> : <img
                    className="tk-champion"
                    src={evAsset ? evAsset.text2 : BRAND + (abyss ? 'text_abyss.svg' : lv50 ? 'text_lv50.svg' : lv30 ? 'text_lv30.svg' : 'text_champion.svg')}
                    alt={ev ? ticket.eventName ?? 'EVENT' : abyss ? 'ABYSS' : lv30 ? `LV.${lv50 ? 50 : 30}` : 'CHAMPION'}
                  />}
                  {premium && <img className="tk-premium" src={BRAND + 'text_premium.svg'} alt="PREMIUM" />}
                  {!used && !(premium && wide) && <div className="tk-bonus">{mini ? 'MINI TICKET' : 'BONUS TICKET'}</div>}
                </div>
              </div>
              {!used && premium && wide && <div className="tk-bonus">BONUS TICKET</div>}
              <div className="tk-title">{title}</div>
              {mini && (
                <div className="tk-evline" style={{ color: '#FFE9A0' }}>
                  LIVE 12/23 · 23:00
                </div>
              )}
              {xm && !mini && (xv === 9 || ticket.xmas) && (
                // K01: 塾のツリーの完成度とその子の灯りの数（⑨ は BOSS CLEAR を前に）。数が無い（古い Proxy）ときは ⑨ の BOSS CLEAR だけ
                <div className="tk-evline" style={{ color: XMAS_AC2[xv] }}>
                  {[xv === 9 ? 'BOSS CLEAR' : '', ticket.xmas ? `TREE ${ticket.xmas.tree}%` : '', ticket.xmas && xv !== 9 ? `LIGHT x${ticket.xmas.lights}` : ''].filter(Boolean).join(' · ')}
                </div>
              )}
              {ev && !xm && <div className="tk-evline">MASTER 100% · TEST {Math.round((ticket.testRate ?? 0) * 100)}%</div>}
              {lv30 && !used && <Pips n={lv50 ? 50 : 30} />}
              <div className="tk-who">{who}</div>
              {!wide && !used && <div className="tk-show">先生へ提示してください</div>}
              {ev && !used && !evExpired && ticket.usableFrom != null && (
                <div className="tk-daytag">
                  <EvDayTag from={ticket.usableFrom} />
                </div>
              )}
            </div>
            {wide && !used && <div className="tk-show">先生へ提示してください</div>}
            {evExpired && <div className="tk-expired">EXPIRED</div>}
          </div>
        </div>
        {!used && !evEarly && !evExpired && (
          <>
            <div
              ref={stub}
              className={`tk-stub${dx > 0 || phase === 'fly' ? ' is-moving' : ''}${phase === 'snap' ? ' is-snap' : ''}${phase === 'fly' ? ' is-fly' : ''}`}
              style={stubStyle}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onTransitionEnd={() => phase === 'snap' && setPhase('idle')}
              aria-label="半券（横へスワイプして切り取ると使用済みになります）"
            >
              <div className="tk-face">
                {premium && <div className="tk-shine" aria-hidden="true" />}
                <Arrows />
                <span className="tk-swipe">{phase === 'sending' ? '…' : 'SWIPE'}</span>
              </div>
            </div>
            <span className="tk-notch a" aria-hidden="true" />
            <span className="tk-notch b" aria-hidden="true" />
          </>
        )}
        {used && <div className="tk-used">USED</div>}
      </div>
      {err && (
        <div className="tk-err" role="alert">
          {err}
        </div>
      )}
    </>
  );
}
