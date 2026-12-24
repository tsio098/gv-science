/**
 * お正月の説明書ムービー（ボード U00 をそのまま動かす・2026-12-20 先生「ボードの動く画面をそのまま」）。
 * 390×844 の画面を、端末の画面に収まる大きさに縮めて真ん中に置く。lazy で読む（ボード 27 画面ぶんの重さを最初に読まない）。
 */
import { useEffect, useState } from 'react';
// @ts-ignore three に型が入っていない（nyWorld.ts と同じ three 0.128.0）
import * as THREE from 'three';
import { nyRenderer } from '../board/nyGl';
import { DcBoard } from './dcRuntime';
import { ATTR_CASE, BOARDS, ENTRY } from './boards.gen';

// ボードの盤面（M01・M09・M10・M11・M13）は window.THREE を待って描く。ボードが読む three.js と同じ 0.128.0（renderer だけ、閉じたらメモリを返すものに）
(window as unknown as { THREE: unknown }).THREE = { ...THREE, WebGLRenderer: nyRenderer };

const CTX = { boards: BOARDS, attrCase: ATTR_CASE };
const W = 390, H = 844;

function fit() {
  return Math.min(window.innerWidth / W, window.innerHeight / H);
}

/** onApply = まだ申し込んでいない子だけ。下の「きまり」が「申請」になる（12-23 先生）*/
export function NyManual({ onClose, onApply }: { onClose: () => void; onApply?: () => void }) {
  const [k, setK] = useState(fit);
  useEffect(() => {
    const on = () => setK(fit());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return (
    <div role="dialog" aria-modal="true" aria-label="遊び方" style={{ position: 'fixed', inset: 0, zIndex: 60, background: '#02050E', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: '50%', top: '50%', width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2, transform: `scale(${k})` }}>
        <DcBoard name={ENTRY} ctx={CTX} $close={onClose} apply={!!onApply} $apply={onApply} />
      </div>
    </div>
  );
}

export default NyManual;
