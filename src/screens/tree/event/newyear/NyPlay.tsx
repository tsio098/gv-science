/**
 * お正月の挑戦の前（M02 BRIEFING）と結果（M04）。ボードの控え board_1218/M02_brief・M04_result の形
 *   盤面のシートの「攻撃 / 占領 / 補強 / 支援」→ M02（POST /tree/newyear/play/brief）→ 開始（play/start）→ 出題（PlayScreen の ny）→ M10（盤面）→ M04 → 盤面
 */
import { useEffect, useRef, useState } from 'react';
import type { NyCond, NyPlayResult, NySession } from '../../../../lib/treeApi';
import { TreeApiError } from '../../../../lib/treeApi';
import { TREE_SUBJECT_NAME, type TreeSubject } from '../../../../lib/treeSubject';
import { WrongList } from '../../ResultScreen';
import { rootClass } from '../../treeTheme';
import type { NyBrief } from './nyApi';
import { nyPlayBrief, nyPlayStart } from './nyApi';
import { NY_ASSET, teamColor, teamGlyph } from './nyTeams';
import { useNyWide } from './nyWide';
import { WideBg, nyWideStage } from './NyWideBattle';
import '../../../../styles/tree-newyear-play.css';

export const subjectJa = (s: string) => TREE_SUBJECT_NAME[s as TreeSubject] ?? s;
const KIND_JA: Record<NyCond['kind'], string> = { atk: '攻撃', neu: '占領', rei: '補強', sup: '支援' };
const CTA: Record<NyCond['kind'], string> = { atk: '攻撃開始', neu: '占領開始', rei: '補強開始', sup: '支援開始' };
const PIX = {
  hasami: 'M0 1h1v5H0zM1 2h1v3H1zM6 1h1v5H6zM5 2h1v3H5zM2 3h3v1H2z',
  iso: 'M1 1h2v1H1zM0 2h1v3H0zM1 5h2v1H1zM4 1h2v1H4zM6 2h1v3H6zM4 5h2v1H4z',
  shield: 'M0 0h7v4H0zM1 4h5v1H1zM2 5h3v1H2zM3 6h1v1H3z',
  bolt: 'M3 0h3v1H3zM2 1h3v1H2zM1 2h3v1H1zM2 3h4v1H2zM3 4h2v1H3zM2 5h2v1H2zM1 6h2v1H1z',
  bag: 'M2 0h3v1H2zM1 1h5v2H1zM0 3h7v4H0z',
  pawn: 'M3 0h1v1H3zM2 1h3v2H2zM3 3h1v2H3zM1 5h5v2H1z',
};
const NEU = '#0B1D40';
export const SEAC = 'linear-gradient(180deg,#FFFFFF 0%,#D8F8FF 30%,#62CCF2 52%,#1E5AA8 52%,#2F8FD2 74%,#9FE6F2 100%)';
export const TINC = 'linear-gradient(180deg,#FFFFFF 0%,#E4E8D8 30%,#A9B09A 52%,#4C523F 52%,#6E7560 72%,#C7CDB5 100%)';
const tint = (a: string, b: string, t: number) => {
  const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, '0')).join('');
};
/** チームの色の文字（M04 のスコア）: 明るい色から暗い色へ */
export const chromeOf = (c: string) => `linear-gradient(180deg,#FFFFFF 0%,${tint(c, '#FFFFFF', 0.75)} 30%,${tint(c, '#FFFFFF', 0.3)} 52%,${tint(c, '#000000', 0.45)} 52%,${c} 74%,${tint(c, '#FFFFFF', 0.6)} 100%)`;
/** 奪取に要る最小のスコア（0.1 刻み）: Proxy nyJudge と同じ式 round(round1(s × 倍率) × 10) > 守り × 10 を下から探す */
export function needAtk(def: number, mult: number) {
  const r1 = (x: number) => Math.round(x * 10) / 10, d10 = Math.round(def * 10);
  const s0 = Math.max(0, Math.floor((d10 / mult) - 3));
  for (let k = s0; k <= 10000; k++) if (Math.round(r1((k / 10) * mult) * 10) > d10) return k / 10;
  return 1000.1;
}
/** 倍率の表示（×1.125 は丸めない・×1.2 は ×1.20）*/
const fm = (m: number) => (Math.round(m * 1000) / 1000).toFixed(3).replace(/0$/, '');
const f1 = (v: number) => (Math.abs(v - Math.round(v)) < 1e-6 ? String(Math.round(v)) : v.toFixed(1));
const Px = ({ d, c, s = 11 }: { d: string; c: string; s?: number }) => (
  <svg viewBox="0 0 7 7" width={s} height={s} aria-hidden="true" style={{ flex: 'none' }}><path shapeRendering="crispEdges" d={d} fill={c} /></svg>
);
const WHY: Record<string, string> = {
  daily_limit: '今日の挑戦は使い切りました', no_content: '問題を準備中です', event_not_ready: '準備中です', not_open: 'まだ始まっていません', not_adjacent: '自軍のマスの隣ではなくなりました', fort: '要塞化されたマスには挑戦できません', marked: 'このマスにはもう支援マークがあります', done: 'このマスは挑戦済みです',
  no_sets: '問題を準備中です', bad_kind: 'このマスには支援できません', bad_cell: 'このマスには挑戦できません', closed: 'お正月の海戦は終わりました', before: 'まだ始まっていません',
  not_member: 'チームに入っていません', no_item: '総攻撃はもう持っていません', retry: '盤面が変わりました。もう一度開いてください',
};
const whyOf = (e: unknown) => (e instanceof TreeApiError ? WHY[e.code.toLowerCase()] : null) ?? '読み込めませんでした';

