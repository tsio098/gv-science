/**
 * お正月のアイテム 11 種の名前・使い方・説明（ボード ⑪ M12・M13 と同じ文・説明書の書き方 12-18 先生）
 * 絵は public/tree/newyear/items/<id>.png（png_nb/newyear/sprites/it_*.png の写し・砦化 = it_fort・要塞化 = it_fortress）
 */
import type { NyItemId } from './nyApi';
import { NY_ASSET } from './nyTeams';

/** how: cell = 盤面でマスを選ぶ（M13）／now = その場で使う／team = チームを選ぶ／member = 人を選ぶ／brief = 攻撃の BRIEFING で付ける */
export const NY_ITEMS: { id: NyItemId; name: string; how: 'cell' | 'now' | 'team' | 'member' | 'brief'; text: string }[] = [
  { id: 'torpedo', name: '魚雷', how: 'cell', text: '自軍のマスの隣にある敵のマスを 1 つ選び、そのマスの守備スコアを 30% 下げます。挑戦回数は使いません。要塞化したマスには使えません。' },
  { id: 'scout', name: '偵察', how: 'now', text: '使った時から次の 5:00 まで、盤面の霧がすべて晴れます。チームの全員の盤面に効きます。' },
  { id: 'mine', name: '機雷', how: 'cell', text: '自軍のマスを 1 つ選んで置きます。次にそのマスに挑戦した敵は攻撃スコアが 20% 下がります。機雷はそこで消えます。ほかのチームには見えません。マスを取られたときも消えます。' },
  { id: 'fortress', name: '要塞化', how: 'cell', text: '自軍のマスを 1 つ選びます。48 時間、そのマスは攻撃でも包囲でも取られません。ボスによる守備スコアの削りは受けます。本陣とボスのマスには使えません。' },
  { id: 'reinforce', name: '増援', how: 'now', text: 'その日の挑戦回数が 1 回増えます。次の 5:00 までに使わなかった分は消えます。' },
  { id: 'resortie', name: '再出撃', how: 'cell', text: '一度挑戦したマスを 1 つ選び、もう 1 回挑戦できます。ボスのマスには使えません。' },
  { id: 'subvert', name: '調略', how: 'member', text: '4 人以上いる敵チームから 1 人を選び、自分のチームへ移します。それまでに取ったマスと貢献は元のチームに残ります。同じ人が移るのは 1 回まで、同じチームから移るのも 1 回までです。' },
  { id: 'bombard', name: '艦砲射撃', how: 'cell', text: '盤面のどこでも 1 マスを選びます。そのマスと隣の 6 マスが中立に戻ります。自軍のマスも中立になり、要塞化も解けます。本陣とボスのマスは変わりません。' },
  { id: 'toride', name: '砦化', how: 'cell', text: '自軍のマスを 1 つ選びます。24 時間、そのマスの守備スコアが 20% 上がり、隣の自軍のマスの守備スコアも 5% 上がります（5% は重なりません）。マスを取られると終わります。' },
  { id: 'allout', name: '総攻撃', how: 'brief', text: '攻撃を始める前の画面（BRIEFING）で付けます。その 1 回の攻撃スコアが 20% 上がり、倍率の上限 1.5 倍を超えて最大 1.7 倍になります。ボスには使えません。1 回の挑戦に 1 つまでです。' },
  { id: 'capture', name: '拿捕', how: 'team', text: '敵チームを 1 つ選び、そのチームの子が持つアイテムから 1 つをランダムに奪います。奪われた子には知らせが届きます。相手が何も持っていないときは、拿捕は使われずに残ります。拿捕は奪えません。' },
];
export const nyItem = (id: NyItemId) => NY_ITEMS.find((x) => x.id === id) ?? NY_ITEMS[0];
export const nyItemImg = (id: NyItemId) => `${NY_ASSET}items/${id}.png`;
/** 使えなかった理由（Proxy の why）*/
export const ITEM_WHY: Record<string, string> = {
  NO_ITEM: 'このアイテムはもう持っていません。',
  BAD_CELL: 'このマスには使えません。',
  NOT_ADJACENT: '自軍のマスの隣にある敵のマスにだけ使えます。',
  FORT: '要塞化したマスには使えません。',
  MARKED: 'このマスにはもう付いています。',
  ACTIVE: '霧はもう晴れています（チームのだれかが使いました）。',
  BAD_TEAM: 'このチームは選べません。',
  BAD_TARGET: 'この人は移せません。',
  EMPTY: '',
  RETRY: '盤面が変わりました。もう一度選んでください。',
  CLOSED: 'イベントは終わりました。',
};
