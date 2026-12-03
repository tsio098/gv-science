/**
 * 塾のツリーの場面（ボード E01・E01b・E12）。場面は 1 ドット 6px（1074×1704）で描き、ふだんは 0.5 倍で画面いっぱい・虫めがねで 1 倍。
 * 灯り（オーナメント・金・はじめての灯り・色違い）・小さな光・400 個を超えた光の泡・光の糸・鐘 5 つ・頂上の星・根元の箱・最後の扉。
 * 動きは使わない（灯りは置いたまま・止まっても見える）。「自分の分を光らせる」は自分の灯りに白い縁・ほかを薄く
 */
import { memo, type ReactNode } from 'react';
import { GARLAND_D, SCENE_H, SCENE_W } from './sceneData';
import { XmasDoorArt } from './XmasPuzzles';
import { BOX_RECT, DOOR_RECT, PxBell, XMAS_ASSET, XMAS_GOLD, bellXY, bubbleXY, decodeColors, decodeThreads, decodeXmasTree, slotXY, smallXY, xmasColor } from './XmasParts';

const W_EDGE = 'drop-shadow(1px 0 0 #FFFFFF) drop-shadow(-1px 0 0 #FFFFFF) drop-shadow(0 1px 0 #FFFFFF) drop-shadow(0 -1px 0 #FFFFFF)';

interface Props {
  tree: string;
  smalls: string;
  threads: string;
  full: number;
  star: boolean;
  /** 自分の灯りの通し番号・自分の色（「自分の分を光らせる」）*/
  mine: number[];
  myColor: number | null;
  glow: boolean;
  /** 仲間の色を光らせる（P03）: この系統（色 ÷ 10）の灯りを自分の分の代わりに */
  group?: number | null;
  /** 鐘: 押せる・押した鐘（本人の画面だけ 1 分かすかに光る）・鳴った後の文字（G L O R Y）*/
  onBell?: (i: number) => void;
  pressed?: Set<number>;
  bellLetters?: string | null;
  onBox?: () => void;
  boxOpen?: boolean;
  doorVisible?: boolean;
  onDoor?: () => void;
  /** 場面の上に重ねるもの（演出など）*/
  children?: ReactNode;
  /** A02 で飾っている最中の灯り（演出が掛け終わるまで描かない）*/
  hideSeq?: number | null;
}

