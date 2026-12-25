/**
 * お正月「RULE THE WAVES」先生用のイベントの状況（ボード ⑯ iP51・12-24 先生 OK）
 *   左 = いまの盤面とチーム（スコア順）・右 = 生徒（バスピス・正答率・占領・最後のプレイ）。生徒を押すと、その子が占領していまも自チームのマスが光る
 *   入口は「イベントの状況（先生用）」（EventStaffScreen）。数字は GET /tree/newyear/staff/status（Proxy src/newyear_status.js・いつも本番・30 秒メモ）
 *   本名は先生のブラウザが GAS treeNames から直接（Proxy を通さない・XmasStaff と同じ）。取れなければニックネームだけ
 */
import { useEffect, useMemo, useState } from 'react';
import { fetchStaffNames, fetchStaffOverview, gradeLabel, nameKeyOf, nyGet } from '../../../../lib/treeApi';
import { evLeftText, useEvNow } from '../evTheme';
import { NyBas } from './NyBas';
import { NY_PART } from './nyPartText';
import { mapGeo } from './NyResult';
import { teamColor } from './nyTeams';
import '../../../../styles/tree-newyear-play.css';
import '../../../../styles/tree-newyear-duel.css';
import '../../../../styles/tree-newyear-status.css';

interface StatusUser {
  userId: string; slot: number; grade: string; nickname: string; wear: string[];
  plays: number; ok: number; q: number; cap: number; held: number[]; today: number; daily: number; last: number | null;
  win: number; lose: number; boss: number; story: number;
}
interface StatusTeam { slot: number; name: string; color: number; mem: number; cells: number; score: number; today: number; limit: number; ok: number; q: number }
export interface NyStatusData {
  event: { now: number; endAt: number } | null;
  ready?: boolean; day?: number; map?: string; own?: string;
  teams?: StatusTeam[]; users?: StatusUser[];
}
export const nyStaffStatus = () => nyGet<NyStatusData>('staff/status');

const CLOSE = 'M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z';
const JST = 9 * 3600_000, WEEK = ['日', '月', '火', '水', '木', '金', '土'];
const fmt = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const pct = (ok: number, q: number) => (q ? `${Math.round((ok / q) * 100)}%` : '—');
const j = (ms: number) => new Date(ms + JST);
const hm = (ms: number) => `${j(ms).getUTCHours()}:${String(j(ms).getUTCMinutes()).padStart(2, '0')}`;
const md = (ms: number) => `${j(ms).getUTCMonth() + 1}/${j(ms).getUTCDate()}`;
const sameDay = (a: number, b: number) => Math.floor((a + JST) / 86_400_000) === Math.floor((b + JST) / 86_400_000);
type Sort = 'last' | 'acc' | 'cap';
const SORTS: [Sort, string][] = [['last', '新しい順'], ['acc', '正答率'], ['cap', '占領']];
const KEY: Record<Sort, (u: StatusUser) => number> = { last: (u) => u.last ?? -1, acc: (u) => (u.q ? u.ok / u.q : -1), cap: (u) => (u.plays ? u.cap : -1) };
const Close = () => <span className="px2"><svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true"><path shapeRendering="crispEdges" d={CLOSE} fill="#EAF6FF" /></svg></span>;

