/**
 * トロフィー・通知のキュー（src/screens/tree/trophy/toastQueue.ts）のユニットテスト。
 * 実行: node --experimental-strip-types --test test/toastQueue.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortToasts, isStaleNy, mergeToasts, pickToast, toastMs, toastNameSize, toastWidth } from '../src/screens/tree/trophy/toastQueue.ts';

const tr = (key, grade, main = 'すべては最善') => ({ key, kind: 'trophy', grade, head: 'TROPHY GET!', main });
const note = (key, kind = 'node') => ({ key, kind, head: 'NODE OPEN!', main: '気体の性質' });

test('並び: ファースト > プラチナ > ゴールド > シルバー > ブロンズ > その他（同じ順位は入った順）', () => {
  const list = [note('n1'), tr('b', 'B'), tr('s', 'S'), note('n2', 'rank'), tr('f', 'F'), tr('g', 'G'), tr('p', 'P'), tr('b2', 'B')];
  assert.deepEqual(sortToasts(list).map((t) => t.key), ['f', 'p', 'g', 's', 'b', 'b2', 'n1', 'n2']);
});

test('同じキーは 2 回入れない・出したキーも入れない', () => {
  const q = mergeToasts([tr('a', 'B')], [tr('a', 'B'), tr('b', 'S'), tr('c', 'G')], new Set(['c']));
  assert.deepEqual(q.map((t) => t.key), ['a', 'b']);
});

test('1 件・2 件は 1 件ずつ（2 件は次がのぞく）。3 件以上は先頭 + ほか n 件に畳んで全部消費', () => {
  assert.equal(pickToast([]), null);
  const one = pickToast([tr('a', 'B')]);
  assert.deepEqual([one.item.key, one.more, one.peek, one.rest.length], ['a', 0, null, 0]);
  const two = pickToast([tr('a', 'B'), tr('b', 'G')]);
  assert.deepEqual([two.item.key, two.more, two.peek.key, two.rest.map((t) => t.key), two.consumed.length], ['b', 1, 'a', ['a'], 1]);
  const many = pickToast([tr('a', 'B'), note('n'), tr('b', 'S'), tr('c', 'P')]);
  assert.deepEqual([many.item.key, many.more, many.peek, many.rest.length, many.consumed.length], ['c', 3, null, 0, 4]);
});

test('表示の長さ: 4.5 秒（プラチナ 6・ファースト 7）', () => {
  assert.equal(toastMs(tr('a', 'B')), 4500);
  assert.equal(toastMs(tr('a', 'P')), 6000);
  assert.equal(toastMs(tr('a', 'F')), 7000);
  assert.equal(toastMs(note('n')), 4500);
});

test('名前の文字サイズ: 12 字まで 14px・13 字は 13px（プラチナ 15・iPad 14）。幅 248（プラチナ 272・ファースト 260・iPad 264）', () => {
  assert.equal(toastNameSize(tr('a', 'S', 'すべては最善')), 14);
  assert.equal(toastNameSize(tr('a', 'S', '明日も、明日も、また明日も')), 13);
  assert.equal(toastNameSize(tr('a', 'S', '明日も、明日も、また明日も'), true), 14);
  assert.equal(toastNameSize(tr('a', 'P', '時よ止まれ、お前は美しい')), 15);
  assert.equal(toastWidth(tr('a', 'B')), 248);
  assert.equal(toastWidth(tr('a', 'B'), true), 264);
  assert.equal(toastWidth(tr('a', 'P')), 272);
  assert.equal(toastWidth(tr('a', 'F')), 260);
});

test('残念トロフィー（Z）はブロンズと RANK DOWN の後・その他の前。LEVEL 30 は畳まず最後に 1 件で出す（2026-10-19）', () => {
  const lv = { key: 'lv', kind: 'level30', head: 'LEVEL 30 REACHED!!', main: 'トロフィーレベル 30' };
  const list = [note('n1'), tr('z', 'Z'), note('d', 'rankDown'), tr('b', 'B')];
  assert.deepEqual(sortToasts(list).map((t) => t.key), ['b', 'd', 'z', 'n1']);
  const many = pickToast([lv, tr('z', 'Z'), tr('b', 'B'), note('n')]);
  assert.deepEqual([many.item.key, many.more, many.consumed.length, many.rest.map((t) => t.key)], ['b', 2, 3, ['lv']], '3 件は畳んで LEVEL 30 は残す');
  const last = pickToast(many.rest);
  assert.deepEqual([last.item.key, last.more, last.peek, last.rest.length], ['lv', 0, null, 0]);
  const two = pickToast([lv, tr('b', 'B')]);
  assert.deepEqual([two.item.key, two.peek, two.rest.map((t) => t.key)], ['b', null, ['lv']], 'LEVEL 30 はのぞかせない');
  assert.deepEqual([toastMs(lv), toastWidth(lv), toastMs(tr('z', 'Z')), toastWidth(tr('z', 'Z'))], [6000, 272, 4500, 248]);
});

test('季節イベント: EVENT CLEAR!! と TICKET GET! は畳まず最後に（LEVEL 30 → EVENT CLEAR!! → TICKET GET!）・6 秒・幅 272', () => {
  const ev = { key: 'evclear:chemistry', kind: 'evClear', head: 'EVENT', main: '何か邪悪なものがやって来る', ev: { kind: 'halloween', subject: 'chemistry', stamp: '100%' } };
  const tk = { key: 'evticket:chemistry', kind: 'evTicket', head: 'TICKET GET!', main: '化学 · ボーナスチケット', ticket: true };
  const l30 = { key: 'level30:chemistry', kind: 'level30', head: 'LEVEL 30 REACHED!!', main: 'トロフィーレベル 30' };
  let q = [tk, ev, l30, tr('a', 'B'), tr('b', 'S'), tr('c', 'G')];
  const order = [];
  for (let p = pickToast(q); p; p = pickToast(q)) {
    order.push(p.item.key);
    q = p.rest;
  }
  assert.deepEqual(order, ['c', 'level30:chemistry', 'evclear:chemistry', 'evticket:chemistry'], '3 件のトロフィーは畳み、イベントは畳まない');
  assert.deepEqual([toastMs(ev), toastMs(tk), toastWidth(ev), toastWidth(tk), toastNameSize(ev), toastNameSize(tk)], [6000, 6000, 272, 272, 13, 14]);
});

test('LEVEL 50（2026-10-22）は LEVEL 30 と同じ扱い: 畳まず最後に・6 秒・幅 272・名前 15px', () => {
  const l50 = { key: 'level50:chemistry', kind: 'level50', head: 'LEVEL 50 REACHED!!', main: 'トロフィーレベル 50', ticket: true };
  const ev = { key: 'evclear:chemistry', kind: 'evClear', head: 'EVENT', main: '火よ燃えよ、大釜よ煮え立て', ev: { kind: 'halloween', subject: 'chemistry', stamp: '100%' } };
  let q = [ev, l50, tr('a', 'B'), tr('b', 'S'), tr('c', 'G')];
  const order = [];
  for (let p = pickToast(q); p; p = pickToast(q)) {
    order.push(p.item.key);
    q = p.rest;
  }
  assert.deepEqual(order, ['c', 'level50:chemistry', 'evclear:chemistry']);
  assert.deepEqual([toastMs(l50), toastWidth(l50), toastNameSize(l50)], [6000, 272, 15]);
});

test('クリスマス: トロフィー（xmasTrophy）はグレードの順で畳み、塾全体の出来事（xmasNote）は畳まず最後に 1 件ずつ', () => {
  const xt = (key, grade) => ({ key, kind: 'xmasTrophy', grade, head: 'EVENT TROPHY', main: 'あなたがたは|世の光である', xmas: { icon: 'trophy' } });
  const xn = (key) => ({ key, kind: 'xmasNote', head: 'MILESTONE', main: 'みんなの灯りが|25 個に|なった', xmas: { icon: 'star', open: null, seenKey: key } });
  const q = [xn('ms'), xt('e', 'E'), tr('b', 'B'), xt('f', 'F')];
  assert.deepEqual(sortToasts(q).map((t) => t.key), ['f', 'b', 'e', 'ms']);
  const p = pickToast(q);
  assert.equal(p.item.key, 'f');
  assert.equal(p.more, 2);
  assert.deepEqual(p.rest.map((t) => t.key), ['ms'], '出来事は畳まずに残る');
  assert.equal(toastWidth(xn('x')), 300);
  assert.equal(toastMs(xt('f', 'F')), 7000);
});

test('REPORT（F01）: 畳まず、ほかの通知（クリスマスの出来事も）をすべて出した後に 1 件・7 秒', () => {
  const rep = { key: 'xmas_report:2', kind: 'xmasReport', head: 'AI REPORT', main: '5 日間の|レポートが届いた' };
  const xn = { key: 'xmas_bells', kind: 'xmasNote', head: 'BELLS', main: '鐘が|鳴った' };
  let q = sortToasts([rep, tr('a', 'B'), xn, tr('b', 'S'), tr('c', 'G')]);
  assert.equal(q.at(-1).key, 'xmas_report:2');
  const seen = [];
  while (q.length) {
    const p = pickToast(q);
    seen.push([p.item.key, p.more]);
    q = p.rest;
  }
  assert.deepEqual(seen.at(-1), ['xmas_report:2', 0]);
  assert.equal(toastMs(rep), 7000);
  assert.equal(toastWidth(rep), 300);
});

test('節目の生き物（E14）: 節目のトーストは登場の長さ − 畳む 0.32 秒・生き物のいない節目は 7 秒のまま', () => {
  const ms = (n, key = `xmas_ms:${n}`) => toastMs({ key, kind: 'xmasNote', head: 'MILESTONE', main: 'x', xmas: { icon: 'star', seenKey: key } });
  assert.deepEqual([ms(10), ms(25), ms(50), ms(80), ms(100), ms(30)], [11180, 8680, 10680, 12680, 12180, 7000]);
  // 先生用の見本（キーに demo: が付き seenKey が無い）も同じ長さ
  assert.equal(toastMs({ key: 'demo:1:xmas_ms:80', kind: 'xmasNote', head: 'MILESTONE', main: 'x', xmas: { icon: 'star' } }), 12680);
});

test('先生用の節目の見本（demo: キー・seenKey なし）も本物と同じ長さ', () => {
  const real = { kind: 'xmasNote', key: 'xmas_ms:80', xmas: { icon: 'star', seenKey: 'xmas_ms:80' } };
  const demo = { kind: 'xmasNote', key: 'demo:1765000000000:xmas_ms:80', xmas: { icon: 'star', seenKey: undefined } };
  assert.equal(toastMs(demo), toastMs(real));
  assert.notEqual(toastMs(demo), 4500);
});

test('お正月: 出す前に件数が増えた札・DAY が既読にする TAKEN は、待っている古い札を外す', () => {
  const ny = (key, seenKeys = [key]) => ({ key, kind: 'nyNote', head: 'TAKEN', main: 'x', ny: { look: 'taken', seenKeys } });
  const q = [ny('ny_taken:0-3'), ny('ny_taken:1-2'), ny('ny_supply:2')];
  const a = mergeToasts(q, [ny('ny_taken:0-5'), ny('ny_supply:4')]);
  assert.deepEqual(a.map((t) => t.key), ['ny_taken:1-2', 'ny_taken:0-5', 'ny_supply:4']);
  // DAY の also（朝より前の 4 件）は 3 件の TAKEN を含む・5 件の TAKEN は残す
  const b = mergeToasts([ny('ny_taken:0-3'), ny('ny_taken:0-6')], [ny('ny_day:5', ['ny_day:5', 'ny_taken:0-4'])]);
  assert.deepEqual(b.map((t) => t.key), ['ny_taken:0-6', 'ny_day:5']);
  // 同じ数（朝までの 4 件・そのあと増えていない）も DAY だけ・逆の順（6 件が先・4 件が後）でも 6 件だけ・出した札（shown）は外す理由にしない
  assert.deepEqual(mergeToasts([ny('ny_taken:0-4')], [ny('ny_day:5', ['ny_day:5', 'ny_taken:0-4'])]).map((t) => t.key), ['ny_day:5']);
  assert.deepEqual(mergeToasts([ny('ny_taken:0-6')], [ny('ny_taken:0-4')]).map((t) => t.key), ['ny_taken:0-6']);
  assert.deepEqual(mergeToasts([], [ny('ny_taken:0-4'), ny('ny_taken:0-6')]).map((t) => t.key), ['ny_taken:0-6']);
  assert.deepEqual(mergeToasts([ny('ny_taken:0-4')], [ny('ny_taken:0-6')], new Set(['ny_taken:0-6'])).map((t) => t.key), ['ny_taken:0-4']);
});

test('お正月の終わり: RESULT → VICTORY は畳まずトロフィーより先・OTOSHIDAMA はトロフィーの後（R02）', () => {
  const ny = (key, look) => ({ key, kind: 'nyNote', head: look, main: look, ny: { look } });
  const nt = (key, grade) => ({ key, kind: 'nyTrophy', grade, head: 'EVENT TROPHY', main: key });
  let q = [ny('t', 'ticket'), nt('mvp', 'F'), nt('win', 'E'), nt('d6', 'E'), ny('r', 'result'), ny('v', 'victory')];
  const order = [];
  while (q.length) {
    const p = pickToast(q);
    order.push(p.consumed.map((t) => t.key).join('+'));
    q = p.rest;
  }
  assert.deepEqual(order, ['r', 'v', 'mvp+win+d6', 't']);
});

test('お正月の申請: 締め切りを過ぎた札・LAST CALL が来たあとの ENTRY OPEN は出さない', () => {
  const ny = (look, until) => ({ key: look, kind: 'nyNote', head: look, main: look, ny: { look, until } });
  const entry = ny('entry', 100), last = ny('last', 100), start = ny('start');
  const live = (q, now) => q.filter((t) => !isStaleNy(t, q, now)).map((t) => t.key);
  assert.deepEqual(live([entry, start], 99), ['entry', 'start']);
  assert.deepEqual(live([entry, last, start], 99), ['last', 'start']);
  assert.deepEqual(live([entry, last, start], 100), ['start']);
});
