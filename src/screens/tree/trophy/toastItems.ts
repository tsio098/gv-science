/**
 * API の応答 → 通知（ToastItem）。文言はボード「通知のバリエーション」（実装手順_トロフィー §5.4・§5.5）。
 */
import type { ArenaSeason, Level30Got, Level50Got, QType, SubmitResult, TreeManifest, TreeNotice, TreeProgress, TreeStage, TrophyGet, TrophyItem, TrophyNear, XmasNoticeItem, NyNoticeItem } from '../../../lib/treeApi';
import { NY_BOSS_NAMES, BOSS_IMG } from '../event/newyear/board/nyWorld';
import { nyItem, nyItemImg } from '../event/newyear/nyItemText';
import type { NyItemId } from '../event/newyear/nyApi';
import { FIELD_TEST, gradeLabel } from '../../../lib/treeApi';
import { MASTER_AT, fmtScore } from '../treeTheme';
import type { ToastItem } from './toastQueue';

const SHORT_TYPE: Record<QType, string> = { tf: '正誤', calc: '計算', reason: '考察' };
const seasonLabel = (s: ArenaSeason) => (s.n >= 1 ? `SEASON ${s.n}` : 'PRE SEASON');
const who = (h: { grade: string; nickname: string }) => `${gradeLabel(h.grade)} ${h.nickname}`.trim();

/**
 * 季節イベントの EVENT CLEAR!!（EVENT トロフィー ＋ 初めてなら錨のアイコン・2026-10-20）。既読はトロフィーと同じ（trophy:{科目}:{id}）。
 * 札はアカウントで初めての 100% なら「{科目} · トロフィー ＋ アイコン」、2 科目目からは「{科目} · EVENT トロフィー」
 */
export function eventClearToast(t: TrophyGet, subjectName: string, kind = t.eventKind || 'halloween'): ToastItem {
  if (kind === 'bottle') return bottleClearToast([t], [subjectName]);
  return {
    key: `trophy:${t.subject}:${t.id}`, kind: 'evClear', grade: 'E', head: 'EVENT CLEAR!!', main: t.name,
    sub: t.firstIcon ? `${subjectName} · トロフィー ＋ アイコン` : `${subjectName} · EVENT トロフィー`,
    trophy: { subject: t.subject, id: t.id },
    ev: { kind, subject: t.subject, stamp: '100%', firstIcon: !!t.firstIcon },
  };
}

/** 季節イベントの TICKET GET!（テスト合格・イベント限定チケット）。既読は evticket:{科目}:{イベント}（提出の直後もツリーを開いたときも同じキー）*/
export function eventTicketToast(g: { subject: string; eventId: string; usableFrom: number | null; kind?: string | null }, subjectName: string): ToastItem {
  const key = `evticket:${g.subject}:${g.eventId}`;
  const d = g.usableFrom ? new Date(g.usableFrom + 9 * 3600_000) : null;
  const stamp = d ? `${d.getUTCMonth() + 1}/${d.getUTCDate()}` : '';
  return {
    key, noticeKey: key, kind: 'evTicket', head: 'TICKET GET!', main: `${subjectName} · ボーナスチケット`,
    // 使える日が無い（usableFrom が null）ときは日付の部分を出さない（2026-10-22 修正: 「 のみ使用可能」と日付が空で出ていた）
    sub: stamp ? `${stamp} のみ使用可能` : undefined, ticket: true, ev: { kind: g.kind || 'halloween', subject: g.subject, stamp },
  };
}

/** 獲得したトロフィー */
export function trophyToast(t: TrophyGet, subjectName: string, stage: TreeStage = 'front'): ToastItem {
  // クリスマスのトロフィー（EVENT・SECRET・FIRST・OOPS）は 1 つずつ R02 の札（EVENT CLEAR!! にまとめない）
  if (t.eventKind === 'xmas') return xmasTrophyToast(t);
  // お正月のトロフィー（ボード R02 の EVENT・SECRET・FIRST・OOPS）
  if (t.eventKind === 'newyear') return nyTrophyToast(t);
  // EVENT トロフィーは TROPHY GET! を出さず EVENT CLEAR!! の 1 件にまとめる（2026-10-20）
  // 札の絵柄はトロフィーの eventKind（2026-10-22 修正: 'halloween' 固定で、次のイベントの通知もハロウィンの札になっていた）
  if (t.grade === 'E' || t.event) return eventClearToast(t, subjectName);
  // 残念トロフィー（2026-10-19）: 札は何が起きたか（無ければ「残念トロフィー」）・+0PT
  if (t.grade === 'Z') {
    return {
      key: `trophy:${t.subject}:${t.id}`, kind: 'trophy', grade: 'Z', head: 'TROPHY GET...?', main: t.name,
      sub: t.note || '残念トロフィー', pt: 0, trophy: { subject: t.subject, id: t.id },
    };
  }
  const head = t.grade === 'P' ? 'PLATINUM GET!!' : t.grade === 'F' ? 'FIRST CLEAR!!' : 'TROPHY GET!';
  // 「全獲得」はその科目のプラチナ（id = *_plat）だけ。ほかのプラチナ（範囲のランキング制覇など・2026-10-19）は副題なし
  const sub = t.grade === 'P' ? (t.id.endsWith('_plat') ? `${subjectName}のトロフィー全獲得` : undefined) : t.grade === 'F' ? '塾内で最初の 1 人' : undefined;
  return {
    key: `trophy:${t.subject}:${t.id}`,
    kind: 'trophy',
    grade: t.grade,
    head,
    main: t.name,
    sub,
    pt: t.pt,
    abyss: stage === 'back',
    trophy: { subject: t.subject, id: t.id },
  };
}

