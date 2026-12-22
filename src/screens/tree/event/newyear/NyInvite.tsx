/**
 * 友達をチームに誘う（12-20 先生 OK・ボード N02 誘う画面／N04 誘われた子の画面）。Proxy src/newyear_invite.js
 *   - チームの子ならだれでも誘える・1 日 5 通・同じ子に 1 回・誘われた子は押すだけで入る（代表の確認なし）
 *   - 文言・寸法・色はボードのまま（見本の名前のところだけ本物）
 */
import { useEffect, useState } from 'react';
import { TreeApiError } from '../../../../lib/treeApi';
import type { NyInvitedView, NyInviteView, NyTeamView } from './nyApi';
import { nyInvite, nyInvited, nyInvitedJoin, nyInviteSend } from './nyApi';
import { Glyph, NyHead } from './NyParts';
import { leftText, teamColor, teamColorJa } from './nyTeams';

const FULL = 6;
const AVA = ['#FF7AB8', '#4FC3FF', '#2DF4C6', '#FFD84A', '#D08BFF'];
const closeOf = (v: NyTeamView) => Date.parse(v.times.close);
const startOf = (v: NyTeamView) => Date.parse(v.times.start);

const SEND_ERR: Record<string, string> = {
  DAILY_LIMIT: '今日はもう送れない（また明日）',
  ALREADY_INVITED: 'この友達にはもう送った',
  BAD_TARGET: 'この友達はもう誘えない（チームに入った・参加できない）',
  FULL: '6 人そろったので、もう誘えない',
  CLOSED: '申請は締め切ったので、もう誘えない',
  PUSH_FAILED: 'LINE に届かなかった（相手が GV Science を友だちに入れていないかもしれない）',
  PUSH_UNKNOWN: 'LINE に届いたか確かめられなかった（届いていれば、その友達はリンクから入れる）',
  NOT_READY: 'いまは送れない。先生に知らせてください',
};

