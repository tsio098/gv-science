/**
 * アイテムの一覧（ボード ⑪ M12・束 F）。GET /tree/newyear/items → タイル → 下の枠で説明と使い方
 *   その場で使う（偵察・増援）・チームを選ぶ（拿捕）・人を選ぶ（調略）はここで POST /tree/newyear/item/use
 *   マスを選ぶアイテムは盤面へ（M13 = NyBoard の item）・総攻撃は攻撃の BRIEFING で付ける
 */
import { useEffect, useState } from 'react';
import { TreeApiError } from '../../../../lib/treeApi';
import type { NyItemId, NyItemsView } from './nyApi';
import { nyItems, nyUseItem } from './nyApi';
import { ITEM_WHY, NY_ITEMS, nyItem, nyItemImg } from './nyItemText';
import { teamColor } from './nyTeams';
import { useNyWide } from './nyWide';
import '../../../../styles/tree-newyear-play.css';

const BACK = 'M4 0h1v1H4zM3 1h1v1H3zM2 2h1v3H2zM1 3h1v1H1zM3 5h1v1H3zM4 6h1v1H4z';
const pick = (on: boolean) => ({ background: on ? '#FFD86B' : '#3D74B8', inner: on ? '#1A2A44' : '#071630' });
const Img = ({ id, s = 40 }: { id: NyItemId; s?: number }) => <img src={nyItemImg(id)} alt="" width={s} height={s} className="pix" style={{ display: 'block', flex: 'none' }} />;