/** 一覧のトロフィー → 獲得したときの通知（詳細の「再生」・2026-10-24）。pt はグレードの表示 pt */
export function trophyItemToast(item: TrophyItem, subject: string, subjectName: string, pt: number): ToastItem {
  // eventKind も渡す（無いと EVENT CLEAR!! がハロウィンの札・音になる・2026-10-25）
  return trophyToast({ subject, id: item.id, grade: item.grade, name: item.name, pt, first: item.first, desc: item.desc, event: item.event, eventKind: item.eventKind }, subjectName);
}

/** トロフィーレベル 30（LV.30 チケット）。既読は level30:{科目}（提出の直後もツリーを開いたときも同じキー）*/
export function level30Toast(g: Pick<Level30Got, 'subject'>, subjectName: string): ToastItem {
  const key = `level30:${g.subject}`;
  return { key, noticeKey: key, kind: 'level30', head: 'LEVEL 30 REACHED!!', main: 'トロフィーレベル 30', sub: `${subjectName} · ボーナスチケット獲得`, ticket: true };
}

/** トロフィーレベル 50（LV.50 チケット・2026-10-22）。既読は level50:{科目}。見た目・音は LEVEL 30 と同じ（スタンプ LV50）*/
export function level50Toast(g: Pick<Level50Got, 'subject'>, subjectName: string): ToastItem {
  const key = `level50:${g.subject}`;
  return { key, noticeKey: key, kind: 'level50', head: 'LEVEL 50 REACHED!!', main: 'トロフィーレベル 50', sub: `${subjectName} · ボーナスチケット獲得`, ticket: true };
}

/** 数えるトロフィーが 80% に届いた */
export function nearToast(n: TrophyNear): ToastItem {
  // noticeKey: 表示したら既読（Proxy は nearAck の提出では既読にしない・2026-10-23 不具合調査 ○15）
  return { key: `near:${n.subject}:${n.id}`, noticeKey: `near:${n.subject}:${n.id}`, kind: 'progress', head: `PROGRESS ${n.now}/${n.max}`, main: n.name, prog: { now: n.now, max: n.max } };
}

/** 表示幅（全角 1・半角 0.5）*/
const textUnits = (t: string) => [...t].reduce((w, c) => w + (c.charCodeAt(0) < 0x2000 ? 0.5 : 1), 0);

