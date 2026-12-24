/**
 * 対戦の iPad 横（≥900px・ボード iP22・iP25・iP26・iP33）。ボス戦と一騎打ちで同じ部品。
 * 左 = 794×834 の舞台（nySceneFit で拡縮）・右 400px = 行動を選ぶパネル。動きと状態は NyBoss／NyDuel のまま、置き場所と大きさだけここで変える
 */
import { memo, type CSSProperties, type ReactNode } from 'react';
import { NY_ASSET } from './nyTeams';
import { NY_POS, nySceneFit } from './nyWide';

const A = NY_ASSET + 'duel/';
export const nyWideStage = (): CSSProperties => { const f = nySceneFit(window.innerWidth, window.innerHeight); return { transform: `translate(${f.x.toFixed(1)}px, ${f.y.toFixed(1)}px) scale(${f.s.toFixed(4)})` }; };
/** 長さが px の動きだけ iPad 用の名前に（tree-newyear-ipad.css）*/
export const nyWideAnim = (v: string) => v.replace(/\b(nyb-lunge|nyd-lungeMe|nyd-lungeEn|nyd-bannerIn)(?= )/, '$1W');

/** 場面の後ろの背景（舞台の外まで）。anim = 画面の揺れ・shade = 入口と結果の暗幕（対戦は上と下だけ暗くする）*/
export function WideBg({ anim, shade }: { anim?: string; shade?: string }) {
  return (
    <div aria-hidden="true" className="nyd-wide-bg" style={{ backgroundImage: `url(${A}bg_ipad.png)`, animation: anim }}>
      <div style={{ position: 'absolute', inset: 0, background: shade ?? 'linear-gradient(180deg,rgba(2,5,14,.9),rgba(2,5,14,0) 130px,rgba(2,5,14,0) calc(100% - 150px),rgba(2,5,14,.9)),rgba(4,8,22,.18)' }} />
    </div>
  );
}
/** マリンスノー 44 粒（ボード K03c・iP22 の値のまま）: [左, 大きさ, 色, 濃さ, 落ちる秒, 遅れ, 揺れる秒, 遅れ] */
const SNOW: [number, number, string, number, number, number, number, number][] = [
  [360, 2, '#BFF4FF', 0.5, 13, -6.6, 4, -3.2], [144, 2, '#BFD0F0', 0.5, 10, -4.5, 3, -1.8], [348, 2, '#BFF4FF', 0.5, 15, -11.1, 3, -2.5], [30, 3, '#DDE6FA', 0.9, 7, -6.2, 5, -2.2],
  [180, 2, '#BFD0F0', 0.7, 15, -4.4, 3, -1.4], [66, 3, '#BFD0F0', 0.9, 9, -2.3, 3, -0.2], [309, 2, '#8FA8D8', 0.5, 10, -8.5, 3, -2.5], [162, 3, '#FFFFFF', 0.9, 7, -3.3, 3, -1.7],
  [210, 3, '#BFF4FF', 0.8, 8, -0.7, 6, -4.5], [192, 3, '#DDE6FA', 0.9, 9, -0.9, 6, -1.1], [345, 2, '#BFF4FF', 0.5, 14, -2.7, 6, -3.9], [324, 3, '#BFF4FF', 0.8, 7, 0, 4, -0.7],
  [78, 2, '#BFD0F0', 0.6, 10, -9.9, 5, 0], [228, 2, '#BFD0F0', 0.5, 13, -1, 4, -0.1], [351, 2, '#8FA8D8', 0.7, 11, -10.6, 4, -3.5], [120, 3, '#BFD0F0', 0.8, 8, -7.3, 4, -3],
  [153, 2, '#8FA8D8', 0.7, 15, -14.3, 3, -1.3], [30, 3, '#BFD0F0', 0.9, 9, -8.7, 5, -2.1], [378, 2, '#BFF4FF', 0.5, 12, -6.2, 4, -0.9], [57, 2, '#BFD0F0', 0.7, 12, -2.5, 3, -0.2],
  [192, 2, '#8FA8D8', 0.6, 10, -0.5, 4, -0.4], [348, 3, '#BFD0F0', 0.8, 8, -5.3, 3, -1.4], [240, 2, '#BFF4FF', 0.5, 10, -0.2, 6, -0.4], [105, 2, '#BFF4FF', 0.6, 10, -0.8, 3, -2.7],
  [102, 2, '#BFF4FF', 0.6, 12, -4.2, 3, -2.6], [24, 2, '#BFF4FF', 0.7, 13, -7.4, 6, -2.3], [57, 3, '#DDE6FA', 0.9, 7, -0.6, 6, -4.4], [354, 2, '#BFF4FF', 0.5, 13, -6, 3, -0.9],
  [18, 3, '#DDE6FA', 0.9, 7, -6.7, 6, -1.5], [234, 3, '#BFD0F0', 0.8, 7, -4.7, 5, -3.3], [186, 2, '#8FA8D8', 0.5, 12, -4.9, 6, -4.8], [156, 2, '#BFF4FF', 0.6, 11, -4.2, 4, -0.5],
  [33, 2, '#8FA8D8', 0.5, 15, -1, 3, -1.4], [165, 3, '#FFFFFF', 0.9, 8, -3.1, 6, -1.9], [216, 2, '#BFF4FF', 0.6, 14, -0.6, 5, -1.5], [15, 2, '#8FA8D8', 0.5, 15, -2, 3, -2.3],
  [111, 3, '#DDE6FA', 0.9, 7, -6.9, 3, -1.9], [285, 2, '#BFD0F0', 0.6, 10, -6.8, 5, -0.9], [363, 3, '#BFD0F0', 0.8, 9, -6.4, 5, -3.9], [123, 2, '#BFF4FF', 0.5, 13, -11, 3, -1.2],
  [300, 2, '#BFD0F0', 0.7, 11, -5, 3, -1.1], [264, 2, '#BFD0F0', 0.5, 13, -4.2, 3, -0.6], [69, 2, '#8FA8D8', 0.6, 12, -6.4, 3, -1], [339, 3, '#BFF4FF', 0.9, 8, -4.4, 3, -0.7],
];
/** 背景と体の間に降らせる。iPad 横は同じ粒を 400px 右にもう 1 組。動きを減らす設定では出さない（呼ぶ側）*/
export const NySnow = memo(function NySnow({ wide }: { wide?: boolean }) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      {(wide ? [0, 400] : [0]).flatMap((dx) => SNOW.map(([x, s, c, o, fd, fl, sd, sl], i) => (
        <div key={`${dx}-${i}`} style={{ position: 'absolute', top: -9, left: x + dx, animation: `nyd-snow ${fd}s steps(293,end) ${fl}s infinite` }}>
          <div style={{ width: s, height: s, background: c, opacity: o, animation: `nyd-sway ${sd}s steps(2,end) ${sl}s infinite` }} />
        </div>
      )))}
    </div>
  );
});
/** 体: 0×0 の入れ物に scale（中の絵と動きはスマホのまま）*/
export const wideBody = (who: 'boss' | 'foe' | 'me'): CSSProperties => { const p = NY_POS[who]; return { left: p.left, top: p.top, transform: `scale(${p.scale.toFixed(5)})` }; };