export function NyItems({ myTeam, onBack, onPick }: { myTeam: string; onBack: () => void; onPick: (item: NyItemId, n: number) => void }) {
  const [v, setV] = useState<NyItemsView | null>(null);
  const [err, setErr] = useState(false);
  const [n, setN] = useState(0);
  const [sel, setSel] = useState<NyItemId | null>(null);
  const [team, setTeam] = useState<number | string | null>(null);
  const [who, setWho] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [fail, setFail] = useState<string | null>(null);   // 使えなかった（選び直せる）
  const [busy, setBusy] = useState(false);
  const [news, setNews] = useState<string[]>([]);
  useEffect(() => {
    let dead = false;
    nyItems()
      .then((x) => {
        if (dead) return;
        setV(x);
        setErr(false);
        // 届いた・奪われた知らせ（Proxy は 1 回だけ返す）
        const got = x.news.got.map((g) => `${nyItem(g.item).name} が届きました。`);
        const lost = x.news.lost.map((l) => `拿捕で ${nyItem(l.item).name} を ${l.team} に奪われました。`);
        if (got.length || lost.length) setNews((a) => [...a, ...lost, ...got]);
      })
      .catch(() => !dead && setErr(true));
    return () => { dead = true; };
  }, [n]);

  // 使い切ったアイテムも、選んでいる間は残す（使った知らせを出す）
  const held = v ? NY_ITEMS.filter((it) => v.items.some((x) => x.item === it.id) || (it.id === sel && !!done)) : [];
  const cnt = (id: NyItemId) => v?.items.find((x) => x.item === id)?.n ?? 0;
  const cur = held.find((x) => x.id === sel) ?? held[0] ?? null;
  const total = v ? v.items.reduce((a, x) => a + x.n, 0) : 0;
  const choose = (id: NyItemId) => { if (busy) return; setSel(id); setTeam(null); setWho(null); setDone(null); setFail(null); };

  const peopleTeams = [...new Set((v?.people ?? []).map((p) => p.team))];
  const ready = !!cur && !done && !busy && (cur.how === 'now' || (cur.how === 'team' && team != null) || (cur.how === 'member' && !!who && (v?.people ?? []).some((p) => p.nick === who)));
  const use = async () => {
    if (!cur || !ready) return;
    setSel(cur.id);   // 使い切っても、知らせはこのアイテムの所に出す
    setFail(null);
    setBusy(true);
    try {
      const body = cur.how === 'team' ? { item: cur.id, team: Number(team) } : cur.how === 'member' ? { item: cur.id, nick: who ?? '' } : { item: cur.id };
      const r = await nyUseItem(body);
      const tn = v?.teams?.find((t) => t.slot === r.team)?.name ?? '';
      setDone(r.item === 'scout' ? '霧が晴れました。次の 5:00 まで盤面のすべてが見えます。'
        : r.item === 'reinforce' ? `今日の挑戦回数が 1 回増えました（残り ${r.left ?? 0} 回）。`
        : r.item === 'capture' ? `${tn} の子から ${nyItem(r.got ?? 'torpedo').name} を 1 つ奪いました。`
        : `${r.nick ?? ''} が ${myTeam} に移りました。`);
      setN((x) => x + 1);
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      const tn = v?.teams?.find((t) => t.slot === Number(team))?.name ?? '';
      setFail(code === 'EMPTY' ? `${tn} は何も持っていませんでした。拿捕は使われずに残ります。` : ITEM_WHY[code] || '使えませんでした。もう一度試してください。');
      if (code === 'BAD_TARGET') setWho(null);   // 取り直した一覧にいない人を送り直さない
      if (code === 'NO_ITEM' || code === 'BAD_TARGET') setN((x) => x + 1);
    }
    setBusy(false);
  };
  const btn = !cur ? '' : done ? '使った' : cur.how === 'member' ? (who ? `${who} を移す` : '人を選ぶ') : cur.how === 'team' ? (team != null ? `${v?.teams?.find((t) => t.slot === Number(team))?.name ?? ''} から奪う` : 'チームを選ぶ') : '使う';

  const wide = useNyWide();   // iPad 横（ボード iP08）: 盤面を残して右のパネルに
  return (
    <div className={wide ? 'nyp is-dock nyw-bump nyw-items' : 'nyp'}>
      <div className="nyp-in">
        <div aria-hidden="true" className="nyp-sky" style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 0%,rgba(159,230,242,.16),rgba(0,0,0,0) 70%)' }} />
        <div className="nyp-head">
          <button type="button" className="nyp-icon px2" aria-label="盤面へ戻る" onClick={onBack}>
            <span className="px2"><svg viewBox="0 0 7 7" width="12" height="12" aria-hidden="true"><path shapeRendering="crispEdges" d={BACK} fill="#EAF6FF" /></svg></span>
          </button>
          <h1 style={{ margin: 0, flex: 1, minWidth: 0, height: 16, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap', fontWeight: 400 }}>
            <span className="arc" style={{ fontSize: 9, lineHeight: '16px' }}>ITEMS</span>
            <span className="dot" style={{ fontSize: 13, lineHeight: '16px', color: '#9FC3DA' }}>· アイテム</span>
          </h1>
          {v && <span className="arc" style={{ flex: 'none', fontSize: 9, color: '#FFD86B' }}>{total}</span>}
        </div>

        {!v && !err && <div className="tr-center"><div className="tr-spinner" /></div>}
        {err && (
          <div style={{ position: 'absolute', left: 24, right: 24, top: '40%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: '#B8C4E8' }}>読み込めませんでした</span>
            <button type="button" className="ny-cta2" style={{ width: 200 }} onClick={() => setN((x) => x + 1)}>もう一度</button>
          </div>
        )}

        {v && !held.length && (
          <div style={{ position: 'absolute', left: 14, right: 16, top: 86, height: 200, boxSizing: 'border-box', border: '1.5px dashed #2A3A66', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#9FC3DA', fontSize: 13 }}>
            <span style={{ opacity: 0.5 }}><Img id="torpedo" s={48} /></span>
            <span>アイテムはまだありません</span>
            <span style={{ fontSize: 11 }}>補給拠点を占領する・航海記で選ぶと手に入ります</span>
            {news.map((t) => <span key={t} role="status" style={{ fontSize: 12, color: '#FFD86B' }}>{t}</span>)}
          </div>
        )}

        {v && cur && (
          <>
            <div role="list" className="nyw-list" aria-label="持っているアイテム" style={{ position: 'absolute', left: 14, right: 16, top: 70, display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 8 }}>
              {held.map((it) => {
                const on = it.id === cur.id, p = pick(on);
                return (
                  <div key={it.id} role="listitem" style={{ filter: on ? 'drop-shadow(0 0 10px rgba(255,216,107,.45))' : 'none' }}>
                    <button type="button" onClick={() => choose(it.id)} aria-pressed={on} aria-label={`${it.name} ${cnt(it.id)} こ`} className="px2" style={{ width: '100%', height: 84, border: 0, margin: 0, padding: 2, background: p.background, cursor: 'pointer', display: 'block' }}>
                      <span className="px2" style={{ height: '100%', boxSizing: 'border-box', background: on ? '#1A2A44' : 'rgba(3,10,28,.92)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, position: 'relative' }}>
                        <Img id={it.id} />
                        <span style={{ fontSize: 12, lineHeight: 1, color: '#EAF6FF' }}>{it.name}</span>
                        <span className="arc" style={{ position: 'absolute', right: 7, top: 7, fontSize: 8, color: '#FFD86B' }}>×{cnt(it.id)}</span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="nyw-ifoot" style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
              <div className="pxtop" style={{ padding: '2px 2px 0', background: '#3D74B8' }}>
                <div className="pxtop" style={{ padding: '16px 16px calc(24px + env(safe-area-inset-bottom, 0px))', background: '#06142C', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {news.length > 0 && (
                    <button type="button" role="status" onClick={() => setNews([])} className="px2" style={{ minHeight: 44, border: 0, margin: 0, padding: '10px 12px', background: 'rgba(255,216,107,.12)', color: '#FFD86B', fontSize: 13, lineHeight: 1.5, textAlign: 'left', cursor: 'pointer' }}>
                      {news.join(' ')} ✕
                    </button>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Img id={cur.id} />
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                      <h2 style={{ margin: 0, fontSize: 16, lineHeight: 1.2, fontWeight: 400 }}>{cur.name}</h2>
                      <span className="arc" style={{ fontSize: 8, color: '#FFD86B' }}>×{cnt(cur.id)}</span>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: 12, lineHeight: 1.6, color: '#C8D2F0' }}>{cur.text}</p>

                  {cur.how === 'team' && !done && (
                    <div role="radiogroup" aria-label="狙うチーム" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 6 }}>
                      {(v.teams ?? []).map((t) => {
                        const on = team === t.slot, p = pick(on);
                        return (
                          <button key={t.slot} type="button" role="radio" aria-checked={on} onClick={() => { setTeam(t.slot); setFail(null); }} className="px2" style={{ height: 44, border: 0, margin: 0, padding: 2, background: p.background, cursor: 'pointer' }}>
                            <span className="px2" style={{ height: '100%', boxSizing: 'border-box', padding: '0 10px', background: p.inner, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#EAF6FF' }}>
                              <span style={{ width: 10, height: 10, flex: 'none', background: teamColor(t.slot) }} />{t.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {cur.how === 'member' && !done && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {!peopleTeams.length && <span style={{ fontSize: 12, color: '#9FC3DA' }}>いま移せる人はいません（4 人以上のチームがありません）</span>}
                      <div role="radiogroup" aria-label="チーム" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {peopleTeams.map((tn) => {
                          const on = team === tn, p = pick(on), slot = v.people!.find((x) => x.team === tn)!.slot;
                          return (
                            <button key={tn} type="button" role="radio" aria-checked={on} onClick={() => { setTeam(tn); setWho(null); }} className="px2" style={{ height: 36, border: 0, margin: 0, padding: 2, background: p.background, cursor: 'pointer' }}>
                              <span className="px2" style={{ height: '100%', boxSizing: 'border-box', padding: '0 10px', background: p.inner, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#EAF6FF' }}>
                                <span style={{ width: 8, height: 8, flex: 'none', background: teamColor(slot) }} />{tn}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <div role="radiogroup" aria-label="移す人" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 6 }}>
                        {(v.people ?? []).filter((x) => x.team === team).map((x) => {
                          const on = who === x.nick, p = pick(on);
                          return (
                            <button key={x.nick} type="button" role="radio" aria-checked={on} onClick={() => { setWho(x.nick); setFail(null); }} className="px2" style={{ height: 40, border: 0, margin: 0, padding: 2, background: p.background, cursor: 'pointer' }}>
                              <span className="px2" style={{ height: '100%', boxSizing: 'border-box', padding: '0 6px', background: p.inner, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#EAF6FF', whiteSpace: 'nowrap', overflow: 'hidden' }}>{x.nick}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {(done || fail) && <div role="status" className="px2" style={{ minHeight: 44, boxSizing: 'border-box', padding: '10px 12px', background: 'rgba(255,216,107,.12)', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#FFD86B' }}>{done ?? fail}</div>}

                  {cur.how === 'brief' && <div style={{ height: 52, boxSizing: 'border-box', border: '1.5px dashed #2A3A66', color: '#9FC3DA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>攻撃を始める前の BRIEFING で付けます</div>}
                  {cur.how === 'cell' && (
                    <span style={{ filter: 'drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))' }}>
                      <button type="button" className="nyp-cta px2" style={{ background: '#55BDCE' }} onClick={() => onPick(cur.id, cnt(cur.id))}>マスを選ぶ</button>
                    </span>
                  )}
                  {(cur.how === 'now' || cur.how === 'team' || cur.how === 'member') && (
                    <span style={{ filter: ready ? 'drop-shadow(3px 3px 0 #1F5A7A) drop-shadow(0 0 10px rgba(85,189,206,.45))' : 'none' }}>
                      <button type="button" className="nyp-cta px2" disabled={!ready} onClick={() => void use()} style={{ background: ready ? '#55BDCE' : '#1A2A44', color: ready ? '#02101E' : '#6F86A8', opacity: 1 }}>{btn}</button>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