/** サーバのお知らせ（ファースト・アリーナ・先生の記録）*/
export function noticeToast(n: TreeNotice, subjectName: string): ToastItem | null {
  switch (n.type) {
    case 'first_broadcast':
      return {
        key: n.key, noticeKey: n.key, kind: 'firstOther',
        head: `FIRST! ${who(n.holder)}`, main: n.trophy.name.replace(/\|/g, ''), sub: `${subjectName} · ${n.trophy.desc}`,
      };
    case 'arena_rank': {
      const d = n.prevRank == null ? 0 : n.rank - n.prevRank;
      const arrow = d > 0 ? ` ▼${d}` : d < 0 ? ` ▲${-d}` : '';
      return {
        key: n.key, noticeKey: n.key, kind: 'arenaRank', head: 'RANKING UPDATE',
        main: `${subjectName}アリーナ ${n.rank} 位${arrow}`,
        sub: n.leaderChanged && n.leader ? `${seasonLabel(n.season)} · ${who(n.leader)} が 1 位に` : `${seasonLabel(n.season)} · ${n.of} 人中`,
      };
    }
    case 'teacher_record':
      return {
        key: n.key, noticeKey: n.key, kind: 'teacher', head: 'TEACHER RECORD',
        main: `先生の記録 ${fmtScore(n.score)} 点`, sub: `今シーズン · ${subjectName}アリーナ`,
      };
    case 'rank_down':
      return {
        key: n.key, noticeKey: n.key, kind: 'rankDown', head: 'RANK DOWN',
        main: `${subjectName} ${n.prevRank} 位 → ${n.rank} 位`, sub: `${n.of} 人中 · 抜き返そう`,
      };
    case 'field_rank_down': {
      // 通知の 1 行に入るのはおよそ全角 13 字（.tt-main は折り返さず切る）→ 長い分野名は「12→15位」に詰め、それでも入らなければ順位を 3 行目へ
      const name = n.fieldName || subjectName;
      const full = `${name} ${n.prevRank} 位 → ${n.rank} 位`;
      const compact = `${name} ${n.prevRank}→${n.rank}位`;
      const fits = (t: string) => textUnits(t) <= 13;
      const main = fits(full) ? full : fits(compact) ? compact : name;
      const sub = main === name ? `${n.prevRank} 位 → ${n.rank} 位 · ${subjectName}` : `${subjectName} · ${n.of} 人中 · 抜き返そう`;
      return { key: n.key, noticeKey: n.key, kind: 'rankDown', head: 'RANK DOWN', main, sub };
    }
    case 'level30':
      return level30Toast(n, subjectName);
    case 'level50':
      return level50Toast(n, subjectName);
    case 'event_ticket':
      return eventTicketToast(n, subjectName);
    case 'message':
      return { key: n.key, noticeKey: n.key, kind: n.look === 'warn' ? 'warn' : 'arenaRank', head: n.head, main: n.main, sub: n.sub, sender: n.sender };
    case 'arena_last_day':
      return {
        key: n.key, noticeKey: n.key, kind: 'lastday', head: 'LAST DAY!',
        main: `${seasonLabel(n.season)} あと 1 日`, sub: `CHAMPION ARENA · ${subjectName}`,
      };
    default:
      return null;
  }
}

/** 結果画面に入ったとき: トロフィー・PROGRESS・分野の解放・種別のマスター・順位アップ */
export function submitToasts(r: SubmitResult, manifest: TreeManifest, subjectName: string, stage: TreeStage): ToastItem[] {
  const out: ToastItem[] = [];
  const name = (id: string) => manifest.fields.find((f) => f.id === id)?.name ?? id;
  const stageName = stage === 'back' ? 'ABYSS' : 'ROUTE';
  for (const t of r.trophies ?? []) out.push(trophyToast(t, subjectName, stage));
  if (r.level30) out.push(level30Toast(r.level30, subjectName));
  if (r.level50) out.push(level50Toast(r.level50, subjectName));
  for (const n of r.near ?? []) out.push(nearToast(n));
  for (const f of r.newlyUnlocked ?? []) {
    // 問題がまだ無い（準備中の）分野は知らせない（結果画面の帯と同じ・2026-10-22 デバッグで修正）
    const mf = manifest.fields.find((x) => x.id === f);
    if (mf && !(mf.total > 0)) continue;
    out.push({ key: `node:${manifest.subject}:${stage}:${f}`, kind: 'node', head: 'NODE OPEN!', main: name(f), sub: `${subjectName} · ${stageName}` });
  }
  // 季節イベントの挑戦（r.event）の node・rank は科目の値（分野・種別ではない）→ MASTER! は出さず、RANK UP! は科目の名前で
  const ev = !!r.event;
  const b = r.node?.before?.mastery ?? 0;
  const a = r.node?.after?.mastery ?? 0;
  // 分野テスト（node.qtype = 'mix'・node は分野の値）は種別ごとの前後（typeNodes）で見る（2026-10-24）
  const typeNodes: { qtype: QType; b: number; a: number }[] = !r.node || ev
    ? []
    : r.node.qtype === FIELD_TEST
      ? (r.typeNodes ?? []).map((x) => ({ qtype: x.qtype, b: x.before?.mastery ?? 0, a: x.after?.mastery ?? 0 }))
      : [{ qtype: r.node.qtype, b, a }];
  for (const x of typeNodes) {
    if (!(x.b < MASTER_AT && x.a >= MASTER_AT)) continue;
    out.push({
      key: `master:${manifest.subject}:${stage}:${r.node.field}:${x.qtype}`, kind: 'master', head: 'MASTER!',
      main: `${name(r.node.field)} · ${SHORT_TYPE[x.qtype]}`, sub: `マスター度 ${Math.round(MASTER_AT * 100)}%`,
    });
  }
  const rb = r.rank?.before?.rank ?? null;
  const ra = r.rank?.after?.rank ?? null;
  if (r.rank && ra != null && (rb == null || ra < rb)) {
    out.push({
      key: `rank:${r.sessionId}`, kind: 'rank', head: 'RANK UP!',
      main: rb == null ? `${ev ? subjectName : name(r.node.field)} ${ra} 位に` : `${ev ? subjectName : name(r.node.field)} ${rb} 位 → ${ra} 位`,
      sub: `${r.rank.after.of} 人中`,
    });
  }
  // 科目ランキングの順位アップ（2026-10-23 先生の依頼）。分野の RANK UP と並べて出す
  const sb = r.subjectRank?.before?.rank ?? null;
  const sa = r.subjectRank?.after?.rank ?? null;
  if (r.subjectRank && sa != null && (sb == null || sa < sb)) {
    out.push({
      key: `rankS:${r.sessionId}`, kind: 'rank', head: 'RANK UP!',
      main: sb == null ? `${subjectName} ${sa} 位に` : `${subjectName} ${sb} 位 → ${sa} 位`,
      sub: `科目ランキング · ${r.subjectRank.after.of} 人中`,
    });
  }
  return out;
}

