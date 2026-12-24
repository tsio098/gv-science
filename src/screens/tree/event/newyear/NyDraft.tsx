/**
 * お正月のドラフト（ボード ⑥ P03・12/24 12:00〜24:00）。バフの説明・順番の表・文言はボードの控えのまま
 *   ボードに無い場面（自分の番の前・7 チーム目でバフが無い）は、ボードの部品で同じ書き方にした
 */
import { useState } from 'react';
import { TreeApiError } from '../../../../lib/treeApi';
import type { NyBuff, NyTeamView } from './nyApi';
import { nyDraftPick } from './nyApi';
import { Glyph, NyHead } from './NyParts';
import { BUFFS, buffName, clock, hm, teamColor } from './nyTeams';

export function NyDraft({ view, now, onClose, onDone }: { view: NyTeamView; now: number; onClose: () => void; onDone: () => void }) {
  const [pick, setPick] = useState<NyBuff | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const d = view.draft;
  const order = [...view.teams].filter((t) => t.no != null).sort((a, b) => (a.no ?? 0) - (b.no ?? 0));
  const mySlot = view.me?.slot ?? null;
  const myTeam = order.find((t) => t.slot === mySlot) ?? null;
  const lead = !!view.me?.lead;
  const leadName = view.mine?.find((m) => m.lead)?.name ?? '';
  const myLv = myTeam?.lv ?? 1;
  const decided = !!myTeam && (myTeam.buff != null || (myTeam.auto && myTeam.at != null));
  const turnTeam = d?.turn != null ? order.find((t) => t.slot === d.turn) ?? null : null;
  const canPick = !!d?.canPick && !decided;
  const takenBy = new Map<NyBuff, number>();
  for (const t of order) if (t.buff) takenBy.set(t.buff, t.slot);

  const decide = async () => {
    if (!pick || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      await nyDraftPick(pick);
      onDone();
    } catch (e) {
      const c = e instanceof TreeApiError ? e.code : '';
      setMsg(c === 'TAKEN' ? 'ほかのチームが先に選びました' : c === 'NOT_TURN' || c === 'PICKED' ? 'いまは選べません' : '送れませんでした。もう一度お試しください');
      onDone();
    } finally {
      setBusy(false);
    }
  };

  const next = (() => {
    if (!myTeam) return null;
    const i = order.findIndex((t) => t.slot === myTeam.slot);
    return order.slice(i + 1).find((t) => !t.buff) ?? null;
  })();
  const band = decided
    ? { title: myTeam?.buff ? `${buffName(myTeam.buff)} Lv${myLv} に決まった` : 'バフなし', sub: next ? `次は ${next.name} の番 · 全員に見える` : '全員に見える', clockLabel: '決めた時刻', clock: myTeam?.at ? hm(myTeam.at) : '', ink: '#E8EEFF', bd: '#3DF29A', glow: 'rgba(61,242,154,.18)' }
    : d?.myTurn && myTeam
      ? {
          title: 'あなたのチームの番',
          sub: lead ? `あなたは代表 · ${d.repUntil ? hm(d.repUntil) : ''} まで代表だけ` : d.repUntil && now < d.repUntil ? `代表の${leadName}が選んでいる · ${hm(d.repUntil)} からあなたも` : 'チームのだれでも選べる',
          clockLabel: '残り', clock: clock((myTeam.lim ?? now) - now), ink: '#00E5FF', bd: '#00E5FF', glow: 'rgba(0,229,255,.2)',
        }
      : {
          title: turnTeam ? `${turnTeam.name} の番` : view.phase === 'closed' ? '12:00 から' : 'ドラフト',
          sub: myTeam?.union ? `${order.filter((t) => !t.union).length} チームが決まったら、残りのバフが自動で入る` : myTeam?.start ? `あなたのチームは ${hm(myTeam.start)} ごろから` : '',
          clockLabel: turnTeam ? '残り' : '', clock: turnTeam?.lim ? clock(turnTeam.lim - now) : '', ink: '#8A9AC8', bd: 'rgba(0,229,255,.32)', glow: 'rgba(0,229,255,.08)',
        };

  return (
    <div className="ny-page nyf is-draft nyw-bump">
      <NyHead eyebrow="DRAFT" sub="チームのバフ" onClose={onClose} right={<>12/24 12:00〜24:00<br />いま {hm(now)}</>} />
      <div className="nyf-l is-band" style={{ position: 'absolute', left: 12, right: 12, top: 64, height: 64, boxSizing: 'border-box', border: `1.5px solid ${band.bd}`, background: '#0A1328', boxShadow: `0 0 22px ${band.glow}`, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, minWidth: 0 }}>
          <span style={{ fontSize: 17, lineHeight: 1 }}>{band.title}</span>
          <span style={{ fontSize: 11, lineHeight: 1.2, color: '#8A9AC8' }}>{band.sub}</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
          <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>{band.clockLabel}</span>
          <span className="rj" style={{ fontSize: 24, fontWeight: 700, lineHeight: 1, color: band.ink }}>{band.clock}</span>
        </div>
      </div>
      <ol className="nyf-r" aria-label="ドラフトの順番（戦力の低い順）" style={{ position: 'absolute', left: 12, right: 12, top: 140, maxHeight: 240, overflowY: 'auto', margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {order.map((o, i) => {
          const me = o.slot === mySlot, cur = d?.turn === o.slot;
          const st = o.buff ? buffName(o.buff) + (o.auto ? '（自動）' : '') : o.at != null ? '—' : cur ? '選択中' : '待ち';
          return (
            <li key={o.slot} style={{ flex: 'none', height: 36, position: 'relative', boxSizing: 'border-box', border: `1px solid ${me ? '#00E5FF' : '#15254D'}`, background: me ? '#0C1B3A' : '#0A1328', padding: '0 10px 0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: teamColor(o.slot) }} />
              <span className="px" style={{ fontSize: 8, width: 10, flex: 'none', color: '#8A9AC8' }}>{i + 1}</span>
              <Glyph slot={o.slot} />
              <span style={{ fontSize: 13, lineHeight: 1, whiteSpace: 'nowrap' }}>{o.name + (me ? '（あなた）' : '')}</span>
              <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>Lv{o.lv ?? 1}</span>
              <span style={{ marginLeft: 'auto', fontSize: 12, lineHeight: 1, color: o.buff ? '#E8EEFF' : cur ? '#00E5FF' : '#5A6A96', whiteSpace: 'nowrap' }}>{st}</span>
            </li>
          );
        })}
      </ol>
      <div className="nyf-l is-buffs" style={{ position: 'absolute', left: 12, right: 12, top: 392, display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 6 }}>
        {BUFFS.map((b) => {
          const by = takenBy.get(b.id);
          const mineB = decided ? myTeam?.buff === b.id : pick === b.id;
          const taken = by != null && !(decided && mineB);
          const dis = taken || !canPick;
          const byTeam = by != null ? order.find((t) => t.slot === by) : null;
          return (
            <button
              key={b.id}
              type="button"
              aria-pressed={mineB}
              aria-disabled={dis}
              onClick={() => !dis && setPick(mineB ? null : b.id)}
              style={{ height: 96, boxSizing: 'border-box', border: `1.5px solid ${mineB ? '#00E5FF' : '#15254D'}`, background: mineB ? '#0C1B3A' : '#0A1328', boxShadow: mineB ? '0 0 14px rgba(0,229,255,.35)' : 'none', margin: 0, padding: '10px 12px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 7, color: '#E8EEFF', font: 'inherit', textAlign: 'left', cursor: 'pointer', opacity: taken ? 0.45 : 1 }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, width: '100%' }}>
                <span style={{ fontSize: 17, lineHeight: 1 }}>{b.name}</span>
                <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>Lv{myLv}</span>
              </span>
              <span style={{ fontSize: 11, lineHeight: 1.35, color: '#B8C4E8' }}>{b.lv[myLv - 1]}</span>
              <span style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, lineHeight: 1, color: '#8A9AC8', minHeight: 10 }}>
                {taken && byTeam && <Glyph slot={byTeam.slot} size={9} />}
                {taken && byTeam ? byTeam.name : mineB && decided ? myTeam?.name : ''}
              </span>
            </button>
          );
        })}
      </div>
      <div className="ny-bottom" style={{ gap: 6 }}>
        <span style={{ fontSize: 10, lineHeight: 1.4, color: '#8A9AC8' }}>{order[0] ? `${order[0].name}は 13:00〜16:00 · ほかは ` : ''}1 チーム 2 時間 · 前のチームが決めたらすぐ次 · 時間切れは残りからランダム · 同じバフは選べない</span>
        {msg && <span className="ny-msg">{msg}</span>}
        {canPick && pick ? (
          <button type="button" className="ny-cta" onClick={decide} disabled={busy}>{`${buffName(pick)} Lv${myLv} に決める`}</button>
        ) : (
          <div className="ny-wait">
            {decided ? '決定済み' : d?.myTurn && !d.canPick && d.repUntil ? `${hm(d.repUntil)} から選べる` : d?.myTurn ? 'バフを 1 つ選ぶ' : '番を待っている'}
          </div>
        )}
      </div>
    </div>
  );
}
