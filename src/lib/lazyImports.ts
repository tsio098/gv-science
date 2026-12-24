/**
 * 遅延ロード対象画面の dynamic import を一元管理する。
 *
 * App.tsx 側で `lazy()` に渡しつつ、HomeC など別の場所からも
 * 同じ import 関数を呼んでプリロードを発火する。
 * モジュール経由で共有することで、App.tsx ↔ HomeC の循環参照を避ける。
 *
 * `import()` は同一モジュールに対してブラウザ側でリクエストを
 * デデュープするので、preload → 実遷移 のシーケンスで二重ロードは起きない。
 */
export const importScoresScreen = () => import('../screens/ScoresScreen');

/** ScoresScreen のチャンクを先読み。失敗は無視（実遷移で再試行される）。 */
export function preloadScoresScreen(): void {
  void importScoresScreen();
}

/** ANCHOR TREE（ホームのカードから開く）*/
export const importTreeRoot = () => import('../screens/tree/TreeRoot');
export const importTreeShareModal = () => import('../screens/tree/TreeShareModal');

export function preloadTreeRoot(): void {
  void importTreeRoot().catch(() => {});
}

/** AI塩谷β の画面（ツリーの中で開く別チャンク・vault 実装手順_AI塩谷 §2）*/
export const importAiScreen = () => import('../screens/tree/ai/AiScreen');

/** クリスマス「LET THERE BE LIGHT」の画面（ツリーの中で開く別チャンク・vault 実装手順_クリスマス §14-4）*/
export const importXmasFlow = () => import('../screens/tree/event/xmas/XmasFlow');

/** お正月「RULE THE WAVES」の画面（ツリーの中で開く別チャンク・three.js もこの中だけ）*/
export const importNewyearFlow = () => import('../screens/tree/event/newyear/NewyearFlow');
/** お正月の盤面（three.js ごと）。ツリーを開いたら先に読んでおく（12-24）*/
export const importNyBoard = () => import('../screens/tree/event/newyear/board/NyBoard');
export function preloadNewyear(): void {
  void importNewyearFlow().catch(() => {});
  void importNyBoard().catch(() => {});
}
