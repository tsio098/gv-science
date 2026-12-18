/** お正月の画面の共通の部品（ボード P00〜P04 の見出し・しるし） */
import type { ReactNode } from 'react';
import { teamColor, teamGlyph } from './nyTeams';

export function NyHead({ eyebrow, sub, right, onClose, eyebrowColor = '#E8EEFF' }: { eyebrow: string; sub: string; right?: ReactNode; onClose: () => void; eyebrowColor?: string }) {
  return (
    <div className="ny-head">
      <button type="button" className="ny-x" aria-label="閉じる" onClick={onClose}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="#E8EEFF" strokeWidth="1.6" />
        </svg>
      </button>
      <h1 className="ny-h1">
        <span className="px" style={{ color: eyebrowColor }}>{eyebrow}</span>
        <span className="sub">{sub}</span>
      </h1>
      {right != null && <span className="ny-head-r">{right}</span>}
    </div>
  );
}

/** チームのしるし（5×5） */
export function Glyph({ slot, size = 10, color }: { slot: number; size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 5 5" width={size} height={size} aria-hidden="true" style={{ flex: 'none' }}>
      <path shapeRendering="crispEdges" d={teamGlyph(slot)} fill={color ?? teamColor(slot)} />
    </svg>
  );
}

export function Check({ ink = '#031B24', size = 16, w = 2.2 }: { ink?: string; size?: number; w?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true">
      <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke={ink} strokeWidth={w} />
    </svg>
  );
}
