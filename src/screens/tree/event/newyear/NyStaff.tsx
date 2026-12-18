/**
 * お正月の先生用の画面
 *   - NyStaffTeams = ボード ⑥ P04 チームの確認（名前 OK・Lv・順番・補充・確定）。本番（?real=1）と練習の盤面の両方
 *   - NyStaffHub = 先生用の入口（12-18 先生「クリスマスと入れ替えでイベントの実施状況と全部の機能を確かめられるように」）。
 *     ボードに無い先生だけの画面: 本番の実施状況・確認用の日付（?evnow）・練習の盤面（デモのチーム・消す）・生徒の画面を開く
 */
import { useEffect, useState } from 'react';
import { clearSeasonEventNow, setSeasonEventNow } from '../../../../lib/treeApi';
import type { NyStaffOp, NyTeamView } from './nyApi';
import { nyTeam, nyTeamStaff } from './nyApi';
import { Glyph, NyHead } from './NyParts';
import { buffName, mdhm, teamColor } from './nyTeams';

const PHASE_JA: Record<string, string> = { before: '受付の前', apply: '申請の受付中', closed: '締め切りのあと（ドラフト前）', draft: 'ドラフト中', play: '開催中', end: '終わり' };

/* ── P04 ── */
export function NyStaffTeams({ real, now, onClose }: { real: boolean; now: number; onClose: () => void }) {
  const [v, setV] = useState<NyTeamView | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const load = () => nyTeam(true, real).then(setV).catch(() => setErr('読み込めませんでした'));
  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [real]);
  const op = async (body: NyStaffOp) => {
    if (busy) return;
    setBusy(true);
    setErr(null);
    try {
      await nyTeamStaff(body, real);
    } catch {
      setErr('直せませんでした（締め切り〜12:00 のあいだだけ直せます）');
    }
    await load();
    setBusy(false);
  };
  if (!v) return <div className="ny-page"><NyHead eyebrow="STAFF" eyebrowColor="#FFD84A" sub="チームの確認" onClose={onClose} />{err && <div className="ny-scroll"><span className="ny-msg">{err}</span></div>}</div>;
  const order = [...v.teams].sort((a, b) => (a.no ?? a.slot + 100) - (b.no ?? b.slot + 100));
  const members = (slot: number) => {
    const ms = (v.staff ?? []).filter((m) => m.slot === slot);
    const fill = ms.filter((m) => m.how === 'fill').length;
    const named = ms.filter((m) => m.how !== 'fill');
    const lead = named.find((m) => m.lead);
    const rest = named.filter((m) => !m.lead).map((m) => m.name);
    return { text: [lead ? `${lead.name}（代表）` : null, ...rest].filter(Boolean).join(' · ') + (fill ? ` ＋ 補充 ${fill} 人` : ''), fill, n: ms.length };
  };
  const allChecked = order.length > 0 && order.every((t) => t.checked);
  const canEdit = v.phase === 'closed';
  const move = (i: number, dlt: number) => {
    const o = order.map((t) => t.slot), j = i + dlt;
    if (j < 0 || j >= o.length) return;
    [o[i], o[j]] = [o[j], o[i]];
    void op({ op: 'order', slots: o });
  };
  return (
    <div className="ny-page">
      <NyHead eyebrow="STAFF" eyebrowColor="#FFD84A" sub={real ? 'チームの確認（本番）' : 'チームの確認（練習）'} onClose={onClose} right={<>{mdhm(now)}<br />12:00 まで直せる</>} />
      <div style={{ position: 'absolute', left: 12, right: 12, top: 62, fontSize: 11, lineHeight: 1.4, color: '#8A9AC8' }}>ドラフトの順番（戦力 = 最近 30 日の ROUTE の正答率 · 低い順）</div>
      <div role="list" style={{ position: 'absolute', left: 12, right: 12, top: 84, bottom: 262, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {order.map((t, i) => {
          const m = members(t.slot), lv = t.lv ?? 0;
          return (
            <div role="listitem" key={t.slot} style={{ flex: 'none', position: 'relative', boxSizing: 'border-box', border: '1px solid #15254D', background: '#0A1328', padding: '8px 10px 10px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: teamColor(t.slot) }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 36 }}>
                <span className="px" style={{ fontSize: 8, width: 10, color: '#8A9AC8' }}>{i + 1}</span>
                <Glyph slot={t.slot} size={11} />
                <span style={{ fontSize: 15, lineHeight: 1, whiteSpace: 'nowrap' }}>{t.name}</span>
                <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>{m.n} 人</span>
                {t.buff && <span style={{ fontSize: 10, lineHeight: 1, color: '#9FF4FF' }}>{buffName(t.buff)}</span>}
                {!t.checked ? (
                  <button type="button" onClick={() => void op({ op: 'check', slot: t.slot })} style={{ marginLeft: 'auto', height: 36, boxSizing: 'border-box', border: '1.5px solid #FFD84A', background: 'transparent', color: '#FFE79A', fontSize: 12, padding: '0 12px', cursor: 'pointer' }}>名前 OK</button>
                ) : (
                  <span style={{ marginLeft: 'auto', fontSize: 11, lineHeight: 1, color: '#3DF29A' }}>✓ 確認済み</span>
                )}
              </div>
              <span style={{ fontSize: 11, lineHeight: 1.3, color: '#B8C4E8' }}>{m.text}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 11, color: '#8A9AC8' }}>戦力</span>
                <span className="rj" style={{ fontSize: 18, fontWeight: 700, lineHeight: 1, width: 44 }}>{t.power == null ? '—' : `${Math.round(t.power * 100)}%`}</span>
                <div role="group" aria-label={`${t.name} の Lv`} style={{ display: 'flex', gap: 1, background: '#15254D', border: '1px solid #15254D' }}>
                  {[1, 2, 3].map((x) => (
                    <button key={x} type="button" aria-pressed={x === lv} disabled={!canEdit} onClick={() => void op({ op: 'lv', slot: t.slot, lv: x })} style={{ width: 40, height: 36, border: 0, margin: 0, background: x === lv ? '#00E5FF' : '#050B1C', color: x === lv ? '#031B24' : '#8A9AC8', fontSize: 12, cursor: 'pointer' }}>Lv{x}</button>
                  ))}
                </div>
                <button type="button" aria-label={`${t.name} を 1 つ前へ`} disabled={!canEdit} onClick={() => move(i, -1)} style={{ marginLeft: 'auto', width: 36, height: 36, boxSizing: 'border-box', border: '1px solid #2A3A66', background: '#050B1C', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 10l5-5 5 5" fill="none" stroke="#E8EEFF" strokeWidth="1.6" /></svg>
                </button>
                <button type="button" aria-label={`${t.name} を 1 つ後ろへ`} disabled={!canEdit} onClick={() => move(i, 1)} style={{ width: 36, height: 36, boxSizing: 'border-box', border: '1px solid #2A3A66', background: '#050B1C', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="#E8EEFF" strokeWidth="1.6" /></svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 12, right: 12, bottom: 72, height: 178, boxSizing: 'border-box', border: '1.5px solid rgba(0,229,255,.5)', background: '#0A1328', padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, lineHeight: 1 }}>補充（12/24 0:00）</span>
          <span style={{ marginLeft: 'auto', fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>「参加する」を押した子 {v.pool + (v.staff ?? []).filter((m) => m.how === 'fill').length} 人</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 6, overflowY: 'auto' }}>
          {order.map((t) => {
            const add = members(t.slot).fill;
            return (
              <div key={t.slot} style={{ height: 44, position: 'relative', boxSizing: 'border-box', border: '1px solid #2A3A66', background: '#050B1C', padding: '0 8px 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: teamColor(t.slot) }} />
                <span style={{ fontSize: 12, lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>{t.name}</span>
                <span className="rj" style={{ marginLeft: 'auto', fontSize: 15, fontWeight: 700, lineHeight: 1, color: add ? '#E8EEFF' : '#5A6A96' }}>+{add}</span>
              </div>
            );
          })}
        </div>
        <span style={{ fontSize: 10, lineHeight: 1.4, color: '#8A9AC8' }}>6 人に足りないチームへランダム · 余った子は人数の少ないチームから 7 人目へ</span>
      </div>
      <div className="ny-bottom">
        {err && <span className="ny-msg">{err}</span>}
        {v.fixed ? (
          <button type="button" className="ny-cta" style={{ background: '#0A1328', color: '#3DF29A', boxShadow: 'none' }}>✓ 確定した · 12:00 にドラフト開始</button>
        ) : (
          <button type="button" className="ny-cta" disabled={!allChecked || !canEdit || busy} onClick={() => void op({ op: 'fix' })} style={allChecked && canEdit ? undefined : { background: '#050B1C', color: '#5A6A96', boxShadow: 'none' }}>
            {allChecked ? 'この順番と Lv で確定' : '名前の確認が残っている'}
          </button>
        )}
      </div>
    </div>
  );
}

/* ── 先生用の入口 ── */
const JUMPS: [string, string][] = [
  ['いまの時刻', ''],
  ['12/22 申請', '2026-12-22T10:00:00+09:00'],
  ['12/24 締め切り後', '2026-12-24T03:00:00+09:00'],
  ['12/24 ドラフト', '2026-12-24T12:30:00+09:00'],
  ['12/25 開始', '2026-12-25T00:30:00+09:00'],
  ['12/26 2 日目', '2026-12-26T10:00:00+09:00'],
  ['12/29 ボス 6 体', '2026-12-29T10:00:00+09:00'],
  ['1/1 元日', '2027-01-01T00:10:00+09:00'],
  ['1/5 終わり', '2027-01-05T06:00:00+09:00'],
  ['1/7 チケット', '2027-01-07T10:00:00+09:00'],
];

export type NyStaffGo = 'entry' | 'draft' | 'teams' | 'teamsReal' | 'xmas';

export function NyStaffHub({ practice, real, now, evnow, onClose, onGo, onReload }: { practice: NyTeamView | null; real: NyTeamView | null; now: number; evnow: string | null; onClose: () => void; onGo: (g: NyStaffGo) => void; onReload: () => void }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const jump = (iso: string) => {
    if (iso) setSeasonEventNow(iso);
    else clearSeasonEventNow();
    onReload();
  };
  const run = async (body: NyStaffOp, done: string) => {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    try {
      await nyTeamStaff(body);
      setMsg(done);
    } catch {
      setMsg('できませんでした');
    }
    setBusy(false);
    onReload();
  };
  const sum = (v: NyTeamView | null) =>
    v ? `${PHASE_JA[v.phase] ?? v.phase} · ${v.teams.length} チーム · ${v.teams.reduce((a, t) => a + t.count, 0)} 人 · おまかせの候補 ${v.pool} 人` : '—';
  return (
    <div className="ny-page">
      <NyHead eyebrow="STAFF" eyebrowColor="#FFD84A" sub="RULE THE WAVES（先生用）" onClose={onClose} right={<>{mdhm(now)}{evnow ? <><br />確認用の日付</> : null}</>} />
      <div className="ny-scroll">
        <div className="ny-card">
          <span style={{ fontSize: 13 }}>本番の実施状況</span>
          <span style={{ fontSize: 11, color: '#B8C4E8' }}>{sum(real)}</span>
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" onClick={() => onGo('teamsReal')}>本番のチームの確認</button>
          </div>
        </div>
        <div className="ny-card">
          <span style={{ fontSize: 13 }}>確認用の日付</span>
          <span style={{ fontSize: 11, color: '#8A9AC8' }}>練習の盤面の時刻を進める（30 分で元に戻る）</span>
          <div className="ny-staffbar">
            {JUMPS.map(([label, iso]) => (
              <button key={label} type="button" className={`ny-chipbtn${(iso || null) === evnow ? ' is-on' : ''}`} onClick={() => jump(iso)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="ny-card">
          <span style={{ fontSize: 13 }}>練習の盤面</span>
          <span style={{ fontSize: 11, color: '#B8C4E8' }}>{sum(practice)}</span>
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => void run({ op: 'demo' }, 'デモのチームを作りました')}>デモのチームを作る</button>
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => void run({ op: 'reset' }, '練習の盤面を消しました')}>練習の盤面を消す</button>
            <button type="button" className="ny-chipbtn" onClick={() => onGo('teams')}>練習のチームの確認</button>
          </div>
          {msg && <span style={{ fontSize: 11, color: '#9FF4FF' }}>{msg}</span>}
        </div>
        <div className="ny-card">
          <span style={{ fontSize: 13 }}>生徒の画面（練習の盤面）</span>
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" onClick={() => onGo('entry')}>参加・申請</button>
            <button type="button" className="ny-chipbtn" onClick={() => onGo('draft')}>ドラフト</button>
          </div>
        </div>
        <div className="ny-card">
          <span style={{ fontSize: 13 }}>クリスマス</span>
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" onClick={() => onGo('xmas')}>クリスマスを開く</button>
          </div>
        </div>
      </div>
    </div>
  );
}
