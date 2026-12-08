/**
 * 塾のツリーの場面（ボード E01・E01b・E12）。場面は 1 ドット 6px（1074×1704）で描き、ふだんは 0.5 倍で画面いっぱい・虫めがねで 1 倍。
 * 灯り（オーナメント・金・はじめての灯り・色違い）・小さな光・400 個を超えた光の泡・光の糸・鐘 5 つ・頂上の星・根元の箱・最後の扉。
 * 重なり（E12）: 場面 → 光の糸 → 小さな光 → オーナメント。灯りは置いたまま（止まっても見える）。
 * 動き（tree-xmas-scene.css）: 星が灯る（A04-3）・箱が開く（A04-2）・鐘（A03）・小さな光が浮かぶ／光の糸がつながる（A06-2/3）・光らせたとき 3 回ふくらむ（A07）。
 *   1 回だけの動き（fx）は XmasScreen が決める。星の光の筋は星が灯った後ずっとゆっくり回る（30 秒で 1 回転）
 */
import { memo, useEffect, useState, type ReactNode } from 'react';
import { GARLAND_D, SCENE_H, SCENE_W } from './sceneData';
import { XmasDoorArt } from './XmasPuzzles';
import { BOX_RECT, DOOR_RECT, FIRST_C, FirstShape, PxBell, RareShape, XMAS_ASSET, XmasKeyholes, XMAS_GOLD, bellXY, bubbleXY, decodeColors, decodeThreads, type XmasThreadEnd, decodeXmasTree, slotXY, smallXY, xmasColor } from './XmasParts';
import { xmasSfx } from './xmasSfx';
import * as SEQ from './xmasSeqData';
import '../../../../styles/tree-xmas-scene.css';

const W_EDGE = 'drop-shadow(1px 0 0 #FFFFFF) drop-shadow(-1px 0 0 #FFFFFF) drop-shadow(0 1px 0 #FFFFFF) drop-shadow(0 -1px 0 #FFFFFF)';

/** ツリーを開いたとき 1 回の動き（A04-3 星・A04-2 箱・A06-3 光の糸〈from 番目から新しい〉・A06-2 小さな光〈i 番目〉）*/
export type XmasSceneFx = { k: 'star' } | { k: 'box' } | { k: 'thread'; from: number } | { k: 'small'; i: number };

const key = (i: number) => {
  const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return v - Math.floor(v);
};
// A04-3: 星（場面の 506, 408 に 74×78）・金の粒 10・泡 8（ボードの切り出し OX 326, OY 368 を場面に戻した値）
const STAR_FALL = Array.from({ length: 10 }, (_, i) => [506 + Math.floor(key(i + 10) * 60), 468, 2.5 + key(i + 30) * 0.8] as const);
const STAR_BUB = Array.from({ length: 8 }, (_, i) => [346 + Math.floor(key(i + 60) * 320), 668 + Math.floor(key(i + 80) * 120), i % 3 ? 4 : 7, 2.5 + key(i + 100) * 1.2] as const);
// A04-2: 箱の光の泡 10（ボードの枠の中の座標）
const BOX_BUB = Array.from({ length: 10 }, (_, i) => [110 + Math.floor(key(i + 200) * 200), 220 + Math.floor(key(i + 220) * 60), i % 3 ? 5 : 8, 1.25 + key(i + 240) * 1.2] as const);
// A03 2 PEAL: 光の泡 16（ボードの枠 left −376・top −690 を場面に戻した値）
const PEAL_BUB = Array.from({ length: 16 }, (_, i) => [390 + Math.floor(key(i + 40) * 360), 1110 + Math.floor(key(i + 70) * 200), i % 3 ? 5 : 8, 3.5 + key(i + 120) * 1.4] as const);
/** A04-3 の脈打ち: 下から上へ（遅れ (H − y) / H × 1.2 秒・場面の座標）*/
const waveDelay = (y: number) => `${(((SCENE_H - y) / SCENE_H) * 1.2).toFixed(2)}s`;
const sec = (s: number) => `${s.toFixed(2)}s`;

