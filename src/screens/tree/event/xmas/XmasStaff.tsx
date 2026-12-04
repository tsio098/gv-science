/**
 * クリスマス — 先生用（ボード S01・vault 実装手順_クリスマス §12-3 S01・§14-1）。先生用アカウントだけ（state.staff）。
 *   途中経過（オーナメント・金・色違い・はじめて・小さな光・参加・今日の挑戦・チケット・科目ごと・錠前・鐘・文字・扉・ボス・光の糸・サンタ・節目）
 *   色の割り当て（50 色 = 5 系統 × 10・2 人を押すと入れ替え・人 → 空いた色で移す）＝ POST /tree/xmas/staff/swap
 *   線の調整（先生が直せる線 6 つ・いつでも）＝ POST /tree/xmas/staff/config
 * 数字は GET /tree/xmas/staff（Proxy 30 秒メモ）。本名は先生のブラウザが GAS treeNames から直接（Proxy を通さない・StaffScreen と同じ）。
 * 入口は E01 の下の「先生用」と、先生用進捗一覧（StaffScreen）の上の帯（予告〜12/25・12-04）
 * nameKey = SHA-256('gv-tree-name|' + userId) の先頭 16 桁（Proxy src/tree.js nameKey と同じ）
 */
import { useEffect, useMemo, useState } from 'react';
import type { XmasConfig, XmasLockState, XmasStaffPlay, XmasSubject } from '../../../../lib/treeApi';
import { TreeApiError, XMAS_SUBJECTS, fetchStaffNames, fetchStaffOverview, fetchXmasStaff, fetchXmasStaffPlays, gradeLabel, saveXmasStaffConfig, swapXmasColors } from '../../../../lib/treeApi';
import { evLeftText, useEvNow } from '../evTheme';
import { PxBack, XMAS_SUBJECT_JA, xmasColor } from './XmasParts';
import type { XmasEntry, XmasSubProps } from './xmasTypes';
import '../../../../styles/tree-xmas.css';
import '../../../../styles/tree-xmas-staff.css';

/** GET /tree/xmas/staff の応答（Proxy src/xmas.js handleXmasStaff）*/
interface StaffUser {
  userId: string;
  color: number;
  group: number;
  letter: number;
  grade: string;
  nickname: string;
  newbie: boolean;
  lights: number;
  smalls: number;
  tried: number;
  door: boolean;
  boss: string | null;
}
interface XmasStaffData {
  event: { endAt: number; now: number } | null;
  config: Omit<XmasConfig, 'daily' | 'limitMs' | 'tries'>;
  tree: { lights: number; count: number; golds: number; smalls: number; threads: number; tickets: number };
  locks: { subject: XmasSubject; golds: number; need: number; state: XmasLockState }[];
  puzzles: { bells: number | null; box: number | null; door: number | null; boss: number | null; full: number | null; lottery: number | null };
  bySubject: { subject: string; kind: string; n: number; rare: number; first: number }[];
  today: { plays: number; users: number };
  gifts: { got: number; sent: number };
  /** 鐘を今日押した人（先生を除く・12-04。古い Proxy は無い）*/
  bellsToday?: number;
  users: StaffUser[];
}

