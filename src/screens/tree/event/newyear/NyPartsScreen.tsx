/**
 * お正月のパーツの付け替え（束 G・ボード M07）。盤面の「パーツ」から開く。1 か所 1 つ（着けると同じ枠の前のパーツは外れる）
 * パーツの見た目（ボスの入口 M05 と同じ行）も ここの PartRow / seriesCount を使う
 * 上の絵 = NyBas（着けたパーツの層・シリーズ 5 つそろえで姿のエフェクト＝12-13 21:19 先生）。エフェクトの間は絵の枠を高くする
 */
import { useEffect, useRef, useState } from 'react';
import { TreeApiError } from '../../../../lib/treeApi';
import type { NyPart, NySlot } from './nyApi';
import { nyParts, nyWearPart } from './nyApi';
import { NY_BONUS, NY_PART } from './nyPartText';
import { NY_DUEL_TOKKO } from './nyDuelText';
import { NY_ASSET } from './nyTeams';
import { NY_WEAR } from './nyWear';
import { NyBas } from './NyBas';
import { seriesInk } from './nySugataFx';
import { useNyWide } from './nyWide';
import { nyWideStage } from './NyWideBattle';
import '../../../../styles/tree-newyear-play.css';
import '../../../../styles/tree-newyear-duel.css';

export const NY_SLOTS: NySlot[] = ['頭', '目体', '持', '環', '隠'];
export const SLOT_JA: Record<NySlot, string> = { 頭: '頭', 目体: '目', 持: '持ち物', 環: 'リング', 隠: 'アイテム' };
const RING = 'M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2z';
const BAG = 'M2 0h3v1H2zM3 1h1v1H3zM1 2h5v1H1zM0 3h7v3H0zM1 6h5v1H1z';
const DOT = 'M2 1h3v1H2zM1 2h5v3H1zM2 5h3v1H2z';
const STAR = 'M2 0h1v2H2zM0 2h5v1H0zM1 3h3v1H1zM0 4h2v1H0zM3 4h2v1H3z';