export function NyStatus({ onBack }: { onBack: () => void }) {
  const now = useEvNow();
  const [v, setV] = useState<NyStatusData | null>(null);
  const [err, setErr] = useState(false);
  const [n, setN] = useState(0);
  const [team, setTeam] = useState(-1);
  const [sort, setSort] = useState<Sort>('last');
  const [pick, setPick] = useState<string | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});
  // 1 分ごとに取り直す（Proxy は 30 秒メモ）
  useEffect(() => {
    let alive = true;
    nyStaffStatus().then((r) => { if (alive) { setV(r); setErr(false); } }, () => alive && setErr(true));
    const t = window.setTimeout(() => setN((x) => x + 1), 60_000);
    return () => { alive = false; window.clearTimeout(t); };
  }, [n]);
  const ids = useMemo(() => (v?.users ?? []).map((u) => u.userId).join(','), [v]);
  useEffect(() => {
    if (!ids) return;
    let alive = true;
    (async () => {
      try {
        const o = await fetchStaffOverview();
        if (!o.names) return;
        const byKey = await fetchStaffNames(o.names), out: Record<string, string> = {};
        for (const id of ids.split(',')) { const nm = byKey[await nameKeyOf(id)]; if (nm) out[id] = nm; }
        if (alive) setNames(out);
      } catch { /* 本名なしで出す */ }
    })();
    return () => { alive = false; };
  }, [ids]);
  const G = useMemo(() => (v?.map ? mapGeo(v.map) : null), [v?.map]);
  const ready = !!(v && v.ready && G && v.own && v.teams && v.users);
  const teams = v?.teams ?? [], users = v?.users ?? [];
  const tOf = (slot: number) => teams.find((t) => t.slot === slot);
  const sel = users.find((u) => u.userId === pick) ?? null;
  const mine = sel ? new Set(sel.held) : null;
  const list = users.filter((u) => team < 0 || u.slot === team).sort((a, b) => KEY[sort](b) - KEY[sort](a) || a.nickname.localeCompare(b.nickname, 'ja'));
  const nameOf = (u: StatusUser) => names[u.userId] ?? u.nickname;
  const subOf = (u: StatusUser) => [tOf(u.slot)?.name, gradeLabel(u.grade), names[u.userId] ? u.nickname : null].filter(Boolean).join(' · ');
  const at = v?.event?.now ?? now, opened = Math.min(v?.day ?? 1, 12);
  const tot = Math.max(1, teams.reduce((a, t) => a + t.cells, 0));
  const tiles: [string, number, string][] = [['参加', users.length, '人'], ['今日プレイ', users.filter((u) => u.today > 0).length, '人'], ['今日の挑戦', users.reduce((a, u) => a + u.today, 0), '回']];
  return (
    <div className="nyp">
      {!ready && (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: 13, color: '#9FC3DA' }}>
          {err ? '読み込めませんでした' : v ? 'まだ盤面がありません' : <div className="tr-spinner" />}
          <button type="button" className="nysx-icon px2" aria-label="戻る" onClick={onBack}><Close /></button>
        </div>
      )}
      {ready && G && (
        <div className="nysx">
          <div className="nysx-l">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 44 }}>
              <button type="button" className="nysx-icon px2" aria-label="戻る" onClick={onBack}><Close /></button>
              <h1 style={{ margin: 0, fontWeight: 400, display: 'flex', flexDirection: 'column', gap: 7 }}>
                <span className="arc" style={{ fontSize: 11, lineHeight: 1 }}>RULE THE WAVES</span>
                <span style={{ fontSize: 14, lineHeight: 1, color: '#FFD86B' }}>先生用 · イベントの状況</span>
              </h1>
              <span style={{ marginLeft: 'auto', textAlign: 'right', fontSize: 14, lineHeight: 1.45 }}>
                {md(now)}（{WEEK[j(now).getUTCDay()]}）{hm(now)}<br />
                <span style={{ color: '#9FC3DA' }}>{now < v!.event!.endAt ? `1/5 5:00 まで ${evLeftText(v!.event!.endAt, now)}` : '終わりました'}</span>
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 8 }}>
              {tiles.map(([k, val, u]) => (
                <div key={k} className="px2 box"><div className="px2" style={{ height: 52, boxSizing: 'border-box', padding: '0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, color: '#9FC3DA' }}>{k}</span>
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'baseline', gap: 5 }}><span className="arc" style={{ fontSize: 16, color: '#FFFFFF' }}>{val}</span><span style={{ fontSize: 12, color: '#9FC3DA' }}>{u}</span></span>
                </div></div>
              ))}
            </div>
            <div className="px box"><div className="px" style={{ padding: '8px 12px 10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 20 }}>
                <span style={{ fontSize: 13, color: '#9FC3DA', whiteSpace: 'nowrap' }}>いまの盤面</span>
                <span style={{ marginLeft: 'auto', fontSize: 13, textAlign: 'right', color: sel ? '#FFFFFF' : '#9FC3DA' }}>
                  {sel ? `${nameOf(sel)} が占領したマス（いまも自チーム）${sel.held.length}` : team >= 0 ? `${tOf(team)?.name ?? ''} のマス` : '生徒を押すと占領したマスが光る'}
                </span>
              </div>
              <svg viewBox={`0 0 ${G.w} ${G.h}`} role="img" aria-label={`${md(at)} の盤面 ` + teams.map((t) => `${t.name} ${t.cells} マス`).join('・')} style={{ display: 'block', width: '100%', maxWidth: 470, height: 'auto', margin: '0 auto' }}>
                {G.geo.map((g, k) => {
                  const o = v!.own!.charCodeAt(k) - 48, big = g.t === 'b' || g.t === 'c' || g.t === 'x';
                  let f = '#123A66', s = '#06142C', w = 0.6, op = 1;
                  if (g.d > opened) { f = 'rgba(234,246,255,.035)'; s = 'none'; w = 0; }
                  else if (g.t === 'r') f = '#26304A';
                  else if (o >= 0 && o <= 9) {
                    const hit = mine ? mine.has(k) : team < 0 || o === team;
                    f = teamColor(o); op = hit ? 1 : 0.22;
                    if (mine && hit) { s = '#FFFFFF'; w = 1.6; } else if (big && !mine) { s = '#FFFFFF'; w = 1.4; }   // 生徒を選んだときは本陣・ボスの白い縁を外す（その子のマスと見分ける）
                  } else if (g.t === 'c' || g.t === 'x') { f = '#6A1A36'; s = '#FF8A98'; w = 1.2; }
                  return <path key={k} className="hx" d={g.p} fill={f} fillOpacity={op} stroke={s} strokeWidth={w} strokeLinejoin="round" />;
                })}
              </svg>
              <div aria-hidden="true" style={{ display: 'flex', height: 10, marginTop: 6, background: 'rgba(234,246,255,.08)' }}>
                {teams.map((t) => <span key={t.slot} style={{ height: '100%', width: `${((t.cells / tot) * 100).toFixed(2)}%`, background: teamColor(t.slot) }} />)}
              </div>
            </div></div>
            <table className="nysx-t">
              <thead><tr>
                <th scope="col">チーム（スコア順）</th>
                <th scope="col"><span className="r">マス</span></th>
                <th scope="col"><span className="r">今日の挑戦</span></th>
                <th scope="col"><span className="r">正答率</span></th>
                <th scope="col"><span className="r">スコア</span></th>
              </tr></thead>
              <tbody>
                {teams.map((t) => (
                  <tr key={t.slot}>
                    <th scope="row"><span className="tn"><span style={{ width: 12, height: 12, flex: 'none', background: teamColor(t.slot) }} /><span style={{ color: '#FFFFFF' }}>{t.name}</span><span style={{ color: '#9FC3DA', fontSize: 12 }}>{t.mem} 人</span></span></th>
                    <td><span className="r num arc">{t.cells}</span></td>
                    <td><span className="r num"><span className="arc">{t.today}</span><span style={{ fontSize: 12, color: '#9FC3DA' }}> /{t.limit}</span></span></td>
                    <td><span className="r num arc">{pct(t.ok, t.q)}</span></td>
                    <td><span className="r num arc" style={{ color: '#FFD86B' }}>{fmt(t.score)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="nysx-r">
            <div role="group" aria-label="チームでしぼる" className="nysx-chips">
              {[{ slot: -1, name: '全員' }, ...teams].map((t) => (
                <button key={t.slot} type="button" className="nysx-chip px2" aria-pressed={t.slot === team} onClick={() => { setTeam(t.slot); setPick(null); }}>
                  <span className="px2">{t.slot >= 0 && <span style={{ width: 10, height: 10, flex: 'none', background: teamColor(t.slot) }} />}{t.name}</span>
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#9FC3DA' }}>並び</span>
              <div role="group" aria-label="並びかえ" className="nysx-sort">
                {SORTS.map(([k, label]) => <button key={k} type="button" aria-pressed={k === sort} onClick={() => setSort(k)}>{label}</button>)}
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 13, color: '#9FC3DA', whiteSpace: 'nowrap' }}>{list.length} 人 · まだ {list.filter((u) => !u.plays).length} 人</span>
            </div>
            {sel && (
              <div style={{ filter: 'drop-shadow(0 0 12px rgba(85,189,206,.3))' }}><div className="px box" style={{ background: '#55BDCE' }}><div className="px" style={{ padding: '10px 12px', display: 'flex', gap: 14 }}>
                <div className="nysx-bassL px2"><div><NyBas skills={sel.wear} s={3} alt={`${nameOf(sel)} のバスピス`} stripAnim="nyd-mochi 1.28s step-end infinite" /></div></div>
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 7, position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ minWidth: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 8px' }}><span style={{ fontSize: 20, lineHeight: 1.2, color: '#FFFFFF' }}>{nameOf(sel)}</span><span style={{ fontSize: 13, color: '#9FC3DA' }}>{subOf(sel)}</span></span>
                    <button type="button" className="nysx-icon px2" style={{ marginLeft: 'auto' }} aria-label="えらぶのをやめる" onClick={() => setPick(null)}><Close /></button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(84px,1fr))', gap: 6 }}>
                    {[['挑戦', `${sel.plays} 回`], ['一騎打ち', `${sel.win} 勝 ${sel.lose} 敗`], ['ボス', `${sel.boss.toFixed(2)} 体分`], ['航海記', `${sel.story} 日`]].map(([k, val]) => (
                      <div key={k} style={{ background: 'rgba(234,246,255,.06)', padding: '6px 8px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <span style={{ fontSize: 12, lineHeight: 1, color: '#9FC3DA' }}>{k}</span><span style={{ fontSize: 14, lineHeight: 1, whiteSpace: 'nowrap' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                  <span style={{ fontSize: 12, lineHeight: 1.5, color: '#C4DDEC' }}>パーツ: {sel.wear.length ? sel.wear.map((k) => NY_PART[k]?.part ?? k).join('・') : 'まだ着けていない'}</span>
                </div>
                <div className="scan" style={{ opacity: 0.25 }} />
              </div></div></div>
            )}
            <div className="nysx-list">
              <table className="nysx-t nysx-s">
                <thead><tr>
                  <th scope="col" style={{ width: '46%' }}>生徒</th>
                  <th scope="col" style={{ width: '17%' }}><span className="r">正答率</span></th>
                  <th scope="col" style={{ width: '13%' }}><span className="r">占領</span></th>
                  <th scope="col" style={{ width: '24%' }}><span className="r">最後のプレイ</span></th>
                </tr></thead>
                <tbody>
                  {list.map((u) => {
                    const on = u.userId === pick, dim = '#8FA9C2', today = u.last != null && sameDay(u.last, at);
                    return (
                      <tr key={u.userId} className={on ? 'is-on' : undefined}>
                        <th scope="row">
                          <button type="button" className="nysx-who" aria-pressed={on} onClick={() => setPick(on ? null : u.userId)}>
                            {/* 一覧は止まった絵・姿のエフェクトなし（何十人も同時に動かさない）*/}
                            <span className="nysx-bass px2"><NyBas skills={u.wear} five={false} s={1} alt={`${nameOf(u)} のバスピス`} /></span>
                            <span style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                              <span style={{ fontSize: 16, lineHeight: 1.1, color: '#FFFFFF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{nameOf(u)}</span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, lineHeight: 1.1, color: '#9FC3DA' }}><span style={{ width: 9, height: 9, flex: 'none', background: teamColor(u.slot) }} /><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{subOf(u)}</span></span>
                            </span>
                          </button>
                        </th>
                        <td><span className="c"><span className="arc" style={{ fontSize: 13, color: u.q ? '#EAF6FF' : dim }}>{pct(u.ok, u.q)}</span><span style={{ fontSize: 12, color: '#9FC3DA' }}>{u.q ? `${u.ok}/${u.q} 問` : ''}</span></span></td>
                        <td><span className="c"><span className="arc" style={{ fontSize: 13, color: u.plays ? '#EAF6FF' : dim }}>{u.plays ? u.cap : '—'}</span><span style={{ fontSize: 12, color: '#9FC3DA' }}>マス</span></span></td>
                        <td><span className="c"><span style={{ fontSize: 14, color: u.last == null ? dim : today ? '#9FE6F2' : '#EAF6FF' }}>{u.last == null ? 'まだ' : today ? `今日 ${hm(u.last)}` : `${md(u.last)} ${hm(u.last)}`}</span><span style={{ fontSize: 12, color: '#9FC3DA' }}>{u.last == null ? '' : `今日 ${u.today}/${u.daily} 回`}</span></span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
