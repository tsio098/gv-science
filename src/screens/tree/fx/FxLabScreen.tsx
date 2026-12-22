/**
 * ANCHOR TREE — 演出の確認（先生用アカウントだけ・2026-10-17 夕方 先生の依頼）。
 * 5 つの演出（＋総合優勝のプレミアム）を見本のデータで何度でも再生する。既読（/tree/events/seen）にはしない。
 * 通知（トロフィー・お知らせ）の確認（2026-10-19 先生の依頼）: 見本 25 種（2026-10-19 残念トロフィー 3・LEVEL 30 2・2026-10-20 季節イベント 4 を追加）・効果音 ON/OFF・ゆっくり再生（1/4）・音だけ鳴らす。
 * 実機（LINE 内ブラウザ・iPhone）でコマ送りと音を確かめるための画面。
 */
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { SEQ, reducedMotion, setSoundOn, sfx, soundOn, type SfxName } from '../trophy/sfx';
import { setToastSpeed } from '../trophy/labSpeed';
import { sfxFor } from '../trophy/useToasts';
import type { ArenaSeason, TreeEvent, TrophyGet } from '../../../lib/treeApi';
import type { ToastItem } from '../trophy/toastQueue';
import { bottleClearToast, bottleMysteryToast, bottleNewToast, bottleReturnedToast, eventClearToast, eventTicketToast, level50Toast, noticeToast, trophyToast, xmasNoticeToast, xmasPartyToast, xmasTrophyToast, nyNoticeToast, nyTrophyToast } from '../trophy/toastItems';
import type { NyNoticeItem } from '../../../lib/treeApi';
import { Ico } from '../TreeIcons';
import { rootClass } from '../treeTheme';
import { FxScreen } from './FxScreen';
import { EV_TROPHY_NAME } from '../event/evTheme';
import { preloadFxImages } from './fxKit';

interface Props {
  grade: string;
  nickname: string;
  subject: string;
  subjectName: string;
  /** いまのシーズン（アリーナの無い科目・古い Proxy は null → 見本の日付）*/
  season: ArenaSeason | null;
  /** チケットの見本（半券を切るテスト）へ */
  onTickets?: () => void;
  /** 通知（トロフィー・お知らせ）の見本をキューに入れる（既読にしない・2026-10-19）*/
  onToasts?: (items: ToastItem[]) => void;
  onBack: () => void;
}

const DAY = 86400_000;
// 節目の生き物の登場の見本（xmas のチャンク・押したときだけ読む）
const SeaPreview = lazy(() => import('../event/xmas/XmasSea').then((m) => ({ default: m.SeaPreview })));
const LivePreview = lazy(() => import('../event/xmas/XmasLive').then((m) => ({ default: m.LivePreview })));
const NySunrise = lazy(() => import('../event/newyear/NySunrise').then((m) => ({ default: m.NySunrise })));
const SEA_NS = [10, 25, 50, 80, 100];

/** 見本のシーズン（n 番目・2 週間）。今シーズンが分かればそれを基準にする */
function seasonAt(base: ArenaSeason | null, offset: number): ArenaSeason {
  const len = 14 * DAY;
  const start = (base ? base.start : Date.now() - 3 * DAY) + offset * len;
  const n = Math.max(1, (base ? base.n : 1) + offset);
  return { n, key: new Date(start + 9 * 3600_000).toISOString().slice(0, 10), start, end: start + len };
}

/** 音だけ鳴らすボタン（どの通知で鳴る音か）*/
const SOUNDS: { name: SfxName; label: string }[] = [
  { name: 'bronze', label: 'ブロンズ' },
  { name: 'silver', label: 'シルバー' },
  { name: 'gold', label: 'ゴールド' },
  { name: 'platinum', label: 'プラチナ' },
  { name: 'firstSelf', label: 'ファースト（自分）' },
  { name: 'firstOther', label: 'ファースト（ほかの人）' },
  { name: 'node', label: '解放・マスター' },
  { name: 'rank', label: '順位アップ' },
  { name: 'rankDown', label: '順位ダウン' },
  { name: 'news', label: '新着' },
  { name: 'progress', label: '80% に届いた' },
  { name: 'arena', label: 'アリーナ（最終日・順位）' },
  { name: 'teacher', label: '先生の記録' },
  { name: 'oops', label: '残念トロフィー' },
  // LEVEL 50（2026-10-22）は LEVEL 30 と同じ音
  { name: 'level30', label: 'LEVEL 50' },
  { name: 'evClear', label: 'EVENT CLEAR!!' },
  { name: 'evTicket', label: 'TICKET GET!' },
];
const SOUND_LABEL = Object.fromEntries(SOUNDS.map((x) => [x.name, x.label])) as Record<SfxName, string>;

