/**
 * お正月「RULE THE WAVES」の結果の画面（束 J4・ボード ⑫ J4_ny_result・12-19 先生 OK 版 1797665266-fa43 の形のまま）
 *   盤面の移り変わり（13 日を開くたびに最初から再生）・最終順位・MVP（その子のバスピス）・あなた（MVP の内訳・参加・チケット）
 *   トロフィーはトーストで知らせ、この画面には出さない（12-19 先生）
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { NyResultMvp, NyResultView } from './nyApi';
import { nyResult } from './nyApi';
import { NY_ASSET, teamColor } from './nyTeams';
import { WEAR, partName } from './NyStory';
import { useNyWide } from './nyWide';
import { nyWideStage } from './NyWideBattle';
import '../../../../styles/tree-newyear-play.css';

const PLAY = 'M1 0h1v7H1zM2 1h1v5H2zM3 2h1v3H3zM4 3h1v1H4z', PAUSE = 'M1 0h2v7H1zM4 0h2v7H4z', AGAIN = 'M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v1H6zM5 3h2v1H5zM1 5h1v1H1zM2 6h3v1H2zM5 5h1v1H5z';
const CLOSE = 'M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z';
const GOLD = 'linear-gradient(180deg,#FFFFFF 0%,#FFF4C4 30%,#FFD84A 52%,#8A5A00 52%,#C88A10 74%,#FFE9A0 100%)';
const reduce = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// 1 行目 = 12/25 0:00 の開戦・2〜13 行目 = 12/25〜1/5 の 5:00 の朝の集計（ny_days の day）
const dateOf = (d: number) => (d === 1 ? '12/25 0:00' : (d <= 8 ? '12/' + (23 + d) : '1/' + (d - 8)) + ' 5:00');
const md = (t: number) => { const d = new Date(t + 9 * 3600e3); return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`; };

/** 地図（q,r,種類,開く日;…）→ 六角（頂点が上）の path・342 幅（ボードの gen_j4.py と同じ計算）*/
export function mapGeo(map: string) {
  const cells = map.split(';').map((s) => { const [q, r, t, d] = s.split(','); return { q: +q, r: +r, t: t[0], d: +d }; });
  const xs = cells.map((c) => Math.sqrt(3) * (c.q + c.r / 2)), ys = cells.map((c) => 1.5 * c.r);
  const W = 330, s = W / (Math.max(...xs) - Math.min(...xs) + Math.sqrt(3));
  const ox = -Math.min(...xs) * s + (s * Math.sqrt(3)) / 2 + 6, oy = -Math.min(...ys) * s + s + 6;
  const H = Math.round((Math.max(...ys) - Math.min(...ys)) * s + 2 * s + 12);
  const hex = (x: number, y: number) => 'M' + [0, 1, 2, 3, 4, 5].map((k) => { const a = ((60 * k - 30) * Math.PI) / 180; return `${(x + s * 0.94 * Math.cos(a)).toFixed(1)} ${(y + s * 0.94 * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
  return { w: W + 12, h: H, geo: cells.map((c, i) => ({ p: hex(ox + xs[i] * s, oy + ys[i] * s), t: c.t, d: c.d })) };
}

type Mvp = { score: number; cap: number; duel: number; boss: number; kill: number };
const parts = (x: Mvp) => {
  // ボスの点は合計から引く（体分は小数 2 桁に丸めて届くので、掛け直すと合計とずれる・Codex 12-19）
  const pts = [x.cap * 10, x.duel * 50, 0, x.kill * 50];
  pts[2] = Math.max(0, x.score - pts[0] - pts[1] - pts[3]);
  return [
    { k: '占領', n: `${x.cap} マス`, pt: pts[0] },
    { k: '一騎打ち', n: `${x.duel} 勝`, pt: pts[1] },
    { k: 'ボス', n: `${x.boss.toFixed(2)} 体分`, pt: pts[2] },
    { k: 'とどめ', n: `${x.kill} 回`, pt: pts[3] },
  ];
};
function Parts({ x, c }: { x: Mvp; c: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 6 }}>
      {parts(x).map((p) => (
        <span key={p.k} className="px2" style={{ background: 'rgba(234,246,255,.07)', padding: '6px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <span style={{ fontSize: 11, color: '#9FC3DA' }}>{p.k}</span>
          <span style={{ fontSize: 11, color: '#EAF6FF', whiteSpace: 'nowrap' }}>{p.n}</span>
          <span className="arc" style={{ fontSize: 8, color: c }}>{fmt(p.pt)}</span>
        </span>
      ))}
    </div>
  );
}
/** その子のバスピス（着けている航海記のパーツを重ねる・重ね絵の無いパーツは出さない）*/
function Bass({ m }: { m: NyResultMvp }) {
  const S = NY_ASSET + 'story/wear/';
  const over = m.wear.map((k) => WEAR[partName(k)]).filter(Boolean);
  return (
    <span className="px2 nyr-bass" role="img" aria-label={`${m.name}のバスピス`}>
      <span className="run"><img src={`${S}base.png`} alt="" />{over.map((w) => <img key={w} src={`${S}${w}.png`} alt="" />)}</span>
    </span>
  );
}
function Foot({ onBack }: { onBack: () => void }) {
  return (
    <div className="nyp-foot">
      <div className="pxtop" style={{ padding: '2px 2px 0', background: '#3D74B8' }}>
        <div className="pxtop" style={{ padding: '16px 16px calc(26px + env(safe-area-inset-bottom, 0px))', background: '#06142C', display: 'flex', gap: 8 }}>
          <span style={{ flex: 1, filter: 'drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))' }}>
            <button type="button" className="nyp-cta px2" style={{ background: '#55BDCE' }} onClick={onBack}>ツリーへ ▶</button>
          </span>
        </div>
      </div>
    </div>
  );
}
function Head({ onBack }: { onBack: () => void }) {
  return (
    <div className="nyp-head">
      <span style={{ flex: 1, minWidth: 0, height: 16, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap', overflow: 'hidden' }}>
        <span className="arc" style={{ fontSize: 9, lineHeight: '16px' }}>RULE THE WAVES</span>
        <span className="dot" style={{ fontSize: 13, lineHeight: '16px', color: '#9FC3DA' }}>· 結果</span>
      </span>
      <button type="button" className="nyp-icon px2" aria-label="ツリーへ戻る" onClick={onBack}>
        <span className="px2"><svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true"><path shapeRendering="crispEdges" d={CLOSE} fill="#EAF6FF" /></svg></span>
      </button>
    </div>
  );
}

/** 盤面の移り変わり（開くたびに 1 日目から 0.7 秒ずつ・動きを減らす設定なら最後の日）*/
function Replay({ v, cls }: { v: Required<Pick<NyResultView, 'map' | 'days' | 'teams'>>; cls: string }) {
  const G = useMemo(() => mapGeo(v.map), [v.map]);
  const N = v.days.length;
  const [i, setI] = useState(() => (reduce() ? N - 1 : 0));
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);
  const at = useRef(i);
  at.current = i;
  const stop = useCallback(() => { if (timer.current != null) clearInterval(timer.current); timer.current = null; setPlaying(false); }, []);
  // 自分で押した再生は動きを減らす設定でも動かす（自動の再生だけ止める）
  const play = useCallback((from: number) => {
    stop();
    at.current = from;
    setI(from);
    setPlaying(true);
    timer.current = window.setInterval(() => {
      const x = at.current + 1;
      if (x >= N - 1) stop();
      at.current = Math.min(x, N - 1);
      setI(at.current);
    }, 700);
  }, [N, stop]);
  useEffect(() => {
    const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    const on = () => { if (reduce()) { stop(); setI(N - 1); } };
    mq?.addEventListener?.('change', on);
    if (!reduce()) play(0);
    return () => { mq?.removeEventListener?.('change', on); if (timer.current != null) clearInterval(timer.current); };
  }, [N, play, stop]);
  const d = v.days[i], day = d.day, isEnd = i === N - 1, opened = Math.min(day, 12);
  const big = (t: string) => t === 'b' || t === 'c' || t === 'x';
  const tot = Math.max(1, d.counts.reduce((a, b) => a + (Number(b) || 0), 0));
  return (
    <div className={`${cls} px box`}><div className="px" style={{ padding: '12px 12px 10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 2px' }}>
        <span className="dot" style={{ fontSize: 12, color: '#9FC3DA' }}>盤面の移り変わり</span>
        <span style={{ marginLeft: 'auto' }} className="dot">
          <span className="arc px2" style={{ display: 'inline-block', fontSize: 7, lineHeight: 1, padding: '4px 6px', background: isEnd ? '#FFD86B' : 'rgba(0,229,255,.18)', color: isEnd ? '#1A0E00' : '#BFF6FF' }}>{i === 0 ? 'START' : isEnd ? 'END' : `DAY ${day}`}</span>{' '}
          <span style={{ fontSize: 12, color: '#EAF6FF' }}>{dateOf(day)}</span>
        </span>
      </div>
      <div style={{ position: 'relative', marginTop: 8 }}>
        <svg viewBox={`0 0 ${G.w} ${G.h}`} width={G.w} height={G.h} role="img" aria-label={`${dateOf(day)}の盤面 ` + v.teams.map((t) => `${t.name} ${d.counts[t.slot] ?? 0} マス`).join('・')} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
          {G.geo.map((g, k) => {
            const o = d.own.charCodeAt(k) - 48;
            let f = '#123A66', s = '#06142C', w = 0.6;
            if (g.d > opened) { f = 'rgba(234,246,255,.035)'; s = 'none'; w = 0; }
            else if (g.t === 'r') f = '#26304A';
            else if (o >= 0 && o <= 9) { f = teamColor(o); if (big(g.t)) { s = '#FFFFFF'; w = 1.4; } }
            else if (g.t === 'c' || g.t === 'x') { f = '#6A1A36'; s = '#FF8A98'; w = 1.2; }
            return <path key={k} className="hx" d={g.p} fill={f} stroke={s} strokeWidth={w} strokeLinejoin="round" />;
          })}
        </svg>
        {isEnd && <span key={`f${playing}`} className="j-flash" aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%,rgba(255,216,74,.35),rgba(0,0,0,0) 70%)' }} />}
      </div>
      <div aria-hidden="true" style={{ display: 'flex', height: 10, marginTop: 8, background: 'rgba(234,246,255,.08)' }}>
        {v.teams.map((t) => <span key={t.slot} className="seg" style={{ height: '100%', width: `${(((Number(d.counts[t.slot]) || 0) / tot) * 100).toFixed(2)}%`, background: teamColor(t.slot) }} />)}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
        <button type="button" onClick={() => (playing ? stop() : play(isEnd ? 0 : i))} aria-label={playing ? '止める' : isEnd ? 'はじめから再生' : '再生'} className="px2" style={{ width: 44, height: 44, flex: 'none', border: 0, padding: 2, background: '#3D74B8', cursor: 'pointer' }}>
          <span className="px2" style={{ width: '100%', height: '100%', background: '#071630', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true"><path shapeRendering="crispEdges" d={playing ? PAUSE : isEnd ? AGAIN : PLAY} fill="#EAF6FF" /></svg>
          </span>
        </button>
        <label style={{ flex: 1, minWidth: 0, position: 'relative' }}>
          <span className="nyr-sr">日を選ぶ</span>
          <input className="nyr-rng" type="range" min={1} max={N} step={1} value={i + 1} aria-valuetext={dateOf(day)} onChange={(e) => { stop(); setI(Math.max(0, Math.min(N - 1, (Number(e.target.value) || 1) - 1))); }} />
        </label>
      </div>
    </div></div>
  );
}

export function NyResult({ demo = false, onBack, onTickets }: { demo?: boolean; onBack: () => void; onTickets: () => void }) {
  const [v, setV] = useState<NyResultView | null>(null);
  const [err, setErr] = useState(false);
  const [n, setN] = useState(0);
  // 集計中（1/5 5:00 のあと渡し終えるまで）・読み込めなかったときは、返事が来てから 1 分あけて取り直す（遅い通信の返事を捨てない・Codex 12-19）
  useEffect(() => {
    let alive = true, t = 0;
    const again = () => { t = window.setTimeout(() => setN((x) => x + 1), 60_000); };
    nyResult(demo).then(
      (r) => { if (!alive) return; setErr(false); setV(r); if (!r.ready) again(); },
      () => { if (!alive) return; setErr(true); again(); },
    );
    return () => { alive = false; window.clearTimeout(t); };
  }, [demo, n]);
  const ready = !!(v && v.ready && v.map && v.days?.length && v.teams?.length);
  // 入りの動きは 1.5 秒で外す（WebView で動きが止まっても最後の形に戻る・Codex 12-19）
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setSettled(true), 1500);
    return () => window.clearTimeout(t);
  }, [ready]);
  const an = (c: string) => (settled ? '' : c);
  const win = ready ? v!.teams![0] : null;
  const tName = (slot: number | null) => (slot == null ? '' : v?.teams?.find((t) => t.slot === slot)?.name ?? '');
  const mvps = ready ? [...(v!.mvp ?? []).map((m) => ({ m, k: '全体の MVP' })), ...(v!.wmvp ?? []).map((m) => ({ m, k: '優勝チームの MVP' }))] : [];
  const me = ready ? v!.me : null;
  const wide = useNyWide();   // iPad 横（iP47）: 左 = 優勝と盤面の移り変わり・右 = 順位・MVP・あなた
  return (
    <div className={wide ? 'nyp is-split is-final nyw-bump' : 'nyp'}>
      <div className="nyp-in">
        <div aria-hidden="true" className="nyp-sky" style={{ height: 300, background: 'radial-gradient(ellipse 60% 70% at 50% 0%,rgba(255,216,74,.18),rgba(0,0,0,0) 70%)' }} />
        <Head onBack={onBack} />
        <div className="nyp-body">
          {!ready && (
            <div className="nyw-mid" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#9FC3DA' }}>
              {err ? '読み込めませんでした' : v ? '集計しています' : <div className="tr-spinner" />}
            </div>
          )}
          {ready && win && (
            <>
              <div className="nyp-l" style={wide ? nyWideStage() : undefined}>
              <div className={an('j-in')} style={{ filter: 'drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 14px rgba(255,216,74,.35))' }}>
                <div className="px box" style={{ background: '#FFD86B' }}><div className="px" style={{ height: 150, boxSizing: 'border-box', padding: '14px 16px' }}>
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 220 }}>
                    <span className="arc chrome" style={{ fontSize: 12, lineHeight: 1.4, backgroundImage: GOLD }}>FINAL RESULT</span>
                    <span className="dot" style={{ fontSize: 12, color: '#C4DDEC' }}>優勝</span>
                    <span className={`dot ${an('j-pct')}`} style={{ fontSize: 30, lineHeight: 1.1, color: teamColor(win.slot), textShadow: '2px 2px 0 #02101E' }}>{win.name}</span>
                    <span className="dot" style={{ fontSize: 12, color: '#9FC3DA' }}>SCORE <span className="arc" style={{ fontSize: 10, color: '#EAF6FF' }}>{fmt(win.score)}</span></span>
                  </div>
                  <span aria-hidden="true" style={{ position: 'absolute', right: 14, top: 22, width: 96, height: 102 }}>
                    <span className={an('j-glow')} style={{ position: 'absolute', left: -14, top: -12, width: 124, height: 124, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,216,74,.55) 0,rgba(0,0,0,0) 66%)' }} />
                    <img className="pix" src={`${NY_ASSET}toast/cup.png`} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 96, height: 102 }} />
                  </span>
                  <div className="scan" style={{ opacity: 0.35 }} />
                </div></div>
              </div>

              <Replay v={{ map: v!.map!, days: v!.days!, teams: v!.teams! }} cls={an('j-in2')} />
              </div>
              <div className="nyp-r">

              <div className={`${an('j-in2')} px2 box`}><div className="px2" style={{ padding: '11px 14px 6px' }}>
                <div className="dot" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#9FC3DA' }}><span className="arc px2" style={{ fontSize: 7, lineHeight: 1, padding: '4px 5px', background: '#FFD86B', color: '#1A0E00' }}>RANKING</span>最終順位</div>
                {v!.teams!.map((t, k) => {
                  const mine = me?.slot === t.slot;
                  return (
                    <div key={t.slot} style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 48, borderTop: '1px solid rgba(234,246,255,.08)', background: mine ? 'rgba(85,189,206,.14)' : 'transparent', margin: '0 -14px', padding: '0 14px' }}>
                      <span className="arc" style={{ width: 22, fontSize: k === 0 ? 12 : 10, color: k === 0 ? '#FFD86B' : '#9FC3DA', textAlign: 'center' }}>{k + 1}</span>
                      <span style={{ width: 12, height: 12, flex: 'none', background: teamColor(t.slot), boxShadow: `0 0 6px ${teamColor(t.slot)}` }} />
                      <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: 15, color: '#FFFFFF' }}>{t.name}</span>
                          {mine && <span className="px2" style={{ fontSize: 10, lineHeight: 1.6, padding: '0 6px', background: '#55BDCE', color: '#02101E' }}>自分のチーム</span>}
                        </span>
                        <span style={{ fontSize: 11, color: '#9FC3DA' }}>マス <span className="arc" style={{ fontSize: 8, color: '#EAF6FF' }}>{t.cells}</span>　挑戦 <span className="arc" style={{ fontSize: 8, color: '#EAF6FF' }}>{t.plays}</span></span>
                      </span>
                      <span className="arc" style={{ fontSize: 12, color: k === 0 ? '#FFD86B' : '#EAF6FF' }}>{fmt(t.score)}</span>
                    </div>
                  );
                })}
              </div></div>

              {mvps.length > 0 && (
                <div className="px2 box"><div className="px2" style={{ padding: '11px 14px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div className="dot" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#9FC3DA' }}><span className="arc px2" style={{ fontSize: 7, lineHeight: 1, padding: '4px 5px', background: '#B9A6FF', color: '#14161C' }}>MVP</span>MVP</div>
                  {mvps.map(({ m, k }, n) => (
                    <div key={n} style={{ borderTop: '1px solid rgba(234,246,255,.08)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <Bass m={m} />
                        <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: 12, color: '#9FC3DA' }}>{k}</span>
                            {m.slot != null && <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, background: teamColor(m.slot) }} /><span style={{ fontSize: 12, color: '#C4DDEC' }}>{tName(m.slot)}</span></span>}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}><span style={{ fontSize: 20, color: '#FFFFFF', overflowWrap: 'anywhere' }}>{m.name}</span><span className="arc" style={{ marginLeft: 'auto', fontSize: 16, color: '#FFD86B' }}>{fmt(m.score)}</span></span>
                        </span>
                      </div>
                      <Parts x={m} c="#FFD86B" />
                    </div>
                  ))}
                </div></div>
              )}

              {me && (
                <div className="px box" style={{ background: '#55BDCE' }}><div className="px" style={{ padding: '12px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div className="dot" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#9FC3DA' }}>
                    <span className="arc px2" style={{ fontSize: 7, lineHeight: 1, padding: '4px 5px', background: '#55BDCE', color: '#02101E' }}>YOU</span>あなた
                    <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, background: teamColor(me.slot) }} /><span style={{ fontSize: 13, color: '#EAF6FF' }}>{tName(me.slot)}</span><span className="arc" style={{ fontSize: 10, color: '#EAF6FF' }}>{me.rank}</span><span style={{ fontSize: 12, color: '#9FC3DA' }}>位</span></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}><span style={{ fontSize: 12, color: '#9FC3DA' }}>MVP スコア</span><span className="arc" style={{ marginLeft: 'auto', fontSize: 16, color: '#EAF6FF' }}>{fmt(me.score)}</span></div>
                  <Parts x={me} c="#55BDCE" />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12, color: '#9FC3DA', whiteSpace: 'nowrap' }}>参加</span>
                    <span aria-hidden="true" style={{ display: 'flex', gap: 3, flex: 1 }}>{Array.from({ length: 11 }, (_, k) => <span key={k} style={{ flex: 1, height: 10, background: k < me.days ? '#55BDCE' : 'rgba(234,246,255,.12)' }} />)}</span>
                    <span style={{ fontSize: 12, color: '#EAF6FF', whiteSpace: 'nowrap' }}><span className="arc" style={{ fontSize: 9 }}>{me.days}</span> / 11 日</span>
                  </div>
                  {me.tickets.length > 0 && (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {me.tickets.map((t) => {
                          const oto = t.kind === 'otoshidama';
                          return (
                            <div key={t.kind} style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, borderTop: '1px solid rgba(234,246,255,.08)' }}>
                              <span className="arc px2" style={{ fontSize: 7, lineHeight: 1, padding: '4px 5px', background: oto ? '#FF5068' : '#EAF0FF', color: oto ? '#FFFFFF' : '#14161C', flex: 'none' }}>TICKET</span>
                              <span style={{ flex: 1, minWidth: 0, fontSize: 13, color: '#FFFFFF' }}>{oto ? 'お年玉チケット' : 'ミニチケット'}</span>
                              <span style={{ fontSize: 11, color: '#9FC3DA', whiteSpace: 'nowrap' }}>{t.used ? '使った' : `${md(t.from)} に使える`}</span>
                            </div>
                          );
                        })}
                      </div>
                      <button type="button" className="px2 dot nyr-tk" onClick={onTickets}>チケットを見る ›</button>
                    </>
                  )}
                </div></div>
              )}
              </div>
            </>
          )}
        </div>
        <Foot onBack={onBack} />
      </div>
    </div>
  );
}
