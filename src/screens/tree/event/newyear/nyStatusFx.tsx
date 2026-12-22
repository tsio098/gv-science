/**
 * 状態（バフ・デバフ）が付いた瞬間の札と、タップで出す説明の札（ボス戦・一騎打ち・模擬戦で共通）。
 * 札の動きは試作 14c の status(): 札が体の上に出る（デバフ ▼ 上から・バフ ▲ 下から .42 秒）→ 620ms 後にチップへ飛ぶ（240ms・4 コマ）→ チップが跳ねる（.3 秒）。
 * 札と同時に、体がその色に 2 回光る（tint・.28 秒）。
 * 同じ側に札がいくつも出るときは下へずらす（重なって隠れない）。早送り中も出す（12-21 夜 先生「出ない時がある」）。
 */
import type { ReactNode } from 'react';
import { NY_BONUS, NY_PART } from './nyPartText';
import { NY_DUEL_PASSIVE, NY_DUEL_TOKKO } from './nyDuelText';

export interface NyStTag { id: number; up: boolean; name: string; add: string; c: string; x: number; y: number; /** 行き先（舞台の座標）*/ to: [number, number] | null; /** その場の知らせ（試作の note）: 小さめ・チップへ飛ばず 1 秒で消える */ note?: boolean; out?: boolean }

/** 札を出す。target = チップの data-st（無ければ row = チップの列の data-strow）。land = チップへ着いたとき */
export function nyStatusTag(o: {
  stage: HTMLElement | null; get: () => NyStTag[]; set: (l: NyStTag[]) => void; later: (ms: number, f: () => void) => void;
  tag: Omit<NyStTag, 'to'>; target: string; row: string; land: () => void; /** 体がその色に光る（試作の tint）*/ tint?: (c: string) => void;
}) {
  o.tint?.(o.tag.c);
  let y = o.tag.y;
  for (let i = 0; i < 4 && o.get().some((t) => t.x === o.tag.x && t.y === y); i++) y += 50;   // 出ている札と同じ場所なら下へ
  const tag = { ...o.tag, y };
  o.set([...o.get(), { ...tag, to: null }]);
  o.later(620, () => {
    const st = o.stage, el = st?.querySelector<HTMLElement>(`[data-st="${o.target}"]`) ?? st?.querySelector<HTMLElement>(`[data-strow="${o.row}"]`);
    let to: [number, number] = [tag.x, tag.y];
    if (st && el) {
      const s = st.getBoundingClientRect(), e = el.getBoundingClientRect(), k = s.width / st.offsetWidth || 1;
      to = [Math.round((e.left + e.width / 2 - s.left) / k), Math.round((e.top + e.height / 2 - s.top) / k)];
    }
    o.set(o.get().map((t) => (t.id === tag.id ? { ...t, to } : t)));
    o.later(250, () => { o.set(o.get().filter((t) => t.id !== tag.id)); o.land(); });
  });
}
/** その場の知らせ（試作 14c の note()）: ボスの上 / 自分の上に出て 1 秒で消える。例 ▼ スキップ・▼ 強力なスキル。basd = 自分の側に ▼ */
export function nyNote(o: { get: () => NyStTag[]; set: (l: NyStTag[]) => void; later: (ms: number, f: () => void) => void; id: number; side: 'boss' | 'bas' | 'basd'; text: string; c: string }) {
  let y = o.side === 'boss' ? 214 : 440;
  for (let i = 0; i < 3 && o.get().some((t) => t.note && !t.out && t.y === y); i++) y += 42;   // 続けて出た知らせは下へずらす
  o.set([...o.get(), { id: o.id, up: o.side === 'bas', name: o.text, add: '', c: o.c, x: 195, y, to: null, note: true }]);
  o.later(1000, () => { o.set(o.get().map((t) => (t.id === o.id ? { ...t, out: true } : t))); o.later(260, () => o.set(o.get().filter((t) => t.id !== o.id))); });
}
/** at = 出す位置の写し（iPad 横）*/
export function NyStTags({ tags, at = (t) => t }: { tags: NyStTag[]; at?: (t: NyStTag) => { x: number; y: number } }) {
  return (
    <>
      {tags.map((t) => { const p = at(t); return (
        <div key={t.id} aria-hidden="true" className={t.note ? 'nyst-tag nyst-note' : 'nyst-tag'} style={{ left: p.x, top: p.y, ['--c' as string]: t.c, ...(t.out ? { animation: 'nyst-fade .24s steps(3,end) forwards' } : t.to ? { animation: 'none', transform: `translate(calc(-50% + ${t.to[0] - p.x}px), calc(-50% + ${t.to[1] - p.y}px)) scale(.45)` } : { animation: `${t.up ? 'nyst-tagUp' : 'nyst-tagDown'} .42s steps(3,end) forwards` }) }}>
          <b>{t.up ? '▲' : '▼'}</b><span>{t.name}</span>{t.add && <i>{t.add}</i>}
        </div>
      ); })}
    </>
  );
}

