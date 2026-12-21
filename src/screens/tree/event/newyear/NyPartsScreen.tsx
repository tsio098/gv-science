/**
 * お正月のパーツの付け替え（束 G・ボード M07）。盤面の「パーツ」から開く。1 か所 1 つ（着けると同じ枠の前のパーツは外れる）
 * パーツの見た目（ボスの入口 M05 と同じ行）も ここの PartRow / seriesCount を使う
 * 上の絵 = バスピス（duel/bas_sheet.png）に着けたパーツの層（nyWear.ts）を リング → 目・体 → 頭 → 持ち物 の順に重ねる（置き場所ページ f9.js の TORD）
 * シリーズが 5 つそろったら 姿のエフェクト（nySugataFx.ts・12-13 21:19 先生）を キャンバスで描く（体・パーツも同じキャンバスに）
 */
import { useEffect, useRef, useState } from 'react';
import { TreeApiError } from '../../../../lib/treeApi';
import type { NyPart, NySlot } from './nyApi';
import { nyParts, nyWearPart } from './nyApi';
import { NY_BONUS, NY_PART } from './nyPartText';
import { NY_DUEL_TOKKO } from './nyDuelText';
import { NY_ASSET } from './nyTeams';
import { NY_WEAR } from './nyWear';
import { drawSugata, hasSugata, SUGATA_H, SUGATA_LOOP, SUGATA_W } from './nySugataFx';
import '../../../../styles/tree-newyear-play.css';
import '../../../../styles/tree-newyear-duel.css';

export const NY_SLOTS: NySlot[] = ['頭', '目体', '持', '環', '隠'];
const WEAR_ORDER: NySlot[] = ['環', '目体', '頭', '持'];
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
export function SeriesBox({ worn }: { worn: string[] }) {
  const list = seriesCount(worn);
  if (!list.length) return null;
  return (
    <div className="px2 box" style={{ background: '#55BDCE' }}>
      <div className="px2" style={{ padding: '6px 14px', display: 'flex', flexDirection: 'column' }}>
        {list.map((s) => (
          <div key={s.series} role="img" aria-label={`${s.series} ${s.n} / 5${s.bonus ? ' · ' + s.bonus : ''}`} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 28 }}>
            <span style={{ width: 96, flex: 'none', fontSize: 13, color: s.n >= 3 ? '#FFF3C4' : '#9FC3DA', whiteSpace: 'nowrap' }}>{s.series}</span>
            <span style={{ display: 'flex', gap: 3 }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ width: 12, height: 12, boxSizing: 'border-box', background: i < s.n ? '#FFD86B' : 'rgba(234,246,255,.06)', border: `1px solid ${i < s.n ? '#FFD86B' : i === 2 || i === 4 ? '#6F8FAA' : '#3D74B8'}` }} />)}</span>
            <span className="arc" style={{ fontSize: 8, color: s.n >= 3 ? '#FFF3C4' : '#9FC3DA' }}>{s.n}/5</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: s.bonus ? '#FFD86B' : '#6F8FAA', whiteSpace: 'nowrap' }}>{s.bonus}</span>
          </div>
        ))}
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

const IDLE = [0, 7, 1, 8, 2, 7, 3, 8];
/** 5 つそろえの姿: 体＋パーツ＋エフェクトを 124×92 のキャンバスに（魚は 225ms ごと＝nyd-mochi と同じ・エフェクトは 70ms ごと）*/
function NySugata({ series, wear, onFail }: { series: string; wear: string[]; onFail: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = wear.join(',');
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let dead = false, raf = 0;
    const load = (src: string) => new Promise<HTMLImageElement>((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ng; i.src = src; });
    Promise.all([load(NY_ASSET + 'duel/bas_sheet.png'), ...key.split(',').filter(Boolean).map((k) => load(NY_ASSET + 'parts/wear/' + k + '.png'))]).then(([sheet, ...lays]) => {
      if (dead) return;
      const out = cv.getContext('2d'), work = document.createElement('canvas');
      work.width = SUGATA_W; work.height = SUGATA_H;
      const wg = work.getContext('2d', { willReadFrequently: true });
      if (!out || !wg) return onFail();
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let last = -1;
      const tick = (t: number) => {
        const fk = Math.floor(t / 70) % SUGATA_LOOP, f9 = IDLE[Math.floor(t / 225) % 8], k = fk * 9 + f9;
        if (k !== last) { last = k; try { drawSugata(out, wg, sheet, lays, series, f9, fk); } catch { dead = true; onFail(); return; } }
        if (!still && !dead) raf = requestAnimationFrame(tick);
      };
      if (still) tick(0); else raf = requestAnimationFrame(tick);
    }).catch(() => !dead && onFail());
    return () => { dead = true; cancelAnimationFrame(raf); };
  }, [series, key, onFail]);
  return <canvas ref={ref} width={SUGATA_W} height={SUGATA_H} className="nyd-pix" role="img" aria-label={`あなたのバスピス（${series}の姿）`} style={{ width: SUGATA_W * 3, height: SUGATA_H * 3 }} />;
}