/** ツリーを開いたとき: 新着（その版で 1 回だけ。localStorage['gvTree.newNotified.{科目}'] = 版）*/
export function newsToast(manifest: TreeManifest, progress: TreeProgress, subjectName: string): ToastItem | null {
  const key = `gvTree.newNotified.${manifest.subject}`;
  try {
    if (localStorage.getItem(key) === String(manifest.version)) return null;
  } catch {
    /* 覚えられない端末は毎回出しうる */
  }
  const list = manifest.fields.map((f) => ({ name: f.name, n: progress.fields[f.id]?.unlocked ? progress.fields[f.id]?.newCount ?? 0 : 0 })).filter((x) => x.n > 0);
  // 同じ問題のコピー（ほかの分野にも出る問題）は 1 問に数える（Proxy の newUnlocked・2026-10-23。古い Proxy は分野の和）
  const n = list.length === 1 ? list[0]!.n : (progress.newUnlocked ?? list.reduce((s, x) => s + x.n, 0));
  try {
    localStorage.setItem(key, String(manifest.version));
  } catch {
    /* noop */
  }
  if (!n) return null;
  return {
    key: `news:${manifest.subject}:${manifest.version}`, kind: 'news', head: `NEW +${n}`,
    main: list.length === 1 ? `${list[0]!.name}に新着 ${n} 問` : `新着 ${n} 問`, sub: `${subjectName} · ROUTE`,
  };
}

/* ── Message in a Bottle（2026-10-25・ボード Nodes / FX_bottle / FX_trophy・実装手順_ボトルメール §0-2）── */

/**
 * EVENT CLEAR!!（100 pt・選んでいる科目それぞれに EVENT トロフィー → 通知は 1 件にまとめる）。既読はまとめた全部のトロフィー。
 * 名前は最初の科目のトロフィー・札は「{科目} · EVENT トロフィー」（2 科目以上なら「化学 ほか 1 科目」）。
 * 基礎科目だけの生徒は 50 pt でクリア（招待状が無い・2026-10-25 先生）→ 付いたのが基礎科目だけならスタンプは 50PT
 */
export function bottleClearToast(list: TrophyGet[], subjectNames: string[]): ToastItem {
  const [t, ...rest] = list as [TrophyGet, ...TrophyGet[]];
  // 欠片の隠しトロフィー（招待状の欠片がみんなでそろった・化学・生物・2026-11-12 先生）: 見た目は金のボトルのまま、見出し・スタンプ・札を変える
  const frag = t.id === BOTTLE_FRAG_ID;
  const stamp = frag ? '33/33' : list.every((x) => x.subject.endsWith('-basic')) ? '50PT' : '100PT';
  const subj = subjectNames.length > 1 ? `${subjectNames[0]} ほか ${subjectNames.length - 1} 科目` : subjectNames[0] ?? '';
  return {
    key: `trophy:${t.subject}:${t.id}`, kind: 'bottleClear', grade: 'E', head: frag ? 'HIDDEN TROPHY!!' : 'EVENT CLEAR!!', main: t.name,
    sub: frag ? `${subj} · 欠片がそろった` : `${subj} · EVENT トロフィー`, trophy: { subject: t.subject, id: t.id },
    moreTrophies: rest.map((x) => ({ subject: x.subject, id: x.id })),
    ev: { kind: 'bottle', subject: t.subject, stamp },
    bottle: { stamp, open: 'event' },
  };
}

/** 欠片の隠しトロフィーの id（Proxy の BOTTLE_FRAG_ID と同じ）*/
export const BOTTLE_FRAG_ID = 'ev_bottle_frag';

