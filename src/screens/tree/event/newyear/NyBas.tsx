/**
 * お正月のバスピス（M07 付け替え・一騎打ち／模擬戦・ボス戦で同じもの）: 体 bas_sheet ＋ 着けたパーツの層（nyWear.ts）
 * ＋ シリーズが 5 つそろえば姿のエフェクト（nySugataFx.ts）を体の後ろと前のキャンバスに（12-21 先生）
 * 親は 1 コマの大きさ（76×56 の s 倍）の箱。帯（strip）の動きは呼ぶ側の animation のまま。エフェクトはいま出ているコマを帯の transform から読んで合わせる
 * hopKey = M07 で付け替えたときにその場で跳ねる（0 でなければ跳ねる・値が変わるたびに最初から・跳ねている間はエフェクトを出さない＝ボード M07）
 */
import { useEffect, useRef } from 'react';
import { NY_ASSET } from './nyTeams';
import { NY_PART } from './nyPartText';
import { NY_WEAR } from './nyWear';
import { drawSugata, hasSugata, SUGATA_FISH, SUGATA_H, SUGATA_LOOP, SUGATA_W } from './nySugataFx';

/** 5 つそろったシリーズ（エフェクトのあるものだけ）。five = Proxy の判定（相手はアイテム枠が来ないので、絵に出るパーツのいちばん多いシリーズ）*/
export function sugataOf(skills: string[], five?: boolean) {
  const n = new Map<string, number>();
  for (const k of new Set(skills)) { const s = NY_PART[k]?.series; if (s) n.set(s, (n.get(s) ?? 0) + 1); }
  const top = [...n].sort((a, b) => b[1] - a[1])[0];
  const ok = five === undefined ? !!top && top[1] >= 5 : five && !!top;
  return ok && hasSugata(top[0]) ? top[0] : null;
}
const wearKeys = (skills: string[]) => [...new Set(skills)].map((k) => NY_WEAR[k]).filter(Boolean).sort((a, b) => a[1] - b[1]).map((x) => x[0]);

function SugataFx({ series, keys, s, strip, back, front }: { series: string; keys: string[]; s: number; strip: React.RefObject<HTMLDivElement>; back: React.RefObject<HTMLCanvasElement>; front: React.RefObject<HTMLCanvasElement> }) {
  const key = keys.join(',');
  useEffect(() => {
    const bc = back.current?.getContext('2d'), fc = front.current?.getContext('2d');
    if (!bc || !fc) return;
    let dead = false, raf = 0;
    const load = (src: string) => new Promise<HTMLImageElement>((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ng; i.src = src; });
    const clear = () => { bc.clearRect(0, 0, SUGATA_W, SUGATA_H); fc.clearRect(0, 0, SUGATA_W, SUGATA_H); };
    Promise.all([load(NY_ASSET + 'duel/bas_sheet.png'), ...key.split(',').filter(Boolean).map((k) => load(NY_ASSET + 'parts/wear/' + k + '.png'))]).then(([sheet, ...lays]) => {
      if (dead) return;
      const work = document.createElement('canvas');
      work.width = SUGATA_W; work.height = SUGATA_H;
      const wg = work.getContext('2d', { willReadFrequently: true });
      if (!wg) return;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let last = -1;
      const tick = (t: number) => {
        if (dead) return;
        // いま出ている魚のコマ = 帯の translateX ÷ 1 コマの幅（攻撃・被弾のポーズでもずれない）
        const el = strip.current, m = el ? /matrix\(([^)]+)\)/.exec(getComputedStyle(el).transform) : null;
        const f9 = Math.min(8, Math.max(0, Math.round(-(m ? Number(m[1].split(',')[4]) : 0) / (76 * s)) || 0));
        const fk = still ? 0 : Math.floor(t / 80) % SUGATA_LOOP, k = fk * 9 + f9;   // エフェクトは 80ms（ボード M07 の fx48 3.84s）
        if (k !== last) {
          last = k;
          try { drawSugata(bc, fc, wg, sheet, lays, series, f9, fk); } catch { clear(); return; }   // 描けなければエフェクトなし（体とパーツは img のまま）
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }).catch(() => !dead && clear());
    return () => { dead = true; cancelAnimationFrame(raf); };
  }, [series, key, s, strip, back, front]);
  return null;
}

export function NyBas({ skills, five, s = 3, alt, stripAnim, imgAnim, hopKey = 0, tint }: { skills: string[]; five?: boolean; s?: number; alt: string; stripAnim?: string; imgAnim?: string; hopKey?: number; /** 状態が付いたとき体がこの色に光る（[色, 動き]）*/ tint?: [string, string | undefined] }) {
  const strip = useRef<HTMLDivElement>(null), back = useRef<HTMLCanvasElement>(null), front = useRef<HTMLCanvasElement>(null);
  const keys = wearKeys(skills), series = hopKey ? null : sugataOf(skills, five), W = 76 * s, H = 56 * s;
  const cv = (r: React.RefObject<HTMLCanvasElement>) => <canvas ref={r} width={SUGATA_W} height={SUGATA_H} className="nyd-pix" aria-hidden="true" style={{ position: 'absolute', left: -SUGATA_FISH[0] * s, top: -SUGATA_FISH[1] * s, width: SUGATA_W * s, height: SUGATA_H * s, pointerEvents: 'none' }} />;
  const img = (src: string, a: string) => <img key={src} className="nyd-pix" src={src} alt={a} style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: W * 9, height: H, animation: imgAnim }} />;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {series && cv(back)}
      <div key={hopKey} style={{ position: 'absolute', inset: 0, overflow: 'hidden', animation: hopKey ? 'nyp-hopY 1.32s step-end 1 forwards' : undefined }}>
        <div ref={strip} style={{ position: 'absolute', left: 0, top: 0, width: W * 9, height: H, animation: hopKey ? 'nyp-hopX 1.32s step-end 1 forwards' : stripAnim }}>
          {img(NY_ASSET + 'duel/bas_sheet.png', series ? `${alt}（${series}の姿）` : alt)}
          {keys.map((k) => img(NY_ASSET + 'parts/wear/' + k + '.png', ''))}
          {tint?.[1] && <div aria-hidden="true" className="nyst-tint" style={{ width: W * 9, height: H, background: tint[0], WebkitMaskImage: `url(${NY_ASSET}duel/bas_sheet.png)`, maskImage: `url(${NY_ASSET}duel/bas_sheet.png)`, animation: tint[1] }} />}
        </div>
      </div>
      {series && cv(front)}
      {series && <SugataFx series={series} keys={keys} s={s} strip={strip} back={back} front={front} />}
    </div>
  );
}
