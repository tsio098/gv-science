/**
 * 点灯式・ふりかえりの計算（JSX なし・test/xmasRecap.test.mjs）。
 */

/** 点灯式: 飾った順の i 番目（0 始まり・全 n 個）が何段目に灯るか（steps 段に等分・最後の段に全部そろう）*/
export const lightingStep = (i: number, n: number, steps: number) =>
  n <= 0 ? 0 : Math.min(steps - 1, Math.floor((i * steps) / n));

/** 点灯式（days あり）: 飾った順の i 番目（全 n 個）が何日目に灯るか。days = 開催日ごとの数（合計が n と違っても割合で合わせる）*/
export function dayStep(i: number, n: number, days: number[]) {
  const total = days.reduce((a, b) => a + b, 0);
  if (total <= 0 || n <= 0) return lightingStep(i, n, Math.max(1, days.length));
  let cum = 0;
  for (let d = 0; d < days.length; d++) {
    cum += days[d]!;
    if (i * total < cum * n) return d;
  }
  return days.length - 1;
}

/** 成績推移の点: 横 = 期間の中の時刻（0〜1）・縦 = 正答率（0〜1・上が 1）を幅 w・高さ h の座標に */
export function trendXY(
  at: number,
  rate: number,
  from: number,
  until: number,
  w: number,
  h: number,
): [number, number] {
  const x =
    until > from ? Math.max(0, Math.min(1, (at - from) / (until - from))) : 0;
  const y = 1 - Math.max(0, Math.min(1, rate));
  return [Math.round(x * w * 10) / 10, Math.round(y * h * 10) / 10];
}

/** 正答率（%・切り捨て）*/
export const pctOf = (correct: number, total: number) =>
  total > 0 ? Math.floor((correct * 100) / total + 1e-9) : 0;
