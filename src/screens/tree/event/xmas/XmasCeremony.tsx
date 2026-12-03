/**
 * クリスマス — ライブ（A05・12/23 23 時〜24 時）・点灯式とふりかえり（E06・E07・12/24）。
 *   点灯式: 12/24 にはじめて開いたとき 1 回だけ（XmasFlow が state.ceremony で開く・始まった時点で markXmasSeen({ ceremony: true })）。
 *     1 灯り（飾った順に 17 段・0.35 秒ずつ・自分の分は強く）→ 2 成績推移 → 3 苦手な分野と種類 → 4 シークレットサンタの贈り主 → 5 みんなの数字。
 *     贈り主をまだ見ていない子（state.reveal）には 12/24 中に贈り主の場面だけ（ceremony が false のとき）。見た箱は markXmasSeen({ reveal })
 *     Proxy は灯りの日付を返さない → 「1 日ずつ」は飾った順を 17 段に等分して灯す（DAY の表示はしない）
 *   ふりかえり: 成績推移・苦手・種類・全体の正答率（自分の解答だけ・GET /tree/xmas/recap）。カードを画像で保存（PlayShot と同じ modern-screenshot）。「伸び」は出さない
 *   ライブ: 12/23 23:00〜24:00 に開いている人の画面で同じ演出（イルカ 2 頭のそりが降りて塔の横に着く・約 10 秒）。時刻はサーバー（state.event.now）。
 *     22:55〜23:00 に E01 を開いている人は入口の行が数え、23:00 ちょうどに始める（問い合わせない）
 * 動きは transform / opacity だけ。アニメーションが動かない端末でも最後の状態（灯った・着いた）が見える
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { XmasRecap, XmasState } from '../../../../lib/treeApi';
import { fetchXmasRecap, markXmasSeen } from '../../../../lib/treeApi';
import { PxBack, PxOrnament, XMAS_ASSET, XMAS_GOLD, XMAS_SUBJECT_JA, XmasLogo, bubbleXY, decodeColors, decodeXmasTree, slotXY, smallXY, xmasColor } from './XmasParts';
import { lightingStep, pctOf, trendXY } from './xmasRecapMath';
import { XMAS_SEQ, xmasSfx } from './xmasSfx';
import type { XmasEntry, XmasSub, XmasSubProps } from './xmasTypes';
import '../../../../styles/tree-xmas.css';
import '../../../../styles/tree-xmas-ceremony.css';

const STEPS = 17;
const STEP_MS = 350;
const SUBJ_COLOR: Record<string, string> = {
  chemistry: '#1A9AD6',
  biology: '#E4566F',
  'chemistry-basic': '#2EA875',
  'biology-basic': '#C08ED8',
  'earth-basic': '#E28B6A',
};
const TYPE_JA: Record<string, string> = { tf: '正誤', calc: '計算', reason: '考察' };

/** サーバーの時刻（開いたときの state.event.now と端末の時計の差で進める）*/
function useServerNow(state: XmasState, tick = 1000) {
  const off = useRef((state.event?.now ?? Date.now()) - Date.now());
  const [now, setNow] = useState(() => Date.now() + off.current);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now() + off.current), tick);
    return () => window.clearInterval(t);
  }, [tick]);
  return now;
}

/* ── E01 の入口（今夜のライブ・ふりかえり）── */
export const ceremonyEntry: XmasEntry = (p) => <CeremonyEntry {...p} />;