/** ボトルの EVENT CLEAR!! が科目ごとに並んでいたら 1 件にまとめる（提出の結果・pending）。100 pt と欠片の隠しトロフィーは別々にまとめる（id ごと）*/
export function mergeBottleClear(items: ToastItem[], subjectName: (s: string) => string): ToastItem[] {
  let out = nyMergeTrophies(items);
  const ids = [...new Set(items.filter((t) => t.kind === 'bottleClear' && t.trophy).map((t) => t.trophy!.id))];
  for (const id of ids) {
    const clears = out.filter((t) => t.kind === 'bottleClear' && t.trophy && t.trophy.id === id);
    if (clears.length < 2) continue;
    const merged = bottleClearToast(
      clears.map((c) => ({ subject: c.trophy!.subject, id: c.trophy!.id, name: c.main }) as TrophyGet),
      clears.map((c) => subjectName(c.trophy!.subject)),
    );
    const at = out.indexOf(clears[0]!);
    out = out.filter((t) => !clears.includes(t));
    out.splice(at, 0, merged);
  }
  return out;
}

/** NEW BOTTLE!（ツリーを開いたとき未読のボトルがある・1 件にまとめる）。科目は届いたボトルの科目 */
export function bottleNewToast(n: { unread: number; newKey: string }, subjects: string[]): ToastItem {
  return {
    key: n.newKey, kind: 'bottleNew', head: 'NEW BOTTLE!', main: `ボトルが ${n.unread} 本 流れ着いた`,
    sub: subjects.join(' · ') || 'MESSAGE IN A BOTTLE', bottle: { stamp: `x${n.unread}`, open: 'event', seenKey: n.newKey },
  };
}

/** ???（50 pt に届いた後・化学か生物の人・1 回だけ）。招待状とは書かない */
export function bottleMysteryToast(key: string): ToastItem {
  return { key, kind: 'bottleMystery', head: '???', main: '深海から 何かが届いた', sub: 'MESSAGE IN A BOTTLE', bottle: { stamp: '50PT', open: 'invite', seenKey: key } };
}

/** RETURNED（流したボトルの相手が見つからなかった）*/
export function bottleReturnedToast(subjectName: string): ToastItem {
  return { key: `bottle-returned:${Date.now()}`, kind: 'bottleReturned', head: 'RETURNED', main: '流したボトルが戻ってきた', sub: `${subjectName} の相手が見つからなかった`, bottle: { open: 'event' } };
}

/* ── クリスマス「LET THERE BE LIGHT」（2026-12-05〜・ボード R02・E01・A05・A06・B01・P02・L02）────────── */

/** 隠しのクリスマスのトロフィー（SECRET の札・Proxy src/trophies.js XMAS_TROPHIES_DEF の隠し）*/
const XMAS_SECRET = new Set(['x_lock', 'x_bells', 'x_boss', 'x_over', 'x_lottery', 'x_live', 'x_thread']);

/** クリスマスのトロフィー → 通知。名前は「|」で文節に区切ったまま（札で塊ごとに折り返す）・既読はほかのトロフィーと同じ */
export function xmasTrophyToast(t: Pick<TrophyGet, 'subject' | 'id' | 'grade' | 'name' | 'pt' | 'desc'>): ToastItem {
  const z = t.grade === 'Z';
  const f = t.grade === 'F';
  const secret = XMAS_SECRET.has(t.id);
  return {
    key: `trophy:${t.subject}:${t.id}`, kind: 'xmasTrophy', grade: t.grade,
    // 隠しも見出しは EVENT TROPHY（ボード R02-2・隠しと分かるのは SECRET の札とサンタ）
    head: f ? 'FIRST CLEAR!!' : z ? 'OOPS...' : 'EVENT TROPHY',
    main: t.name, sub: t.desc || undefined, pt: t.pt,
    trophy: { subject: t.subject, id: t.id },
    xmas: { icon: 'trophy', stamp: f ? '1ST' : z ? '79点' : secret ? 'SECRET' : undefined },
  };
}

/** 節目に遊びに来る生き物（ボード E14・12-06 先生）*/
const SEA_NAME: Record<number, string> = { 10: '小魚の群れ', 25: 'イルカ 2 頭', 50: 'ウミガメ', 80: 'クジラ', 100: 'タカアシガニ' };

const xmasWho = (w: { grade: string; nickname: string } | null) => (w ? who(w) : 'だれか');

