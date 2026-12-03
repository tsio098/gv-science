/**
 * A02 サンタがオーナメントを飾る（ボード A02 の写し・場面の座標で XmasScene の children に置く）。
 * 80% 以上の結果から「ツリーに飾る」で戻ったとき、ツリーがその位置まで寄ってから約 3.6 秒（タップで飛ばす）:
 * 0〜0.9 秒 空いた枠が点線で点滅・サンタが右上から泳いで来る（泡）→ 0.9〜1.4 ランタンが光り枠に掛ける → 揺れて止まる →
 * 1.5〜2.6 サンタは右上へ去る・1.8 オーナメントが灯る（光が広がって輪 → +1・金は 8 方向の粒と 4 点のきらめき）。
 * サンタ・泡・点線は消える飾り。オーナメントは灯った形で置いてあるので、動きが凍っても結果は見える（reduced-motion は最後の形だけ）
 */
import { XMAS_ASSET, XMAS_GOLD } from './XmasParts';

const W_EDGE = 'drop-shadow(1px 0 0 #FFFFFF) drop-shadow(-1px 0 0 #FFFFFF) drop-shadow(0 1px 0 #FFFFFF) drop-shadow(0 -1px 0 #FFFFFF)';
const BUBS: [number, number, number, boolean][] = [[150, -110, 0.25, false], [100, -80, 0.5, true], [40, -40, 0.75, false], [30, -40, 1.7, false], [90, -90, 1.95, true], [160, -150, 2.2, false]];
const SPARKS: [number, number, string][] = [[-9, 4, '1.85s'], [15, 4, '1.95s'], [3, -9, '1.9s'], [3, 18, '2s']];

function Orn({ c, dim }: { c: string; dim?: boolean }) {
  return (
    <svg viewBox="0 0 3 4" width="9" height="12" shapeRendering="crispEdges" style={{ position: 'absolute', left: 0, top: 0, filter: dim ? 'brightness(.7)' : undefined }}>
      <path fill="#96A0AA" d="M1 0h1v1H1z" />
      <path fill={c} d="M0 1h3v3H0z" />
      <path fill="#FFFFFF" fillOpacity=".75" d="M0 1h1v1H0z" />
      {!dim && <path fill="#000000" fillOpacity=".3" d="M2 3h1v1H2z" />}
    </svg>
  );
}

/** x, y = slotXY（枠の左上）・color = 自分の色（金は金）*/
export function XmasDecorate({ x, y, color, gold }: { x: number; y: number; color: string; gold: boolean }) {
  const c = gold ? XMAS_GOLD : color;
  const gs = gold ? 37 : 29;
  const g = gold ? [-14, -11] : [-10, -7];
  return (
    <span className="xd-root" aria-hidden="true">
      <span className="xd-mk" style={{ left: x - 6, top: y - 6, borderColor: c }} />
      {BUBS.map(([dx, dy, dl, s], i) => (
        <span key={i} className={`xd-bub${s ? ' is-s' : ''}`} style={{ left: x + dx, top: y + dy, animationDelay: `${dl}s` }} />
      ))}
      <span style={{ position: 'absolute', left: x, top: y, width: 9, height: 12 }}>
        <span className="xd-glow" style={{ left: g[0], top: g[1], width: gs, height: gs, background: `radial-gradient(circle,${c} 0,rgba(0,0,0,0) 68%)` }} />
        <span className="xd-ring" style={{ boxShadow: `0 0 0 2px ${c},0 0 12px ${c}` }} />
        {gold && <span className="xd-burst" />}
        <span className="xd-put" style={{ filter: W_EDGE }}>
          <Orn c={c} />
          <span className="xd-dim" />
        </span>
        {gold && SPARKS.map(([sx, sy, dl], i) => <span key={i} className="xd-spark" style={{ left: sx, top: sy, animationDelay: dl }} />)}
        <span className="xd-plus xm-arc" style={{ color: c }}>
          +1
        </span>
      </span>
      <span className="xd-santa" style={{ left: x - 18, top: y - 72 }}>
        <span className="xd-bob">
          <span className="xd-bob2">
            <span className="xd-lan" />
            <img className="xm-pix" src={`${XMAS_ASSET}character.png`} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 174, height: 162, transform: 'scaleX(-1)', filter: 'drop-shadow(3px 3px 0 #02101E)' }} />
            <span className="xd-hold">
              <span style={{ position: 'absolute', left: -6, top: -3, width: 21, height: 21, borderRadius: '50%', opacity: 0.5, background: `radial-gradient(circle,${c} 0,rgba(0,0,0,0) 68%)` }} />
              <Orn c={c} dim />
            </span>
          </span>
        </span>
      </span>
    </span>
  );
}