function CeremonyEntry({ state, open }: { state: XmasState; open: (sub: XmasSub) => void }) {
  const now = useServerNow(state);
  const live = state.live;
  const fired = useRef(false);
  const before = live ? live.from - now : Infinity;
  // 22:55〜23:00 に開いている人: 23:00 ちょうどにライブへ（1 回だけ）
  useEffect(() => {
    if (!live || fired.current || state.event?.phase !== 'open') return;
    if (before <= 0 && now < live.until && before > -5000) {
      fired.current = true;
      open('live');
    }
  }, [before, now, live, open, state.event?.phase]);
  const rows: ReactNode[] = [];
  if (live && state.event?.phase === 'open') {
    const day = (ms: number) => new Date(ms + 9 * 3600_000).toISOString().slice(0, 10);
    if (now >= live.from && now < live.until) {
      rows.push(
        <button key="live" type="button" className="xm-btn2 xm-px2 is-on xmc-entry" onClick={() => open('live')}>
          <span className="xmc-livechip xm-arc">LIVE</span>
          <span className="xm-dot">サンタが来ている</span>
        </button>,
      );
    } else if (now < live.from && day(now) === day(live.from)) {
      const near = before <= 5 * 60_000;
      const s = Math.max(0, Math.ceil(before / 1000));
      rows.push(
        <div key="tonight" className="xm-row xmc-entry-row">
          <span className="xmc-livechip xm-arc">TONIGHT</span>
          <span className="xm-arc" style={{ fontSize: 9, color: '#FF8A98' }}>
            {near ? `あと ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '23:00-24:00'}
          </span>
        </div>,
      );
    }
  }
  if (state.me && state.me.tried > 0 && state.event?.phase !== 'soon') {
    rows.push(
      <button key="recap" type="button" className="xm-btn2 xm-px2 xmc-entry" onClick={() => open('recap')}>
        <span className="xm-dot">ふりかえり</span>
        <span className="xm-arc" style={{ fontSize: 8, marginLeft: 'auto' }}>▶</span>
      </button>,
    );
  }
  return rows.length ? <>{rows}</> : null;
}

/* ── 場面（点灯式・ライブ共通。灯りは step 以下の段だけ点く）── */
function SceneLayer({ state, step, children }: { state: XmasState; step: number; children?: ReactNode }) {
  const full = state.config?.full ?? 400;
  const lights = decodeXmasTree(state.tree?.tree ?? '', full);
  const mine = new Set(state.me?.mine ?? []);
  const smalls = decodeColors(state.tree?.smalls ?? '');
  const n = lights.length;
  let bub = 0;
  const vw = typeof window === 'undefined' ? 390 : Math.min(window.innerWidth, 600);
  const scale = vw / 1074;
  return (
    <div className="xmc-scene-wrap" style={{ width: vw, height: Math.round(1704 * scale * 0.62) }}>
      <div className="xmc-scene" style={{ transform: `scale(${scale})` }}>
        <img className="xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 1074, height: 1704 }} draggable={false} />
        {smalls.map((c, i) => {
          const on = lightingStep(i, smalls.length, STEPS) <= step;
          const col = xmasColor(c);
          const [x, y] = smallXY(i);
          return <span key={`s${i}`} className="xm-small" style={{ left: x, top: y, background: col, boxShadow: `0 0 10px 2px ${col}`, opacity: on ? 0.85 : 0 }} />;
        })}
        {lights.map((l, i) => {
          const on = lightingStep(i, n, STEPS) <= step;
          const me = mine.has(l.seq);
          const c = l.kind === 'gold' ? XMAS_GOLD : l.first ? '#FFE9A0' : xmasColor(l.color);
          const [x, y] = l.slot == null ? bubbleXY(bub++) : slotXY(l.slot);
          const g = me ? 44 : l.kind === 'gold' ? 33 : 21;
          return (
            <span key={l.seq} className={`xmc-light${me ? ' is-me' : ''}`} style={{ left: x, top: y, opacity: on ? 1 : 0.08 }}>
              <span className="xmc-halo" style={{ left: 4 - g / 2, top: 6 - g / 2, width: g, height: g, background: `radial-gradient(circle,${me ? '#FFFFFF' : c} 0,rgba(0,0,0,0) 68%)` }} />
              <PxOrnament color={c} size={9} />
            </span>
          );
        })}
        {state.tree?.star && step >= STEPS - 1 && (
          <img className="xm-pix" src={`${XMAS_ASSET}topper_star.png`} alt="頂上の星" style={{ position: 'absolute', left: 506, top: 408, width: 74, height: 78, filter: 'drop-shadow(0 0 14px rgba(255,236,170,.95))' }} />
        )}
        {children}
      </div>
    </div>
  );
}

/* ── 点灯式（E06）── */
type CStep = 'light' | 'trend' | 'weak' | 'giver' | 'all';

export function XmasCeremonyScreen({ state, onClose }: XmasSubProps) {
  const revealOnly = !state.ceremony;
  const givers = state.reveal ?? [];
  const order: CStep[] = revealOnly ? ['giver'] : ['light', 'trend', 'weak', ...(givers.length ? (['giver'] as CStep[]) : []), 'all'];
  const [i, setI] = useState(0);
  const cur = order[i] ?? 'all';
  const [step, setStep] = useState(0);
  const recap = useRecap(!revealOnly);
  const markedRef = useRef(false);

  // 「見た」は点灯が始まった時点（途中で閉じてももう流れない・11-04 先生）
  useEffect(() => {
    if (revealOnly || markedRef.current) return;
    markedRef.current = true;
    void markXmasSeen({ ceremony: true }).catch(() => {});
  }, [revealOnly]);
  // 贈り主の場面を出したら、その箱は見た
  const revealed = useRef(false);
  useEffect(() => {
    if (cur !== 'giver' || revealed.current || !givers.length) return;
    revealed.current = true;
    void markXmasSeen({ reveal: givers.map((g) => g.id) }).catch(() => {});
  }, [cur, givers]);
  // 1 日 0.35 秒ずつ灯る（setInterval で段を進める＝CSS のアニメが止まる端末でも灯る）
  useEffect(() => {
    if (cur !== 'light') return;
    xmasSfx(XMAS_SEQ.lighting);
    const t = window.setInterval(() => setStep((s) => (s >= STEPS - 1 ? s : s + 1)), STEP_MS);
    return () => window.clearInterval(t);
  }, [cur]);
  const lit = step >= STEPS - 1;
  const next = () => (i + 1 < order.length ? setI(i + 1) : onClose());
  const count = state.tree?.count ?? 0;
  const litCount = Math.round((count * (step + 1)) / STEPS);

  return (
    <div className="xm-root xmc-root">
      {cur === 'light' ? (
        <div className="xmc-light-page">
          <div className="xmc-top">
            <span className="xmc-chip xm-arc">LIGHTING · 12/24</span>
            <span className="xm-arc xmc-count">
              {lit ? count : litCount}
              <span className="xm-dot"> 個</span>
            </span>
          </div>
          <SceneLayer state={state} step={step} />
          <div className="xmc-foot">
            {lit && <XmasLogo size="head" />}
            <span style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
              {!lit && (
                <button type="button" className="xm-btn2 xm-px2" onClick={() => setStep(STEPS - 1)}>
                  <span className="xm-dot">とばす</span>
                </button>
              )}
              {lit && (
                <button type="button" className="xm-btn2 xm-px2 is-on" onClick={next}>
                  <span className="xm-dot">つぎへ ▶</span>
                </button>
              )}
            </span>
          </div>
        </div>
      ) : (
        <div className="xm-page">
          <div className="xm-page-body">
            {cur === 'trend' && <TrendCard recap={recap} state={state} />}
            {cur === 'weak' && <WeakCard recap={recap} />}
            {cur === 'giver' && <GiverCard givers={givers} />}
            {cur === 'all' && <AllCard state={state} />}
            <button type="button" className="xm-cta xm-px2" onClick={next}>
              <span className="xm-px2">
                <span className="xm-dot" style={{ fontSize: 16 }}>
                  {i + 1 < order.length ? 'つぎへ ▶' : 'ツリーを見る'}
                </span>
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function useRecap(on = true) {
  const [r, setR] = useState<XmasRecap | null | 'error'>(null);
  useEffect(() => {
    if (!on) return;
    let alive = true;
    fetchXmasRecap()
      .then((x) => alive && setR(x.recap))
      .catch(() => alive && setR('error'));
    return () => {
      alive = false;
    };
  }, [on]);
  return r;
}

function Head({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="xmc-head">
      <span className="xm-arc xmc-tag">{tag}</span>
      <h2 className="xm-dot xmc-title">{title}</h2>
    </div>
  );
}

function Loading({ r }: { r: XmasRecap | null | 'error' }) {
  return <p className="xm-note xm-dot">{r === 'error' ? 'ふりかえりを読み込めませんでした。' : r === null ? '読み込み中…' : 'まだマーク演習の記録がありません。'}</p>;
}

/* 2 成績推移（1 回ずつ・日付の位置・科目ごとの線・80% / 95% の点線）*/
function TrendCard({ recap, state }: { recap: XmasRecap | null | 'error'; state: XmasState }) {
  const ev = state.event!;
  const W = 300;
  const H = 150;
  const r = recap && recap !== 'error' ? recap : null;
  const plays = r?.plays ?? [];
  const subjects = [...new Set(plays.map((p) => p.subject))];
  const line = (y: number) => Math.round((1 - y) * H * 10) / 10;
  return (
    <div className="xm-box xmc-card">
      <Head tag="YOUR LIGHT" title="あなたの成績推移" />
      {!r || !plays.length ? (
        <Loading r={recap} />
      ) : (
        <>
          <div className="xm-row" style={{ alignItems: 'baseline', gap: 14 }}>
            <span className="xm-dot xm-note">全体の正答率</span>
            <span className="xm-arc xm-chrome xm-gold" style={{ fontSize: 20 }}>
              {pctOf(r.overall.correct, r.overall.total)}%
            </span>
            <span className="xm-dot xm-note" style={{ marginLeft: 'auto' }}>
              挑戦 <span className="xm-arc" style={{ fontSize: 10, color: '#EAF6FF' }}>{plays.length}</span> 回
            </span>
          </div>
          <svg viewBox={`-6 -8 ${W + 60} ${H + 26}`} className="xmc-chart" role="img" aria-label="成績推移のグラフ">
            {[r.lines.gold, r.lines.orn].map((v, k) => (
              <g key={k}>
                <line x1={0} x2={W} y1={line(v)} y2={line(v)} stroke={k ? '#9FE6F2' : XMAS_GOLD} strokeOpacity={0.6} strokeDasharray="4 4" />
                <text x={W + 4} y={line(v) + 3} fontSize={8} fill={k ? '#9FE6F2' : XMAS_GOLD}>
                  {Math.round(v * 100)}%
                </text>
              </g>
            ))}
            <line x1={0} x2={W} y1={H} y2={H} stroke="rgba(234,246,255,.25)" />
            {subjects.map((s) => {
              const pts = plays.filter((p) => p.subject === s).map((p) => ({ xy: trendXY(p.at, p.total ? p.correct / p.total : 0, ev.startAt, ev.endAt, W, H), p }));
              const c = SUBJ_COLOR[s] ?? '#EAF6FF';
              const last = pts[pts.length - 1]!;
              return (
                <g key={s}>
                  {pts.length > 1 && <polyline points={pts.map((q) => q.xy.join(',')).join(' ')} fill="none" stroke={c} strokeWidth={2} />}
                  {pts.map((q, k) => (
                    <g key={k}>
                      <circle cx={q.xy[0]} cy={q.xy[1]} r={3.5} fill={c} />
                      {(q.p.judge === 'orn' || q.p.judge === 'gold') && <circle cx={q.xy[0]} cy={q.xy[1]} r={1.5} fill="#FFFFFF" />}
                    </g>
                  ))}
                  <text x={Math.min(W - 2, last.xy[0] + 6)} y={last.xy[1] - 6} fontSize={9} fill={c}>
                    {XMAS_SUBJECT_JA[s] ?? s}
                  </text>
                </g>
              );
            })}
          </svg>
        </>
      )}
    </div>
  );
}

/* 3 苦手な分野と種類 */
function WeakCard({ recap }: { recap: XmasRecap | null | 'error' }) {
  const r = recap && recap !== 'error' ? recap : null;
  const worst = r?.weak[0] ?? null;
  const types = r ? Object.entries(r.types).filter(([k]) => TYPE_JA[k]) : [];
  return (
    <div className="xm-box xmc-card">
      <Head tag="NEXT LIGHT" title="苦手な分野と種類" />
      {!r || (!r.weak.length && !types.length) ? (
        <Loading r={recap} />
      ) : (
        <>
          {worst && (
            <div className="xmc-worst">
              <span className="xm-dot xm-note">いちばん苦手</span>
              <span className="xm-dot" style={{ fontSize: 16 }}>
                {worst.name}
              </span>
              <span className="xm-arc" style={{ fontSize: 16, color: '#FF8A98' }}>
                {pctOf(worst.correct, worst.total)}%
              </span>
              <span className="xm-dot xm-note">
                {worst.total} 問中 {worst.correct} 問正解 · ROUTE で復習できる
              </span>
            </div>
          )}
          {r.weak.length > 0 && (
            <>
              <span className="xm-dot xm-note">分野（正答率の低い順）</span>
              {r.weak.map((f) => (
                <Bar key={`${f.subject}|${f.field}`} label={f.name} sub={`${f.total} 問`} pct={pctOf(f.correct, f.total)} color={SUBJ_COLOR[f.subject] ?? '#9FE6F2'} orn={Math.round(r.lines.orn * 100)} />
              ))}
            </>
          )}
          {types.length > 0 && (
            <>
              <span className="xm-dot xm-note">種類</span>
              {types.map(([k, v]) => (
                <Bar key={k} label={TYPE_JA[k]!} sub={`${v.total} 問`} pct={pctOf(v.correct, v.total)} color="#55BDCE" orn={Math.round(r.lines.orn * 100)} />
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}

function Bar({ label, sub, pct, color, orn }: { label: string; sub: string; pct: number; color: string; orn: number }) {
  return (
    <div className="xmc-bar-row">
      <span className="xm-dot xmc-bar-label">{label}</span>
      <span className="xmc-bar" aria-label={`${label} ${pct}%`}>
        <span style={{ width: `${pct}%`, background: color }} />
        <i style={{ left: `${orn}%` }} />
      </span>
      <span className="xm-arc xmc-bar-pct">{pct}%</span>
      <span className="xm-dot xmc-bar-sub">{sub}</span>
    </div>
  );
}

/* 4 シークレットサンタの贈り主 */
function GiverCard({ givers }: { givers: NonNullable<XmasState['reveal']> }) {
  return (
    <div className="xm-box xmc-card">
      <Head tag="SECRET SANTA" title="あなたにプレゼントを贈ったのは" />
      {givers.map((g) => (
        <div key={g.id} className="xmc-giver">
          <img className="xm-pix" src={`${XMAS_ASSET}character.png`} alt="" style={{ width: 58, height: 54 }} />
          <span className="xm-dot" style={{ fontSize: 18 }}>
            {g.from ? `${g.from.grade} ${g.from.nickname}` : 'だれか'}
          </span>
        </div>
      ))}
    </div>
  );
}

/* 5 みんなで灯した海 */
function AllCard({ state }: { state: XmasState }) {
  const t = state.tree;
  const smalls = Math.floor((t?.smalls ?? '').length / 2);
  const stat = (label: string, v: ReactNode, unit = '') => (
    <div className="xmc-stat">
      <span className="xm-dot xm-note">{label}</span>
      <span>
        <span className="xm-arc" style={{ fontSize: 16, color: '#EAF6FF' }}>{v}</span>
        <span className="xm-dot xm-note"> {unit}</span>
      </span>
    </div>
  );
  return (
    <div className="xm-box xmc-card">
      <Head tag="ALL OF US" title="みんなで灯した海" />
      <div className="xmc-stats">
        {stat('オーナメント', t?.count ?? 0, `個（金 ${t?.golds ?? 0}）`)}
        {stat('小さな光', smalls, '個')}
        {stat('鐘 · 箱 · 扉', `${state.bells?.rung ? '鳴った' : '—'} · ${state.box?.open ? '開いた' : '—'} · ${state.door?.firstOpened ? '開いた' : '—'}`)}
        {stat('チケット抽選', t?.tickets ?? 0, '枚 · 12/25 5:00')}
      </div>
    </div>
  );
}

/* ── ふりかえり（E07・12/25 までいつでも）── */
export function XmasRecapScreen({ state, onClose }: XmasSubProps) {
  const recap = useRecap();
  const card = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const save = async () => {
    const el = card.current;
    if (!el || saving) return;
    setSaving(true);
    setErr(null);
    try {
      const { domToCanvas } = await import('modern-screenshot');
      const canvas = await domToCanvas(el, { scale: Math.min(2, window.devicePixelRatio || 1), backgroundColor: '#040B1A' });
      const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/png'));
      if (!blob) throw new Error('blob');
      const file = new File([blob], `let-there-be-light-${Date.now()}.png`, { type: 'image/png' });
      let shared = false;
      try {
        if (typeof navigator.share === 'function' && navigator.canShare?.({ files: [file] })) {
          await navigator.share({ files: [file] });
          shared = true;
        }
      } catch {
        shared = true; // キャンセル
      }
      if (!shared) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      }
    } catch {
      setErr('画像を作れませんでした。もう一度お試しください。');
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="xm-root">
      <div className="xm-page">
        <div className="xm-page-body">
          <div className="xm-page-head">
            <button type="button" className="xm-iconbtn xm-px2" aria-label="ツリーへ戻る" onClick={onClose}>
              <PxBack />
            </button>
            <h1 className="xm-dot" style={{ margin: 0, fontSize: 20, fontWeight: 'normal' }}>
              ふりかえり
            </h1>
          </div>
          <div ref={card} className="xmc-shot">
            <XmasLogo size="head" style={{ marginBottom: 4 }} />
            <TrendCard recap={recap} state={state} />
            <WeakCard recap={recap} />
          </div>
          {err && <p className="xm-msg xm-dot" style={{ margin: 0 }}>{err}</p>}
          <button type="button" className="xm-btn2 xm-px2" disabled={saving || !recap || recap === 'error'} onClick={() => void save()} style={{ height: 48 }}>
            <span className="xm-dot">{saving ? '画像を作っています…' : '画像で保存'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── ライブ（A05）── */
export function XmasLiveScreen({ state, onClose }: XmasSubProps) {
  const now = useServerNow(state, 250);
  const from = state.live?.from ?? 0;
  const until = state.live?.until ?? 0;
  const [t0, setT0] = useState<number | null>(null);
  // 23:00 より前に開いた（入口の数え）ときは 23:00 ちょうどに始める・後なら開いたときに始める
  useEffect(() => {
    if (t0 != null || now < from) return;
    setT0(Date.now());
    xmasSfx(XMAS_SEQ.live);
  }, [now, from, t0]);
  const sec = t0 == null ? -1 : (Date.now() - t0) / 1000;
  const ring = sec >= 4.6;
  const words = sec >= 5.4;
  const over = until > 0 && now >= until;
  return (
    <div className="xm-root xmc-root">
      <div className="xmc-light-page">
        <div className="xmc-top">
          <XmasLogo size="head" />
          <span className="xmc-livechip xm-arc" style={{ marginLeft: 'auto' }}>
            LIVE
          </span>
        </div>
        <SceneLayer state={state} step={STEPS - 1}>
          <span className="xmc-pillar" aria-hidden="true" />
          {ring && (
            <>
              <span className="xmc-ring" aria-hidden="true" />
              <span className="xmc-ring is-2" aria-hidden="true" />
            </>
          )}
          {t0 != null && <SleighArt run={sec < 9.5} />}
        </SceneLayer>
        <div className="xmc-foot" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}>
          {(words || over) && (
            <p className="xm-arc xm-chrome xm-glow xmc-merry">
              MERRY CHRISTMAS
              <br />
              TO ALL
            </p>
          )}
          <button type="button" className="xm-btn2 xm-px2" onClick={onClose} style={{ height: 48 }}>
            <span className="xm-dot">ツリーへ</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/** イルカ 2 頭のそりに乗ったサンタ（ボード A05 の描き方を写した・サンタは character.png・そりとイルカはドットの SVG）*/
const SLED_RED = 'M33 3h4v1H33zM32 4h6v1H32zM2 5h31v1H2zM37 5h2v1H37zM2 6h31v1H2zM37 6h2v1H37zM37 7h2v1H37zM2 8h30v1H2zM37 8h2v1H37zM4 9h28v1H4zM33 9h5v1H33zM6 10h26v1H6zM33 10h4v1H33zM8 11h24v1H8z';
const SLED_GOLD = 'M2 4h30v1H2zM39 11h1v1H39zM7 12h1v1H7zM18 12h1v1H18zM28 12h1v1H28zM39 12h1v1H39zM7 13h1v1H7zM18 13h1v1H18zM28 13h1v1H28zM38 13h1v1H38zM7 14h1v1H7zM18 14h1v1H18zM28 14h1v1H28zM37 14h1v1H37zM0 15h37v1H0z';
const SLED_INK = 'M33 2h4v1H33zM2 3h31v1H2zM37 3h1v1H37zM1 4h1v1H1zM38 4h1v1H38zM1 5h1v1H1zM33 5h4v1H33zM39 5h1v1H39zM1 6h1v1H1zM33 6h1v1H33zM36 6h1v1H36zM39 6h1v1H39zM1 7h1v1H1zM32 7h1v1H32zM36 7h1v1H36zM39 7h1v1H39zM1 8h1v1H1zM32 8h5v1H32zM39 8h1v1H39zM2 9h2v1H2zM32 9h1v1H32zM38 9h1v1H38zM4 10h2v1H4zM32 10h1v1H32zM37 10h1v1H37zM39 10h1v1H39zM6 11h2v1H6zM32 11h5v1H32zM38 11h1v1H38zM40 11h1v1H40zM6 12h1v1H6zM8 12h10v1H8zM19 12h9v1H19zM29 12h3v1H29zM38 12h1v1H38zM40 12h1v1H40zM6 13h1v1H6zM8 13h1v1H8zM17 13h1v1H17zM19 13h1v1H19zM27 13h1v1H27zM29 13h1v1H29zM37 13h1v1H37zM39 13h1v1H39zM0 14h7v1H0zM8 14h10v1H8zM19 14h9v1H19zM29 14h8v1H29zM38 14h1v1H38zM37 15h1v1H37zM0 16h37v1H0z';
const DOL_BODY = 'M12 1h1v1H12zM11 2h3v1H11zM1 3h1v1H1zM10 3h5v1H10zM1 4h1v1H1zM6 4h15v1H6zM2 5h1v1H2zM4 5h15v1H4zM20 5h2v1H20zM2 6h24v1H2zM2 7h2v1H2zM1 8h1v1H1zM1 9h1v1H1z';
const DOL_BELLY = 'M5 7h20v1H5zM6 8h15v1H6zM13 9h1v1H13z';
const DOL_INK = 'M12 0h1v1H12zM11 1h1v1H11zM13 1h1v1H13zM1 2h1v1H1zM10 2h1v1H10zM14 2h1v1H14zM0 3h1v1H0zM2 3h1v1H2zM6 3h4v1H6zM15 3h6v1H15zM0 4h1v1H0zM2 4h1v1H2zM4 4h2v1H4zM21 4h1v1H21zM1 5h1v1H1zM3 5h1v1H3zM22 5h4v1H22zM1 6h1v1H1zM26 6h1v1H26zM1 7h1v1H1zM4 7h1v1H4zM25 7h1v1H25zM0 8h1v1H0zM2 8h2v1H2zM5 8h1v1H5zM21 8h4v1H21zM0 9h1v1H0zM2 9h1v1H2zM6 9h7v1H6zM14 9h7v1H14zM1 10h1v1H1zM13 10h1v1H13z';
function SleighArt({ run }: { run: boolean }) {
  return (
    <div className={`xmc-sleigh${run ? ' is-run' : ''}`} role="img" aria-label="イルカのそりに乗ったサンタ">
      <div style={{ position: 'absolute', inset: 0, transform: 'scaleX(-1)' }}>
        <svg viewBox="0 0 220 60" width="220" height="60" style={{ position: 'absolute', left: 0, top: 30, overflow: 'visible' }} aria-hidden="true">
          <path d="M78 52 L134 34 M78 54 L160 64" stroke="#FFD86B" strokeWidth="2" fill="none" />
        </svg>
        <img className="xm-pix" src={`${XMAS_ASSET}character.png`} alt="" style={{ position: 'absolute', left: -14, top: -8, width: 116, height: 108, filter: 'drop-shadow(0 0 10px rgba(255,236,170,.5))' }} />
        <svg viewBox="0 0 42 18" width="84" height="36" shapeRendering="crispEdges" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 70, filter: 'drop-shadow(0 0 6px rgba(255,59,83,.5))' }}>
          <path fill="#FF3B53" d={SLED_RED} />
          <path fill="#FFD86B" d={SLED_GOLD} />
          <path fill="#6A0414" d="M2 7h30v1H2z" />
          <path fill="#0A1634" d={SLED_INK} />
        </svg>
        {[[132, 44], [158, 76]].map(([x, y]) => (
          <svg key={x} viewBox="0 0 27 12" width="54" height="24" shapeRendering="crispEdges" aria-hidden="true" style={{ position: 'absolute', left: x, top: y }}>
            <path fill="#6FA8D6" d={DOL_BODY} />
            <path fill="#CFE6F5" d={DOL_BELLY} />
            <path fill="#02101E" d="M19 5h1v1H19z" />
            <path fill="#0A1634" d={DOL_INK} />
          </svg>
        ))}
      </div>
    </div>
  );
}