/** パーツの絵（無いものは枠の形の印）・わざ = 金の枠・とくせい = 鋼の枠 */
export function PartIcon({ skill, slot, size = 44 }: { skill: string; slot: NySlot; size?: number }) {
  const t = NY_PART[skill];
  if (t?.icon)
    return (
      <span style={{ width: size, height: size, flex: 'none', position: 'relative', display: 'block' }}>
        <img className="nyd-pix" src={NY_ASSET + 'parts/' + t.icon + '.png'} alt="" style={{ position: 'absolute', inset: 0, width: size, height: size }} />
        <img className="nyd-pix" src={NY_ASSET + 'duel/' + (t.sk ? 'fr_gold' : 'fr_steel') + '.png'} alt="" style={{ position: 'absolute', inset: 0, width: size, height: size }} />
      </span>
    );
  const mark = slot === '環' ? RING : slot === '隠' ? BAG : DOT, c = t?.sk ? '#E6B65C' : '#A9B6DC';
  return (
    <span className="px2" style={{ width: size, height: size, flex: 'none', boxSizing: 'border-box', padding: 2, background: t?.sk ? '#8A6A20' : '#3D74B8', display: 'block' }}>
      <span className="px2" style={{ width: '100%', height: '100%', background: '#071630', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 7 7" width={Math.round(size * 0.55)} height={Math.round(size * 0.55)} aria-hidden="true"><path shapeRendering="crispEdges" d={mark} fill={c} /></svg>
      </span>
    </span>
  );
}

/** シリーズごとの着けている数と、3 つ・5 つのボーナスの名前 */
export function seriesCount(worn: string[]) {
  const n = new Map<string, number>();
  for (const s of worn) { const ser = NY_PART[s]?.series; if (ser) n.set(ser, (n.get(ser) ?? 0) + 1); }
  return [...n].map(([series, k]) => {
    const b = (x: string) => NY_BONUS.find((y) => y.series === series && y.name.includes(`（${x} つ）`))?.name.replace(/（.*$/, '') ?? '';
    return { series, n: k, bonus: k >= 5 ? b('5') : k >= 3 ? b('3') : '' };
  }).sort((a, b) => b.n - a.n);
}
/** ボード M07 に色があるシリーズはその色（ほかはエフェクトの 4 段から）*/
const SET_INK: Record<string, { on: string; ink: string }> = { テンペスト: { on: '#FFD86B', ink: '#FFF3C4' }, 黒旗: { on: '#B05CD0', ink: '#EBD2F6' } };
export function SeriesBox({ worn }: { worn: string[] }) {
  const list = seriesCount(worn);
  if (!list.length) return null;
  return (
    <div className="px2 box" style={{ background: '#55BDCE' }}>
      <div className="px2" style={{ padding: '8px 14px', display: 'flex', flexDirection: 'column' }}>
        {list.map((s) => {
          const c = SET_INK[s.series] ?? seriesInk(s.series) ?? { on: '#FFD86B', ink: '#FFF3C4' }, ink = s.n >= 3 ? c.ink : '#9FC3DA';   // シリーズごとの色（ボード M07）
          return (
          <div key={s.series} role="img" aria-label={`${s.series} ${s.n} / 5${s.bonus ? ' · ' + s.bonus : ''}`} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 28 }}>
            <span style={{ width: 92, flex: 'none', fontSize: 13, color: ink, whiteSpace: 'nowrap' }}>{s.series}</span>{/* ボードは 78（テンペスト・黒旗だけ）→ 7 文字のシリーズ名（ライトキーパーほか）が入る幅 */}
            <span style={{ display: 'flex', gap: 3 }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ width: 12, height: 12, boxSizing: 'border-box', background: i < s.n ? c.on : 'rgba(234,246,255,.06)', border: `1px solid ${i < s.n ? c.on : i === 2 || i === 4 ? '#6F8FAA' : '#3D74B8'}` }} />)}</span>
            <span className="arc" style={{ fontSize: 8, color: ink }}>{s.n}/5</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: s.bonus ? '#FFD86B' : '#6F8FAA', whiteSpace: 'nowrap' }}>{s.bonus}</span>
          </div>
          );
        })}
      </div>
    </div>
  );
}

/** パーツ 1 行（名前・★・シリーズ・わざ/とくせい・押すと説明の全文）*/
export function PartRow({ skill, slot, right, onTap, open }: { skill: string; slot: NySlot; right?: React.ReactNode; onTap?: () => void; open?: boolean }) {
  const t = NY_PART[skill];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, borderTop: '1px solid rgba(234,246,255,.08)' }}>
    <button type="button" onClick={onTap} aria-expanded={open} style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 0', border: 0, margin: 0, background: 'transparent', color: '#EAF6FF', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}>
      <PartIcon skill={skill} slot={slot} />
      <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, lineHeight: 1.1, whiteSpace: 'nowrap' }}>
          {t?.part ?? skill}
          {t?.rare && <svg viewBox="0 0 5 5" width="10" height="10" role="img" aria-label="レア"><path shapeRendering="crispEdges" d={STAR} fill="#FFD86B" /></svg>}
          <span style={{ fontSize: 11, color: '#9FC3DA', overflow: 'hidden', textOverflow: 'ellipsis' }}>{SLOT_JA[slot]} · {t?.series ?? (t?.memo ? '記念' : '無所属')}</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 10, lineHeight: 1, padding: '2px 5px', color: t?.sk ? '#FFD86B' : '#A9B6DC', border: `1px solid ${t?.sk ? '#FFD86B' : '#A9B6DC'}` }}>{t?.sk ? 'スキル' : 'パッシブスキル'}</span>
          <span style={{ fontSize: 12, lineHeight: 1 }}>{skill}</span>
          {t?.sk && t.coins.length > 0 && <span style={{ fontSize: 11, color: '#9FC3DA' }}>コイン {t.coins.join('・')}</span>}
        </span>
        {open && t && <span style={{ fontSize: 12, lineHeight: 1.6, color: '#C4DDEC' }}>{t.desc}</span>}
        {open && NY_DUEL_TOKKO[skill] && <span style={{ fontSize: 12, lineHeight: 1.6, color: '#FFD86B' }}>{NY_DUEL_TOKKO[skill]}</span>}
      </span>
    </button>
    {right}
    </div>
  );
}

