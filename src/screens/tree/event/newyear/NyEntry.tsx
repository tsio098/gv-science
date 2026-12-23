/**
 * お正月の申請（ボード ⑥ P00 参加のしかたを選ぶ・P01 チームで申請・P02 おまかせで参加）。文言・寸法・色はボードの控えのまま
 *   P02 の「1 日の回数は人数によって決める（相談中）」は 12-14 21:28 に決まったので出さない（12-24 先生: 1 チーム 36 回を人数で割る・連合は 1 人 6 回）
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { TreeApiError } from '../../../../lib/treeApi';
import type { NyCheck, NyTeamView } from './nyApi';
import { nyAddMembers, nyApply, nyCheckNick, nyJoin } from './nyApi';
import { Check, Glyph, NyHead } from './NyParts';
import { FAR_KEYS, NY_ASSET, leftText, teamColor, teamColorJa } from './nyTeams';

const FULL = 6;
const closeOf = (v: NyTeamView) => Date.parse(v.times.close);

/* ── P00 ── */
export function NyChoose({ view, now, onClose, onTeam, onAuto, onManual }: { view: NyTeamView; now: number; onClose: () => void; onTeam: () => void; onAuto: () => void; onManual?: () => void }) {
  const [pick, setPick] = useState<'team' | 'auto' | null>(null);
  const look = (on: boolean) => ({
    border: `1.5px solid ${on ? '#00E5FF' : 'rgba(0,229,255,.32)'}`,
    background: on ? '#0C1B3A' : '#0A1328',
    boxShadow: on ? '0 0 24px rgba(0,229,255,.32)' : '0 0 14px rgba(0,229,255,.08)',
  });
  const chk = (on: boolean) => (
    <span aria-hidden="true" style={{ position: 'absolute', right: 10, top: 10, width: 26, height: 26, boxSizing: 'border-box', border: `1.5px solid ${on ? '#00E5FF' : '#2A3A66'}`, background: on ? '#00E5FF' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {on && <Check />}
    </span>
  );
  const close = closeOf(view);
  return (
    <div className="ny-page nyf is-choose nyw-bump">
      <NyHead eyebrow="ENTRY" sub="参加のしかた" onClose={onClose} onManual={onManual} right={<>締め切り 12/24 0:00<br />{leftText(close, now)}</>} />
      <div className="nyf-picks" style={{ position: 'absolute', left: 12, right: 12, top: 66, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button type="button" className="ny-pick" aria-pressed={pick === 'team'} onClick={() => setPick('team')} style={{ height: 326, ...look(pick === 'team') }}>
          <span className="ny-scene">
            <img className="ny-bgimg" src={`${NY_ASSET}p00/p00_bg_team.png`} alt="" />
            <span className="ny-ship" role="img" aria-label="紅白の帆の船"><img src={`${NY_ASSET}p00/p00_ship4.png`} alt="" /></span>
          </span>
          {chk(pick === 'team')}
          <span style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '14px 16px 0' }}>
            <span style={{ fontSize: 20, lineHeight: 1 }}>チームで申請</span>
            <span style={{ fontSize: 12, lineHeight: 1.4, color: '#8A9AC8' }}>代表になって 1〜6 人で</span>
          </span>
          <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '14px 16px 0' }}>
            <span style={{ width: 28, height: 28, boxSizing: 'border-box', background: '#FF5068', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 5 4" width="15" height="12"><path shapeRendering="crispEdges" d="M0 0h1v1H0zM2 0h1v1H2zM4 0h1v1H4zM0 1h5v3H0z" fill="#FFE79A" /></svg>
            </span>
            {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ width: 28, height: 28, boxSizing: 'border-box', border: '1px dashed #3A4C7E' }} />)}
            <span className="rj" style={{ marginLeft: 'auto', fontSize: 18, fontWeight: 700, lineHeight: 1, color: '#B8C4E8' }}>1–6</span>
          </span>
        </button>
        <button type="button" className="ny-pick" aria-pressed={pick === 'auto'} onClick={() => setPick('auto')} style={{ height: 326, ...look(pick === 'auto') }}>
          <span className="ny-scene">
            <img className="ny-bgimg" src={`${NY_ASSET}p00/p00_bg_auto.png`} alt="" />
            {FAR_KEYS.map((k, i) => (
              <span key={k} className="ny-far" aria-hidden="true" style={{ left: 196 + i * 30, top: 119 + (i % 2 ? 3 : 0) }}>
                <img src={`${NY_ASSET}p00/p00_far_${k}.png`} alt="" style={{ animationDelay: `${(i * 0.27 - 1.6).toFixed(2)}s` }} />
              </span>
            ))}
            <span className="ny-fish" role="img" aria-label="バスピス" style={{ left: 22, top: 50 }}><img src={`${NY_ASSET}p00/bas_idle.png`} alt="" /></span>
          </span>
          {chk(pick === 'auto')}
          <span style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '14px 16px 0' }}>
            <span style={{ fontSize: 20, lineHeight: 1 }}>おまかせで参加</span>
            <span style={{ fontSize: 12, lineHeight: 1.4, color: '#8A9AC8' }}>チームはおまかせ</span>
          </span>
          <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '14px 16px 0' }}>
            <span style={{ width: 28, height: 28, boxSizing: 'border-box', border: '1px solid #3A4C7E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 7 7" width="14" height="14"><path shapeRendering="crispEdges" d="M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2zM3 2h1v2H3zM4 3h1v1H4z" fill="#B8C4E8" /></svg>
            </span>
            <span className="rj" style={{ fontSize: 18, fontWeight: 700, lineHeight: 1, color: '#B8C4E8' }}>12/24 0:00</span>
          </span>
        </button>
      </div>
      <div className="ny-bottom">
        {view.can === 'apply' && pick === 'team' && <button type="button" className="ny-cta" onClick={onTeam}>チームで申請へ</button>}
        {view.can === 'apply' && pick === 'auto' && <button type="button" className="ny-cta" onClick={onAuto}>おまかせで参加へ</button>}
      </div>
    </div>
  );
}

