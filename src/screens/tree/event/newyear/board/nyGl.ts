// @ts-nocheck — three に型が入っていない（nyWorld.ts と同じ three 0.128.0）
import * as THREE from 'three';

/** lite = この端末で一度描けなかった → アプリを閉じるまで、盤面は軽い描き方（影なし・粗め・泡少なめ）で作る（12-25 iPad）*/
export const nyGl = { lite: false };

/**
 * お正月の WebGLRenderer。three.js の dispose() は描画のメモリ（WebGL コンテキスト）を返さず、盤面を閉じるたびに 1 枚ずつ残る
 * → iPad でメモリが足りなくなり、盤面が描けなくなる（12-25）。dispose で必ず返す
 */
export function nyRenderer(params) {
  const r = new THREE.WebGLRenderer(params), dispose = r.dispose;
  r.dispose = () => { dispose.call(r); r.forceContextLoss(); r.domElement.width = r.domElement.height = 1; };
  return r;
}