/** 系統の名前（先生用だけ・生徒には見せない）*/
const GROUP_NAME = ['珊瑚ピンク', '珊瑚の赤', 'うちわの紫', '光の水色', '海の緑'];
const JST = 9 * 3600_000;
const hm = (ms: number) => {
  const d = new Date(ms + JST);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()} ${d.getUTCHours()}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
};
const WEEK = ['日', '月', '火', '水', '木', '金', '土'];
/** 見出しの時刻（ボード S01「12/15（火）18:40」）*/
const hmw = (ms: number) => {
  const d = new Date(ms + JST);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}（${WEEK[d.getUTCDay()]}）${d.getUTCHours()}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
};
/** 「12/23 23:00」→ JST の時刻（年はイベントの年）。読めなければ null */
function parseHm(s: string, year: number): number | null {
  const m = s.trim().match(/^(\d{1,2})\/(\d{1,2})\s+(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const t = Date.UTC(year, Number(m[1]) - 1, Number(m[2]), Number(m[3]), Number(m[4])) - JST;
  return Number.isFinite(t) ? t : null;
}
async function nameKeyOf(userId: string) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('gv-tree-name|' + userId));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

/** E01 の下のボックスに足す入口（先生用アカウントだけ）*/
export const staffEntry: XmasEntry = ({ state, open }) =>
  state.staff ? (
    <button type="button" className="xm-btn2 xm-px2" onClick={() => open('staff')} style={{ width: '100%' }}>
      <span className="xm-dot" style={{ fontSize: 13 }}>
        先生用
      </span>
    </button>
  ) : null;

type Tab = 'all' | 'stu' | 'color' | 'line';

/** 先生用進捗一覧の帯からも開くので、使うのは state.staff と onClose だけ */
export function XmasStaffScreen({ state, onClose }: Pick<XmasSubProps, 'state' | 'onClose'>) {
  const now = useEvNow();
  const [data, setData] = useState<XmasStaffData | null>(null);
  const [err, setErr] = useState(false);
  const [nonce, setNonce] = useState(0);
  const [tab, setTab] = useState<Tab>('all');
  const [names, setNames] = useState<Record<string, string>>({});

  useEffect(() => {
    let alive = true;
    setErr(false);
    fetchXmasStaff()
      .then((d) => alive && setData(d as unknown as XmasStaffData))
      .catch(() => alive && setErr(true));
    return () => {
      alive = false;
    };
  }, [nonce]);

  // 本名（GAS treeNames）。取れなければ学年＋ニックネームのまま
  const userIds = useMemo(() => (data?.users ?? []).map((u) => u.userId).join(','), [data]);
  useEffect(() => {
    if (!userIds) return;
    let alive = true;
    (async () => {
      try {
        const o = await fetchStaffOverview();
        if (!o.names) return;
        const byKey = await fetchStaffNames(o.names);
        const out: Record<string, string> = {};
        for (const id of userIds.split(',')) {
          const n = byKey[await nameKeyOf(id)];
          if (n) out[id] = n;
        }
        if (alive) setNames(out);
      } catch {
        /* 本名なしで出す */
      }
    })();
    return () => {
      alive = false;
    };
  }, [userIds]);

  if (!state.staff) return null;
  return (
    <div className="xm-root">
      <div className="xm-page">
        <div className="xs-body">
          <div className="xm-page-head" style={{ flexWrap: 'wrap' }}>
            <button type="button" className="xm-iconbtn xm-px2" aria-label="ツリーへ戻る" onClick={onClose}>
              <PxBack />
            </button>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }} aria-label="LET THERE BE LIGHT">
              <span className="xm-arc" style={{ fontSize: 6, letterSpacing: '.24em', color: '#FFF3C4' }}>
                LET THERE BE
              </span>
              <span className="xm-arc" style={{ fontSize: 16, color: '#FFD86B' }}>
                LIGHT
              </span>
            </span>
            <span className="xm-dot" style={{ fontSize: 15 }}>
              先生用{data?.event ? ` · ${hmw(now)}${now < data.event.endAt ? ` · ${evLeftText(data.event.endAt, now)}` : ''}` : ''}
            </span>
            <div role="tablist" style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
              {(['all', 'stu', 'color', 'line'] as Tab[]).map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} className={`xs-tab xm-px2 xm-dot${tab === t ? ' is-on' : ''}`} onClick={() => setTab(t)}>
                  {{ all: 'ぜんぶ', stu: '生徒', color: '色', line: '線' }[t]}
                </button>
              ))}
            </div>
          </div>
          {!data ? (
            <div className="xm-dot" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
              <span>{err ? '読み込めませんでした。' : '読み込み中…'}</span>
              {err && (
                <button type="button" className="xm-btn2 xm-px2" onClick={() => setNonce((n) => n + 1)}>
                  もう一度読み込む
                </button>
              )}
            </div>
          ) : (
            <>
              {tab === 'all' && <Summary d={data} />}
              {tab === 'stu' ? (
                <Students d={data} names={names} />
              ) : (
                <div className={`xs-cols is-${tab}`}>
                  {tab === 'all' && <Progress d={data} />}
                  {tab !== 'line' && <Colors d={data} names={names} onChanged={() => setNonce((n) => n + 1)} />}
                  {tab !== 'color' && <Lines d={data} onSaved={() => setNonce((n) => n + 1)} />}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Summary({ d }: { d: XmasStaffData }) {
  const full = d.config.full;
  const count = d.tree.count;
  const sum = (f: (r: XmasStaffData['bySubject'][number]) => number) => d.bySubject.reduce((s, r) => s + (Number(f(r)) || 0), 0);
  const gold = sum((r) => (r.kind === 'gold' ? r.n : 0));
  const players = d.users.filter((u) => u.tried > 0).length;
  const th = [3, 4, 5, 6, 7, 8, 9, 10].map((t) => Math.ceil((full * t) / 10));
  const next = th.find((t) => t > count);
  return (
    <div className="xs-kvs">
      <Kv k="オーナメント">
        <span className="xm-arc" style={{ fontSize: 16, color: '#FFD86B' }}>{count}</span>
        <span className="xm-dot xs-sub"> / {full} · {Math.min(100, Math.floor((count * 100) / full))}%</span>
      </Kv>
      <Kv k="金 · 色違い · はじめて">
        <span className="xm-arc" style={{ fontSize: 12 }}>
          {gold} · {sum((r) => r.rare)} · {sum((r) => r.first)}
        </span>
      </Kv>
      <Kv k="小さな光">
        <span className="xm-arc" style={{ fontSize: 16, color: '#AA99B9' }}>{d.tree.smalls}</span>
      </Kv>
      <Kv k="参加（1 回以上）">
        <span className="xm-arc" style={{ fontSize: 16 }}>{players}</span>
        <span className="xm-dot xs-sub"> / {d.users.length} 人</span>
      </Kv>
      <Kv k="今日の挑戦">
        <span className="xm-arc" style={{ fontSize: 16 }}>{d.today.users}</span>
        <span className="xm-dot xs-sub"> 人 · {d.today.plays} 回</span>
      </Kv>
      <Kv k="チケット">
        <span className="xm-arc" style={{ fontSize: 16, color: '#FF8A98' }}>{d.tree.tickets}</span>
        <span className="xm-dot xs-sub"> 人{next != null ? ` · あと ${next - count} 個で ${d.tree.tickets + 1}` : ''}</span>
      </Kv>
    </div>
  );
}

function Kv({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="xs-kv xm-px2">
      <span className="xm-dot xs-k">{k}</span>
      <span>{children}</span>
    </div>
  );
}

function Progress({ d }: { d: XmasStaffData }) {
  const lockOf = new Map(d.locks.map((l) => [l.subject, l]));
  const p = d.puzzles;
  const ms = d.config.milestones ?? [];
  const done = ms.filter((m) => d.tree.count >= m);
  const nextMs = ms.find((m) => d.tree.count < m);
  const letters = d.users.filter((u) => u.tried > 0).length;
  const doorN = d.users.filter((u) => u.door).length;
  const bossTried = d.users.filter((u) => u.boss).length;
  const row = (k: string, v: string) => (
    <div className="xs-cell xm-px2">
      <span style={{ width: 96, flex: 'none' }}>{k}</span>
      <span className="xs-sub">{v}</span>
    </div>
  );
  return (
    <div className="xm-box xs-card">
      <span className="xm-arc xs-h" style={{ color: '#9FE6F2' }}>
        SUBJECTS · PUZZLES
      </span>
      <div className="xs-stack">
        {XMAS_SUBJECTS.map((s) => {
          const n = d.bySubject.filter((r) => r.subject === s).reduce((a, r) => a + (Number(r.n) || 0), 0);
          const l = lockOf.get(s);
          const lock = !l ? '—' : l.state === 'open' ? 'OPEN' : l.state === 'unlock' ? 'UNLOCK' : `あと ${Math.max(0, l.need - l.golds)}`;
          return (
            <div key={s} className="xs-cell xm-px2">
              <span style={{ width: 64, flex: 'none' }}>{XMAS_SUBJECT_JA[s]}</span>
              <span className="xm-arc" style={{ fontSize: 8, width: 30 }}>{n}</span>
              <span className="xs-sub">金</span>
              <span className="xm-arc" style={{ fontSize: 8, color: '#FFD86B' }}>{l?.golds ?? 0}</span>
              <span style={{ marginLeft: 'auto', color: l?.state === 'unlock' ? '#FFD86B' : l?.state === 'open' ? '#9FE6F2' : '#9FC3DA' }}>{lock}</span>
            </div>
          );
        })}
      </div>
      <div className="xs-stack">
        {row('鐘（謎 1）', p.bells != null ? `鳴った ${hm(p.bells)}` : `まだ${d.bellsToday != null ? ` · 今日押した ${d.bellsToday} 人` : ''}`)}
        {row('文字（謎 3）', `見えている ${letters} 人`)}
        {row('最後の扉', p.bells == null || p.box == null ? 'まだ現れていない' : p.door != null ? `開いた ${doorN} 人 · 最初 ${hm(p.door)}` : '現れた · まだ開いていない')}
        {row('ボス', p.boss != null ? `クリア ${hm(p.boss)}` : bossTried ? `挑戦 ${bossTried} 人` : '—')}
        {row('光の糸 · サンタ', `${d.tree.threads} 本 · 贈った ${d.gifts.sent} 人`)}
        {row('節目', `${done.length ? `${done.join(' · ')} 済` : 'まだ'}${nextMs != null ? ` → 次は ${nextMs}` : ''}`)}
        {p.full != null && row('100%', hm(p.full))}
        {p.lottery != null && row('抽選', hm(p.lottery))}
      </div>
    </div>
  );
}

function Colors({ d, names, onChanged }: { d: XmasStaffData; names: Record<string, string>; onChanged: () => void }) {
  /** 選んだ人（userId）。もう 1 人を押すと入れ替え・空いた色を押すとその色へ */
  const [pick, setPick] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const byColor = useMemo(() => {
    const m = new Map<number, StaffUser[]>();
    for (const u of d.users) m.set(u.color, [...(m.get(u.color) ?? []), u]);
    return m;
  }, [d.users]);
  const run = async (body: { a: string; b: string } | { a: string; color: number }) => {
    setBusy(true);
    setMsg(null);
    try {
      await swapXmasColors(body);
      setPick(null);
      onChanged();
    } catch (e) {
      setMsg(e instanceof TreeApiError && e.code === 'COLOR_TAKEN' ? 'その色はもう使われています。' : '入れ替えられませんでした。');
    } finally {
      setBusy(false);
    }
  };
  const press = (u: StaffUser | null, color: number) => {
    if (busy) return;
    if (!u) {
      if (pick) void run({ a: pick, color });
      return;
    }
    if (!pick) setPick(u.userId);
    else if (pick === u.userId) setPick(null);
    else void run({ a: pick, b: u.userId });
  };
  return (
    <div className="xm-box xs-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="xm-arc xs-h" style={{ color: '#9FE6F2' }}>
          COLORS · 5 × 10
        </span>
        <span className="xm-dot xs-sub" style={{ marginLeft: 'auto', fontSize: 11 }}>
          2 人を押すと入れ替え
        </span>
      </div>
      {msg && <span className="xm-msg xm-dot">{msg}</span>}
      <div className="xs-stack" style={{ gap: 8 }}>
        {GROUP_NAME.map((nm, g) => (
          <div key={g} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <span className="xm-dot" style={{ fontSize: 11, color: xmasColor(g * 10 + 7) }}>
              {nm}
            </span>
            <div className="xs-grid">
              {Array.from({ length: 10 }, (_, i) => g * 10 + i).flatMap((c) => {
                const us = byColor.get(c);
                return (us && us.length ? us : [null]).map((u, j) => {
                  const sel = !!u && pick === u.userId;
                  const label = u ? names[u.userId] ?? u.nickname : '（空き）';
                  return (
                    <button
                      key={`${c}-${j}`}
                      type="button"
                      className={`xs-color xm-dot${sel ? ' is-on' : ''}`}
                      aria-pressed={sel}
                      disabled={busy || (!u && !pick)}
                      aria-label={u ? `${gradeLabel(u.grade)} ${label}（色 ${c + 1}）` : `空いた色 ${c + 1}`}
                      onClick={() => press(u, c)}
                    >
                      <span aria-hidden="true" className="xs-sw" style={{ background: xmasColor(c) }} />
                      <span className="xs-who">
                        <span className="xs-g">{u ? `${gradeLabel(u.grade)}${u.newbie ? ' · 初' : ''}` : ''}</span>
                        <span className="xs-n">{label}</span>
                      </span>
                    </button>
                  );
                });
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Lines({ d, onSaved }: { d: XmasStaffData; onSaved: () => void }) {
  const c = d.config;
  const year = new Date((d.event?.now ?? Date.now()) + JST).getUTCFullYear();
  const pc = (v: number) => String(Math.round(v * 100));
  const [f, setF] = useState(() => ({
    full: String(c.full),
    orn: pc(c.orn),
    gold: pc(c.gold),
    small: pc(c.small),
    lockA: String(c.lockNeed?.chemistry ?? 5),
    lockB: String(c.lockNeed?.['chemistry-basic'] ?? 3),
    ms: (c.milestones ?? []).join(','),
    live: hm(c.liveFrom),
  }));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((x) => ({ ...x, [k]: e.target.value }));
  const save = async () => {
    const n = (s: string) => (s.trim() === '' ? NaN : Number(s));
    const liveFrom = parseHm(f.live, year);
    const ms = f.ms.split(/[,、\s]+/).filter(Boolean).map(Number);
    const vals = [n(f.full), n(f.orn), n(f.gold), n(f.small), n(f.lockA), n(f.lockB)];
    if (vals.some((v) => !Number.isFinite(v)) || ms.some((v) => !Number.isFinite(v)) || liveFrom == null) {
      setMsg('数字と「12/23 23:00」の形で入れてください。');
      return;
    }
    const [full, orn, gold, small, lockA, lockB] = vals as [number, number, number, number, number, number];
    if (!(small <= orn && orn <= gold)) {
      setMsg('小さな光 ≦ オーナメント ≦ 金 にしてください。');
      return;
    }
    setBusy(true);
    setMsg(null);
    try {
      await saveXmasStaffConfig({
        full,
        orn: orn / 100,
        gold: gold / 100,
        small: small / 100,
        lockNeed: { chemistry: lockA, biology: lockA, 'chemistry-basic': lockB, 'biology-basic': lockB, 'earth-basic': lockB },
        milestones: ms,
        // ライブの長さは今のまま（1 時間）
        liveFrom,
        liveUntil: liveFrom + (c.liveUntil - c.liveFrom),
      });
      setMsg('保存しました。');
      onSaved();
    } catch {
      setMsg('保存できませんでした。値を確かめてください。');
    } finally {
      setBusy(false);
    }
  };
  const field = (label: string, ...inputs: [keyof typeof f, string, number?][]) => (
    <div className="xm-dot xs-lab">
      <span>{label}</span>
      <span style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
        {inputs.map(([k, aria, w]) => (
          <input key={k} className="xs-num xm-px2" type="text" inputMode={k === 'ms' || k === 'live' ? 'text' : 'numeric'} aria-label={aria} value={f[k]} onChange={set(k)} style={w ? { width: w } : undefined} />
        ))}
      </span>
    </div>
  );
  return (
    <div className="xm-box xs-card">
      <span className="xm-arc xs-h" style={{ color: '#FFD86B' }}>
        LINES · 12/14
      </span>
      <span className="xm-dot" style={{ fontSize: 12, lineHeight: 1.6, color: '#C4DDEC' }}>見込みとずれていたら直す。保存すると全員の画面に次に開いたとき反映</span>
      <div className="xs-stack" style={{ gap: 8 }}>
        {field('100% の個数', ['full', '100% の個数'])}
        {field('オーナメント · 金（%）', ['orn', 'オーナメント'], ['gold', '金'])}
        {field('小さな光（%）', ['small', '小さな光'])}
        {field('錠前の金 化生 · 基礎', ['lockA', '化学・生物'], ['lockB', '基礎'])}
        {field('節目', ['ms', '節目', 130])}
        {field('ライブの時刻', ['live', 'ライブの時刻', 130])}
      </div>
      <span className="xm-dot xs-sub">チケットの段（30% で 1 人〜100% で 8 人）は 100% の個数に合わせて動く</span>
      {msg && <span className="xm-msg xm-dot">{msg}</span>}
      <button type="button" className="xm-cta xm-px2" style={{ marginTop: 'auto' }} disabled={busy} onClick={() => void save()}>
        <span className="xm-px2" style={{ height: 48 }}>
          <span className="xm-dot" style={{ fontSize: 15 }}>
            {busy ? '保存しています…' : '保存する'}
          </span>
        </span>
      </button>
    </div>
  );
}

const JUDGE_JA: Record<string, string> = { gold: '金', orn: 'オーナメント', small: '小さな光', none: '—' };
const GRADE_ORDER = ['H3', '既卒', 'H2', 'H1', 'J3', 'J2', 'J1'];
const gradeRank = (g: string) => {
  const i = GRADE_ORDER.indexOf(g);
  return i < 0 ? 99 : i;
};
/** かかった時間「32分10秒」（40 分を超えるのは途中で閉じて再開したとき）*/
const dur = (ms: number) => `${Math.floor(ms / 60000)}分${String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')}秒`;
const pct = (c: number, t: number) => (t ? Math.round((c / t) * 100) : 0);
const rateColor = (p: number) => (p < 50 ? '#FF8A98' : p >= 80 ? '#9FE6F2' : '#DCEBF6');

/** 生徒ごとの演習（2026-12-04 先生「各生徒の演習ごとの得点と分野の正答率、かかった時間」）。押した生徒だけ取る（Proxy の CPU のため 1 人分ずつ）*/
function Students({ d, names }: { d: XmasStaffData; names: Record<string, string> }) {
  const [open, setOpen] = useState<string | null>(null);
  const [plays, setPlays] = useState<Record<string, XmasStaffPlay[] | 'err'>>({});
  const list = useMemo(
    () =>
      d.users
        .filter((u) => u.tried > 0)
        .sort((a, b) => gradeRank(a.grade) - gradeRank(b.grade) || (names[a.userId] ?? a.nickname).localeCompare(names[b.userId] ?? b.nickname, 'ja')),
    [d.users, names]
  );
  const toggle = (id: string) => {
    setOpen((o) => (o === id ? null : id));
    const had = plays[id];
    if (had && had !== 'err') return;
    if (had === 'err') setPlays(({ [id]: _, ...m }) => m);
    fetchXmasStaffPlays(id)
      .then((r) => setPlays((m) => ({ ...m, [id]: r.plays })))
      .catch(() => setPlays((m) => ({ ...m, [id]: 'err' })));
  };
  if (!list.length) return <span className="xm-dot xs-sub">まだ演習をした生徒はいません。</span>;
  return (
    <div className="xs-stack" style={{ gap: 6 }}>
      {list.map((u) => {
        const p = plays[u.userId];
        const isOpen = open === u.userId;
        return (
          <div key={u.userId} className="xm-box" style={{ display: 'flex', flexDirection: 'column' }}>
            <button type="button" className="xs-stu xm-dot" aria-expanded={isOpen} onClick={() => toggle(u.userId)}>
              <span className="xs-g" style={{ fontSize: 11, width: 32, flex: 'none' }}>
                {gradeLabel(u.grade)}
              </span>
              <span className="xs-n" style={{ flex: 1, minWidth: 0, whiteSpace: 'nowrap' }}>
                {names[u.userId] ?? u.nickname}
              </span>
              <span className="xs-sub">{u.tried} 回</span>
              <span aria-hidden="true" className="xs-sub">
                {isOpen ? '▲' : '▼'}
              </span>
            </button>
            {isOpen && (
              <div className="xs-stack" style={{ gap: 8, padding: '0 10px 12px' }}>
                {!p ? (
                  <span className="xm-dot xs-sub">読み込み中…</span>
                ) : p === 'err' ? (
                  <span className="xm-dot xs-sub">読み込めませんでした。名前を押し直すと読み直します。</span>
                ) : !p.length ? (
                  <span className="xm-dot xs-sub">提出した演習はありません。</span>
                ) : (
                  [...p].reverse().map((x) => (
                    <div key={`${x.subject}-${x.setNo}`} className="xs-play xm-dot">
                      <div className="xs-play-head">
                        <span>
                          {XMAS_SUBJECT_JA[x.subject] ?? x.subject} #{x.setNo}
                        </span>
                        <span className="xs-sub">{hm(x.at)}</span>
                        <span style={{ marginLeft: 'auto', color: x.judge === 'gold' ? '#FFD86B' : x.judge === 'orn' ? '#9FE6F2' : '#DCEBF6' }}>
                          {x.score} / {x.max} 点 · {JUDGE_JA[x.judge ?? 'none'] ?? x.judge}
                        </span>
                      </div>
                      <div className="xs-sub">
                        正解 {x.correct} / {x.total} 問 · {dur(x.ms)}
                      </div>
                      <div className="xs-fields">
                        {[...x.fields]
                          .sort((a, b) => pct(a.correct, a.total) - pct(b.correct, b.total))
                          .map((f) => (
                            <span key={f.field} className="xs-field">
                              <span className="xs-n" style={{ whiteSpace: 'nowrap' }}>
                                {f.name}
                              </span>
                              <span style={{ color: rateColor(pct(f.correct, f.total)), flex: 'none' }}>
                                {f.correct}/{f.total}（{pct(f.correct, f.total)}%）
                              </span>
                            </span>
                          ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