const NY_LAB_TEAM = { slot: 0, name: '紅潮丸' };

export function FxLabScreen({ grade, nickname, subject, subjectName, season, onTickets, onToasts, onBack }: Props) {
  const demoN = useRef(0);
  const [sound, setSound] = useState(soundOn);
  const [slow, setSlow] = useState(false);
  const reduced = reducedMotion();
  // この画面を閉じたら速さを戻す（生徒と同じ通常の速さ）
  useEffect(() => () => setToastSpeed(1), []);
  // n: 同じ演出をもう一度押したときも最初から再生し直す
  const [playing, setPlaying] = useState<{ ev: TreeEvent; n: number } | null>(null);
  const [sea, setSea] = useState<number | null>(null);
  /** ライブの見本（0 = 閉じている・押すたびに最初から）*/
  const [live, setLive] = useState(0);
  /** お正月 元日の初日の出（R05）の見本（既読もトロフィーも送らない）*/
  const [sunrise, setSunrise] = useState(0);
  const who = { subject, grade, nickname };
  const cur = seasonAt(season, 0);
  const prev = seasonAt(season, -1);
  const items: { label: string; ev: TreeEvent }[] = [
    { label: 'ABYSS 解放', ev: { ...who, key: 'lab:abyss', type: 'unlock_abyss' } },
    { label: 'アリーナ解放', ev: { ...who, key: 'lab:arena', type: 'unlock_arena', season: cur } },
    { label: 'シーズン優勝', ev: { ...who, key: 'lab:champion', type: 'champion', season: prev, score: 812 } },
    { label: '総合優勝（通常）', ev: { ...who, key: 'lab:grand', type: 'grand', pair: [seasonAt(season, -2), prev], score: 1540, ticket: { id: 'lab', premium: false } } },
    { label: '総合優勝（プレミアム）', ev: { ...who, key: 'lab:grand-p', type: 'grand', pair: [seasonAt(season, -2), prev], score: 1880, ticket: { id: 'lab', premium: true } } },
    { label: '新シーズン開始', ev: { ...who, key: 'lab:season', type: 'season_start', season: cur } },
  ];

  // 通知の見本（キーを毎回変えて何度でも出す。trophy / noticeKey を外して既読・詳細に行かない）
  const demo = (list: ToastItem[]) => {
    const n = ++demoN.current;
    // 季節イベントの見本は科目を外す（EVENT CLEAR!! をタップしてもイベント画面へ行かない）
    onToasts?.(list.map((t) => ({ ...t, key: `demo:${n}:${t.key}`, trophy: undefined, noticeKey: undefined, ...(t.ev ? { ev: { ...t.ev, subject: '' } } : {}), ...(t.xmas ? { xmas: { ...t.xmas, seenKey: undefined, open: undefined } } : {}) })));
  };
  const tg = (grade: TrophyGet['grade'], name: string, pt: number, note: string | null = null): ToastItem =>
    trophyToast({ subject, id: name, grade, name, pt, first: grade === 'F', desc: '', ...(grade === 'Z' ? { oops: true, note } : {}) }, subjectName);
  const notes: { label: string; items: () => ToastItem[] }[] = [
    { label: 'ブロンズ', items: () => [tg('B', 'すべては最善', 1)] },
    { label: 'シルバー（13 字は 13px）', items: () => [tg('S', '明日も、明日も、また明日も', 2)] },
    { label: 'ゴールド', items: () => [tg('G', '大地もそのすべても君のもの', 6)] },
    { label: 'プラチナ', items: () => [tg('P', '時よ止まれ、お前は美しい', 20)] },
    { label: 'ファースト（自分）', items: () => [tg('F', 'われ発見せり', 12)] },
    {
      label: 'ファースト（ほかの人）',
      items: () => [noticeToast({ key: 'first', type: 'first_broadcast', subject, holder: { grade: 'H3', nickname: 'たまき' }, trophy: { id: 'f', name: 'われ発見せり', desc: 'ROUTE の全分野をマスター' } }, subjectName)!],
    },
    { label: 'NODE OPEN（分野の解放）', items: () => [{ key: 'node', kind: 'node', head: 'NODE OPEN!', main: '気体の性質', sub: `${subjectName} · ROUTE` }] },
    { label: 'MASTER（種別のマスター）', items: () => [{ key: 'master', kind: 'master', head: 'MASTER!', main: '非金属 · 正誤', sub: 'マスター度 80%' }] },
    { label: 'RANK UP（順位アップ）', items: () => [{ key: 'rank', kind: 'rank', head: 'RANK UP!', main: '非金属 7 位 → 5 位', sub: '38 人中' }] },
    {
      label: 'RANK UP（分野＋科目ランキング）',
      items: () => [
        { key: 'rank2', kind: 'rank', head: 'RANK UP!', main: '非金属 7 位 → 5 位', sub: '38 人中' },
        { key: 'rankS', kind: 'rank', head: 'RANK UP!', main: `${subjectName} 12 位 → 9 位`, sub: '科目ランキング · 38 人中' },
      ],
    },
    { label: 'RANK DOWN（順位ダウン）', items: () => [noticeToast({ key: 'rd', type: 'rank_down', subject, rank: 7, prevRank: 5, of: 38 }, subjectName)!] },
    {
      label: 'RANK DOWN（分野ランキング・2 分野）',
      items: () => [
        noticeToast({ key: 'rdf1', type: 'field_rank_down', subject, field: 'a', fieldName: '化学結合と結晶', rank: 5, prevRank: 3, of: 38 }, subjectName)!,
        noticeToast({ key: 'rdf2', type: 'field_rank_down', subject, field: 'b', fieldName: '化学結合と結晶の性質', rank: 15, prevRank: 12, of: 38 }, subjectName)!,
      ],
    },
    { label: 'NEW（新着）', items: () => [{ key: 'news', kind: 'news', head: 'NEW +3', main: '非金属に新着 3 問', sub: `${subjectName} · ROUTE` }] },
    { label: 'PROGRESS（80% に届いた）', items: () => [{ key: 'near', kind: 'progress', head: 'PROGRESS 40/50', main: '待て、そして希望せよ', prog: { now: 40, max: 50 } }] },
    { label: 'LAST DAY（アリーナ最終日）', items: () => [noticeToast({ key: 'ld', type: 'arena_last_day', subject, season: cur }, subjectName)!] },
    {
      label: 'RANKING UPDATE（アリーナの順位）',
      items: () => [noticeToast({ key: 'ar', type: 'arena_rank', subject, season: cur, rank: 4, prevRank: 3, of: 21, leader: { grade: 'H3', nickname: 'たまき' }, leaderChanged: true }, subjectName)!],
    },
    { label: 'TEACHER RECORD（先生の記録）', items: () => [noticeToast({ key: 'tr', type: 'teacher_record', subject, season: cur, score: 912 }, subjectName)!] },
    { label: '2 件（次がのぞく）', items: () => [tg('S', 'その倍の速さで走れ', 2), tg('B', 'すべては最善', 1)] },
    { label: '3 件まとめて（ほか n 件）', items: () => [tg('B', 'すべては最善', 1), tg('S', 'その倍の速さで走れ', 2), tg('G', '時は金なり', 6)] },
    // 2026-10-19 残念トロフィー・LV.30 チケット（2026-10-22 から LEVEL 50・LV.50 チケット。LEVEL 30 の見本は消した）
    { label: '残念トロフィー（セット）', items: () => [tg('Z', 'すべて失われたわけではない', 0)] },
    { label: '残念トロフィー（ランキング）', items: () => [tg('Z', '高ぶりは滅びに先立つ', 0, `${subjectName} 1 位 → 6 位`)] },
    { label: '残念トロフィー（正答率）', items: () => [tg('Z', '二度あることは三度ある', 0, '直近 3 セットの平均 27%')] },
    { label: 'LEVEL 50（タップでチケット）', items: () => [level50Toast({ subject }, subjectName)] },
    { label: 'トロフィー + 残念 + LEVEL 50（並び）', items: () => [level50Toast({ subject }, subjectName), tg('Z', 'ホメロスも居眠りする', 0), tg('G', '時は金なり', 6)] },
    // 2026-10-20 季節イベント（ハロウィン）: EVENT CLEAR!!（初めての 100% = トロフィー ＋ アイコン / 2 科目目 = EVENT トロフィー）・TICKET GET!
    {
      label: 'EVENT CLEAR!!（初めて・トロフィー ＋ アイコン）',
      items: () => [eventClearToast({ subject, id: 'ev_halloween', grade: 'E', name: EV_TROPHY_NAME.halloween?.[subject] ?? 'EVENT トロフィー', pt: 0, first: false, desc: '', event: true, firstIcon: true }, subjectName)],
    },
    {
      label: 'EVENT CLEAR!!（2 科目目）',
      items: () => [eventClearToast({ subject, id: 'ev_halloween', grade: 'E', name: EV_TROPHY_NAME.halloween?.[subject] ?? 'EVENT トロフィー', pt: 0, first: false, desc: '', event: true, firstIcon: false }, subjectName)],
    },
    {
      label: 'TICKET GET!（10/31 のみ使用可能）',
      items: () => [eventTicketToast({ subject, eventId: 'halloween-2026', usableFrom: Date.parse('2026-10-31T00:00:00+09:00'), kind: 'halloween' }, subjectName)],
    },
    {
      label: 'トロフィー + LEVEL 50 + EVENT CLEAR!! + TICKET GET!（並び）',
      items: () => [
        eventTicketToast({ subject, eventId: 'halloween-2026', usableFrom: Date.parse('2026-10-31T00:00:00+09:00'), kind: 'halloween' }, subjectName),
        eventClearToast({ subject, id: 'ev_halloween', grade: 'E', name: EV_TROPHY_NAME.halloween?.[subject] ?? 'EVENT トロフィー', pt: 0, first: false, desc: '', event: true, firstIcon: true }, subjectName),
        level50Toast({ subject }, subjectName),
        tg('G', '時は金なり', 6),
      ],
    },
    // 2026-10-25 Message in a Bottle（ボード Nodes / FX_bottle / FX_trophy）。確認用なので既読のキーは送らない（seenKey を外す）
    { label: 'NEW BOTTLE!（未読 2 本）', items: () => [labBottle(bottleNewToast({ unread: 2, newKey: `lab-bottle-new:${Date.now()}` }, [subjectName, '生物基礎']))] },
    { label: '???（50 pt・招待状とは書かない）', items: () => [labBottle(bottleMysteryToast(`lab-bottle-mystery:${Date.now()}`))] },
    { label: 'RETURNED（相手が見つからなかった・音なし）', items: () => [labBottle(bottleReturnedToast(subjectName))] },
    {
      label: 'EVENT CLEAR!!（金のボトル・2 科目まとめ）',
      items: () => [
        labBottle(
          bottleClearToast(
            [
              { subject, id: 'ev_bottle', grade: 'E', name: EV_TROPHY_NAME.bottle?.[subject] ?? 'EVENT トロフィー', pt: 6, first: false, desc: '', event: true, eventKind: 'bottle' } as TrophyGet,
              { subject: 'earth-basic', id: 'ev_bottle', grade: 'E', name: EV_TROPHY_NAME.bottle?.['earth-basic'] ?? '', pt: 6, first: false, desc: '', event: true, eventKind: 'bottle' } as TrophyGet,
            ],
            [subjectName, '地学基礎'],
          ),
        ),
      ],
    },
    // 2026-11-12 欠片の隠しトロフィー（招待状の欠片がみんなでそろった・化学・生物）
    {
      label: 'HIDDEN TROPHY!!（欠片がそろった・化学 ＋ 生物）',
      items: () => [
        labBottle(
          bottleClearToast(
            [
              { subject: 'chemistry', id: 'ev_bottle_frag', grade: 'E', name: '深淵もまた汝を覗く', pt: 6, first: false, desc: '', event: true, eventKind: 'bottle' } as TrophyGet,
              { subject: 'biology', id: 'ev_bottle_frag', grade: 'E', name: '人はみな大陸のひとかけら', pt: 6, first: false, desc: '', event: true, eventKind: 'bottle' } as TrophyGet,
            ],
            ['化学', '生物'],
          ),
        ),
      ],
    },
    // 2026-12-05 クリスマス（ボード R02・E01 のトースト）: トロフィー（EVENT・SECRET・FIRST・OOPS）と塾全体の出来事
    { label: 'クリスマス EVENT（1 pt）', items: () => [xmasTrophyToast({ subject, id: 'x_orn15', grade: 'E', name: 'あなたがたは|世の光である', pt: 1, desc: 'オーナメント 15 個（その科目）' })] },
    { label: 'クリスマス SECRET（6 pt）', items: () => [xmasTrophyToast({ subject, id: 'x_bells', grade: 'E', name: 'カーン、ゴーン、|鐘よ鳴れ！|ああ、すばらしい！', pt: 6, desc: '鐘を鳴らした 5 人' })] },
    { label: 'クリスマス FIRST（12 pt）', items: () => [xmasTrophyToast({ subject, id: 'f_x_gold', grade: 'F', name: '私たちは東方で|その方の星を見た', pt: 12, desc: '初の金のオーナメント' })] },
    { label: 'クリスマス OOPS（79 点）', items: () => [xmasTrophyToast({ subject, id: 'z_x_79', grade: 'Z', name: 'ばかばかしい！|くだらん！', pt: 0, desc: '79 点（あと少しで届かない）' })] },
    {
      label: 'クリスマス 節目・鐘・箱・扉',
      items: () => [
        xmasNoticeToast({ key: 'xmas_ms:25', type: 'milestone', n: 25, count: 25, full: 400 })!,
        xmasNoticeToast({ key: 'xmas_bells:1', type: 'bells' })!,
        xmasNoticeToast({ key: 'xmas_box:1', type: 'box' })!,
        xmasNoticeToast({ key: 'xmas_door:1', type: 'door' })!,
      ],
    },
    { label: 'クリスマス 250 個（TOWER FULL）', items: () => [xmasNoticeToast({ key: 'xmas_tower:1', type: 'tower' })!] },
    { label: 'クリスマス 100%（LET THERE BE LIGHT）', items: () => [xmasNoticeToast({ key: 'xmas_full:1', type: 'full' })!] },
    { label: 'クリスマス BOSS CLEAR!', items: () => [xmasNoticeToast({ key: 'xmas_boss:1', type: 'boss', by: { grade: 'H3', nickname: 'たまき' } })!] },
    { label: 'クリスマス チケットの節目（PARTY のトースト）', items: () => [xmasPartyToast(3, true)] },
    ...SEA_NS.map((n) => ({ label: `クリスマス 節目 ${n}（生き物のトースト）`, items: () => [xmasNoticeToast({ key: `xmas_ms:${n}`, type: 'milestone', n, count: n, full: 400 })!] })),
    {
      label: 'クリスマス PRESENT（当選）/ THANK YOU',
      items: () => [
        xmasNoticeToast({ key: 'xmas_lottery:1', type: 'lottery', winners: 3, won: { id: 'lab', variant: 1, usableFrom: Date.parse('2026-12-26T00:00:00+09:00'), usableUntil: Date.parse('2026-12-27T00:00:00+09:00'), usedAt: null } })!,
        xmasNoticeToast({ key: 'xmas_lottery:2', type: 'lottery', winners: 3, won: null })!,
      ],
    },
    {
      label: 'クリスマス 箱が届いた・光の糸・ライブを見逃した',
      items: () => [xmasNoticeToast({ key: 'xmas_gift:lab', type: 'gift', id: 'lab' })!, xmasNoticeToast({ key: 'xmas_thread:1', type: 'thread' })!, xmasNoticeToast({ key: 'xmas_live_missed:1', type: 'live_missed' })!],
    },
    // 2026-12-19 お正月（ボード ⑩ R02 の 22 枚）: トロフィー 4 枚・出来事。既読を送らない・タップで移動しない
    {
      label: 'お正月 トロフィー（EVENT・SECRET・FIRST・OOPS）',
      items: () => [
        nyLab(nyTrophyToast({ subject, id: 'ny_cap1', grade: 'E', name: 'この静かな海に|入ったのは、|われらが最初', pt: 1, desc: '初めてマスを占領' })),
        nyLab(nyTrophyToast({ subject, id: 'ny_kraken', grade: 'E', name: '咆哮とともに浮かび、|海の上に果てる', pt: 6, desc: 'ボスにとどめ' })),
        nyLab(nyTrophyToast({ subject, id: 'f_ny_mvp', grade: 'F', name: '私はわが魂の船長', pt: 12, desc: '全体の MVP' })),
        nyLab(nyTrophyToast({ subject, id: 'z_ny_59', grade: 'Z', name: 'こんなに近く、|こんなに遠く', pt: 0, desc: 'あと 1 問で占領できない' })),
      ],
    },
    { label: 'お正月 ENTRY・TEAM・DRAFT', items: () => nyNotes([
      { key: 'ny_entry:1', type: 'entry', until: Date.parse('2026-12-24T00:00:00+09:00') },
      { key: 'ny_entry:last', type: 'entry', until: Date.parse('2026-12-24T00:00:00+09:00'), last: true },
      { key: 'ny_team:1', type: 'team', how: 'added', team: NY_LAB_TEAM, lead: 'かいと' },
      { key: 'ny_team:1', type: 'team', how: 'assigned', team: NY_LAB_TEAM, size: 6, lv: 2 },
      { key: 'ny_draft:1', type: 'draft', team: NY_LAB_TEAM, until: Date.now() + 2 * 3600e3 },
    ]) },
    { label: 'お正月 開戦（RULE THE WAVES）', items: () => nyNotes([{ key: 'ny_start:1', type: 'start', team: NY_LAB_TEAM, until: Date.parse('2027-01-05T05:00:00+09:00') }]) },
    { label: 'お正月 TAKEN（1 マス・3 マス）・DAY', items: () => nyNotes([
      { key: 'ny_taken:0-1', type: 'taken', team: NY_LAB_TEAM, n: 1, by: [{ slot: 1, team: '青嵐', n: 1 }], one: { team: '青嵐', slot: 1, name: 'かいと', before: 82, after: 86.1 } },
      { key: 'ny_taken:0-4', type: 'taken', team: NY_LAB_TEAM, n: 3, by: [{ slot: 1, team: '青嵐', n: 2 }, { slot: 2, team: '翠雨', n: 1 }] },
      { key: 'ny_day:5', type: 'day', day: 5, team: NY_LAB_TEAM, rank: 2, count: 38, plus: 6, minus: 2 },
    ]) },
    { label: 'お正月 DUEL（敗れた・守った）', items: () => nyNotes([
      { key: 'ny_duel:a', type: 'duel', foe: { name: 'かいと', team: '青嵐' }, lost: true, took: 2 },
      { key: 'ny_duel:b', type: 'duel', foe: { name: 'まりな', team: '翠雨' }, lost: false, took: 0 },
    ]) },
    { label: 'お正月 BOSS・BOSS DOWN', items: () => nyNotes([
      { key: 'ny_boss6:1', type: 'boss6' },
      { key: 'ny_bossdown:a', type: 'bossdown', boss: 0, took: true, by: 'まりな', me: false },
    ]) },
    // 終わり（1/5 5:00 のあと・R02 の並び）: 優勝チーム = RESULT → VICTORY → トロフィー → OTOSHIDAMA／ほか = RESULT → トロフィー → MINI
    { label: 'お正月 終わり（優勝チーム）', items: () => [
      ...nyNotes([{ key: 'ny_result:1', type: 'result', team: NY_LAB_TEAM, rank: 1, count: 142, winner: { ...NY_LAB_TEAM, count: 142 }, mvp: 420, days: 8 }]),
      ...nyNotes([{ key: 'ny_victory:1', type: 'victory', team: NY_LAB_TEAM }]),
      nyLab(nyTrophyToast({ subject, id: 'ny_win', grade: 'E', name: '波を統べよ', pt: 6, desc: '優勝チーム' })),
      ...nyNotes([{ key: 'ny_ticket:1', type: 'ticket', from: Date.parse('2027-01-07T00:00:00+09:00'), until: Date.parse('2027-01-08T00:00:00+09:00') }]),
    ] },
    { label: 'お正月 終わり（ほかのチーム・全日参戦）', items: () => [
      ...nyNotes([{ key: 'ny_result:1', type: 'result', team: { slot: 3, name: '青嵐' }, rank: 2, count: 96, winner: { ...NY_LAB_TEAM, count: 142 }, mvp: 260, days: 11 }]),
      nyLab(nyTrophyToast({ subject, id: 'ny_days6', grade: 'E', name: '各員がその務めを|果たすことを期待する', pt: 1, desc: '6 日 参戦' })),
      ...nyNotes([{ key: 'ny_mini:1', type: 'mini', days: 11, from: Date.parse('2027-01-07T00:00:00+09:00'), until: Date.parse('2027-01-08T00:00:00+09:00') }]),
    ] },
    { label: 'お正月 SUPPLY・CAPTURED', items: () => nyNotes([
      { key: 'ny_supply:1', type: 'supply', items: ['torpedo'], held: 3 },
      { key: 'ny_captured:1', type: 'captured', items: ['torpedo'] },
    ]) },
    {
      label: 'クリスマス 金のおすそわけが届いた（G01）',
      items: () => [xmasNoticeToast({ key: 'xmas_ggift:lab', type: 'ggift', id: 'lab', from: { grade: '高3', nickname: 'ガザミ' } })!],
    },
  ];

  /** お正月の見本: 既読を送らない・タップで移動しない・キーを毎回変える */
  function nyLab(t: ToastItem): ToastItem {
    return { ...t, key: `${t.key}:lab:${Date.now()}:${Math.random()}`, trophy: undefined, moreTrophies: undefined, ny: t.ny ? { ...t.ny, open: null, seenKeys: undefined, until: undefined } : undefined };
  }
  function nyNotes(list: NyNoticeItem[]): ToastItem[] {
    return list.map((n) => nyNoticeToast(n)).filter((t): t is ToastItem => !!t).map(nyLab);
  }

  /** 確認用: 既読（/tree/events/seen・トロフィー）を送らない・キーを毎回変える */
  function labBottle(t: ToastItem): ToastItem {
    return { ...t, key: `${t.key}:lab:${Date.now()}`, trophy: undefined, moreTrophies: undefined, bottle: t.bottle ? { ...t.bottle, seenKey: undefined } : undefined };
  }

  return (
    <div className={rootClass('tr-rank')}>
      <div className="tr-rank-head">
        <button type="button" className="tr-iconbtn" aria-label="戻る" onClick={onBack}>
          <Ico id="i-back" size={20} />
        </button>
        <div className="tr-rank-title">
          <Ico id="i-star" size={18} />
          <span>演出の確認（先生用）</span>
        </div>
      </div>
      <div className="tr-rank-body">
        {onToasts && (
          <div className="tr-fxlab">
            <div className="tr-note" style={{ color: 'inherit', fontWeight: 700 }}>通知（トロフィー・お知らせ）</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={sound ? 'tr-cta' : 'tr-ghost'}
                style={{ flex: 1, minWidth: 140 }}
                aria-pressed={sound}
                onClick={() => {
                  setSoundOn(!sound);
                  setSound(!sound);
                }}
              >
                効果音 {sound ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={slow ? 'tr-cta' : 'tr-ghost'}
                style={{ flex: 1, minWidth: 140 }}
                aria-pressed={slow}
                onClick={() => {
                  setToastSpeed(slow ? 1 : 0.25);
                  setSlow(!slow);
                }}
              >
                {slow ? 'ゆっくり（1/4）' : '通常の速さ'}
              </button>
            </div>
            <div className="tr-note">
              ボタンを押すと左上に出ます（生徒の画面と同じ部品・既読にはしません）。ゆっくり（1/4）は動きと表示時間を 4 倍にします（音は鳴る時刻だけ遅らせ、音そのものは通常の速さ）。効果音の ON / OFF はツリーの「…」と同じ設定です。
            </div>
            <div className="tr-note">
              音が鳴らないとき: iPhone・iPad は本体の消音モード（マナーモード）だと鳴りません。音量ボタンで音量も確かめてください。LINE を開いて最初の 1 回は画面のどこかをタップしてから鳴ります（生徒もツリーを開いた直後の通知は無音のことがあります）。
            </div>
            {reduced && (
              <div className="tr-note" style={{ color: '#FFB38A' }}>
                この端末は「視差効果を減らす」が ON なので、通知は動かさず最後の形だけ出し、音も鳴らしません（生徒の端末でも同じ扱い）。動きと音を確かめるときは 設定 → アクセシビリティ → 動作 → 視差効果を減らす を OFF にしてください。
              </div>
            )}
            {notes.map((n) => (
              <button key={n.label} type="button" className="tr-ghost" onClick={() => demo(n.items())}>
                {n.label}
                <span style={{ fontSize: 11, opacity: 0.6, marginLeft: 6 }}>♪ {SOUND_LABEL[sfxFor(n.items()[0]!)]}</span>
              </button>
            ))}
            <div className="tr-note" style={{ marginTop: 6 }}>音だけ鳴らす</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
              {SOUNDS.map((x) => (
                <button key={x.name} type="button" className="tr-ghost" onClick={() => sfx(SEQ[x.name] as Parameters<typeof sfx>[0], 0.05)}>
                  ♪ {x.label}
                </button>
              ))}
            </div>
            <div className="tr-note" style={{ marginTop: 10, color: 'inherit', fontWeight: 700 }}>演出（全画面）</div>
          </div>
        )}
        <div className="tr-note">見本のデータで再生します。生徒の既読には影響しません。画面をタップすると最後の状態へ飛びます。</div>
        <div className="tr-fxlab">
          {items.map((it) => (
            <button
              key={it.ev.key}
              type="button"
              className="tr-ghost"
              onPointerDown={() => void preloadFxImages()}
              onClick={() => setPlaying((p) => ({ ev: it.ev, n: (p?.n ?? 0) + 1 }))}
            >
              {it.label}
            </button>
          ))}
          {SEA_NS.map((n) => (
            <button
              key={`sea${n}`}
              type="button"
              className="tr-ghost"
              onClick={() => {
                setSea(n);
                // トーストも一緒に（生徒の画面と同じ）
                demo([xmasNoticeToast({ key: `xmas_ms:${n}`, type: 'milestone', n, count: n, full: 400 })!]);
              }}
            >
              クリスマス 節目 {n} の生き物（登場）
            </button>
          ))}
          <button
            type="button"
            className="tr-ghost"
            onClick={() => {
              setSea(0); // 0 = PARTY（トーストは SeaPreview の onToast＝主役が跳ね上がる 7.2 秒）
            }}
          >
            クリスマス チケットの節目（海のみんなとサカバンバスピスの PARTY）
          </button>
          <button type="button" className="tr-ghost" onClick={() => setLive((n) => n + 1)}>
            クリスマス ライブ（12/23 23:00・隠しトロフィー → ミニチケット）
          </button>
          <button type="button" className="tr-ghost" onClick={() => setSunrise((n) => n + 1)}>
            お正月 元日の初日の出（R05・約 11 秒・10.6 秒からタップで閉じる）
          </button>
          {onTickets && (
            <button type="button" className="tr-ghost" onClick={onTickets}>
              <Ico id="i-ticket" size={16} />
              チケットの見本（半券を切るテスト）
            </button>
          )}
        </div>
      </div>
      {sea != null && (
        <Suspense fallback={null}>
          <SeaPreview key={sea} n={sea} onClose={() => setSea(null)} onToast={sea === 0 ? () => demo([xmasPartyToast(3, true)]) : undefined} />
        </Suspense>
      )}
      {live > 0 && (
        <Suspense fallback={null}>
          <LivePreview key={live} onClose={() => setLive(0)} onToasts={demo} />
        </Suspense>
      )}
      {sunrise > 0 && (
        <Suspense fallback={null}>
          <NySunrise key={sunrise} onShown={() => {}} onClose={() => setSunrise(0)} />
        </Suspense>
      )}
      {playing && <FxScreen key={`${playing.ev.key}:${playing.n}`} event={playing.ev} subjectName={subjectName} onClose={() => setPlaying(null)} />}
    </div>
  );
}