export function NyPartsScreen({ onBack }: { onBack: () => void }) {
  const [parts, setParts] = useState<NyPart[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [sel, setSel] = useState<NySlot>('持');
  const [open, setOpen] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [fxFail, setFxFail] = useState(false);
  const onFxFail = useRef(() => setFxFail(true)).current;
  useEffect(() => {
    let dead = false;
    nyParts().then((r) => {
      if (dead) return;
      setParts(r.parts);
      const fresh = r.parts.find((p) => p.new);
      if (fresh) setSel(fresh.slot);   // 新しく入ったパーツの枠を開いて見せる
    }).catch(() => !dead && setErr('読み込めませんでした'));
    return () => { dead = true; };
  }, []);
  const wear = (p: NyPart) => {
    if (busy) return;
    setBusy(true); setErr(null);
    nyWearPart(p.skill, !p.worn).then((r) => setParts(r.parts)).catch((e) => setErr(e instanceof TreeApiError && e.code === 'NOT_OWNED' ? 'このパーツは持っていません' : '付け替えられませんでした')).finally(() => setBusy(false));
  };
  const worn = (parts ?? []).filter((p) => p.worn);
  const cand = (parts ?? []).filter((p) => p.slot === sel);
  const five = fxFail ? undefined : seriesCount(worn.map((p) => p.skill)).find((s) => s.n >= 5 && hasSugata(s.series));
  const wearKeys = WEAR_ORDER.map((s) => NY_WEAR[worn.find((x) => x.slot === s)?.skill ?? '']).filter(Boolean);
  return (
    <div className="nyp">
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
        <div className="nyp-body" style={{ padding: '4px 16px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="px box" style={{ height: five ? 230 : 150, flex: 'none' }}>
            <div className="px" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {five ? (
                <div style={{ flex: 'none', transform: 'scale(.8)' }}><NySugata series={five.series} wear={wearKeys} onFail={onFxFail} /></div>
              ) : (
              <div style={{ width: 228, height: 168, overflow: 'hidden', position: 'relative', transform: 'scale(.8)' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, width: 2052, height: 168, animation: 'nyd-mochi 1.8s step-end infinite' }}>
                  <img className="nyd-pix" src={NY_ASSET + 'duel/bas_sheet.png'} alt="あなたのバスピス" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 2052, height: 168 }} />
                  {wearKeys.map((k) => <img key={k} className="nyd-pix" src={NY_ASSET + 'parts/wear/' + k + '.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 2052, height: 168 }} />)}
                </div>
              </div>
              )}
            </div>
          </div>
          {!parts && !err && <div className="tr-center"><div className="tr-spinner" /></div>}
          {parts && (
            <>
              <SeriesBox worn={worn.map((p) => p.skill)} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: 6 }}>
                {NY_SLOTS.map((s) => {
                  const p = worn.find((x) => x.slot === s), on = s === sel;
                  return (
                    <button key={s} type="button" className="px2" onClick={() => { setSel(s); setOpen(null); }} aria-pressed={on} aria-label={`${SLOT_JA[s]} ${p ? NY_PART[p.skill]?.part ?? p.skill : 'なし'}`} style={{ border: 0, margin: 0, padding: 2, background: on ? '#9FE6F2' : '#3D74B8', cursor: 'pointer', fontFamily: 'inherit' }}>
                      <span className="px2" style={{ height: 80, boxSizing: 'border-box', padding: '7px 0 6px', background: on ? '#0E3350' : '#071630', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                        {p ? <PartIcon skill={p.skill} slot={s} /> : <span style={{ width: 44, height: 44, boxSizing: 'border-box', border: '1px dashed #3D74B8' }} />}
                        <span style={{ fontSize: 11, lineHeight: 1, color: on ? '#9FE6F2' : '#9FC3DA', whiteSpace: 'nowrap' }}>{SLOT_JA[s]}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="px2 box" style={{ background: '#55BDCE' }}>
                <div className="px2" style={{ padding: '10px 12px 4px' }}>
                  <span style={{ fontSize: 12, color: '#9FC3DA' }}>{SLOT_JA[sel]} · 持っているパーツ</span>
                  <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column' }}>
                    {cand.length === 0 && <span style={{ padding: '12px 0', fontSize: 12, lineHeight: 1.6, color: '#C4DDEC' }}>この枠のパーツはまだありません。航海記でもらえます。</span>}
                    {cand.map((p) => (
                      <PartRow key={p.skill} skill={p.skill} slot={p.slot} open={open === p.skill} onTap={() => setOpen(open === p.skill ? null : p.skill)}
                        right={
                          <button type="button" aria-pressed={p.worn} aria-label={`${NY_PART[p.skill]?.part ?? p.skill}を${p.worn ? '外す' : '着ける'}`} onClick={() => wear(p)}
                            className="px2" style={{ flex: 'none', marginTop: 14, padding: 2, border: 0, background: p.worn ? '#9FE6F2' : '#3D74B8', cursor: 'pointer', opacity: busy ? 0.6 : 1, fontFamily: 'inherit' }}>
                            <span className="px2" style={{ height: 30, minWidth: 52, boxSizing: 'border-box', padding: '0 8px', background: p.worn ? '#0E3350' : '#071630', color: p.worn ? '#9FE6F2' : '#EAF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, whiteSpace: 'nowrap' }}>{p.worn ? '着けている' : '着ける'}{p.new ? ' · NEW' : ''}</span>
                          </button>
                        } />
                    ))}
                  </div>
                </div>
              </div>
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