const Gauge = ({ frac, col, w, aria }: { frac: number; col: string; w: number; aria?: string }) => {
  const tf = `scaleX(${Math.max(0, Math.min(1, frac)).toFixed(4)})`, bar = { position: 'absolute', inset: 0, transformOrigin: 'left', transform: tf } as const;
  return (
    <div {...(aria ? { role: 'img', 'aria-label': aria } : { 'aria-hidden': true })} style={{ position: 'relative', width: w, height: 10, borderRadius: 5, background: 'rgba(232,238,255,.16)', overflow: 'hidden' }}>
      <div style={{ ...bar, background: '#FFF3C4', transition: 'transform .5s ease-out .35s' }} />
      <div style={{ ...bar, background: col, transition: 'transform .15s steps(2,end)' }} />
    </div>
  );
};
/** 上: 名前・時間と ROUND・ゲージ・（一騎打ちは札）*/
export function WideTop({ name, right, frac, col, val, aria, below }: { name: ReactNode; right: ReactNode; frac: number; col: string; val: number; aria: string; below?: ReactNode }) {
  return (
    <div className="nyw-top" style={{ position: 'absolute', left: 28, right: 28, top: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ height: 34, display: 'flex', alignItems: 'center', gap: 10 }}>{name}<span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>{right}</span></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Gauge frac={frac} col={col} w={650} aria={aria} /><span className="rj" aria-hidden="true" style={{ marginLeft: 'auto', fontSize: 32, fontWeight: 700, lineHeight: 1, color: '#FFFFFF' }}>{val}</span></div>
      {below && <div style={{ height: 28, display: 'flex', alignItems: 'center', gap: 8 }}>{below}</div>}
    </div>
  );
}
/** 左下: 自分の HP */
export function WideHp({ pill, hp, max, aria }: { pill?: ReactNode; hp: number; max: number; aria: string }) {
  return (
    <div className="nyw-top" style={{ position: 'absolute', ...NY_POS.hp, display: 'flex', flexDirection: 'column', gap: 9 }}>
      <div style={{ display: 'flex', alignItems: pill ? 'center' : 'baseline', gap: 10 }}>
        <span style={{ fontSize: 17, lineHeight: 1, letterSpacing: '.1em', color: '#E8EEFF' }}>あなた</span>{pill}
        <span className="rj" role="img" aria-label={aria} style={{ marginLeft: 'auto', fontSize: 34, fontWeight: 700, lineHeight: 0.9, color: '#FFFFFF' }}>{hp}<span style={{ fontSize: 19, color: '#A9B6DC' }}>/{max}</span></span>
      </div>
      <Gauge frac={hp / max} col={hp > max / 2 ? '#3DDC97' : hp > max / 5 ? '#FFD86B' : '#FF5068'} w={330} />
    </div>
  );
}