function Head({ label, sub, back, close }: { label: string; sub: string; back?: () => void; close?: () => void }) {
  const icon = (onClick: () => void, aria: string, d: string) => (
    <button type="button" className="nyp-icon px2" aria-label={aria} onClick={onClick}>
      <span className="px2"><svg viewBox="0 0 7 7" width="12" height="12" aria-hidden="true"><path shapeRendering="crispEdges" d={d} fill="#EAF6FF" /></svg></span>
    </button>
  );
  return (
    <div className="nyp-head">
      {back && icon(back, '盤面へ戻る', 'M4 0h1v1H4zM3 1h1v1H3zM2 2h1v1H2zM1 3h1v1H1zM2 4h1v1H2zM3 5h1v1H3zM4 6h1v1H4z')}
      <span style={{ flex: 1, minWidth: 0, height: 16, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap', overflow: 'hidden' }}>
        <span className="arc" style={{ fontSize: 9, lineHeight: '16px' }}>{label}</span>
        <span className="dot" style={{ fontSize: 13, lineHeight: '16px', color: '#9FC3DA' }}>· {sub}</span>
      </span>
      {close && icon(close, '盤面へ戻る', 'M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z')}
    </div>
  );
}
function Foot({ children }: { children: React.ReactNode }) {
  return (
    <div className="nyp-foot">
      <div className="pxtop" style={{ padding: '2px 2px 0', background: '#3D74B8' }}>
        <div className="pxtop" style={{ padding: '16px 16px calc(26px + env(safe-area-inset-bottom, 0px))', background: '#06142C', display: 'flex', gap: 8 }}>{children}</div>
      </div>
    </div>
  );
}

/** 狙うマスと隣 6 つ（M02 の左の絵・地図の向き: 右・右上・左上・左・左下・右下）*/
function MiniHex({ b, me }: { b: NyBrief; me: number }) {
  const R = 21, H = (q: number, r: number) => [75 + R * Math.sqrt(3) * (q + r / 2), 75 + R * 1.5 * r];
  const pos = [[0, 0], [1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  const hexPath = (cx: number, cy: number, r: number) =>
    'M' + Array.from({ length: 6 }, (_, i) => { const a = ((60 * i - 90) * Math.PI) / 180; return (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); }).join('L') + 'Z';
  const cells = b.nb.map((o, i) => {
    const [x, y] = H(pos[i][0], pos[i][1]);
    if (o == null) return null;
    const tgt = i === 0, own = o === 'r' ? -1 : o;
    const col = own >= 0 ? teamColor(own) : null;
    const f = o === 'r' ? '#1C2238' : col ? tint('#0C1B3A', col, tgt ? 0.62 : own === me ? 0.55 : 0.5) : NEU;
    const s = tgt ? '#FFFFFF' : col ?? '#1C3466';
    return { i, x, y, d: hexPath(x, y, R - 1), f, s, w: tgt ? 2.4 : col ? 1.2 : 1, gl: tgt ? '#00E5FF' : null };
  });
  const aria = `狙うマスと隣 6 マス。自軍 ${b.nb.slice(1).filter((o) => o === me).length} マス`;
  return (
    <svg viewBox="0 0 150 150" width="150" height="150" role="img" aria-label={aria} style={{ flex: 'none', position: 'relative', zIndex: 1 }}>
      {cells.map((c) => c?.gl && <path key={'g' + c.i} d={c.d} fill="none" stroke={c.gl} strokeWidth="7" strokeOpacity=".45" strokeLinejoin="round" />)}
      {cells.map((c) => c && <path key={c.i} d={c.d} fill={c.f} stroke={c.s} strokeWidth={c.w} strokeLinejoin="round" />)}
      {b.depot && cells[0] && <path shapeRendering="crispEdges" d={PIX.bag} fill="#FFD84A" transform={`translate(${(cells[0].x - 5.6).toFixed(1)} ${(cells[0].y - 15).toFixed(1)}) scale(1.6)`} />}
    </svg>
  );
}

export function NyBriefScreen({ cell, support, title, onBack, onStart }: { cell: number; support: boolean; title: (b: NyBrief) => string; onBack: () => void; onStart: (s: NySession) => void }) {
  const [b, setB] = useState<NyBrief | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [n, setN] = useState(0);
  const [ao, setAo] = useState(false);   // 総攻撃を付ける（束 F）
  useEffect(() => {
    let dead = false;
    nyPlayBrief(cell, support).then((x) => !dead && (setB(x), setErr(null))).catch((e) => !dead && setErr(whyOf(e)));
    return () => { dead = true; };
  }, [cell, support, n]);
  const start = async () => {
    setBusy(true);
    try {
      onStart(await nyPlayStart(cell, support, ao && !!b?.allout));
    } catch (e) {
      setErr(whyOf(e));
      setBusy(false);
    }
  };
  const c = b?.cond;
  const kind = c?.kind ?? (support ? 'sup' : 'neu');
  const ownC = c && c.own >= 0 ? teamColor(c.own) : '#3C6FA8';
  const aoOn = ao && !!b?.allout && kind === 'atk';
  const aoIn = !!c?.bonus.some((x) => x.t === '総攻撃');   // 総攻撃を付けて始めた挑戦の続き（倍率は Proxy の値のまま）
  const mult = !c ? 1 : aoIn ? c.mult : Math.min(1.5, c.mult) + (aoOn ? 0.2 : 0);   // 総攻撃は上限 ×1.5 の外（Proxy NY_ALLOUT）
  const need = c && kind === 'atk' ? needAtk(c.def, mult) : c ? Math.round(c.def * 10 + 1) / 10 : 0;
  const q10 = (k: number) => Array.from({ length: 10 }, (_, i) => (i >= k - 1 ? { bg: i === k - 1 ? '#55BDCE' : 'rgba(85,189,206,.3)', bd: '#55BDCE' } : { bg: 'rgba(234,246,255,.06)', bd: '#3D74B8' }));
  const needQ = c ? Math.ceil(c.thr * 10 - 1e-9) : 6;
  const showQ = kind === 'atk' || kind === 'neu', showG = kind === 'atk' || kind === 'rei', showSup = kind === 'sup';
  const goalH = kind === 'sup' ? '支援の倍率（味方の次の 1 回の挑戦）' : kind === 'rei' ? '補強条件' : '占領条件';
  const cellName = !c ? '' : c.own < 0 ? '中立のマス' + (b?.depot ? ' · 補給拠点' : '') : c.own === b?.slot ? '自軍のマス' : `${b?.ownName ?? ''} のマス`;
  const sup = b?.supP ?? 20;
  const notes = [
    ...(kind === 'atk' ? [{ t: '始めた時点の盤面で条件が決まる', c: '#FFD86B' }] : []),
    { t: '画面を離れたら終了 · 決定した問題だけで採点', c: '#FFD86B' },
    { t: '正誤は 10 問のあとにまとめて', c: '#00E5FF' },
    { t: kind === 'sup' ? '重ねがけなし · 使われなければ次の 5:00 に消える · このマスの 1 人 1 回を使う' : kind === 'rei' ? '超えたら守備スコアをそのスコアに書き換え · 低ければそのまま（1 回は使う）' : kind === 'atk' ? `スコア × ${fm(mult)} が守備スコア ${c ? f1(c.def) : ''} を超えれば奪取 · 同点は守る側` : `正答率 ${Math.round((c?.thr ?? 0.6) * 100)}% 以上で占領`, c: '#9FC3DA' },
  ];
  const noLeft = b != null && b.left === 0 && !b.going;
  const wide = useNyWide();   // iPad 横（ボード iP03）: 盤面を残して右のパネルに
  return (
    <div className={wide ? 'nyp is-dock nyw-bump' : 'nyp'}>
      <div className="nyp-in">
        <div aria-hidden="true" className="nyp-sky" style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 0%,rgba(159,230,242,.16),rgba(0,0,0,0) 70%)' }} />
        <Head label="BRIEFING" sub={b ? title(b) : KIND_JA[kind]} back={onBack} />
        <div className="nyp-body">
          {!b && !err && <div className="tr-center"><div className="tr-spinner" /></div>}
          {err && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', marginTop: 80 }}>
              <span style={{ fontSize: 13, color: '#B8C4E8' }}>{err}</span>
              {!b && <button type="button" className="ny-cta2" style={{ width: 200 }} onClick={() => setN((x) => x + 1)}>もう一度</button>}
            </div>
          )}
          {b && c && (
            <>
              <div style={{ filter: 'drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 14px rgba(85,189,206,.35))' }}>
                <div className="px box" style={{ background: '#55BDCE' }}>
                  <div className="px" style={{ padding: '8px 14px 8px 8px', display: 'flex', gap: 10 }}>
                    <MiniHex b={b} me={b.slot} />
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10, position: 'relative', zIndex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <svg viewBox="0 0 5 5" width="10" height="10" aria-hidden="true"><path shapeRendering="crispEdges" d={c.own >= 0 ? teamGlyph(c.own) : 'M0 0h5v5H0z'} fill={ownC} /></svg>
                        <span style={{ fontSize: 12, color: '#9FC3DA' }}>{cellName}</span>
                      </div>
                      {c.own >= 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          <span style={{ fontSize: 12, color: '#9FC3DA' }}>守備スコア{c.defUp ? ` （砦 +${Math.round(c.defUp * 100)}%）` : ''}{c.komaUp ? ` （コマ +${Math.round(c.komaUp * 100)}%）` : ''}</span>
                          <span className="arc chrome" style={{ fontSize: 28, lineHeight: 1, backgroundImage: SEAC }}>{f1(c.def)}</span>
                        </div>
                      )}
                    </div>
                    <div className="scan" style={{ opacity: 0.35 }} />
                  </div>
                </div>
              </div>

              <div className="px2 box">
                <div className="px2" style={{ padding: '11px 14px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span style={{ fontSize: 12, color: '#9FC3DA' }}>{goalH}</span>
                  {showQ && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ width: 44, flex: 'none', fontSize: 11, color: '#9FC3DA' }}>正解</span>
                      <span role="img" aria-label={`10 問のうち ${needQ} 問以上`} style={{ flex: 1, display: 'flex', gap: 3 }}>
                        {q10(needQ).map((x, i) => <span key={i} style={{ flex: 1, height: 12, boxSizing: 'border-box', background: x.bg, border: `1px solid ${x.bd}` }} />)}
                      </span>
                      <span style={{ width: 72, flex: 'none', textAlign: 'right', fontSize: 12 }}><span className="arc" style={{ fontSize: 9 }}>{needQ}</span> 問以上</span>
                    </div>
                  )}
                  {showG && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ width: 44, flex: 'none', fontSize: 11, color: '#9FC3DA' }}>スコア</span>
                      <span role="img" aria-label={`1000 点の目盛りで ${need > 1000 ? '届かない' : f1(need) + ' 以上'}`} style={{ flex: 1, position: 'relative', height: 12, background: 'rgba(234,246,255,.1)' }}>
                        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(100, need / 10)}%`, background: 'repeating-linear-gradient(90deg,rgba(85,189,206,.35) 0 6px,rgba(0,0,0,0) 6px 8px)' }} />
                        <span style={{ position: 'absolute', left: `${Math.min(100, need / 10)}%`, top: -3, width: 2, height: 18, background: '#FFD86B' }} />
                      </span>
                      <span className="arc" style={{ width: 72, flex: 'none', textAlign: 'right', fontSize: 9, color: need > 1000 ? '#FFB4C0' : '#E8EEFF' }}>{need > 1000 ? '届かない' : kind === 'rei' ? `${f1(c.def)} 超` : `${f1(need)} 以上`}</span>
                    </div>
                  )}
                  {showSup && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 6 }}>
                      {[['正解 6〜10', `×${fm(1 + sup / 100)}`], ['正解 5', `×${fm(1 + sup / 200)}`], ['正解 4 以下', '失敗']].map(([k, v]) => (
                        <div key={k} className="px2" style={{ background: 'rgba(234,246,255,.06)', padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                          <span style={{ fontSize: 11, color: '#9FC3DA' }}>{k}</span>
                          {v === '失敗' ? <span style={{ fontSize: 13, color: '#9FC3DA' }}>失敗</span> : <span className="arc" style={{ fontSize: 12 }}>{v}</span>}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="scan" style={{ opacity: 0.3 }} />
                </div>
              </div>

              {kind === 'atk' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 8 }}>
                  <div className="px2 box">
                    <div className="px2" style={{ height: '100%', padding: '10px 12px 11px', display: 'flex', flexDirection: 'column', gap: 7, minHeight: 76, boxSizing: 'border-box' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}><span style={{ fontSize: 11, color: '#9FC3DA' }}>攻撃倍率</span><span className="arc" style={{ fontSize: 10 }}>×{fm(mult)}</span></div>
                      {[...c.bonus, ...(aoOn ? [{ t: '総攻撃', p: 20 }] : [])].map((a) => {
                        const col = a.p < 0 ? ownC : teamColor(b.slot);   // 機雷（守る側の印）は守る側の色
                        return (
                          <div key={a.t} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Px d={a.t === '孤立' ? PIX.iso : a.t === '支援' ? PIX.shield : a.t === '総攻撃' ? PIX.bolt : PIX.hasami} c={col} />
                            <span style={{ flex: 1, fontSize: 12 }}>{a.t}</span><span className="arc" style={{ fontSize: 8, color: col }}>{a.p < 0 ? '−' : '+'}{f1(Math.round(Math.abs(a.p) * 10) / 10)}%</span>
                          </div>
                        );
                      })}
                      <span style={{ fontSize: 10, color: '#9FC3DA' }}>{aoOn || aoIn ? '総攻撃は上限 ×1.5 を超える' : '上限 ×1.5'}</span>
                    </div>
                  </div>
                  <div className="px2 box">
                    <div className="px2" style={{ height: '100%', padding: '10px 12px 11px', display: 'flex', flexDirection: 'column', gap: 7, minHeight: 76, boxSizing: 'border-box' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}><span style={{ fontSize: 11, color: '#9FC3DA' }}>解答時間</span><span className="arc" style={{ fontSize: 10 }}>{c.dt > 0 ? '+' : ''}{c.dt} 秒/問</span></div>
                      {c.time.map((a) => {
                        const col = a.s < 0 ? teamColor(b.slot) : ownC;
                        return (
                          <div key={a.t} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Px d={a.s < 0 ? PIX.bolt : PIX.shield} c={col} />
                            <span style={{ flex: 1, fontSize: 12 }}>{a.t}</span><span className="arc" style={{ fontSize: 8, color: col }}>{a.s > 0 ? '+' : ''}{a.s} 秒</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="px2 box">
                <div className="px2" style={{ padding: '6px 14px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44 }}>
                    <span style={{ width: 56, flex: 'none', fontSize: 11, color: '#9FC3DA' }}>問題</span>
                    <span style={{ fontSize: 14 }}><span className="arc" style={{ fontSize: 9 }}>10</span> 問 · {subjectJa(b.subject)}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, borderTop: '1px solid rgba(234,246,255,.08)' }}>
                    <span style={{ width: 56, flex: 'none', fontSize: 11, color: '#9FC3DA' }}>今日</span>
                    <span style={{ fontSize: 13 }}>{b.left == null ? '回数の制限なし（先生）' : b.going ? '続きから（1 回分は使用済み）' : `残り ${b.left} / ${b.daily} 回`}</span>
                  </div>
                  {kind === 'atk' && b.allout && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 52, borderTop: '1px solid rgba(234,246,255,.08)' }}>
                      <span style={{ width: 56, flex: 'none', fontSize: 11, color: '#9FC3DA' }}>アイテム</span>
                      <button type="button" aria-pressed={ao} onClick={() => setAo(!ao)} className="px2" style={{ height: 40, border: 0, margin: 0, padding: 2, background: ao ? '#FFD86B' : '#3D74B8', cursor: 'pointer', boxShadow: ao ? '0 0 12px rgba(255,216,107,.45)' : 'none' }}>
                        <span className="px2" style={{ height: '100%', boxSizing: 'border-box', padding: '0 12px', background: ao ? '#FFD86B' : '#071630', color: ao ? '#2A1A00' : '#E8EEFF', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                          <Px d={PIX.bolt} c={ao ? '#031B24' : '#FFD84A'} />総攻撃
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '0 2px' }}>
                {notes.map((x) => (
                  <span key={x.t} style={{ display: 'flex', gap: 6, fontSize: 11, lineHeight: 1.5, color: '#C4DDEC' }}>
                    <i style={{ width: 4, height: 4, marginTop: 6, flex: 'none', background: x.c }} />{x.t}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
        <Foot>
          <span style={{ flex: 1, filter: 'drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))' }}>
            <button type="button" className="nyp-cta px2" style={{ background: '#55BDCE' }} disabled={!b || busy || noLeft} onClick={() => void start()}>
              {noLeft ? '今日の挑戦は使い切りました' : b?.going ? '続きから' : CTA[kind]}
            </button>
          </span>
        </Foot>
      </div>
    </div>
  );
}

/** 結果（M04）。shotLayer は「問題を見る」のプレビューの置き場（XmasResult と同じ）*/
export function NyResultScreen({ result, session, marked, teamName, onBoard, onReport, reported }: {
  result: NyPlayResult;
  session: NySession;
  marked: string[];
  teamName: (slot: number) => string;
  onBoard: () => void;
  onReport: (qid: string, message: string, label: string, img: string | null) => Promise<'sent' | 'already' | 'error'>;
  reported?: Record<string, 'sent' | 'already'>;
}) {
  const shotLayer = useRef<HTMLDivElement>(null);
  const wide = useNyWide();   // iPad 横: 左に大きな結果・右のパネルに内訳（並びの入れ物 .nyp-l／.nyp-r はスマホでは素通し）
  const { summary: sm, outcome: o, cond: c, judge: j } = result;
  const mySlot = result.slot, myC = teamColor(mySlot);
  const ownName = c.own >= 0 ? teamName(c.own) : '中立';
  const secs = Math.round(sm.elapsedMs / 1000), time = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
  const lit = o.effect === 'take' || o.effect === 'steal' || o.effect === 'reinforce' || o.effect === 'support';
  const atk = j.atk ?? sm.score;
  const band = (() => {
    const kindK = `${KIND_JA[result.kind]} · ${result.kind === 'neu' ? '中立' : result.kind === 'rei' ? '自軍' : ownName}`;
    switch (o.effect) {
      case 'steal': return { kindK, n: 'CAPTURE', head: 'CAPTURED!', msg: [`${ownName}のマスを`, '奪った'], sub: [`攻撃 ${f1(atk)}`, `守備スコア ${f1(c.def)}`], flag: true };
      case 'take': return { kindK, n: 'CLEAR', head: 'TERRITORY GET!', msg: ['中立のマスを', '占領した'], sub: [`守備スコア ${f1(o.after?.def ?? sm.score)}`], flag: true };
      case 'reinforce': return { kindK, n: 'GUARD', head: 'DEFENSE UP!', msg: ['守備スコアを', '書き換えた'], sub: [`${f1(o.before?.def ?? c.def)} → ${f1(o.after?.def ?? sm.score)}`], flag: true };
      case 'support': return { kindK, n: 'SUPPORT', head: 'SUPPORT SET!', msg: ['支援マーク', `×${fm(1 + ((j.s ?? 0) * (result.supP ?? 20)) / 100)}`], sub: [], flag: true, mark: true };
      case 'fail': return { kindK, n: 'OOPS', head: 'SO CLOSE...', msg: sm.correct < 6 ? [`あと ${6 - sm.correct} 問で`, '6 問'] : [`あと ${f1(Math.max(0.1, c.def - atk + 0.1))} で`, '奪取'], sub: [`攻撃 ${f1(atk)}`, `守備スコア ${f1(c.def)}`], oops: true };
      case 'hold': return { kindK, n: 'NEXT', head: 'KEEP GOING', msg: ['守備スコアは', 'そのまま'], sub: [`スコア ${f1(sm.score)}`, `守備スコア ${f1(c.def)}`] };
      case 'miss': return { kindK, n: 'NEXT', head: 'KEEP GOING', msg: result.kind === 'sup' ? ['今回は', '支援なし'] : ['今回は', '占領なし'], sub: result.kind === 'sup' ? ['正解 5 問から支援'] : [`あと ${Math.max(1, Math.ceil(c.thr * 10 - 1e-9) - sm.correct)} 問で ${Math.ceil(c.thr * 10 - 1e-9)} 問`] };
      case 'marked': return { kindK, n: 'NEXT', head: 'ALREADY SET', msg: ['支援マークは', 'もう付いていた'], sub: [] };
      case 'pending': return { kindK, n: 'NEXT', head: 'MORNING', msg: ['朝の集計中'], sub: ['5:00 の集計が終わったら', '盤面を開くと反映される'] };
      case 'late': return { kindK, n: 'NEXT', head: 'TOO LATE', msg: ['時間が', 'たちすぎた'], sub: ['時間内に盤面へ書けなかったので', '採点だけ（盤面は変わらない）'] };
      case 'changed': return { kindK, n: 'NEXT', head: 'BOARD MOVED', msg: ['挑戦の間に', '盤面が変わった'], sub: ['この挑戦は盤面に反映されなかった'] };
      default: return { kindK, n: 'END', head: 'TIME UP', msg: ['海戦は', '終わっていた'], sub: ['盤面は変わらない'] };
    }
  })();
  const look = lit
    ? { sky: 'rgba(159,230,242,.2)', glow: 'rgba(85,189,206,.45)', frame: '#55BDCE', chrome: SEAC, btnBg: '#55BDCE', btnSh: '#1F5A7A' }
    : band.oops
      ? { sky: 'rgba(169,176,154,.12)', glow: 'rgba(169,176,154,.3)', frame: '#A9B09A', chrome: TINC, btnBg: '#A9B09A', btnSh: '#4C523F' }
      : { sky: 'rgba(61,116,184,.18)', glow: 'rgba(61,116,184,.3)', frame: '#3D74B8', chrome: SEAC, btnBg: '#55BDCE', btnSh: '#1F5A7A' };
  const t = result.team;
  const grew = !!t && t.after > t.before;
  const sparks = [{ x: -20, y: -6, d: 1.3 }, { x: 34, y: -8, d: 1.42 }, { x: 10, y: -26, d: 1.36 }, { x: 12, y: 40, d: 1.5 }];
  const bubs = [{ x: 196, y: 140, s: 6, d: 1.3 }, { x: 214, y: 132, s: 4, d: 1.5 }, { x: 232, y: 146, s: 6, d: 1.7 }, { x: 300, y: 150, s: 5, d: 2.0 }, { x: 320, y: 138, s: 4, d: 2.3 }];
  return (
    <div className={wide ? 'nyp is-split nyw-bump' : 'nyp'}>
      {wide && <WideBg shade="rgba(4,11,26,.72)" />}
      <div className="nyp-in">
        <div aria-hidden="true" className="nyp-sky" style={{ background: `radial-gradient(ellipse 60% 70% at 50% 0%,${look.sky},rgba(0,0,0,0) 70%)` }} />
        <Head label="RULE THE WAVES" sub={`${subjectJa(result.subject)} · 結果`} close={onBoard} />
        <div className="nyp-body">
          <div className="nyp-l" style={wide ? nyWideStage() : undefined}>
          <div className="r-in" style={{ filter: `drop-shadow(4px 4px 0 #02101E) drop-shadow(0 0 14px ${look.glow})` }}>
            <div className="px box" style={{ background: look.frame }}>
              <div className="px" style={{ padding: '14px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span style={{ fontSize: 12, color: '#9FC3DA' }}>{band.kindK}</span><span className="arc" style={{ fontSize: 7, color: '#9FC3DA' }}>SCORE</span></div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <span className="arc chrome r-pct" style={{ fontSize: 40, lineHeight: 1, backgroundImage: chromeOf(myC) }}>{f1(sm.score)}</span>
                  <span className="arc" style={{ fontSize: 9, color: '#9FC3DA' }}>{band.n}</span>
                </div>
                <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#9FC3DA' }}>
                  <span>正解 <span className="arc" style={{ fontSize: 9, color: '#EAF6FF' }}>{sm.correct}/{sm.total}</span></span>
                  <span>時間 <span className="arc" style={{ fontSize: 9, color: '#EAF6FF' }}>{time}</span></span>
                </div>
                <div className="scan" style={{ opacity: 0.4 }} />
              </div>
            </div>
          </div>

          <div className="r-in2" style={{ filter: 'drop-shadow(4px 4px 0 #02101E)' }}>
            <div className="px box" style={{ background: look.frame }}>
              <div className="px" style={{ height: 176, boxSizing: 'border-box', padding: '14px 16px' }}><div className="nyp-band">
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 200 }}>
                  <span className="arc chrome r-txt" style={{ fontSize: 10, lineHeight: 1.4, backgroundImage: look.chrome }}>{band.head}</span>
                  <span className="r-txt" style={{ fontSize: 16, lineHeight: 1.4, color: '#FFFFFF', textShadow: '2px 2px 0 #02101E' }}>{band.msg.map((w) => <span key={w} className="ph">{w}</span>)}</span>
                  <span className="r-txt" style={{ fontSize: 12, lineHeight: 1.5, color: '#C4DDEC' }}>{band.sub.map((w) => <span key={w} style={{ display: 'block' }}>{w}</span>)}</span>
                </div>
                {band.flag && (
                  <span aria-hidden="true" style={{ position: 'absolute', left: 222, top: 52, width: 28, height: 36 }}>
                    <span className="r-glow" style={{ position: 'absolute', left: -18, top: -14, width: 64, height: 64, borderRadius: '50%', background: `radial-gradient(circle,${myC} 0,rgba(0,0,0,0) 66%)` }} />
                    <span className="r-ring" style={{ position: 'absolute', left: -16, top: -12, width: 60, height: 60, borderRadius: '50%', boxShadow: `0 0 0 3px ${myC},0 0 14px ${myC}` }} />
                    <svg className="r-drop" viewBox="0 0 7 9" width="28" height="36" shapeRendering="crispEdges" style={{ position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(2px 0 0 #FFFFFF) drop-shadow(-2px 0 0 #FFFFFF) drop-shadow(0 2px 0 #FFFFFF) drop-shadow(0 -2px 0 #FFFFFF)' }}>
                      <path d="M1 0h1v9H1z" fill="#C6CEDF" /><path d={band.mark ? 'M2 0h4v1H2zM2 1h5v2H2zM2 3h4v1H2z' : 'M2 0h4v1H2zM2 1h5v1H2zM2 2h4v1H2zM2 3h3v1H2z'} fill={myC} /><path d="M0 8h3v1H0z" fill="#8A6A40" />
                    </svg>
                    {sparks.map((s) => <span key={s.d} className="r-spark" style={{ position: 'absolute', left: s.x, top: s.y, width: 4, height: 4, background: '#FFFFFF', boxShadow: `0 0 6px ${myC}`, animationDelay: `${s.d}s` }} />)}
                  </span>
                )}
                {!band.oops && (
                  <span className="r-walk" aria-hidden="true" style={{ position: 'absolute', right: -4, bottom: 6, width: 114, height: 84 }}>
                    <span className="r-bob" style={{ position: 'absolute', inset: 0 }}>
                      <span style={{ position: 'absolute', inset: 0, overflow: 'hidden', transform: 'scaleX(-1)' }}>
                        <img className="pix" src={NY_ASSET + 'result/saca_sheet.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 1026, height: 84 }} />
                      </span>
                    </span>
                  </span>
                )}
                {band.oops && (
                  <svg className="r-sink" viewBox="0 0 7 9" width="56" height="72" aria-hidden="true" shapeRendering="crispEdges" style={{ position: 'absolute', right: 44, top: 56, overflow: 'visible' }}>
                    <path d="M1 0h1v9H1z" fill="#8A96BC" /><path d="M2 0h4v1H2zM2 1h5v1H2zM2 2h4v1H2z" fill="#6E7896" /><path d="M0 8h3v1H0z" fill="#4C523F" />
                  </svg>
                )}
                {bubs.map((u) => <span key={u.d} className="r-bub" aria-hidden="true" style={{ position: 'absolute', left: u.x, top: u.y, width: u.s, height: u.s, boxSizing: 'border-box', border: '1px solid #D8FAFF', background: 'rgba(159,230,242,.25)', animationDelay: `${u.d}s` }} />)}
                <div className="scan" style={{ opacity: 0.35 }} />
              </div></div>
            </div>
          </div>

          {t && (
            <div className="r-in3 px2 box">
              <div className="px2" style={{ padding: '11px 14px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 12, color: '#9FC3DA' }}>{teamName(mySlot)}のマス</span>
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
                    {grew && <span className="arc" style={{ fontSize: 8, color: '#9FC3DA' }}>{t.before} →</span>}
                    <span className="arc" style={{ fontSize: 13, color: grew ? '#FFFFFF' : '#9FC3DA' }}>{t.after}</span>
                    <span className="arc" style={{ fontSize: 8, color: '#9FC3DA' }}>/{t.full}</span>
                  </span>
                </div>
                <div style={{ position: 'relative', height: 8, marginTop: 9, background: 'rgba(234,246,255,.1)' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(100, (t.before / Math.max(1, t.full)) * 100)}%`, background: 'repeating-linear-gradient(90deg,#55BDCE 0 6px,rgba(0,0,0,0) 6px 8px)' }} />
                  {grew && <div className="r-bar" style={{ position: 'absolute', left: `${Math.min(100, (t.before / Math.max(1, t.full)) * 100)}%`, top: 0, bottom: 0, width: `max(4px, ${(((t.after - t.before) / Math.max(1, t.full)) * 100).toFixed(2)}%)`, background: '#FFFFFF', boxShadow: '0 0 6px #9FE6F2' }} />}
                </div>
                {o.effect !== 'closed' && (
                  <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: '6px 14px', fontSize: 11, color: '#9FC3DA' }}>
                    {o.depot && <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Px d={PIX.bag} c="#FFD84A" s={14} /><span className="arc" style={{ fontSize: 9, color: '#EAF6FF' }}>+1</span></span>}
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Px d={PIX.pawn} c="#3DF29A" s={14} /><span className="arc" style={{ fontSize: 9, color: '#EAF6FF' }}>+1</span></span>
                  </div>
                )}
              </div>
            </div>
          )}

          </div>
          <div className="nyp-r">
          <div className={`r-in3 ${rootClass()}`} style={{ position: 'relative', inset: 'auto', background: 'transparent', minHeight: 0, overflow: 'visible' }}>
            <WrongList results={result.results ?? []} session={session} marked={marked} layer={shotLayer} onReport={onReport} reported={reported} />
          </div>
          <span style={{ fontSize: 11, color: '#9FC3DA', textAlign: 'center' }}>今日の挑戦 残り {result.left} 回</span>
          </div>
        </div>
        <Foot>
          <span style={{ flex: 1, filter: `drop-shadow(3px 3px 0 ${look.btnSh}) drop-shadow(0 0 10px ${look.glow})` }}>
            <button type="button" className="nyp-cta px2" style={{ background: look.btnBg }} onClick={onBoard}>盤面へ ▶</button>
          </span>
        </Foot>
      </div>
      <div ref={shotLayer} className={`nyp-shot ${rootClass()}`} />
    </div>
  );
}