/* ── P01 ── */
type St = NyCheck | 'err';
const ST: Record<St, [string, string]> = { err: ['確かめられない', '#FF8A9C'], ok: ['✓', '#3DF29A'], none: ['見つからない', '#FF8A9C'], taken: ['ほかのチーム', '#FFB86B'], grade: ['高3・既卒のみ', '#FFB86B'], dup: ['重複', '#FF8A9C'], self: ['代表と同じ', '#FF8A9C'] };
const ERR: Record<string, string> = {
  NAME_TAKEN: 'このチーム名はほかのチームが使っています',
  BAD_NAME: 'このチーム名は使えません',
  CLOSED: '申請の受付は終わりました',
  MEMBER: 'もうチームに入っています',
  GRADE: '参加できるのは高3・既卒です',
  BAD_MEMBERS: '6 人までです',
};

export function NyApply({ view, now, myName, onClose, onDone, onManual, onInvite }: { view: NyTeamView; now: number; myName: string; onClose: () => void; onDone: () => void; onManual?: () => void; onInvite?: () => void }) {
  const mine = view.mine ?? [];
  const team = view.me?.slot != null ? view.teams.find((t) => t.slot === view.me?.slot) ?? null : null;
  const applied = !!team;
  const others = mine.filter((m) => !m.lead).map((m) => m.name);
  const [adding, setAdding] = useState(false);
  const lockedN = applied ? others.length : 0;
  const [name, setName] = useState(team?.name ?? '');
  const [mem, setMem] = useState<string[]>(() => [0, 1, 2, 3, 4].map((i) => (i < lockedN ? others[i] : '')));
  const [chk, setChk] = useState<Record<string, St>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const timers = useRef<Record<number, number>>({});
  useEffect(() => () => Object.values(timers.current).forEach((t) => window.clearTimeout(t)), []);

  const onMem = (i: number, v: string) => {
    setMem((a) => a.map((x, j) => (j === i ? v : x)));
    const t = v.trim();
    window.clearTimeout(timers.current[i]);
    if (!t || (chk[t] && chk[t] !== 'err')) return;
    timers.current[i] = window.setTimeout(() => {
      // 確かめられなかった（通信）→ 「確かめられない」。入れ直すともう一度確かめる
      nyCheckNick(t).then((r) => setChk((c) => ({ ...c, [t]: r.st }))).catch(() => setChk((c) => ({ ...c, [t]: 'err' })));
    }, 400);
  };
  const stOf = (v: string, i: number): St | '' => {
    const t = v.trim();
    if (!t) return '';
    if (i < lockedN) return 'ok';
    if (mem.some((x, j) => j !== i && x.trim() === t)) return 'dup';
    return chk[t] ?? '';
  };
  const sts = mem.map(stOf);
  const filled = mem.filter((m) => m.trim()).length;
  const bad = sts.filter((k) => k && k !== 'ok').length;
  const pending = mem.some((m, i) => m.trim() && !sts[i]);
  const ok = !!name.trim() && bad === 0 && !pending && (!applied || filled > lockedN);

  const send = async () => {
    if (!ok || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const nicks = mem.map((m) => m.trim()).filter(Boolean);
      if (applied) await nyAddMembers(nicks.slice(lockedN));
      else await nyApply(name.trim(), nicks);
      setAdding(false);
      onDone();
    } catch (e) {
      if (e instanceof TreeApiError) {
        const d = (e.detail ?? {}) as { at?: number; st?: NyCheck };
        if (e.code === 'BAD_MEMBER' && d.at != null && d.st) {
          const t = mem.map((m) => m.trim()).filter(Boolean).slice(applied ? lockedN : 0)[d.at];
          if (t) setChk((c) => ({ ...c, [t]: d.st as NyCheck }));
        } else setMsg(ERR[e.code] ?? '送れませんでした。もう一度お試しください');
      } else setMsg('送れませんでした。もう一度お試しください');
      if (applied) onDone();   // ほかの子が同時に足した・6 人になった → 取り直す
    } finally {
      setBusy(false);
    }
  };

  const close = closeOf(view);
  const head = <NyHead eyebrow="ENTRY" sub="チームで申請" onClose={onClose} onManual={onManual} right={<>締め切り 12/24 0:00<br />{leftText(close, now)}</>} />;

  if (applied && !adding) {
    const names = mine.map((m) => m.name);
    const room = FULL - names.length;
    const c = teamColor(team.slot);
    const lead = !!view.me?.lead && view.phase === 'apply';
    return (
      <div className="ny-page nyf is-team nyw-bump">
        {head}
        <div className="nyf-l" style={{ position: 'absolute', left: 12, right: 12, top: 70, boxSizing: 'border-box', border: `1.5px solid ${c}`, background: '#0A1328', boxShadow: `0 0 22px ${c}38`, padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Glyph slot={team.slot} size={20} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 20, lineHeight: 1 }}>{team.name}</span>
              <span style={{ fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>本陣の色 {teamColorJa(team.slot)}</span>
            </div>
            {!team.checked && <span style={{ marginLeft: 'auto', fontSize: 11, lineHeight: '18px', height: 18, padding: '0 7px', border: '1px solid #FFD84A', color: '#FFE79A' }}>名前は先生の確認待ち</span>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 6 }}>
            {Array.from({ length: Math.max(FULL, names.length) }, (_, i) =>
              i < names.length ? (
                <div key={i} style={{ height: 40, boxSizing: 'border-box', border: '1px solid #15254D', background: '#050B1C', padding: '0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 14, lineHeight: 1, color: '#E8EEFF' }}>{names[i]}</span>
                  <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>{mine[i].lead ? '代表' : ''}</span>
                </div>
              ) : (
                <div key={i} style={{ height: 40, boxSizing: 'border-box', border: '1px dashed #2A3A66', background: 'transparent', padding: '0 10px', display: 'flex', alignItems: 'center' }}>
                  <span style={{ fontSize: 14, lineHeight: 1, color: '#5A6A96' }}>空き</span>
                </div>
              ),
            )}
          </div>
          <span style={{ fontSize: 11, lineHeight: 1.5, color: '#8A9AC8' }}>
            {(names.length - 1 > 0 ? `${names.length - 1} 人にお知らせを送りました。` : '') + (room > 0 ? `空き ${room} 人は 12/24 0:00 に「参加する」を押した子から入る。` : '6 人そろった。') + '12:00 からドラフト'}
          </span>
        </div>
        {view.phase === 'apply' && (
          <div className="ny-bottom">
            {lead && <span style={{ fontSize: 10, lineHeight: 1.4, color: '#8A9AC8' }}>空きがあるあいだ、代表がメンバーを足せる（12/24 0:00 まで）· 取り下げはできない</span>}
            <span style={{ fontSize: 10, lineHeight: 1.4, color: '#8A9AC8' }}>チームの子はだれでも、LINE で友達を誘える（12/24 0:00 まで）</span>
            {onInvite && (
              <button type="button" onClick={onInvite} style={{ width: '100%', height: 48, boxSizing: 'border-box', border: 0, margin: 0, background: '#06C755', color: '#FFFFFF', fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}>
                <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M2 3h12v8H8l-3 2.5V11H2z" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="miter" /></svg>
                LINE で友達を誘う
              </button>
            )}
            {lead && room > 0 && <button type="button" className="ny-cta2" onClick={() => setAdding(true)}>メンバーを足す</button>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="ny-page nyf is-apply nyw-bump">
      {head}
      <div className="nyf-r" style={{ position: 'absolute', left: 12, right: 12, top: 70, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label htmlFor="ny-tname" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, lineHeight: 1, color: '#8A9AC8' }}>
          <span>チーム名</span>
          <span>{[...name].length} / 12</span>
        </label>
        <input
          id="ny-tname"
          type="text"
          maxLength={12}
          value={name}
          readOnly={applied}
          onChange={(e) => setName(e.target.value)}
          placeholder="好きな名前（先生が確認）"
          style={{ height: 44, boxSizing: 'border-box', border: '1.5px solid #2A3A66', background: '#050B1C', color: '#E8EEFF', font: 'inherit', fontSize: 16, padding: '0 12px', margin: 0, outlineColor: '#00E5FF' }}
        />
      </div>
      <div className="nyf-l" style={{ position: 'absolute', left: 12, right: 12, top: 156, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: 12, lineHeight: 1, color: '#8A9AC8', marginBottom: 2 }}>メンバー · 1〜6 人まで</span>
        <div style={{ height: 46, boxSizing: 'border-box', border: '1px solid #15254D', background: 'rgba(10,19,40,.7)', padding: '0 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="px" style={{ fontSize: 8, width: 12, color: '#8A9AC8' }}>1</span>
          <span style={{ fontSize: 16, lineHeight: 1 }}>{myName}</span>
          <span style={{ fontSize: 10, lineHeight: '16px', height: 16, padding: '0 6px', border: '1px solid #00E5FF', color: '#9FF4FF' }}>代表 · あなた</span>
          <svg viewBox="0 0 16 16" width="18" height="18" role="img" aria-label="OK" style={{ marginLeft: 'auto' }}><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#3DF29A" strokeWidth="2" /></svg>
        </div>
        {mem.map((v, i) => {
          const k = sts[i], st = k ? ST[k] : null, locked = i < lockedN;
          return (
            <div key={i} style={{ height: 46, boxSizing: 'border-box', border: `1px solid ${!locked && k && k !== 'ok' ? 'rgba(255,80,104,.6)' : '#15254D'}`, background: 'rgba(10,19,40,.7)', padding: '0 8px 0 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="px" style={{ fontSize: 8, width: 12, flex: 'none', color: '#8A9AC8' }}>{i + 2}</span>
              {locked ? (
                <span style={{ flex: 1, minWidth: 0, fontSize: 16, lineHeight: 1 }}>{v}</span>
              ) : (
                <input
                  type="text"
                  value={v}
                  onChange={(e) => onMem(i, e.target.value)}
                  aria-label={`${i + 2} 人目のニックネーム`}
                  placeholder={i === 0 ? 'ニックネーム' : 'ニックネーム（なくてもよい）'}
                  style={{ flex: 1, minWidth: 0, height: 36, boxSizing: 'border-box', border: 0, borderBottom: '1px solid #2A3A66', background: 'transparent', color: '#E8EEFF', font: 'inherit', fontSize: 16, padding: '0 4px', margin: 0, outlineColor: '#00E5FF' }}
                />
              )}
              <span style={{ flex: 'none', fontSize: 11, lineHeight: 1, color: st ? st[1] : '#8A9AC8', whiteSpace: 'nowrap', minWidth: 18, textAlign: 'right' }}>{locked || !st ? '' : st[0]}</span>
            </div>
          );
        })}
      </div>
      <div className="nyf-r" style={{ position: 'absolute', left: 12, right: 12, top: 504, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11, lineHeight: 1.5, color: '#8A9AC8' }}>
        <span>おまかせの子は 12/24 0:00 にランダムなチームへ入る</span>
        <span>本陣の場所と色は申請したときに決まる · 申請したら取り下げはできない</span>
      </div>
      <div className="ny-bottom">
        {msg && <span className="ny-msg">{msg}</span>}
        {ok && (applied || view.can === 'apply') ? (
          <button type="button" className="ny-cta" onClick={send} disabled={busy}>
            {lockedN ? 'メンバーを足す' : `申請する（${filled + 1} 人）`}
          </button>
        ) : (
          <div className="ny-wait">{!name.trim() ? 'チーム名を入れる' : bad ? '× の名前を直す' : pending ? '確かめています' : '足す子を入れる'}</div>
        )}
      </div>
    </div>
  );
}

/* ── P02 ── */
export function NyJoin({ view, onClose, onDone, onTeam, onManual }: { view: NyTeamView; onClose: () => void; onDone: () => void; onTeam: () => void; onManual?: () => void }) {
  const after = view.phase === 'closed' || view.phase === 'draft' || view.phase === 'play';
  const waiting = view.me?.how === 'wait';
  const mySlot = view.me?.slot ?? null;
  const joined = waiting || mySlot != null;
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const teams = useMemo(() => [...view.teams].sort((a, b) => a.slot - b.slot), [view.teams]);
  const short = teams.reduce((a, t) => a + Math.max(0, FULL - t.count), 0);
  const my = mySlot != null ? teams.find((t) => t.slot === mySlot) ?? null : null;
  const join = async () => {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    try {
      await nyJoin();
      onDone();
    } catch (e) {
      setMsg(e instanceof TreeApiError && e.code === 'CLOSED' ? '受付の時間ではありません' : '送れませんでした。もう一度お試しください');
    } finally {
      setBusy(false);
    }
  };
  const card = after && my
    ? { name: my.name, c: teamColor(my.slot), slot: my.slot as number | null, glow: 'rgba(234,240,255,.18)', n: `${my.count} 人`, midLabel: 'チーム', mid: my.union ? '学年の連合' : 'ランダム' }
    : { name: '補充の候補', c: '#00E5FF', slot: null, glow: 'rgba(0,229,255,.2)', n: '—', midLabel: '決まる時刻', mid: '12/24 0:00' };
  return (
    <div className="ny-page nyf is-join nyw-bump">
      <NyHead eyebrow="JOIN" sub="参加" onClose={onClose} onManual={onManual} right="開始 12/25 0:00" />
      {!joined && (
        <div className="nyf-r" style={{ position: 'absolute', left: 12, right: 12, top: 64, boxSizing: 'border-box', border: '1.5px solid rgba(0,229,255,.5)', background: '#0A1328', boxShadow: '0 0 20px rgba(0,229,255,.14)', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>{after ? 'チームの申請は締め切り' : 'チームを作らずに参加'}</span>
          <span style={{ fontSize: 22, lineHeight: 1 }}>おまかせで参加</span>
          <span style={{ fontSize: 12, lineHeight: 1.5, color: '#B8C4E8' }}>
            {after ? '1 人で参加できる · 学年の連合に入る' : `12/24 0:00 にランダムなチームへ入る · いま足りないのは ${short} 人 · 多ければ 6 人を超えて入る`}
          </span>
        </div>
      )}
      {joined && (
        <div className="nyf-r" style={{ position: 'absolute', left: 12, right: 12, top: 64, boxSizing: 'border-box', border: `1.5px solid ${card.c}`, background: '#0A1328', boxShadow: `0 0 22px ${card.glow}`, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span style={{ fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>{after && my ? 'チームに入りました' : '参加を受け付けました'}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {card.slot != null ? <Glyph slot={card.slot} size={22} /> : (
              <svg viewBox="0 0 5 5" width="22" height="22" aria-hidden="true"><path shapeRendering="crispEdges" d="M2 0h1v5H2zM0 2h5v1H0z" fill="#00E5FF" /></svg>
            )}
            <span style={{ fontSize: 24, lineHeight: 1 }}>{card.name}</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 1, background: '#15254D', border: '1px solid #15254D' }}>
            <div style={{ background: '#050B1C', padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 5 }}><span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>人数</span><span className="rj" style={{ fontSize: 20, fontWeight: 700, lineHeight: 1 }}>{card.n}</span></div>
            <div style={{ background: '#050B1C', padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 5 }}><span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>{card.midLabel}</span><span style={{ fontSize: 14, lineHeight: '20px' }}>{card.mid}</span></div>
            <div style={{ background: '#050B1C', padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 5 }}><span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>コマ</span><span style={{ fontSize: 14, lineHeight: '20px' }}>本陣から</span></div>
          </div>
          <span style={{ fontSize: 11, lineHeight: 1.5, color: '#8A9AC8' }}>
            {after && my ? 'ドラフトのあとならチームのバフも使える · チームはあとから変えられない' : '0:00 に入ったチームをお知らせ · 12:00 からのドラフトはチームの子と一緒に'}
          </span>
        </div>
      )}
      <div className="nyf-l is-full" style={{ position: 'absolute', left: 12, right: 12, top: joined ? 300 : 204, bottom: 76, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', fontSize: 11, lineHeight: 1, color: '#8A9AC8', padding: '0 12px' }}>
          <span style={{ flex: 1 }}>チーム</span>
          <span style={{ width: 56, textAlign: 'right' }}>人数</span>
          <span style={{ width: 80, textAlign: 'right' }}>{after ? '' : '空き'}</span>
        </div>
        {teams.map((t) => {
          const me = t.slot === mySlot, room = FULL - t.count;
          const c3 = after ? (me ? '入った' : '') : room > 0 ? `あと ${room} 人` : 'そろった';
          return (
            <div key={t.slot} style={{ flex: 'none', height: 44, position: 'relative', boxSizing: 'border-box', border: `1px solid ${me ? '#00E5FF' : '#15254D'}`, background: me ? '#0C1B3A' : '#0A1328', padding: '0 12px 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: teamColor(t.slot) }} />
              <Glyph slot={t.slot} />
              <span style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: 1, whiteSpace: 'nowrap' }}>
                {t.name}
                <span style={{ fontSize: 10, color: '#9FF4FF', marginLeft: 6 }}>{me ? 'あなた' : ''}</span>
              </span>
              <span className="rj" style={{ width: 56, textAlign: 'right', fontSize: 18, fontWeight: 700, lineHeight: 1 }}>{t.count}</span>
              <span style={{ width: 80, textAlign: 'right', fontSize: 12, lineHeight: 1, color: after ? '#9FF4FF' : room > 0 ? '#FFE79A' : '#5A6A96' }}>{c3}</span>
            </div>
          );
        })}
        {!after && <span style={{ fontSize: 10, lineHeight: 1.5, color: '#8A9AC8', padding: '4px 2px 0' }}>申請は 1〜6 人 · 空きは代表があとから足せる · 残りは「参加する」の子から</span>}
      </div>
      <div className="ny-bottom">
        {msg && <span className="ny-msg">{msg}</span>}
        {!joined ? (
          view.can ? <button type="button" className="ny-cta" onClick={join} disabled={busy}>{after ? '参加する' : '参加する（チームはおまかせ）'}</button> : null
        ) : (
          <button type="button" className="ny-cta2" onClick={after && my ? onTeam : onClose}>{after && my ? 'チームの子を見る' : '閉じる'}</button>
        )}
      </div>
    </div>
  );
}