/** 行動の枠（絵 156 角）。coins = いまの 20px のコイン n 枚（1.5 倍で出す・5 枚からは 176 に入らないので等倍）*/
export function WideSlot({ no, num, live, numAnim, coins, n, icon, frame, label, aria, sel, disabled, onTap }: {
  no: number; num: ReactNode; live: boolean; numAnim?: string; coins: ReactNode; n: number; icon: string; frame: string; label: string; aria: string; sel: boolean; disabled?: boolean; onTap: () => void;
}) {
  const ink = no === 1 ? '#FFD86B' : '#A9B6DC', k = n > 4 ? 1 : 1.5;
  return (
    <div style={{ position: 'absolute', ...NY_POS.slots[no - 1], width: 176, height: 252 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 176, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
        {num != null && <span className="rj" style={{ fontSize: 44, fontWeight: 700, lineHeight: '40px', color: live ? '#FFF3C4' : '#8A9AC8', textShadow: live ? '0 0 14px rgba(255,216,107,.6)' : 'none', display: 'inline-block', animation: numAnim }}>{num}</span>}
        <div style={{ flex: 'none', width: (n * 23 - 3) * k, height: 20 * k }}><div style={{ display: 'flex', gap: 3, width: n * 23 - 3, transform: `scale(${k})`, transformOrigin: '0 0' }}>{coins}</div></div>
      </div>
      <button type="button" onClick={onTap} disabled={disabled} aria-label={aria} aria-pressed={sel} style={{ position: 'absolute', left: 10, top: 48, width: 156, height: 156, padding: 0, border: 0, margin: 0, background: 'transparent', cursor: disabled ? 'default' : 'pointer' }}>
        <img className="nyd-pix" src={icon} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 156, height: 156 }} />
        <img className="nyd-pix" src={A + frame + '.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 156, height: 156 }} />
      </button>
      <div aria-hidden="true" style={{ position: 'absolute', left: 8, top: 214, width: 160, height: 36, background: ink, clipPath: 'polygon(14px 0,100% 0,146px 100%,0 100%)' }} />
      <span aria-hidden="true" style={{ position: 'absolute', left: 9, top: 215, width: 158, height: 34, background: '#0A0A0C', clipPath: 'polygon(14px 0,100% 0,144px 100%,0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, fontSize: 17, lineHeight: 1, whiteSpace: 'nowrap', color: '#E8EEFF' }}><span className="rj" style={{ fontSize: 21, fontWeight: 700, color: ink }}>{no}</span>{label}</span>
    </div>
  );
}

export interface WMove { k: string; name: string; icon: string; coins: number[]; eff: string }
/** スキルの一覧（選んだものだけ説明を開く）。3 回目の行動（iP25）でも使う */
export function WideMoves({ moves, cur, disabled, onPick }: { moves: WMove[]; cur: string; disabled?: boolean; onPick: (k: string) => void }) {
  return (
    <>
      {moves.map((m) => {
        const on = m.k === cur;
        return (
          <button key={m.k} type="button" aria-pressed={on} disabled={disabled} onClick={() => onPick(m.k)} style={{ flex: 'none', boxSizing: 'border-box', display: 'flex', alignItems: on ? 'flex-start' : 'center', gap: 14, minHeight: 72, padding: '9px 14px 9px 12px', margin: 0, border: `1.5px solid ${on ? '#E6B65C' : '#1C2C58'}`, background: on ? '#0C1B3A' : '#050B1C', color: '#E8EEFF', textAlign: 'left', cursor: disabled ? 'default' : 'pointer' }}>
            <img className="nyd-pix" src={m.icon} alt="" style={{ width: 52, height: 52, flex: 'none' }} />
            <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 17, lineHeight: 1.1 }}>{m.name}</span>
              {m.coins.length > 0 && (
                <span role="img" aria-label={`コイン ${m.coins.length} 枚・威力 ${m.coins.join('・')}`} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {m.coins.map((p, i) => <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ display: 'block', width: 20, height: 20, overflow: 'hidden' }}><img className="nyd-pix" src={A + 'coin.png'} alt="" style={{ maxWidth: 'none', width: 140, height: 20 }} /></span><span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 11, color: '#FFF3C4' }}>{p}</span></span>)}
                </span>
              )}
              {on && m.eff && <span style={{ fontSize: 13, lineHeight: 1.6, color: '#C8D2F0' }}>{m.eff}</span>}
            </span>
          </button>
        );
      })}
    </>
  );
}

