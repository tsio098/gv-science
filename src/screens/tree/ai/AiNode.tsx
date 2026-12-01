/**
 * ツリーの AI塩谷β のノード（board 1・2）。根の分野と同じ高さ・その下の層のいちばん左の分野と同じ列・線でつながない。
 * 46px の立方体（白い枠）・吹き出しのドット絵・立方体の下 7px に名前・返事が届いて未読ならオレンジの数字を右上
 */
import '../../../styles/tree-ai.css';

/** 表示名（2026-12-02 先生「まだ完全版じゃないので β」）*/
export const AI_NAME = 'AI塩谷β';

/** 吹き出しのドット絵（board 1）*/
export function AiBubble({ size = 24, face = '#0B4B59' }: { size?: number; face?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" shapeRendering="crispEdges">
      <path d="M2 1H10V2H11V8H10V9H5V10H4V11H3V9H2V8H1V2H2Z" fill="#EAFBFF" />
      <path d="M3 4H4V6H3ZM5.5 4H6.5V6H5.5ZM8 4H9V6H8Z" fill={face} />
    </svg>
  );
}

interface Props {
  /** 立方体の中心（ツリーの座標）*/
  cx: number;
  cy: number;
  unread: number;
  onOpen: () => void;
}

export function AiNode({ cx, cy, unread, onOpen }: Props) {
  return (
    <button
      type="button"
      className="ai-node"
      style={{ left: cx, top: cy - 23 - 5 }}
      aria-label={unread > 0 ? `${AI_NAME}（返事 ${unread} 件）` : `${AI_NAME}に聞く`}
      onClick={onOpen}
    >
      <span className="ai-node-cube" style={{ marginTop: 5 }}>
        <span className="ai-px ai-cube-b" style={{ display: 'block' }}>
          <span className="ai-px ai-cube-f">
            <AiBubble size={24} />
          </span>
        </span>
        {unread > 0 && <span className="ai-node-badge">{unread > 9 ? '9+' : unread}</span>}
      </span>
      <span className="ai-node-name">{AI_NAME}</span>
    </button>
  );
}