/** 塾全体の出来事（GET /tree/events の xmas）→ 通知。表示したら /tree/events/seen（キーは Proxy の XMAS_SEEN_RE）*/
/** チケットの節目の PARTY のトースト（端末だけで出す・既読は送らない・タップで移動しない）。豪華版＝XmasToast の fx 'pa'（12-06 23:25 先生）。n = チケットの枚数。demo = 先生の確認用（キーを毎回変える）*/
export function xmasPartyToast(n: number, demo = false): ToastItem {
  const key = `${demo ? `demo:${Date.now()}:` : ''}xmas_party:${n}`;
  return { key, kind: 'xmasNote', head: 'TICKET UP!', main: `チケット抽選が|\u00a0${n} 枚に|なった`, sub: '海のみんなでお祝い', xmas: { icon: 'star', stamp: '+1' } }; // open なし＝「TAP ▶」を出さない（右端でサカバンバスピスが跳ねる・タップで移動しない）
}

/** ライブのミニチケット（ボード A05b の MINI TICKET・12-15 先生）。ライブの画面で渡したとき・あとから知ったとき（/tree/events の mini）で同じキー＝二重に出さない。
 * icon 'ticket' にしない（当選の場面 XmasWinScene が出てしまう）*/
export const XMAS_MINI_KEY = 'xmas_mini:1';
export function xmasMiniToast(): ToastItem {
  return { key: XMAS_MINI_KEY, kind: 'xmasNote', head: 'MINI TICKET', main: 'ライブを見た人に、|ミニチケット 1 枚', sub: '12/26 に使える · チケットを見る', xmas: { icon: 'mini', stamp: '+1', open: 'tickets', seenKey: XMAS_MINI_KEY } };
}

export function xmasNoticeToast(n: XmasNoticeItem): ToastItem | null {
  const base = (icon: NonNullable<ToastItem['xmas']>['icon'], head: string, main: string, sub?: string, open: string | null = null, stamp?: string): ToastItem => ({
    key: n.key, kind: 'xmasNote', head, main, sub, xmas: { icon, stamp, open, seenKey: n.key },
  });
  switch (n.type) {
    case 'milestone':
      return base('star', 'MILESTONE', `みんなの灯りが|\u00a0${n.n} 個に|なった`, SEA_NAME[n.n] ? `${SEA_NAME[n.n]}が遊びに来た` : 'みんなの灯りで');
    case 'full':
      return base('star', 'LET THERE BE LIGHT', `${n.full ?? 400} 個そろって、|頂上に星が灯った`, '100% · みんな', null, '100%');
    case 'tower':
      // 文はボード E01（塔の 250 枠が埋まった・数は届かないので 250）
      return base('star', 'TOWER FULL', '塔がいっぱいに。|ここからは|岩壁のひもに灯る', '250 個の灯りで · みんな', null, '250');
    case 'bells':
      return base('bell', 'BELLS', '鐘が|鳴った', '5 人そろった · みんな');
    case 'box':
      return base('box', 'UNLOCK', '根元の箱が|開いた', '5 つの錠前 · みんな');
    case 'door':
      return base('door', 'A SIGN', '右の崖に|扉が現れた', '鐘と箱 · みんな');
    case 'boss':
      return base('boss', 'BOSS CLEAR!', `${xmasWho(n.by)} が|扉の奥の難問を解いた`, 'チケット抽選 +1 枚 · ⑨ サンタの錨', null, '+1');
    case 'lottery':
      return n.won
        ? // 小さい行はボード L02（抽選の日 = 使える日の前の日）・札は使える日（R02）・variant は当選の演出（A07）のチケットの絵
          Object.assign(base('ticket', 'PRESENT', 'サンタさんから|プレゼントが届いた', `チケット抽選 · ${xmasMd(n.won.usableFrom - 86400_000)}`, 'tickets', xmasMd(n.won.usableFrom)), { xmasVariant: n.won.variant })
        : base('star', 'THANK YOU', '抽選が|終わりました', `当たったのは ${n.winners} 人`);
    case 'mini':
      return xmasMiniToast();
    case 'live_missed':
      return base('live', 'LIVE', 'ゆうべ 23 時、|サンタが来た', n.seen != null ? `${n.seen} 人が見た` : undefined);
    case 'thread':
      // A06-8: 誘った側は相手が「初めて挑戦した」・誘われた側は相手が誘ってくれた人（古い Proxy は who が無い）
      return base('thread', 'THREAD', '光の糸が|つながった', n.who ? `${who(n.who)} · ${n.side === 'invited' ? '誘ってくれた人' : '初めて挑戦した'}` : '友達を誘う');
    case 'gift':
      return base('gift', 'PRESENT', 'だれかから|プレゼントの箱が|届いた', 'シークレットサンタ', 'gift');
    case 'ggift':
      // 金のおすそわけ（ボード G01 の 3・12-12）: タップで科目をえらぶ画面
      return base('ggift', 'GOLD GIFT', `${xmasWho(n.from)} から|金のおすそわけが|届いた`, '1 回だけ 80% で金', 'goldrecv', '80%');
    case 'report':
      // F01: 第1〜3回は「5 日間の」・第4回（12/20〜12/23 の 4 日間）は「最後の」。タップでふりかえりのその回
      return {
        key: n.key, kind: 'xmasReport', head: 'AI REPORT', main: n.period >= 4 ? '最後の|レポートが届いた' : '5 日間の|レポートが届いた',
        sub: `${n.label} · 先生が確認済み`, xmas: { icon: 'report', stamp: `第${n.period}回`, open: `recap:${n.period}`, seenKey: n.key },
      };
    default:
      return null;
  }
}
const xmasMd = (ms: number) => {
  const d = new Date(ms + 9 * 3600_000);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
};