/* ── N02 友達を誘う ── */
export function NyInvite({ view, now, onBack }: { view: NyTeamView; now: number; onBack: () => void }) {
  const [v, setV] = useState<NyInviteView | null>(null);
  const [err, setErr] = useState(false);
  const [q, setQ] = useState('');
  const [pick, setPick] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let alive = true;
    nyInvite().then((r) => alive && (setV(r), setErr(false))).catch(() => alive && setErr(true));
    return () => { alive = false; };
  }, [n]);

  const head = <NyHead eyebrow="INVITE" sub="友達を誘う" back onClose={onBack} right={<>締め切り 12/24 0:00<br />{leftText(closeOf(view), now)}</>} />;
  if (!v)
    return (
      <div className="ny-page nyf nyw-bump">
        {head}
        {err ? (
          <div className="ny-bottom"><span className="ny-msg">読み込めませんでした</span><button type="button" className="ny-cta2" onClick={() => setN((x) => x + 1)}>もう一度</button></div>
        ) : (
          <div className="tr-center"><div className="tr-spinner" /></div>
        )}
      </div>
    );

  const t = v.team;
  const slot = t?.slot ?? 0, c = teamColor(slot), count = t?.count ?? 0, room = FULL - count;
  const full = v.full || (!!t && count >= FULL);
  const limit = v.today >= v.daily;
  const qs = q.trim();
  const people = v.people.filter((p) => !qs || p.n.includes(qs) || p.g.includes(qs));
  const picked = v.people.find((p) => p.key === pick) ?? null;
  const canSend = !!picked && !limit && !busy;
  const send = async () => {
    if (!picked || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const r = await nyInviteSend(picked.key);
      setV((x) => x && { ...x, today: r.today, sent: x.sent + 1, people: x.people.map((p) => (p.key === picked.key ? { ...p, done: true } : p)) });
      setLast(picked.n);
      setPick(null);
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      setMsg(SEND_ERR[code] ?? '送れませんでした。もう一度ためしてください');
      if (code === 'FULL' || code === 'CLOSED' || code === 'BAD_TARGET' || code === 'ALREADY_INVITED' || code === 'DAILY_LIMIT' || code === 'PUSH_UNKNOWN') { setPick(null); setN((x) => x + 1); }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ny-page nyf is-invite nyw-bump">
      {head}
      <div className="nyf-r nyf-team" style={{ position: 'absolute', left: 12, right: 12, top: 66, height: 56, boxSizing: 'border-box', border: `1.5px solid ${c}`, background: '#0A1328', boxShadow: `0 0 22px ${c}33`, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Glyph slot={slot} size={18} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
          <span style={{ fontSize: 18, lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t?.name ?? ''}</span>
          <span style={{ fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>代表 {t?.lead ?? ''} · {count} 人</span>
        </div>
        <div aria-hidden="true" style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          {Array.from({ length: FULL }, (_, k) => (
            <span key={k} style={{ width: 12, height: 12, boxSizing: 'border-box', border: `1px ${k < count ? 'solid' : 'dashed'} ${k < count ? c : '#3A4C7E'}`, background: k < count ? c : 'transparent' }} />
          ))}
        </div>
        <span className="rj" style={{ fontSize: 16, fontWeight: 700, lineHeight: 1, color: full ? '#8A9AC8' : '#FFE79A', whiteSpace: 'nowrap' }}>{full ? `${FULL} / ${FULL}` : `空き ${room}`}</span>
      </div>

      <p className="nyf-r" style={{ position: 'absolute', left: 12, right: 12, top: 132, margin: 0, fontSize: 12, lineHeight: 1.6, color: '#B8C4E8' }}>
        選んだ友達の LINE にチームへの招待状が届く。友達が「このチームに入る」を押すと、{t?.name ?? ''} に入る。
      </p>

      <div className="nyf-r" style={{ position: 'absolute', left: 12, right: 12, top: 196, height: 32, display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ height: 28, boxSizing: 'border-box', padding: '0 10px', background: 'rgba(232,238,255,.06)', display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ fontSize: 11, color: '#8A9AC8' }}>誘った</span><span className="rj" style={{ fontSize: 16, fontWeight: 700 }}>{v.sent}</span><span style={{ fontSize: 11 }}>人</span></span>
        <span style={{ height: 28, boxSizing: 'border-box', padding: '0 10px', background: 'rgba(61,242,154,.08)', display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ fontSize: 11, color: '#8A9AC8' }}>入った</span><span className="rj" style={{ fontSize: 16, fontWeight: 700, color: '#3DF29A' }}>{v.joined}</span><span style={{ fontSize: 11 }}>人</span></span>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: '#8A9AC8' }}>今日 <span className="rj" style={{ fontSize: 14, fontWeight: 700, color: '#E8EEFF' }}>{v.today}</span> / {v.daily}</span>
      </div>

      {v.open && !full && (
        <>
          <label htmlFor="ny-q" style={{ position: 'absolute', left: -9999 }}>ニックネームでさがす</label>
          <input id="ny-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ニックネームでさがす"
            className="nyf-l" style={{ position: 'absolute', left: 12, right: 12, top: 240, width: 'calc(100% - 24px)', height: 40, boxSizing: 'border-box', border: '1.5px solid #2A3A66', background: '#050B1C', color: '#E8EEFF', font: 'inherit', fontSize: 16, padding: '0 12px', margin: 0, outlineColor: '#00E5FF' }} />
          <div role="listbox" aria-label="誘う友達" className="nyf-l" style={{ position: 'absolute', left: 12, right: 12, top: 290, bottom: 150, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {people.length === 0 && <span style={{ fontSize: 12, lineHeight: 1.6, color: '#8A9AC8' }}>{qs ? '見つからない' : 'いま誘える友達はいない'}</span>}
            {people.map((p, i) => {
              const on = pick === p.key;
              return (
                <button key={p.key} type="button" role="option" aria-selected={on} disabled={p.done} className="ny-person"
                  onClick={() => !p.done && setPick(on ? null : p.key)}
                  style={{ border: `1px solid ${on ? '#00E5FF' : '#15254D'}`, background: on ? '#0C1B3A' : 'rgba(10,19,40,.7)', opacity: p.done ? 0.5 : 1 }}>
                  <span aria-hidden="true" style={{ width: 28, height: 28, flex: 'none', background: AVA[i % AVA.length], color: '#031B24', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, lineHeight: 1 }}>{[...p.n][0]}</span>
                  <span style={{ width: 30, flex: 'none', fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>{p.g}</span>
                  <span style={{ flex: 1, minWidth: 0, fontSize: 16, lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.n}</span>
                  {p.auto && <span style={{ flex: 'none', fontSize: 10, lineHeight: '16px', height: 16, padding: '0 6px', border: '1px solid #2A3A66', color: '#8A9AC8' }}>おまかせで待っている</span>}
                  {p.done && <span style={{ flex: 'none', fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>送った</span>}
                  {!p.done && (
                    <span aria-hidden="true" style={{ flex: 'none', width: 20, height: 20, boxSizing: 'border-box', border: `1.5px solid ${on ? '#00E5FF' : '#2A3A66'}`, background: on ? '#00E5FF' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {on && <svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#031B24" strokeWidth="2.2" /></svg>}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {last && !msg && (
            <div key={last} className="ny-sent nyf-r" role="status" style={{ position: 'absolute', left: 12, right: 12, bottom: 96, height: 40, boxSizing: 'border-box', border: '1.5px solid #3DF29A', background: '#06231A', padding: '0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#3DF29A" strokeWidth="2" /></svg>
              <span style={{ fontSize: 13, lineHeight: 1 }}>{last} さんに送りました</span>
            </div>
          )}
          {msg && <span role="alert" className="ny-msg nyf-r" style={{ position: 'absolute', left: 12, right: 12, bottom: 100 }}>{msg}</span>}
          <span className="nyf-r is-note" style={{ position: 'absolute', left: 12, right: 12, bottom: 68, fontSize: 10, lineHeight: 1.4, color: '#8A9AC8' }}>同じ友達には 1 回 · 1 日 5 通まで · 一覧はまだチームに入っていない高3・既卒</span>
          <div className="nyf-r" style={{ position: 'absolute', left: 12, right: 12, bottom: 12 }}>
            {canSend ? (
              <button type="button" onClick={send} style={{ width: '100%', height: 48, border: 0, margin: 0, background: '#06C755', color: '#FFFFFF', font: 'inherit', fontSize: 15, cursor: 'pointer' }}>LINE で送る（{picked!.n} さん）</button>
            ) : (
              <div className="ny-wait">{busy ? '送っています' : limit ? '今日はもう送れない（また明日）' : '誘う友達を選ぶ'}</div>
            )}
          </div>
        </>
      )}

      {(full || !v.open) && (
        <>
          <div className="nyf-l" style={{ position: 'absolute', left: 12, right: 12, top: 240, boxSizing: 'border-box', border: '1.5px solid #2A3A66', background: '#0A1328', padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {full ? (
              <>
                <span style={{ fontSize: 17, lineHeight: 1.3 }}>6 人そろったので、もう誘えない</span>
                <span style={{ fontSize: 12, lineHeight: 1.6, color: '#B8C4E8' }}>送ってあった誘いのカードを開いても、{t?.name ?? ''} には入れない。12/24 12:00 からドラフト。</span>
              </>
            ) : (
              <span style={{ fontSize: 15, lineHeight: 1.5 }}>{v.phase === 'apply' ? 'チームに入ると友達を誘える' : '申請は締め切ったので、もう誘えない'}</span>
            )}
          </div>
          <div className="ny-bottom"><button type="button" className="ny-cta2" onClick={onBack}>もどる</button></div>
        </>
      )}
    </div>
  );
}

/* ── N04 誘われた子の画面（LINE のカードの「チームを見る」→ ?ni=）── */
export function NyInvited({ token, view, now, onClose, onTree, onAuto, onOther, onManual }: {
  token: string; view: NyTeamView; now: number;
  /** とじる（いつものお正月の画面へ）*/ onClose: () => void;
  /** 入ったあと「ツリーにもどる」*/ onTree: () => void;
  /** 「参加する（チームはおまかせ）」*/ onAuto: () => void;
  /** 「ほかの入り方を見る」*/ onOther: () => void;
  onManual: () => void;
}) {
  const [v, setV] = useState<NyInvitedView | null>(null);
  const [err, setErr] = useState(false);
  const [joined, setJoined] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let alive = true;
    nyInvited(token).then((r) => alive && (setV(r), setErr(false))).catch(() => alive && setErr(true));
    return () => { alive = false; };
  }, [token, n]);

  const st = v?.state;
  const closed = st === 'closed' || view.phase !== 'apply';
  const head = (
    <NyHead eyebrow="INVITE" sub={joined ? 'チームに入った' : '誘われました'} onClose={onClose} onManual={onManual}
      right={closed ? <>開戦 12/25 0:00<br />{leftText(startOf(view), now)}</> : <>締め切り 12/24 0:00<br />{leftText(closeOf(view), now)}</>} />
  );
  if (!v || !v.team)
    return (
      <div className="ny-page nyf nyw-bump">
        {head}
        {!v && !err ? (
          <div className="tr-center"><div className="tr-spinner" /></div>
        ) : (
          <>
            <div className="nyf-l" style={{ position: 'absolute', left: 12, right: 12, top: 70, boxSizing: 'border-box', border: '1.5px solid #2A3A66', background: '#0A1328', padding: '18px 16px', fontSize: 15, lineHeight: 1.5 }}>
              {err ? '読み込めませんでした' : 'この誘いは使えない（誘った子がチームに入っていない）'}
            </div>
            <div className="ny-bottom">
              {err && <button type="button" className="ny-cta2" onClick={() => setN((x) => x + 1)}>もう一度</button>}
              <button type="button" className="ny-cta2" onClick={onClose}>とじる</button>
            </div>
          </>
        )}
      </div>
    );

  const t = v.team, c = teamColor(t.slot);
  const names = t.members;
  const room = FULL - names.length;
  const mine = st === 'mine' || joined;
  const dim = st === 'other' || st === 'full' || closed || st === 'grade' || st === 'self';
  const lines: { t: string; dot: string }[] = joined
    ? [
      { t: `${t.name} に入った。チームの飾りがアイコンに付いた。`, dot: '#3DF29A' },
      { t: '12/24 12:00 からドラフト、12/25 0:00 に開戦。遊び方は右上の説明書で読める。', dot: '#FFD84A' },
    ]
    : st === 'mine'
      ? [
        { t: `あなたはもう ${t.name} のメンバー。`, dot: '#3DF29A' },
        { t: '12/24 12:00 からドラフト、12/25 0:00 に開戦。遊び方は右上の説明書で読める。', dot: '#FFD84A' },
      ]
      : st === 'ok'
        ? [
          { t: `「${t.name} に入る」を押すと、すぐ${t.name}のメンバーになる。`, dot: '#00E5FF' },
          { t: '入ったあとは、チームを抜けられない。', dot: '#FF5068' },
          { t: '入るとチームの飾りがランキングのアイコンに付く。12/24 12:00 からドラフト、12/25 0:00 に開戦。', dot: '#FFD84A' },
        ]
        : st === 'full'
          ? [
            { t: `${t.name}は 6 人そろったので、この誘いからは入れない。`, dot: '#FF5068' },
            { t: '「参加する」を押すと 12/24 0:00 にランダムなチームへ入る。', dot: '#00E5FF' },
          ]
          : st === 'other'
            ? [
              { t: `あなたはもう ${v.mine?.name ?? 'ほかのチーム'} に入っているので、この誘いからは入れない。`, dot: '#FF5068' },
              { t: 'チームを移ることはできない。', dot: '#8A9AC8' },
            ]
            : st === 'closed'
              ? [
                { t: '申請は 12/24 0:00 で締め切ったので、この誘いからは入れない。', dot: '#FF5068' },
                { t: '「参加する」を押すとランダムなチームに入る。', dot: '#00E5FF' },
              ]
              : st === 'self'
                ? [{ t: 'あなたが送った誘いのカード。友達がこの画面で「入る」を押すとチームに入る。', dot: '#00E5FF' }]
                : [{ t: '高3・既卒の GV Science の生徒だけが入れます。', dot: '#FF5068' }];

  const join = async () => {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    try {
      await nyInvitedJoin(token);
      setJoined(true);
      setV((x) => x && x.team && { ...x, state: 'mine', team: { ...x.team, count: x.team.count + 1, members: [...x.team.members, { name: 'あなた', lead: false }] } });
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      if (['FULL', 'MEMBER', 'CLOSED', 'GRADE', 'SELF', 'BAD_TOKEN'].includes(code)) setN((x) => x + 1);   // 画面を取り直す（6 人になった・締め切った…）
      else setMsg('入れませんでした。もう一度ためしてください');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ny-page nyf is-invited nyw-bump">
      {head}
      <div className={joined ? 'nyf-l ny-joined' : 'nyf-l'} style={{ position: 'absolute', left: 12, right: 12, top: 70, boxSizing: 'border-box', border: `1.5px solid ${dim ? '#2A3A66' : c}`, background: '#0A1328', boxShadow: `0 0 22px ${dim ? 'rgba(0,0,0,0)' : c + '38'}`, padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span style={{ fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>{mine ? 'あなたのチーム' : `${v.from ?? ''} さんからの誘い`}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Glyph slot={t.slot} size={22} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
            <span style={{ fontSize: 24, lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.name}</span>
            <span style={{ fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>本陣の色 {teamColorJa(t.slot)}</span>
          </div>
          <span className="rj" style={{ marginLeft: 'auto', fontSize: 20, fontWeight: 700, lineHeight: 1, color: room > 0 ? '#FFE79A' : '#8A9AC8', whiteSpace: 'nowrap' }}>{room > 0 ? `空き ${room}` : `${FULL} / ${FULL}`}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 6 }}>
          {Array.from({ length: Math.max(FULL, names.length) }, (_, i) => {
            const m = names[i];
            const you = !!m && joined && i === names.length - 1;
            return m ? (
              <div key={i} style={{ height: 40, boxSizing: 'border-box', border: `1px solid ${you ? '#00E5FF' : '#15254D'}`, background: '#050B1C', padding: '0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14, lineHeight: 1, color: '#E8EEFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.name}</span>
                <span style={{ fontSize: 10, lineHeight: 1, color: you ? '#9FF4FF' : '#8A9AC8' }}>{m.lead ? '代表' : ''}</span>
              </div>
            ) : (
              <div key={i} style={{ height: 40, boxSizing: 'border-box', border: '1px dashed #2A3A66', background: 'transparent', padding: '0 10px', display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: 14, lineHeight: 1, color: '#5A6A96' }}>空き</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="nyf-r" style={{ position: 'absolute', left: 12, right: 12, top: 376, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {lines.map((l, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, fontSize: 12, lineHeight: 1.6, color: '#B8C4E8' }}>
            <span aria-hidden="true" style={{ flex: 'none', width: 6, height: 6, marginTop: 7, background: l.dot }} />
            <span>{l.t}</span>
          </div>
        ))}
      </div>

      <div className="ny-bottom">
        {msg && <span className="ny-msg">{msg}</span>}
        {st === 'ok' && !joined && <button type="button" className="ny-cta" onClick={join} disabled={busy}>{busy ? '入っています' : `${t.name} に入る`}</button>}
        {(st === 'full' || (st === 'closed' && view.phase !== 'end')) && <button type="button" className="ny-cta" onClick={onAuto}>参加する（チームはおまかせ）</button>}
        {st === 'ok' && !joined && <button type="button" className="ny-cta2" onClick={onOther}>ほかの入り方を見る</button>}
        {joined ? <button type="button" className="ny-cta2" onClick={onTree}>ツリーにもどる</button> : st !== 'ok' && <button type="button" className="ny-cta2" onClick={onClose}>とじる</button>}
      </div>
    </div>
  );
}