interface Props {
  tree: string;
  smalls: string;
  threads: string;
  /** 24 時間以内の糸の本数（末尾から）。これより古い糸は光らせたときだけ見せる（12-06 先生）*/
  threadsNew?: number;
  full: number;
  star: boolean;
  /** 自分の灯りの通し番号・自分の色（「自分の分を光らせる」）*/
  mine: number[];
  /** 自分の小さな光の番号（無い・足りないときは色で見る＝12-05 より前の分）*/
  mineSmalls?: number[];
  mySmalls?: number;
  myColor: number | null;
  glow: boolean;
  /** 仲間の色を光らせる（P03）: この系統（色 ÷ 10）の灯りを自分の分の代わりに */
  group?: number | null;
  /** 鐘: 押せる・押した鐘（本人の画面だけ 1 分かすかに光る）・鳴った後の文字（G L O R Y）*/
  onBell?: (i: number) => void;
  pressed?: Set<number>;
  bellLetters?: string | null;
  /** 鐘ごとに押した回数（変わるたびに 1.6 秒揺れる・A03 1 TAP）*/
  taps?: number[];
  /** 5 人そろって自分が鳴らした（A03 2 PEAL・約 8 秒）*/
  peal?: boolean;
  onBox?: () => void;
  boxOpen?: boolean;
  /** 開いた錠前の鍵穴（科目ごとの '1'/'0'・XMAS_SUBJECTS の順）*/
  keyholes?: string;
  boxHint?: string | null;
  doorVisible?: boolean;
  doorOpened?: boolean;
  onDoor?: () => void;
  fx?: XmasSceneFx | null;
  /** 場面の上に重ねるもの（演出など）*/
  children?: ReactNode;
  /** 場面の画像のすぐ上・糸や灯りより下に重ねるもの（塔の後ろを泳ぐ生き物＝E14）*/
  under?: ReactNode;
  /** A02 で飾っている最中の灯り（演出が掛け終わるまで描かない）*/
  hideSeq?: number | null;
}