function XmasSceneBody({ tree, smalls, threads, full, star, mine, myColor, glow, group = null, onBell, pressed, bellLetters, onBox, boxOpen, doorVisible, onDoor, children, hideSeq = null }: Props) {
  const lights = decodeXmasTree(tree, full);
  const mineSet = new Set(mine);
  const isMe = (seq: number, color: number) => (group != null ? Math.floor(color / 10) === group : mineSet.has(seq));
  const smallCols = decodeColors(smalls);
  const lineOf = new Map<number, [number, number]>();
  let bubbleN = 0;
  // 光の糸: 同じ色の灯り（最初の 1 つ）どうしを線で
  for (const l of lights) {
    if (lineOf.has(l.color)) continue;
    lineOf.set(l.color, l.slot != null ? slotXY(l.slot) : bubbleXY(bubbleN));
    if (l.slot == null) bubbleN++;
  }
  bubbleN = 0;
  return (
    <>
      <img className="xm-bg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      <svg aria-hidden="true" width={SCENE_W} height={SCENE_H} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
        <path d={GARLAND_D} fill="none" stroke="#040B1A" strokeWidth={2} strokeOpacity={0.9} />
        {decodeThreads(threads).map(([a, b], i) => {
          const p = lineOf.get(a);
          const q = lineOf.get(b);
          if (!p || !q) return null;
          return <line key={i} x1={p[0] + 4} y1={p[1] + 6} x2={q[0] + 4} y2={q[1] + 6} stroke="#FFF3C4" strokeOpacity={glow ? 0.15 : 0.45} strokeWidth={1.5} strokeDasharray="3 3" />;
        })}
      </svg>
      {star && <span className="xm-rays" aria-hidden="true" style={{ left: 303, top: 207, width: 480, height: 480 }} />}
      {smallCols.map((c, i) => {
        const [x, y] = smallXY(i);
        const col = xmasColor(c);
        const me = group != null ? Math.floor(c / 10) === group : myColor != null && c === myColor;
        return <span key={`s${i}`} className="xm-small" aria-hidden="true" style={{ left: x, top: y, background: col, boxShadow: `0 0 10px 2px ${col}`, opacity: glow && !me ? 0.2 : 0.85 }} />;
      })}
      {lights.map((l) => {
        if (l.seq === hideSeq && l.slot != null) return null;
        const me = isMe(l.seq, l.color);
        const gold = l.kind === 'gold';
        const c = gold ? XMAS_GOLD : xmasColor(l.color);
        if (l.slot == null) {
          const [x, y] = bubbleXY(bubbleN++);
          return <span key={l.seq} className="xm-bubble" aria-hidden="true" style={{ left: x, top: y, background: c, boxShadow: `0 0 12px 3px ${c}`, opacity: glow && !me ? 0.22 : 1 }} />;
        }
        const [x, y] = slotXY(l.slot);
        const hi = glow && me;
        const gs = gold || l.first ? 33 : hi ? 29 : 21;
        const off = gold || l.first ? [-12, -9] : hi ? [-10, -7] : [-6, -3];
        return (
          <span key={l.seq} className={`xm-orn${l.first ? ' is-first' : ''}`} aria-hidden="true" style={{ left: x, top: y, opacity: glow && !me ? 0.22 : 1 }}>
            <span className="xm-halo" style={{ left: off[0], top: off[1], width: gs, height: gs, opacity: gold || hi || l.first ? 1 : 0.75, background: `radial-gradient(circle,${l.first ? '#FFFFFF' : c} 0,rgba(0,0,0,0) 68%)` }} />
            <svg viewBox="0 0 3 4" width="9" height="12" shapeRendering="crispEdges" style={{ filter: hi ? W_EDGE : undefined }}>
              <path fill="#96A0AA" d="M1 0h1v1H1z" />
              {l.rare ? <RareBody rare={l.rare} color={c} /> : <path fill={c} d="M0 1h3v3H0z" />}
              <path fill="#FFFFFF" fillOpacity=".75" d="M0 1h1v1H0z" />
              <path fill="#FFFFFF" fillOpacity=".45" d="M1 2h1v1H1z" />
              <path fill="#000000" fillOpacity=".3" d="M2 3h1v1H2z" />
            </svg>
            {(gold || l.first) && (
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
        return (
          <span key={`b${i}`} style={{ position: 'absolute', left: x, top: y, opacity: glow ? 0.3 : 1 }}>
            {onBell ? (
              <button type="button" className={`xm-bell${on ? ' is-pressed' : ''}`} aria-label="飾り" onClick={() => onBell(i)} style={{ left: 0, top: 0 }}>
                <PxBell style={{ position: 'absolute', left: 1, top: 0 }} />
              </button>
            ) : (
              <span className={`xm-bell${on ? ' is-pressed' : ''}`} aria-hidden="true" style={{ left: 0, top: 0 }}>
                <PxBell style={{ position: 'absolute', left: 1, top: 0 }} />
              </span>
            )}
            {letter && <span className="xm-arc xm-bell-letter" aria-hidden="true">{letter}</span>}
          </span>
        );
      })}
      {star && <img className="xm-pix" src={`${XMAS_ASSET}topper_star.png`} alt="頂上の星" style={{ position: 'absolute', left: 506, top: 408, width: 74, height: 78, filter: 'drop-shadow(0 0 14px rgba(255,236,170,.95))' }} />}
      {onBox && (
        <button type="button" className="xm-hit" aria-label={boxOpen ? '根元のプレゼントの箱（開いている）' : '根元のプレゼントの箱'} onClick={onBox} style={BOX_RECT} />
      )}
      {doorVisible && onDoor && (
        <button type="button" className="xm-hit" aria-label="最後の扉" onClick={onDoor} style={DOOR_RECT}>
          <XmasDoorArt width={DOOR_RECT.width} />
        </button>
      )}
      {children}
    </>
  );
}

/** 色違い（ヒトデ・クラゲ・貝）: 形の違いで見分ける（止まっても見える）*/
function RareBody({ rare, color }: { rare: 's' | 'j' | 'c'; color: string }) {
  if (rare === 's') return <path fill={color} d="M1 1h1v1H1zM0 2h3v1H0zM0 3h1v1H0zM2 3h1v1H2z" />;
  if (rare === 'j') return <path fill={color} d="M0 1h3v2H0zM0 3h1v1H0zM2 3h1v1H2z" />;
  return <path fill={color} d="M0 2h3v2H0zM1 1h1v1H1z" />;
}

export const XmasScene = memo(XmasSceneBody);