/**
 * M07（ボード M07_parts の動き）: 行を押すと着ける（着けているパーツは押しても何もしない）→ 押した瞬間に姿が変わり、その場で 1 回跳ねる（影も縮む）。
 * 通信は後ろで（失敗したら元に戻す）。絵の枠は上に止めて下の一覧だけスクロール。跳ねている間は 5 つそろえのエフェクトを止める
 */
export function NyPartsScreen({ onBack }: { onBack: () => void }) {
  const [parts, setParts] = useState<NyPart[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [sel, setSel] = useState<NySlot>('持');
  const [hop, setHop] = useState({ n: 0, on: false });
  const q = useRef<{ chain: Promise<unknown>; seq: number }>({ chain: Promise.resolve(), seq: 0 });   // 付け替えは 1 つずつ順に送る（返事が前後して古い姿に戻らない・Codex 12-21）
  useEffect(() => {
    let dead = false;
    nyParts().then((r) => {
      if (dead) return;
      setParts(r.parts);
      const fresh = r.parts.find((p) => p.new);
      if (fresh) setSel(fresh.slot);   // 新しく入ったパーツの枠を開いて見せる
      for (const p of r.parts) { const w = NY_WEAR[p.skill]; if (w) new Image().src = NY_ASSET + 'parts/wear/' + w[0] + '.png'; }   // 付け替えた瞬間に絵が出るよう先に読む
    }).catch(() => !dead && setErr('読み込めませんでした'));
    return () => { dead = true; };
  }, []);
  useEffect(() => {
    if (!hop.on) return;
    const t = window.setTimeout(() => setHop((h) => ({ ...h, on: false })), 1340);
    return () => window.clearTimeout(t);
  }, [hop]);
  const wear = (p: NyPart) => {
    if (p.worn || !parts) return;
    const before = parts;
    setErr(null);
    setParts(parts.map((x) => (x.skill === p.skill ? { ...x, worn: true } : x.slot === p.slot ? { ...x, worn: false } : x)));
    setHop((h) => ({ n: h.n + 1, on: true }));
    const my = ++q.current.seq;
    q.current.chain = q.current.chain.then(() => nyWearPart(p.skill, true))
      .then((r) => { if (my === q.current.seq) setParts(r.parts); })   // 最後に押した分の返事だけ一覧に使う
      .catch((e) => {
        if (my !== q.current.seq) return;   // あとに押した分がある → その返事（本当の状態）を待つ
        setErr(e instanceof TreeApiError && e.code === 'NOT_OWNED' ? 'このパーツは持っていません' : '付け替えられませんでした');
        return nyParts(true).then((r) => { if (my === q.current.seq) setParts(r.parts); }).catch(() => { if (my === q.current.seq) setParts(before); });   // いまの本当の状態を読み直す（読めなければ押す前に戻す）
      });
  };
  const worn = (parts ?? []).filter((p) => p.worn);
  const cand = (parts ?? []).filter((p) => p.slot === sel);
  const wide = useNyWide();
  const scene = (
    <>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 52% 62% at 50% 46%,rgba(159,230,242,.20),rgba(0,0,0,0) 72%)' }} />
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: 170, bottom: 0, background: 'rgba(61,116,184,.16)', borderTop: '2px solid rgba(159,230,242,.22)' }} />
      <div aria-hidden="true" style={{ position: 'absolute', left: 30, top: 186, width: 18, height: 2, background: 'rgba(159,230,242,.30)' }} />
      <div aria-hidden="true" style={{ position: 'absolute', right: 40, top: 196, width: 24, height: 2, background: 'rgba(159,230,242,.24)' }} />
      <div aria-hidden="true" key={'s' + hop.n} style={{ position: 'absolute', left: 'calc(50% - 75px)', top: 163, width: 150, height: 10, borderRadius: '50%', background: 'rgba(2,16,30,.55)', animation: hop.on ? 'nyp-shadowHop 1.32s linear 1' : 'none' }} />
      {parts && (
        <div style={{ position: 'absolute', left: 'calc(50% - 114px)', top: 14, width: 228, height: 168 }}>
          <NyBas skills={worn.map((p) => p.skill)} alt={'バスピス · ' + (worn.map((p) => NY_PART[p.skill]?.part ?? p.skill).join('・') || 'パーツなし')} stripAnim="nyd-mochi 1.28s step-end infinite" hopKey={hop.on ? hop.n : 0} />
        </div>
      )}
    </>
  );
  const slotsEl = (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: 6 }}>
      {NY_SLOTS.map((s) => {
        const p = worn.find((x) => x.slot === s), on = s === sel;
        return (
          <button key={s} type="button" className="px2" onClick={() => setSel(s)} aria-pressed={on} aria-label={`${SLOT_JA[s]} ${p ? NY_PART[p.skill]?.part ?? p.skill : 'なし'}`} style={{ border: 0, margin: 0, padding: 2, background: on ? '#9FE6F2' : '#3D74B8', cursor: 'pointer', fontFamily: 'inherit' }}>
            <span className="px2" style={{ height: 80, boxSizing: 'border-box', padding: '7px 0 6px', background: on ? '#0E3350' : '#071630', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              {p ? <PartIcon skill={p.skill} slot={s} /> : <span style={{ width: 44, height: 44, boxSizing: 'border-box', border: '1px dashed #3D74B8' }} />}
              <span style={{ fontSize: 11, lineHeight: 1, color: on ? '#9FE6F2' : '#9FC3DA', whiteSpace: 'nowrap' }}>{SLOT_JA[s]}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
  const candEl = (
    <div className="px2 box" style={{ background: '#55BDCE' }}>
      <div className="px2" style={{ padding: '10px 12px 4px' }}>
        <span style={{ fontSize: 12, color: '#9FC3DA' }}>{SLOT_JA[sel]} · 持っているパーツ</span>
        <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column' }}>
          {cand.length === 0 && <span style={{ padding: '12px 0', fontSize: 12, lineHeight: 1.6, color: '#C4DDEC' }}>この枠のパーツはまだありません。航海記でもらえます。</span>}
          {cand.map((p) => {
            const t = NY_PART[p.skill];
            return (
              <button key={p.skill} type="button" onClick={() => wear(p)} aria-pressed={p.worn} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%', padding: '10px 0', border: 0, borderTop: '1px solid rgba(234,246,255,.08)', margin: 0, background: 'transparent', color: '#EAF6FF', textAlign: 'left', cursor: p.worn ? 'default' : 'pointer', fontFamily: 'inherit' }}>
                <PartIcon skill={p.skill} slot={p.slot} />
                <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, lineHeight: 1.1, whiteSpace: 'nowrap' }}>
                    {t?.part ?? p.skill}
                    {t?.rare && <svg viewBox="0 0 5 5" width="10" height="10" role="img" aria-label="レア"><path shapeRendering="crispEdges" d={STAR} fill="#FFD86B" /></svg>}
                    <span style={{ fontSize: 11, color: '#9FC3DA', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t?.series ?? (t?.memo ? '記念' : '無所属')}</span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
                    <span style={{ fontSize: 10, lineHeight: 1, padding: '2px 5px', color: t?.sk ? '#FFD86B' : '#A9B6DC', border: `1px solid ${t?.sk ? '#FFD86B' : '#A9B6DC'}` }}>{t?.sk ? 'スキル' : 'パッシブスキル'}</span>
                    <span style={{ fontSize: 12, lineHeight: 1 }}>{p.skill}</span>
                    {t?.sk && t.coins.length > 0 && <span style={{ fontSize: 11, color: '#9FC3DA' }}>コイン {t.coins.join('・')}</span>}
                  </span>
                  {t && <span style={{ fontSize: 11, lineHeight: 1.5, color: '#C4DDEC' }}>{t.desc}</span>}
                  {NY_DUEL_TOKKO[p.skill] && <span style={{ fontSize: 11, lineHeight: 1.5, color: '#FFD86B' }}>{NY_DUEL_TOKKO[p.skill]}</span>}
                </span>
                <span className="px2" style={{ flex: 'none', marginTop: 4, padding: 2, background: p.worn ? '#3D74B8' : '#55BDCE' }}>
                  <span className="px2" style={{ height: 26, boxSizing: 'border-box', padding: '0 8px', background: p.worn ? '#071630' : '#55BDCE', color: p.worn ? '#9FC3DA' : '#02101E', display: 'flex', alignItems: 'center', fontSize: 11, whiteSpace: 'nowrap' }}>{p.worn ? '着けている' : '着ける'}{p.new ? ' · NEW' : ''}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
  return (
    <div className={wide ? 'nyp is-split is-parts nyw-bump' : 'nyp'}>
      <div className="nyp-in">
        <div className="nyp-head">
          <span style={{ flex: 1, minWidth: 0, height: 16, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
            <span className="arc" style={{ fontSize: 9, lineHeight: '16px' }}>PARTS</span>
            <span className="dot" style={{ fontSize: 13, lineHeight: '16px', color: '#9FC3DA' }}>· 付け替え</span>
          </span>
          <button type="button" className="nyp-icon px2" aria-label="盤面へ戻る" onClick={onBack}>
            <span className="px2"><svg viewBox="0 0 7 7" width="12" height="12" aria-hidden="true"><path shapeRendering="crispEdges" d="M4 0h1v1H4zM3 1h1v1H3zM2 2h1v1H2zM1 3h1v1H1zM2 4h1v1H2zM3 5h1v1H3zM4 6h1v1H4z" fill="#EAF6FF" /></svg></span>
          </button>
        </div>
        {/* iPad 横（iP07）: 左 = 絵の枠（2 倍）・シリーズ・5 つの枠／右 = 持っているパーツ */}
        {wide && (
          <div className="nyp-l" style={nyWideStage()}>
            <div className="nyw-pstage"><div className="px box"><div className="px"><div className="nyw-px2 nyp-stage">{scene}</div><div className="scan" style={{ opacity: 0.3 }} /></div></div></div>
            {parts && <><SeriesBox worn={worn.map((p) => p.skill)} />{slotsEl}</>}
          </div>
        )}
        {/* 絵の枠（ボード M07: 上 66・高さ 232・床と光と影） */}
        {!wide && (
          <div style={{ position: 'absolute', left: 14, right: 16, top: 66, height: 232, filter: 'drop-shadow(4px 4px 0 #02101E)' }}>
            <div className="px box" style={{ height: '100%', boxSizing: 'border-box' }}>
              <div className="px nyp-stage" style={{ height: '100%' }}>
                {scene}
                <div className="scan" style={{ opacity: 0.3 }} />
              </div>
            </div>
          </div>
        )}
        <div className={wide ? 'nyp-r' : 'nyp-body'} style={wide ? undefined : { top: 306, padding: '4px 18px 16px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {!parts && !err && <div className="tr-center"><div className="tr-spinner" /></div>}
          {parts && (
            <>
              {!wide && <><SeriesBox worn={worn.map((p) => p.skill)} />{slotsEl}</>}
              {candEl}
            </>
          )}
          {err && <span className="ny-msg">{err}</span>}
        </div>
        <div className="nyp-foot">
          <div className="pxtop" style={{ padding: '2px 2px 0', background: '#3D74B8' }}>
            <div className="pxtop" style={{ padding: '16px 16px calc(26px + env(safe-area-inset-bottom, 0px))', background: '#06142C', display: 'flex' }}>
              <button type="button" className="nyp-cta px2 dot" style={{ flex: 1, background: '#55BDCE' }} onClick={onBack}>決定</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
