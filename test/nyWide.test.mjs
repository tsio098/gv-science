// ボード ⑯ の数字と同じになるか（node --test。useNyWide は呼ばない）
import test from 'node:test';
import assert from 'node:assert/strict';
import { nyFxAt, nyMap, nyPopAt, nySceneFit, nyTagAt } from '../src/screens/tree/event/newyear/nyWide.ts';
test('ボスの中心・自分の中心', () => {
  assert.deepEqual(nyMap('boss', 256, 232), { x: 590, y: 284, k: 1.5 });
  const m = nyMap('duel', 122, 537); assert.equal(Math.round(m.x), 208); assert.equal(Math.round(m.y), 608);
});
test('エフェクトは中心がずれない', () => {
  const e = nyFxAt('boss', { l: 136, t: 112, size: 240 }); assert.deepEqual(e, { l: 410, t: 104, size: 360 });
});
test('数字は 1.4 倍', () => assert.deepEqual(nyPopAt('boss', { x: 98, y: 454, size: 20 }), { x: 176, y: 497, size: 28 }));
test('iPad の大きさ: 場面がはみ出さない', () => {
  for (const [w, h] of [[1194, 834], [1194, 790], [1180, 776], [1080, 766], [1024, 724], [1366, 980]]) {
    const f = nySceneFit(w, h); assert.ok(f.x >= -.01 && f.y >= -.01 && 794 * f.s <= w - 400 + .01 && 834 * f.s <= h + .01, `${w}x${h}`);
  }
  assert.equal(nySceneFit(1194, 834).s, 1);
});

test('状態の札: 出る側は x、知らせは y で決まり、続けて出た分は同じ間でずれる', () => {
  assert.deepEqual(nyTagAt('boss', { x: 256, y: 214 }), { x: 590, y: 257 });
  // 4 枚目から y が 400 を超えても、相手の札は相手の側に出る
  assert.deepEqual(nyTagAt('duel', { x: 254, y: 414 }), { x: 596, y: 465 });
  assert.deepEqual(nyTagAt('duel', { x: 122, y: 598 }), { x: 208, y: 673 });
  assert.ok(nyTagAt('boss', { x: 195, y: 482, note: true }).y > 492 && nyTagAt('boss', { x: 195, y: 298, note: true }).y < 400);
});
