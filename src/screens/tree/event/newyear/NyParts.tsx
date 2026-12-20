/** お正月の画面の共通の部品（ボード P00〜P04 の見出し・しるし） */
import type { ReactNode } from 'react';
import { teamColor, teamGlyph } from './nyTeams';

/** 説明書（ムービー）を開くボタン（ボード N01・N04 の見出しの右上・M01 の盤面の右上）*/
export function ManualBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="ny-manual" aria-label="説明書" onClick={onClick}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M1.5 3.5h5l1.5 1.2 1.5-1.2h5v9h-5L8 13.7 6.5 12.5h-5z M8 4.7v9" fill="none" stroke="#FFE79A" strokeWidth="1.3" strokeLinejoin="miter" /></svg>
      <span>説明書</span>
    </button>
  );
}

export function NyHead({ eyebrow, sub, right, onClose, eyebrowColor = '#E8EEFF', onManual, back = false }: { eyebrow: string; sub: string; right?: ReactNode; onClose: () => void; eyebrowColor?: string; onManual?: () => void; back?: boolean }) {
  return (
    <div className="ny-head">
      <button type="button" className="ny-x" aria-label={back ? 'もどる' : '閉じる'} onClick={onClose}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d={back ? 'M10 3L5 8l5 5' : 'M4 4l8 8M12 4l-8 8'} fill="none" stroke="#E8EEFF" strokeWidth="1.6" />
        </svg>
      </button>
      <h1 className="ny-h1">
        <span className="px" style={{ color: eyebrowColor }}>{eyebrow}</span>
        <span className="sub">{sub}</span>
      </h1>
      {right != null && <span className="ny-head-r">{right}</span>}
      {onManual && <ManualBtn onClick={onManual} />}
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
