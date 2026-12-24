/**
 * お正月の先生用の画面
 *   - NyStaffTeams = ボード ⑥ P04 チームの確認（見るだけ: 順番・Lv・補充）。本番（?real=1）と練習の盤面の両方
 *   - NyStaffHub = 先生用の入口（12-18 先生「クリスマスと入れ替えでイベントの実施状況と全部の機能を確かめられるように」）。
 *     ボードに無い先生だけの画面: 本番の実施状況・確認用の日付（?evnow）・練習の盤面（デモのチーム・消す）・生徒の画面を開く
 */
import { useEffect, useState } from 'react';
import { clearSeasonEventNow, setSeasonEventNow } from '../../../../lib/treeApi';
import type { NyStaffOp, NyTeamView } from './nyApi';
import { nyPracticeTick, nyTeam, nyTeamStaff } from './nyApi';
import { Glyph, NyHead } from './NyParts';
import { buffName, mdhm, teamColor } from './nyTeams';

const PHASE_JA: Record<string, string> = { before: '受付の前', apply: '申請の受付中', closed: '締め切りのあと（ドラフト前）', draft: 'ドラフト中', play: '開催中', end: '終わり' };

/* ── P04 ── 見るだけ（12-18 先生「先生の画面から設定を変える機能は不要」→ 名前 OK・Lv・順番・確定のボタンも外す） */
export function NyStaffTeams({ real, now, onClose }: { real: boolean; now: number; onClose: () => void }) {
  const [v, setV] = useState<NyTeamView | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    void nyTeam(true, real).then(setV).catch(() => setErr('読み込めませんでした'));
  }, [real]);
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
  return (
    <div className="ny-page">
      <NyHead eyebrow="STAFF" eyebrowColor="#FFD84A" sub={real ? 'チームの確認（本番）' : 'チームの確認（練習）'} onClose={onClose} right={<>{mdhm(now)}</>} />
      <div style={{ position: 'absolute', left: 12, right: 12, top: 62, fontSize: 11, lineHeight: 1.4, color: '#8A9AC8' }}>ドラフトの順番（戦力 = 最近 30 日の ROUTE の正答率 · 低い順）</div>
      <div role="list" style={{ position: 'absolute', left: 12, right: 12, top: 84, bottom: 262, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {order.map((t, i) => {
          const m = members(t.slot);
          return (
            <div role="listitem" key={t.slot} style={{ flex: 'none', position: 'relative', boxSizing: 'border-box', border: '1px solid #15254D', background: '#0A1328', padding: '8px 10px 10px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: teamColor(t.slot) }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 36 }}>
                <span className="px" style={{ fontSize: 8, width: 10, color: '#8A9AC8' }}>{i + 1}</span>
                <Glyph slot={t.slot} size={11} />
                <span style={{ fontSize: 15, lineHeight: 1, whiteSpace: 'nowrap' }}>{t.name}</span>
                <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>{m.n} 人</span>
                {t.buff && <span style={{ fontSize: 10, lineHeight: 1, color: '#9FF4FF' }}>{buffName(t.buff)}</span>}
              </div>
              <span style={{ fontSize: 11, lineHeight: 1.3, color: '#B8C4E8' }}>{m.text}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 11, color: '#8A9AC8' }}>戦力</span>
                <span className="rj" style={{ fontSize: 18, fontWeight: 700, lineHeight: 1, width: 44 }}>{t.power == null ? '—' : `${Math.round(t.power * 100)}%`}</span>
                {t.lv != null && <span style={{ fontSize: 12, lineHeight: 1, color: '#9FF4FF' }}>Lv{t.lv}</span>}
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
        <span style={{ fontSize: 10, lineHeight: 1.4, color: '#8A9AC8' }}>おまかせの子はランダムなチームへ · 多いときは 7 人目として入る</span>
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

export type NyStaffGo = 'entry' | 'draft' | 'teams' | 'teamsReal' | 'board' | 'result' | 'xmas';

/** 練習の盤面を進めている途中の 1 本（1/7 まで一気でも 30 回ほど・60 回で打ち切り）*/
let ticking: Promise<number> | null = null;
export function NyStaffHub({ practice, real, now, evnow, onClose, onGo, onReload }: { practice: NyTeamView | null; real: NyTeamView | null; now: number; evnow: string | null; onClose: () => void; onGo: (g: NyStaffGo) => void; onReload: () => void }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  // 練習の盤面を確認用の時刻まで進める（本番の定期処理は練習を進めない・1 回に 1 段なので終わるまで呼ぶ）
  const advance = async (done: string | null = null) => {
    setBusy(true);
    setMsg('練習の盤面を進めています…');
    try {
      // 閉じて開き直しても、前の画面の分が終わるまで待つ（2 本同時に進めない・Codex 12-20）
      const left = await (ticking ??= (async () => { let k = 60; while (k-- > 0 && (await nyPracticeTick()).more); return k; })().finally(() => { ticking = null; }));
      setMsg(left < 0 ? '途中まで進めました。もう一度日付を押してください' : done);
      setBusy(false);
      onReload();
      return left >= 0;
    } catch {
      setMsg('練習の盤面を進められませんでした');
    }
    setBusy(false);
    onReload();
    return false;
  };
  useEffect(() => {
    void advance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const jump = (iso: string) => {
    if (busy) return;
    if (iso) setSeasonEventNow(iso);
    else clearSeasonEventNow();
    void advance();
  };
  const run = async (body: NyStaffOp, done: string) => {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    try {
      await nyTeamStaff(body);
    } catch {
      setMsg('できませんでした');
      setBusy(false);
      onReload();
      return;
    }
    await advance(done);
  };
  // 試す準備（12-21 先生）: 開戦中の日付でなければ 12/29（ボス 7 体）にしてから。ボスの包囲・一騎打ちの相手・模擬戦の仲間・パーツ全部・回数を戻す
  const tryout = async () => {
    if (busy) return;
    const t = evnow ? Date.parse(evnow) : Date.now();
    const inEv = t >= Date.parse('2026-12-25T00:00:00+09:00') && t < Date.parse('2027-01-05T05:00:00+09:00');
    setSeasonEventNow(inEv && evnow ? evnow : '2026-12-29T10:00:00+09:00');   // 同じ日付でも入れ直して 30 分を数え直す（Codex 12-21 中③）
    if (!inEv && !(await advance())) return;   // 進められなかったら準備しない（Codex 12-21 低②）
    await run({ op: 'tryout' }, '試す準備ができました。盤面から一騎打ち・模擬戦・ボス戦・パーツを試せます');
  };
  const sum = (v: NyTeamView | null) =>
    v ? `${PHASE_JA[v.phase] ?? v.phase} · ${v.teams.length} チーム · ${v.teams.reduce((a, t) => a + t.count, 0)} 人 · おまかせの候補 ${v.pool} 人` : '—';
  // 本番のチームに入っている先生のアカウント（Proxy が本番の盤面につなぐ・view.practice = false）: 練習の操作は出さず、本番だと分かるようにする
  const joined = !!practice && !practice.practice;
  const myTeam = joined ? practice.teams.find((t) => t.slot === practice.me?.slot)?.name ?? '' : '';
  return (
    <div className="ny-page">
      <NyHead eyebrow="STAFF" eyebrowColor="#FFD84A" sub="RULE THE WAVES（先生用）" onClose={onClose} right={<>{mdhm(evnow ? Date.parse(evnow) || now : Date.now())}{evnow ? <><br />確認用の日付</> : null}</>} />
      <div className="ny-scroll">
        <div className="ny-card">
          <span style={{ fontSize: 13 }}>本番の実施状況</span>
          <span style={{ fontSize: 11, color: '#B8C4E8' }}>{sum(real)}</span>
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => onGo('teamsReal')}>本番のチームの確認</button>
          </div>
        </div>
        {!joined && <div className="ny-card">
          <span style={{ fontSize: 13 }}>確認用の日付</span>
          <span style={{ fontSize: 11, color: '#8A9AC8' }}>練習の盤面の時刻を進める（30 分で元に戻る）</span>
          <div className="ny-staffbar">
            {JUMPS.map(([label, iso]) => (
              <button key={label} type="button" disabled={busy} className={`ny-chipbtn${(iso || null) === evnow ? ' is-on' : ''}`} onClick={() => jump(iso)}>{label}</button>
            ))}
          </div>
        </div>}
        {!joined && <div className="ny-card">
          <span style={{ fontSize: 13 }}>練習の盤面</span>
          <span style={{ fontSize: 11, color: '#B8C4E8' }}>{sum(practice)}</span>
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => void run({ op: 'demo' }, 'デモのチームを作りました')}>デモのチームを作る</button>
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => void run({ op: 'reset' }, '練習の盤面を消しました')}>練習の盤面を消す</button>
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => onGo('teams')}>練習のチームの確認</button>
          </div>
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => void tryout()}>試す準備（ボス戦・一騎打ち・模擬戦・パーツ）</button>
          </div>
          <span style={{ fontSize: 11, color: '#8A9AC8' }}>先生がチームに入っていると使える。押すたびに一騎打ち・模擬戦の回数が戻る</span>
          {msg && <span style={{ fontSize: 11, color: '#9FF4FF' }}>{msg}</span>}
        </div>}
        <div className="ny-card">
          <span style={{ fontSize: 13, color: joined ? '#FFD84A' : undefined }}>{joined ? `本番の盤面（${myTeam} に参加中）` : '生徒の画面（練習の盤面）'}</span>
          {joined && <span style={{ fontSize: 11, color: '#B8C4E8' }}>このアカウントは本番のチームに入っています。下の盤面・一騎打ち・ボス戦は本番に反映されます（練習の盤面は使えません）</span>}
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => onGo('entry')}>参加・申請</button>
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => onGo('draft')}>ドラフト</button>
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => onGo('board')}>盤面</button>
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => onGo('result')}>結果（見本）</button>
          </div>
        </div>
        <div className="ny-card">
          <span style={{ fontSize: 13 }}>クリスマス</span>
          <div className="ny-staffbar">
            <button type="button" className="ny-chipbtn" disabled={busy} onClick={() => onGo('xmas')}>クリスマスを開く</button>
          </div>
        </div>
      </div>
    </div>
  );
}