/* ── お正月「RULE THE WAVES」（2026-12-22〜・ボード ⑩ R02・札は NyToast.tsx）────────── */

/** 隠しのお正月のトロフィー（SECRET の札・Proxy src/trophies.js NY_TROPHIES_DEF の隠し）*/
const NY_SECRET = new Set(['ny_sunrise', 'ny_kraken', 'ny_all10', 'ny_retake', 'ny_support', 'ny_supply']);

/** お正月のトロフィー → 通知（科目ごとに付くので mergeBottleClear で 1 件にまとめる）*/
export function nyTrophyToast(t: Pick<TrophyGet, 'subject' | 'id' | 'grade' | 'name' | 'pt' | 'desc'>): ToastItem {
  const f = t.grade === 'F', z = t.grade === 'Z';
  const look = f ? 'first' : z ? 'oops' : NY_SECRET.has(t.id) ? 'secret' : 'event';
  return {
    key: `trophy:${t.subject}:${t.id}`, kind: 'nyTrophy', grade: t.grade,
    head: f ? 'FIRST CLEAR!!' : z ? 'OOPS...' : 'EVENT TROPHY',
    main: t.name, sub: t.desc || undefined, pt: t.pt,
    trophy: { subject: t.subject, id: t.id },
    // OOPS の判はボードでは「5/10」（点）。点は通知に届かない → Claude の仮「-1」（あと 1 問）
    ny: { look, right: `+${t.pt}PT`, stamp: f ? '1ST' : z ? '-1' : look === 'secret' ? 'SECRET' : undefined },
  };
}

/** 同じお正月のトロフィーが科目の数だけ届く → 最初の 1 件に（既読はまとめて送る）*/
function nyMergeTrophies(items: ToastItem[]): ToastItem[] {
  const first = new Map<string, ToastItem>();
  const out: ToastItem[] = [];
  for (const t of items) {
    if (t.kind !== 'nyTrophy' || !t.trophy) { out.push(t); continue; }
    const f = first.get(t.trophy.id);
    if (!f) { const c = { ...t, moreTrophies: [...(t.moreTrophies ?? [])] }; first.set(t.trophy.id, c); out.push(c); }
    else f.moreTrophies!.push(t.trophy, ...(t.moreTrophies ?? []));
  }
  return out;
}

