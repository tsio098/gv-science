/**
 * クリスマスの点灯式・ふりかえりの計算。
 * 実行: node --experimental-strip-types --test test/xmasRecap.test.mjs
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dayStep,
  lightingStep,
  pctOf,
  trendXY,
} from "../src/screens/tree/event/xmas/xmasRecapMath.ts";

test("点灯式: 飾った順に段へ等分し、最後の 1 個は最後の段", () => {
  assert.equal(lightingStep(0, 137, 17), 0);
  assert.equal(lightingStep(136, 137, 17), 16);
  assert.equal(lightingStep(5, 0, 17), 0);
  const steps = Array.from({ length: 34 }, (_, i) => lightingStep(i, 34, 17));
  assert.deepEqual(
    [...new Set(steps)].length,
    17,
    "34 個なら 17 段すべてに 2 個ずつ",
  );
});

test("成績推移: 期間の外は端に・正答率は上が 100%", () => {
  assert.deepEqual(trendXY(50, 0.8, 0, 100, 200, 100), [100, 20]);
  assert.deepEqual(trendXY(-5, 1.2, 0, 100, 200, 100), [0, 0]);
  assert.deepEqual(trendXY(150, -1, 0, 100, 200, 100), [200, 100]);
});

test("正答率は切り捨て（79.9% を 80% と出さない）", () => {
  assert.equal(pctOf(23, 29), 79);
  assert.equal(pctOf(4, 5), 80);
  assert.equal(pctOf(1, 0), 0);
});

test("点灯式: days の数だけその日に灯る・合計が違えば割合で", () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((i) => dayStep(i, 5, [2, 0, 3])),
    [0, 0, 2, 2, 2],
  );
  assert.deepEqual(
    [0, 1, 2, 3].map((i) => dayStep(i, 4, [4, 4])),
    [0, 0, 1, 1],
    "合計 8 でも 4 個を半分ずつ",
  );
  assert.equal(dayStep(3, 5, [0, 0, 0]), 1, "全部 0 なら等分");
});