/* ── 形質（守・避・攻）: 1 つずつ別のチップに数を入れて出す（12-21 夜 先生）。名前・色・絵は試作 14c の trait_atk／trait_eva（守 は試作に無い＝字だけ）。型のチップは別に出る ── */
type TrSt = { kata?: unknown; tr?: unknown } | undefined;
const NY_TRAIT: Record<string, { c: string; ib?: number }> = { 守: { c: '#C9D6EA' }, 避: { c: '#7FD4FF', ib: 7 }, 攻: { c: '#FF5A4A', ib: 6 } };
export interface NyTrait { t: string; name: string; n: number; c: string; ib?: number; /** その型になっている */ on: boolean }
/** 形質の数は Proxy の st.tr（古い Proxy には無い → チップなし・型のチップだけ）*/
export const nyTraits = (st: TrSt): NyTrait[] => {
  const tr = st?.tr as Record<string, number> | undefined, kata = Array.isArray(st?.kata) ? (st.kata as string[]) : [];
  return Object.keys(NY_TRAIT).map((t) => ({ t, name: '形質 ' + t, n: tr?.[t] ?? 0, ...NY_TRAIT[t], on: kata.includes(t) })).filter((x) => x.n > 0);
};
/** 増えた形質（札用）。fresh = チップがまだ無い */
export const nyTraitAdds = (a: TrSt, b: TrSt) => nyTraits(b).flatMap((x) => {
  const p = nyTraits(a).find((y) => y.t === x.t), d = x.n - (p?.n ?? 0);
  return d > 0 ? [{ ...x, add: '+' + d, fresh: !p }] : [];
});
/** 形質のチップを押したときの札。desc = 型の説明（ボス戦 NY_STATE・一騎打ち NY_DUEL_STATE）*/
export const nyTraitTip = (x: NyTrait, desc: Record<string, string>) => {
  const kata = x.t + '型', d = desc[kata] ?? '';
  return { name: `${x.name} ${x.n}`, eff: (x.on ? `いま${kata}です。` : x.n >= 2 ? `いまは別の型です。${x.t} がもう 1 つ増えると${kata}になります。` : `${x.t} があと ${2 - x.n} つ増えると${kata}になります。`) + `${kata}: ${d}` };
};

/** タップで出す説明の札（板 K03c・I04 の tip と同じ枠）。list があれば名前と説明を並べる（パッシブスキルの一覧）*/
export interface NyTip { top: number; /** iPad 横（NyTipCard の wide）の位置。bottom があれば下から */ wide?: { left: number; top?: number; bottom?: number }; ink: string; name: string; eff: string; list?: { name: string; desc: string; sub?: string }[] }
export function NyTipCard({ tip, onClose, wide = false }: { tip: NyTip; onClose: () => void; wide?: boolean }): ReactNode {
  const pos = wide ? { ...(tip.wide ?? { left: 28, top: 128 }), width: tip.list ? 480 : 360, maxHeight: tip.list ? 500 : 340, padding: tip.list ? '18px 20px' : '14px 16px', gap: tip.list ? 12 : 7 } : { left: 20, top: tip.top, width: tip.list ? 350 : undefined, maxWidth: 350, maxHeight: 340, padding: '8px 12px', gap: 4 };
  const z = wide ? { h: tip.list ? 17 : 16, n: 16, d: 14 } : { h: 13, n: 13, d: 12 };
  return (
    <button type="button" onClick={(e) => { e.stopPropagation(); onClose(); }} aria-live="polite" style={{ position: 'absolute', ...pos, overflowY: 'auto', boxSizing: 'border-box', border: `1px solid ${tip.ink}`, background: '#0A1328', color: '#E8EEFF', textAlign: 'left', display: 'flex', flexDirection: 'column', cursor: 'pointer', zIndex: 3 }}>
      <span style={{ fontSize: z.h, lineHeight: 1.2, color: tip.ink }}>{tip.name}</span>
      {tip.eff && <span style={{ fontSize: z.d, lineHeight: 1.5, color: '#C8D2F0' }}>{tip.eff}</span>}
      {tip.list?.map((x) => (
        <span key={x.name} style={{ display: 'flex', flexDirection: 'column', gap: 2, borderTop: '1px solid #1C2C58', paddingTop: 6, marginTop: 2 }}>
          <span style={{ fontSize: z.n, lineHeight: 1.2 }}>{x.name}</span>
          <span style={{ fontSize: z.d, lineHeight: 1.5, color: '#C8D2F0' }}>{x.desc}</span>
          {x.sub && <span style={{ fontSize: z.d, lineHeight: 1.5, color: '#FFD86B' }}>{x.sub}</span>}
        </span>
      ))}
    </button>
  );
}

/** 着けているパーツ（スキル名の並び）→ パッシブスキルとシリーズのボーナスの一覧。duel = 一騎打ちの特攻の一文も出す（パーツの画面と同じ）*/
export function nyPassives(skills: string[], duel = false): { name: string; desc: string; sub?: string }[] {
  const out: { name: string; desc: string; sub?: string }[] = [];
  const n: Record<string, number> = {};
  for (const k of skills) {
    const t = NY_PART[k];
    if (!t) continue;
    if (t.series) n[t.series] = (n[t.series] ?? 0) + 1;
    if (!t.sk) out.push({ name: `${k}（${t.part}）`, desc: (duel && NY_DUEL_PASSIVE[k]) || t.desc, sub: duel ? NY_DUEL_TOKKO[k] : undefined });
  }
  for (const b of NY_BONUS) {
    const c = n[b.series] ?? 0, m = /^(.+)（.+ 3 つ以上）$/.exec(b.name);
    if ((c >= 3 && b.name.endsWith('（3 つ）')) || (c >= 5 && b.name.endsWith('（5 つ）')) || (m && c >= 3 && skills.includes(m[1]))) out.push({ name: `${b.series} ${b.name}`, desc: (duel && NY_DUEL_PASSIVE[b.name]) || b.desc });
  }
  return out;
}