function XmasSceneBody({ tree, smalls, threads, threadsNew, full, star, mine, mineSmalls = [], mySmalls = 0, myColor, glow, group = null, onBell, pressed, bellLetters, taps, peal, onBox, boxOpen, keyholes = '', boxHint, doorVisible, doorOpened, onDoor, fx = null, children, under, hideSeq = null }: Props) {
  // A07: 光らせたとき（自分の分・仲間の色）光る灯りが 3 回ふくらむ・和音（ボタンはパネルと謎の画面にあるので場面で見て鳴らす）
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    if (!glow) {
      setPulse(false);
      return;
    }
    xmasSfx(SEQ.matesGlow, 0);
    setPulse(true);
    const id = window.setTimeout(() => setPulse(false), 2200);
    return () => window.clearTimeout(id);
  }, [glow, group]);

  const lights = decodeXmasTree(tree, full);
  const mineSet = new Set(mine);
  const isMe = (seq: number, color: number) => (group != null ? Math.floor(color / 10) === group : mineSet.has(seq));
  // 色は 3〜4 人で同じなので番号で。番号の無い前の分（12-05 より前）が残っていれば色でも
  const smallSet = new Set(mineSmalls);
  // 番号の無い分は番号の付いた最初の光より前にしかない（smalls は足した順）→ 色で当てるのはそこまで
  const oldBefore = mySmalls > mineSmalls.length ? (mineSmalls.length ? Math.min(...mineSmalls) : Infinity) : 0;
  const smallMe = (c: number, i: number) => (group != null ? Math.floor(c / 10) === group : smallSet.has(i) || (i < oldBefore && myColor != null && c === myColor));
  const smallCols = decodeColors(smalls);
  const starFx = fx?.k === 'star';
  /** 1 回の動きの class（星の脈打ち ＞ 光らせたときのふくらみ・薄くなる）*/
  const fxCls = (me: boolean) => (starFx ? ' xsc-wave' : pulse ? (me ? ' xsc-pulse' : ' xsc-dim') : '');

  // 光の糸（E12）: 端 = その人の最初の灯り（seq）か小さな光（番号）の真ん中。前の形（色）は色ごとの最初の灯り
  const centerOf = new Map<number, [number, number]>();
  const seqAt = new Map<number, { p: [number, number]; color: number }>();
  let bubbleN = 0;
  for (const l of lights) {
    const b = l.slot == null ? bubbleXY(bubbleN++) : null;
    const p = b ?? slotXY(l.slot!);
    const c: [number, number] = b ? [p[0] + 3, p[1] + 3] : [p[0] + 4, p[1] + 6];
    seqAt.set(l.seq, { p: c, color: l.color });
    if (!centerOf.has(l.color)) centerOf.set(l.color, c);
  }
  smallCols.forEach((c, i) => {
    if (centerOf.has(c)) return;
    const [x, y] = smallXY(i);
    centerOf.set(c, [x + 6, y + 6]);
  });
  const endAt = (e: XmasThreadEnd): { p: [number, number]; color: number; me: boolean } | null => {
    if ('seq' in e) {
      const s = seqAt.get(e.seq);
      return s ? { ...s, me: mineSet.has(e.seq) } : null;
    }
    if ('small' in e) {
      const c = smallCols[e.small];
      if (c == null) return null;
      const [x, y] = smallXY(e.small);
      return { p: [x + 6, y + 6], color: c, me: smallSet.has(e.small) };
    }
    const p = centerOf.get(e.color);
    return p ? { p, color: e.color, me: myColor != null && e.color === myColor } : null;
  };
  const allThreads = decodeThreads(threads);
  const hiddenBefore = glow || threadsNew == null ? 0 : allThreads.length - threadsNew;
  const lines = allThreads.flatMap(([ea, eb], i) => {
    if (i < hiddenBefore && !(fx?.k === 'thread' && i >= fx.from)) return [];
    const A = endAt(ea);
    const B = endAt(eb);
    if (!A || !B) return [];
    const p = A.p;
    const q = B.p;
    const mx = Math.round((p[0] + q[0]) / 2 / 6) * 6 - 3;
    const my = Math.round((p[1] + q[1]) / 2 / 6) * 6 - 3;
    return [{ i, p, len: Math.hypot(q[0] - p[0], q[1] - p[1]), ang: (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI, mx, my, me: group != null ? Math.floor(A.color / 10) === group || Math.floor(B.color / 10) === group : A.me || B.me, isNew: fx?.k === 'thread' && i >= fx.from }];
  });

  bubbleN = 0;
  return (
    <>
      <img className="xm-bg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      {under}
      <svg aria-hidden="true" width={SCENE_W} height={SCENE_H} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d={GARLAND_D} fill="none" stroke="#040B1A" strokeWidth={2} strokeOpacity={0.9} />
        {lines.map((t) => (
          <g key={t.i} opacity={glow ? (t.me ? 1 : 0.22) : 0.75}>
            <g transform={`translate(${t.p[0]} ${t.p[1]}) rotate(${t.ang})`}>
              <line className={t.isNew ? 'xsc-grow' : undefined} x1={0} y1={0} x2={t.len} y2={0} stroke="#FFF3C4" strokeWidth={3} strokeDasharray="6 6" strokeOpacity={0.85} />
            </g>
            <rect className={t.isNew ? 'xsc-pop' : undefined} x={t.mx} y={t.my} width={6} height={6} fill="#FFFFFF" />
          </g>
        ))}
      </svg>
      {lines
        .filter((t) => t.isNew)
        .map((t) => (
          <span key={`tr${t.i}`} className="xsc-x2" aria-hidden="true" style={{ left: t.mx + 3, top: t.my + 3 }}>
            <span className="xsc-ring6" style={{ left: -20, top: -20, width: 40, height: 40, boxShadow: '0 0 0 2px #FFF3C4,0 0 12px #FFF3C4', animationDelay: '1.1s' }} />
          </span>
        ))}
      {star && (
        <span className={`xsc-raysw${starFx ? ' xsc-s-rays' : ''}`} aria-hidden="true" style={{ left: 303, top: 207, width: 480, height: 480 }}>
          <span className="xsc-raysbg xsc-spin" />
        </span>
      )}
      {smallCols.map((c, i) => {
        const [x, y] = smallXY(i);
        const col = xmasColor(c);
        const me = smallMe(c, i);
        const rise = fx?.k === 'small' && fx.i === i;
        return (
          <span
            key={`s${i}`}
            className={`xsc-small${rise ? ' xsc-srise' : fxCls(me)}`}
            aria-hidden="true"
            style={{ left: x, top: y, opacity: glow && !me ? 0.22 : 0.95, filter: glow && me ? W_EDGE : undefined, animationDelay: starFx ? waveDelay(y) : undefined }}
          >
            <svg viewBox="0 0 4 4" width="12" height="12" shapeRendering="crispEdges">
              <path fill={col} fillOpacity=".28" d="M1 1h2v2H1z" />
              <path fill={col} d="M1 0h2v1H1zM0 1h1v2H0zM3 1h1v2H3zM1 3h2v1H1z" />
              <path fill="#FFFFFF" fillOpacity=".8" d="M1 1h1v1H1z" />
            </svg>
          </span>
        );
      })}
      {fx?.k === 'small' && smallCols[fx.i] != null && (
        <span className="xsc-x2" aria-hidden="true" style={{ left: smallXY(fx.i)[0] + 6, top: smallXY(fx.i)[1] + 6 }}>
          <span className="xsc-ring6" style={{ left: -20, top: -20, width: 40, height: 40, boxShadow: `0 0 0 2px ${xmasColor(smallCols[fx.i])},0 0 10px ${xmasColor(smallCols[fx.i])}`, animationDelay: '1.5s' }} />
          <span className="xm-dot xsc-in" style={{ left: 14, top: -22, fontSize: 12, lineHeight: 1, color: '#CFF4FA', textShadow: '1px 1px 0 #02101E', whiteSpace: 'nowrap', animationDelay: '1.5s' }}>
            ぷく
          </span>
        </span>
      )}
      {lights.map((l) => {
        if (l.seq === hideSeq && l.slot != null) return null;
        const me = isMe(l.seq, l.color);
        const gold = l.kind === 'gold';
        const c = gold ? XMAS_GOLD : l.first ? FIRST_C : xmasColor(l.color);
        if (l.slot == null) {
          const [x, y] = bubbleXY(bubbleN++);
          return <span key={l.seq} className={`xm-bubble${fxCls(me)}`} aria-hidden="true" style={{ left: x, top: y, background: c, boxShadow: `0 0 12px 3px ${c}`, opacity: glow && !me ? 0.22 : 1, animationDelay: starFx ? waveDelay(y) : undefined }} />;
        }
        const [x, y] = slotXY(l.slot);
        const hi = glow && me;
        const big = gold || l.first;
        const gs = big ? 33 : hi ? 29 : 21;
        const off = big ? [-12, -9] : hi ? [-10, -7] : [-6, -3];
        const edge = hi ? W_EDGE : undefined;
        return (
          <span key={l.seq} className={`xm-orn${fxCls(me)}`} aria-hidden="true" style={{ left: x, top: y, opacity: glow && !me ? 0.22 : 1, animationDelay: starFx ? waveDelay(y) : undefined }}>
            <span className="xm-halo" style={{ left: off[0], top: off[1], width: gs, height: gs, opacity: big || hi ? 1 : 0.75, background: `radial-gradient(circle,${c} 0,rgba(0,0,0,0) 68%)` }} />
            {l.first ? (
              <FirstShape filter={edge} />
            ) : l.rare ? (
              <RareShape rare={l.rare} color={c} filter={edge} />
            ) : (
              <svg viewBox="0 0 3 4" width="9" height="12" shapeRendering="crispEdges" style={{ filter: edge }}>
                <path fill="#96A0AA" d="M1 0h1v1H1z" />
                <path fill={c} d="M0 1h3v3H0z" />
                <path fill="#FFFFFF" fillOpacity=".75" d="M0 1h1v1H0z" />
                <path fill="#FFFFFF" fillOpacity=".45" d="M1 2h1v1H1z" />
                <path fill="#000000" fillOpacity=".3" d="M2 3h1v1H2z" />
              </svg>
            )}
            {gold && (
              <>
                <span className="xm-sp" style={{ left: -6, top: 3 }} />
                <span className="xm-sp" style={{ left: 12, top: 3 }} />
                <span className="xm-sp" style={{ left: 3, top: -6 }} />
                <span className="xm-sp" style={{ left: 3, top: 15 }} />
              </>
            )}
          </span>
        );
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const [x, y] = bellXY(i);
        const on = pressed?.has(i);
        const letter = bellLetters?.[i] ?? null;
        const n = taps?.[i] ?? 0;
        const body = (
          <>
            {peal && <span className="xsc-pf" aria-hidden="true" />}
            <span className="xsc-bellbody">
              <span key={`t${n}`} className={`xsc-bp${n ? ' xsc-sw' : ''}`}>
                <span className="xsc-bp xsc-p1" style={{ animationDelay: sec(0.6 + i * 0.28) }}>
                  <span className="xsc-bp xsc-p2" style={{ animationDelay: sec(2.0 + (4 - i) * 0.28) }}>
                    <span className="xsc-bp xsc-p3">
                      <PxBell style={{ position: 'absolute', left: 0, top: 0 }} />
                    </span>
                  </span>
                </span>
              </span>
            </span>
            {n > 0 && <span key={`r${n}`} className="xsc-sw-r" aria-hidden="true" />}
          </>
        );
        return (
          <span key={`b${i}`} className={peal ? 'xsc-peal' : undefined} style={{ position: 'absolute', left: x, top: y, opacity: glow ? 0.3 : 1 }}>
            {onBell ? (
              <button type="button" className={`xm-bell${on ? ' is-pressed' : ''}`} aria-label="飾り" onClick={() => onBell(i)} style={{ left: 0, top: 0 }}>
                {body}
              </button>
            ) : (
              <span className={`xm-bell${on ? ' is-pressed' : ''}`} aria-hidden="true" style={{ left: 0, top: 0 }}>
                {body}
              </span>
            )}
            {letter && <span className="xm-arc xm-bell-letter" aria-hidden="true">{letter}</span>}
          </span>
        );
      })}
      {peal && PEAL_BUB.map(([bx, by, s, dl], i) => <span key={`pb${i}`} className="xsc-pb" aria-hidden="true" style={{ left: bx, top: by, width: s, height: s, animationDelay: sec(dl) }} />)}
      {starFx && <span className="xsc-s-glow" aria-hidden="true" style={{ left: 483, top: 387 }} />}
      {star && <img className={`xm-pix${starFx ? ' xsc-s-star' : ''}`} src={`${XMAS_ASSET}topper_star.png`} alt="頂上の星" style={{ position: 'absolute', left: 506, top: 408, width: 74, height: 78, filter: 'drop-shadow(0 0 14px rgba(255,236,170,.95))' }} />}
      {starFx && STAR_FALL.map(([fx0, fy, dl], i) => <span key={`sf${i}`} className="xsc-s-fall" aria-hidden="true" style={{ left: fx0, top: fy, animationDelay: sec(dl) }} />)}
      {starFx && STAR_BUB.map(([bx, by, s, dl], i) => <span key={`sb${i}`} className="xsc-s-bub" aria-hidden="true" style={{ left: bx, top: by, width: s, height: s, animationDelay: sec(dl) }} />)}
      <XmasKeyholes lit={keyholes} style={BOX_RECT} />
      {onBox && (
        <button type="button" className="xm-hit" aria-label={boxOpen ? '根元のプレゼントの箱（開いている）' : '根元のプレゼントの箱'} onClick={onBox} style={BOX_RECT} />
      )}
      {fx?.k === 'box' && (
        <span className="xsc-stage" aria-hidden="true" style={{ left: BOX_RECT.left - 66, top: BOX_RECT.top - 150, width: 420, height: 440 }}>
          <span className="xsc-b-rays" />
          <span className="xsc-b-shake">
            <img className="xm-pix xsc-b-closed" src={`${XMAS_ASSET}box_ledge@4x.png`} alt="" />
            <img className="xm-pix xsc-b-open" src={`${XMAS_ASSET}box_ledge_open@4x.png`} alt="" />
            <span className="xsc-b-glow5" />
          </span>
          {BOX_BUB.map(([bx, by, s, dl], i) => (
            <span key={i} className="xsc-b-bub" style={{ left: bx, top: by, width: s, height: s, animationDelay: sec(dl) }} />
          ))}
          {boxHint && (
            <div className="xsc-b-hint xm-px2">
              <div className="xm-px2 xm-dot">
                <span className="xm-arc" style={{ position: 'static', fontSize: 7, color: '#FFD86B' }}>
                  HINT
                </span>
                <br />
                {boxHint}
              </div>
            </div>
          )}
        </span>
      )}
      {doorVisible && onDoor && (
        <button type="button" className="xm-hit" aria-label="最後の扉" onClick={onDoor} style={DOOR_RECT}>
          <XmasDoorArt width={DOOR_RECT.width} opened={!!doorOpened} />
        </button>
      )}
      {fx?.k === 'box' && <span className="xsc-flash xsc-b-flash" aria-hidden="true" />}
      {starFx && <span className="xsc-flash xsc-s-flash" aria-hidden="true" />}
      {children}
    </>
  );
}

export const XmasScene = memo(XmasSceneBody);