/** 右のパネル: 枠のタブ・スキルの一覧・早送り／撤退・ENGAGE（1.5 倍）*/
export function WidePick({ tabs, sel, onTab, moves, cur, onPick, can, err, fast, onFast, quit, eng }: {
  tabs: string[]; sel: number; onTab: (no: number) => void; moves: WMove[]; cur: string; onPick: (k: string) => void; can: boolean; err: string | null;
  fast: boolean; onFast: () => void; quit: { t: string; on: boolean; tap: () => void }; eng: ReactNode;
}) {
  const pill: CSSProperties = { height: 48, padding: '0 22px', border: '1px solid rgba(232,238,255,.35)', borderRadius: 24, margin: 0, fontSize: 15, cursor: 'pointer' };
  return (
    <div className="nyw-dock">
      <div role="tablist" aria-label="行動の枠" style={{ opacity: can ? 1 : 0.38, flex: 'none', height: 76, display: 'grid', gridTemplateColumns: `repeat(${tabs.length},minmax(0,1fr))`, borderBottom: '1px solid #1C2C58' }}>
        {tabs.map((t, i) => {
          const on = sel === i + 1;
          return <button key={i} type="button" role="tab" aria-selected={on} disabled={!can} onClick={() => onTab(i + 1)} style={{ border: 0, borderBottom: `3px solid ${on ? '#E6B65C' : 'transparent'}`, margin: 0, padding: 0, background: on ? '#0C1B3A' : 'transparent', color: on ? '#E8EEFF' : '#A9B6DC', fontSize: 17, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}><span className="rj" style={{ fontSize: 24, fontWeight: 700, color: i ? '#A9B6DC' : '#FFD86B' }}>{i + 1}</span>{t}</button>;
        })}
      </div>
      <div key={sel} role="tabpanel" aria-label={`枠 ${sel} の行動`} style={{ opacity: can ? 1 : 0.38, flex: 1, minHeight: 0, overflowY: 'auto', WebkitOverflowScrolling: 'touch', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <WideMoves moves={moves} cur={cur} disabled={!can} onPick={onPick} />
      </div>
      {err && <div style={{ flex: 'none', padding: '0 20px 12px' }}><span className="ny-msg">{err}</span></div>}
      <div style={{ flex: 'none', height: 'calc(188px + env(safe-area-inset-bottom, 0px))', boxSizing: 'border-box', borderTop: '1px solid #1C2C58', padding: '0 24px env(safe-area-inset-bottom, 0px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button type="button" onClick={onFast} aria-pressed={fast} style={{ ...pill, background: fast ? '#FFD86B' : 'rgba(2,5,14,.6)', color: fast ? '#2A1A00' : '#C8D2F0' }}>早送り</button>
          <button type="button" onClick={quit.tap} disabled={!quit.on} style={{ ...pill, background: 'rgba(2,5,14,.6)', color: '#C8D2F0', opacity: quit.on ? 1 : 0.35 }}>{quit.t}</button>
        </div>
        <div style={{ width: 150, height: 150, opacity: can ? 1 : 0.3 }}><div style={{ position: 'relative', width: 100, height: 100, transform: 'scale(1.5)', transformOrigin: '0 0' }}>{eng}</div></div>
      </div>
    </div>
  );
}