/** 日本時間の「12/24 0:00」*/
const nyMd = (ms: number) => {
  const d = new Date(ms + 9 * 3600e3);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()} ${d.getUTCHours()}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
};
const nyLeft = (ms: number) => {
  const s = Math.max(0, Math.floor((ms - Date.now()) / 1000));
  return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
/** 日本時間の「1/7」*/
const nyMonthDay = (ms: number) => {
  const d = new Date(ms + 9 * 3600e3);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
};
/** 知らない道具の id は名前「道具」・絵は無し（札は魚雷の絵）*/
const nyKnown = (id: string | undefined): id is NyItemId => !!id && nyItem(id as NyItemId).id === id;
const nyItemName = (id: string | undefined) => (nyKnown(id) ? nyItem(id).name : '道具');

/** お正月の出来事（GET /tree/events の ny）→ 通知。表示したら /tree/events/seen（キーは Proxy の NY_SEEN_RE）*/
export function nyNoticeToast(n: NyNoticeItem): ToastItem | null {
  const note = (look: NonNullable<ToastItem['ny']>['look'], head: string, main: string, sub: string, open: 'board' | 'items' | 'tickets' = 'board', more: Partial<NonNullable<ToastItem['ny']>> = {}): ToastItem => ({
    key: n.key, kind: 'nyNote', head, main, sub, ny: { look, open, right: '▶', seenKeys: [n.key], ...more },
  });
  switch (n.type) {
    case 'entry':
      if (n.last) return note('last', 'LAST CALL', 'お正月の海戦、|参加は今夜まで', `${nyMd(n.until)} 締め切り`, 'board', { until: n.until });
      return note('entry', 'ENTRY OPEN', 'お正月の海戦、|参加受付中', `${nyMd(n.until)} まで`, 'board', { until: n.until });
    case 'team':
      return n.how === 'added'
        ? note('team', 'TEAM', `${n.team.name}に入った`, `代表 ${n.lead}`)
        : note('team', 'TEAM', `${n.team.name}に配属`, `${n.size} 人${n.lv == null ? '' : ` · Lv.${n.lv}`}`);
    case 'draft':
      return note('draft', 'DRAFT', 'バフを選ぶ番', `残り ${nyLeft(n.until)}`);
    case 'start':
      return note('start', 'RULE THE WAVES', '開戦', `${nyMd(n.until)} まで`);
    case 'day':
      return note('day', `DAY ${n.day}`, `${n.team.name} ${n.rank} 位 · ${n.count} マス`, `きのう +${n.plus} / −${n.minus}`, 'board', { seenKeys: [n.key, ...(n.also ?? [])] });
    case 'duel':
      return n.lost
        ? note('lose', 'DUEL', `${n.foe.name}（${n.foe.team}）に|敗れた`, n.took ? `${n.took} マス取られた` : 'マスは取られなかった')
        : note('held', 'DUEL', `${n.foe.name}（${n.foe.team}）から|守った`, 'マスはそのまま');
    case 'taken': {
      const o = n.one;
      const sub = o
        ? `${o.team} ${o.name}${o.before != null && o.after != null ? ` · ${Math.round(o.before * 10)} → ${Math.round(o.after * 10)}` : ''}`
        : n.by.map((b) => `${b.team} ${b.n}`).join(' · ');
      return n.n > 1 ? note('taken3', 'TAKEN', `${n.n} マス奪われた`, sub) : note('taken', 'TAKEN', 'マスを奪われた', sub);
    }
    case 'boss6':
      return note('boss', 'BOSS', 'ABYSSからの使者、|6 体 出現', '12/29 5:00');
    case 'bossdown': {
      const name = NY_BOSS_NAMES[n.boss] ?? 'ボス';
      // 右端の「+5」（ボード）は何の数か決まっていない → Claude の仮「▶」・占領できなかったときの文も Claude の仮
      const img = n.boss === 0 ? '/tree/newyear/toast/squid.png' : `/tree/newyear/board/${BOSS_IMG[n.boss] ?? BOSS_IMG[0]}.png`;
      return note('down', 'BOSS DOWN', n.took ? `${name}を占領` : `${name}を倒した`, `とどめ ${n.by}`, 'board', { img });
    }
    case 'supply': {
      const first = n.items[0];
      const main = n.items.length > 1 ? `${nyItemName(first)}ほか ${n.items.length - 1} つが届いた` : `${nyItemName(first)}が届いた`;
      return note('supply', 'SUPPLY', main, `道具 ${n.held}`, 'items', { img: nyKnown(first) ? nyItemImg(first) : undefined });
    }
    case 'captured': {
      const first = n.items[0];
      const main = n.items.length > 1 ? `${nyItemName(first)}ほか ${n.items.length - 1} つを奪われた` : `${nyItemName(first)}を奪われた`;
      return note('captured', 'CAPTURED', main, '拿捕された', 'items', { img: nyKnown(first) ? nyItemImg(first) : undefined });
    }
    // 終わり（R02・1/5 5:00 のあと）: RESULT → VICTORY →（トロフィー）→ OTOSHIDAMA／MINI（並びは toastQueue の isEarlyToast と LATE）
    case 'result':
      return note('result', 'RESULT', '海戦が終わった', `1 位 ${n.winner.name} · ${n.winner.count} マス`);
    case 'victory':
      return note('victory', 'VICTORY!!', `${n.team.name}、優勝`, 'トロフィー「波を統べよ」', 'board', { right: '+6PT', stamp: 'WIN' });
    case 'ticket':
      return note('ticket', 'OTOSHIDAMA', 'お年玉が届いた', `優勝 · ${nyMonthDay(n.from)} のみ`, 'tickets', { right: 'TAP ▶', stamp: 'GET!' });
    case 'mini':
      return note('mini', 'MINI TICKET', '皆勤のお年玉が届いた', `全日 参戦 · ${nyMonthDay(n.from)} のみ`, 'tickets', { right: 'TAP ▶', lamps: n.days });
    // 初日の出は札にしない（TreeRoot が R05 の場面で出す）
    default:
      return null;
  }
}
