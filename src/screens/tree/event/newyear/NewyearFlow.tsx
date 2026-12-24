/**
 * お正月「RULE THE WAVES」の画面の切り替え（TreeRoot から別チャンクで開く）。vault 実装手順_お正月_ClaudeCode
 *   生徒: 時期と自分の状態で開く画面を決める（申請の受付中 = P00 → P01／P02・締め切りのあと = P02／P03・開催中 = 盤面）
 *   先生: 先生用の入口（NyStaffHub）から。先生の申請・挑戦は Proxy が練習の盤面（newyear-2027:staff）にする
 * 状態は GET /tree/newyear/team。開いたとき・画面から戻ったとき・送った後に取り直す（締め切り〜ドラフト中だけ 30 秒ごとにも）
 */
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import type { NyPlayResult, NySession, TreeMe } from '../../../../lib/treeApi';
import { TreeApiError, decideNyPlay, seasonEventNowParam, storedResultOf } from '../../../../lib/treeApi';
import { useEvNow } from '../evTheme';
import type { NyTeamView } from './nyApi';
import { nyTeam } from './nyApi';
import { importNyBoard } from '../../../../lib/lazyImports';
import { NyApply, NyChoose, NyJoin } from './NyEntry';
import { NyInvite, NyInvited } from './NyInvite';
// 説明書ムービー（ボード U00 をそのまま・27 画面ぶん）は開いたときだけ読む
// 読めなかったら（電波・本番の入れ替え直後など）説明書だけ閉じて、申請の画面はそのまま使える。次に押したら読み直す（Codex 12-20 ⑥）
const loadManual = () => lazy(() => import('./manual/NyManual').then((m) => ({ default: m.NyManual }), () => ({
  default: function NyManualFail({ onClose }: { onClose: () => void; onApply?: () => void }) {
    useEffect(() => { NyManual = loadManual(); onClose(); }, [onClose]);
    return <></>;
  },
})));
let NyManual = loadManual();
import { NyDraft } from './NyDraft';
// 盤面は three.js ごと別チャンク（申請・ドラフトの画面では読まない）
const NyBoard = lazy(() => importNyBoard().then((m) => ({ default: m.NyBoard })));
import type { NyBoardAct } from './board/NyBoard';
import { PlayScreen } from '../../PlayScreen';
import { NyBriefScreen, NyResultScreen, subjectJa } from './NyPlay';
import type { NyDuelFoe, NyDuelList, NyDuelNews, NyDuelView } from './nyApi';
import { nyDuelGet, nyDuelNews, nyDuelSeen, nyStory } from './nyApi';
import { NyDuelBattle, NyDuelEntry, NyDuelListScreen, NyDuelResult, newsDate, newsKind } from './NyDuel';
import type { NyStaffGo } from './NyStaff';
import { NyStaffHub, NyStaffTeams } from './NyStaff';
import type { NyItemId } from './nyApi';
import { NyItems } from './NyItems';
import type { NyBossView } from './nyApi';
import { NyBossBattle, NyBossEntry, NyBossResult } from './NyBoss';
import { nyBgm } from './nyBgm';
import { NyPartsScreen } from './NyPartsScreen';
import { NyStory, nyStoryUnread } from './NyStory';
import { NyResult } from './NyResult';
import { useNyWide } from './nyWide';
import '../../../../styles/tree-newyear.css';
import '../../../../styles/tree-newyear-play.css';
import '../../../../styles/tree-newyear-ipad.css';

interface Props {
  me: TreeMe;
  onBack: () => void;
  /** 先生用: クリスマスの画面を開く（12/26 まで続くので入口を残す）*/
  onXmas?: () => void;
  /** 出題中（トーストを止める）*/
  onSolving?: (on: boolean) => void;
  onReport: (sessionId: string, qid: string, message: string, label: string, img: string | null) => Promise<'sent' | 'already' | 'error'>;
  /** items = 道具の一覧で開く（SUPPLY・CAPTURED のトースト）*/
  open?: 'items';
  /** 結果の画面（J4）の「チケットを見る」*/
  onTickets: () => void;
  /** LINE の誘いのカード（?ni=）から来た = 誘われた子の画面（N04）を先に出す */
  invite?: string;
}

/** 挑戦（束 D）: 盤面のシート → M02 → 出題 → M10（占領・奪取のとき）→ M04 → 盤面 */
type Play =
  | { k: 'brief'; cell: number; support: boolean }
  | { k: 'play'; session: NySession }
  | { k: 'capture' | 'result' | 'confirm'; session: NySession; result: NyPlayResult; marked: string[] };
const PLAY_ACTS = new Set<NyBoardAct>(['attack', 'capture', 'reinforce', 'support']);
/** 一騎打ち・模擬戦（束 E）: 盤面の下の段 → I02 → I03 → I04 → I06〜I08b → 盤面 */
type DuelFoe = { name: string; slot: number; top: boolean };
type Duel =
  | { k: 'list'; kind: 'duel' | 'spar' }
  | { k: 'entry'; kind: 'duel' | 'spar'; foe: NyDuelFoe; L: NyDuelList; board?: boolean }
  | { k: 'battle'; view: NyDuelView; foe: DuelFoe }
  | { k: 'result'; view: NyDuelView; foe: DuelFoe };
const DUEL_ACTS = new Set<NyBoardAct>(['duel', 'spar']);
/** アイテム（束 F）: 盤面の「アイテム」→ M12 一覧 →（マスを選ぶもの）盤面で選ぶ M13 → 盤面 */
type Items = { k: 'list' } | { k: 'pick'; id: NyItemId; n: number };

const MANUAL_SEEN = 'gv-ny-manual-auto';

/** 盤面の BGM。描かれている間だけ鳴る（外れたら止まる・戻ったら頭から）*/
function BoardBgm() {
  useEffect(() => nyBgm('board'), []);
  return null;
}

type Screen = 'hub' | 'auto' | 'choose' | 'apply' | 'join' | 'draft' | 'teams' | 'teamsReal' | 'board' | 'result';

/** 生徒の画面（時期と状態から）*/
function studentScreen(v: NyTeamView): Screen {
  const inTeam = v.me?.slot != null;
  if (v.phase === 'apply') {
    if (v.me?.how === 'wait') return 'join';
    if (inTeam) return 'apply';
    return 'choose';
  }
  if (v.phase === 'closed' || v.phase === 'draft') return inTeam ? 'draft' : 'join';
  // 終わり = 結果の画面（束 J4）・開催中 = 盤面（束 C）
  if (v.phase === 'end' && inTeam) return 'result';
  return inTeam ? 'board' : 'join';
}

export function NewyearFlow({ me, onBack, onXmas, onSolving, onReport, open, onTickets, invite }: Props) {
  const staff = me.grade === '先生';
  const now = useEvNow();
  const wide = useNyWide();
  const [view, setView] = useState<NyTeamView | null>(null);
  const [real, setReal] = useState<NyTeamView | null>(null);
  const [err, setErr] = useState(false);
  const [screen, setScreen] = useState<Screen>(staff ? 'hub' : 'auto');
  const [n, setN] = useState(0);
  const [play, setPlay] = useState<Play | null>(null);
  const [deciding, setDeciding] = useState(false);
  const [decideErr, setDecideErr] = useState(false);
  const [reported, setReported] = useState<Record<string, 'sent' | 'already'>>({});
  const [duel, setDuel] = useState<Duel | null>(null);
  // 翌朝の知らせ。取ったときの phase と一緒に持つ（1/5 5:00 で end に変わったら、同じ描画から取り直し待ちにする・Codex 12-19）
  const [newsOf, setNewsOf] = useState<{ p: string | undefined; list: NyDuelNews[] } | null>(null);
  const [items, setItems] = useState<Items | null>(open === 'items' ? { k: 'list' } : null);   // SUPPLY・CAPTURED のトーストから = 道具の一覧で開く
  const [boss, setBoss] = useState<{ k: 'entry'; cell: number } | { k: 'battle' | 'result'; view: NyBossView } | null>(null);
  const [parts, setParts] = useState(false);
  const [story, setStory] = useState(false);
  const [boardKey, setBoardKey] = useState(0);
  const [invited, setInvited] = useState<string | null>(invite ?? null);   // N04（誘いのカードから）
  const [inviting, setInviting] = useState(false);   // N02（友達を誘う）
  const [manual, setManual] = useState(false);   // 説明書ムービー（U00）   // アイテムを使ったあと盤面を作り直す（霧・印・守備スコアを取り直す）
  useEffect(() => {
    // ボス戦・一騎打ちは戦闘の間ずっと通知を止める（通知をタップすると NewyearFlow を開き直すので戦闘が消える・J2 Codex）
    onSolving?.(play?.k === 'play' || boss?.k === 'battle' || duel?.k === 'battle');
  }, [play?.k, boss?.k, duel?.k, onSolving]);
  const shown = useRef(false);
  const [loaded, setLoaded] = useState(0);   // 取り直しが終わった回数（成功でも失敗でも）
  const load = useCallback(() => {
    // 一度出したあとの取り直しの失敗は、いまの画面のまま（ドラフト中の 30 秒ごと）
    nyTeam()
      .then((v) => {
        shown.current = true;
        setErr(false);
        setView(v);
      })
      .catch(() => !shown.current && setErr(true))
      .finally(() => setLoaded((x) => x + 1));
    if (staff) nyTeam(true, true).then(setReal).catch(() => setReal(null));
  }, [staff]);
  useEffect(() => {
    load();
  }, [load, n]);
  // 盤面のコード（three.js）を、チームの返事を待たずに取り始める（開催中だけ・12-24）。盤面のデータ /board は先に取らない（書き残しの知らせは 1 回しか返らない・Codex 12-24）
  useEffect(() => {
    if (Date.now() >= Date.parse('2026-12-25T00:00:00+09:00') || staff) void importNyBoard().catch(() => {});
  }, [staff]);
  const reload = () => setN((x) => x + 1);
  // ドラフト中に開いたまま: ほかのチームが選ぶと番が進む・代表だけの時間が終わる → 30 秒ごとと、画面に戻ったときに取り直す（Codex 12-18 ⑪）
  const drafting = view?.phase === 'draft' || view?.phase === 'closed';   // 12:00 の前から開いたままでも始まりに追いつく
  useEffect(() => {
    if (!drafting) return;
    const id = window.setInterval(() => document.visibilityState === 'visible' && setN((x) => x + 1), 30_000);
    const vis = () => document.visibilityState === 'visible' && setN((x) => x + 1);
    document.addEventListener('visibilitychange', vis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', vis);
    };
  }, [drafting]);
  // 1/5 5:00 を盤面で迎えたら取り直す（phase が end になり結果の画面へ）。end が返るまで、返事が来てから 30 秒あけて繰り返す（Codex 12-19）
  const endAt = view ? Date.parse(view.times.end) : NaN;
  // 申請の画面を開いたまま 12/24 0:00 を迎えたときも取り直す（締め切りのあとの画面へ）
  const crossed = (view?.phase === 'play' && now >= endAt) || (view?.phase === 'apply' && now >= Date.parse(view.times.close));
  const crossTries = useRef(0);
  useEffect(() => {
    if (!crossed) { crossTries.current = 0; return; }
    const t = window.setTimeout(() => setN((x) => x + 1), crossTries.current++ === 0 ? 0 : 30_000);
    return () => window.clearTimeout(t);
  }, [crossed, loaded]);
  // 挑戦・一騎打ち・ボス戦・パーツ・航海記の途中は結果の画面に切り替えない（盤面に戻ってから）。道具の一覧は終わったら開かない（通知から開いても結果の画面へ）
  const busy = !!(play || duel || boss || parts || story || (items && view?.phase !== 'end'));
  const autoSc = view ? studentScreen(view) : null;
  // 翌朝の知らせ（I09）: 盤面か結果の画面を開いたとき 1 回だけ取る（最終日の分は結果の画面の前に出る・見終わったら seen）
  const onBoardNow = !!view && (screen === 'board' || (screen === 'auto' && (autoSc === 'board' || autoSc === 'result')));
  const phase = view?.phase;
  const phaseNow = useRef(phase);
  phaseNow.current = phase;
  const news = newsOf && newsOf.p === phase ? newsOf.list : null;
  const newsFull = useRef(false);   // 5 件まで返る → 5 件そろっていたら見終えたあと取り直す（最終日の分を取りこぼさない）
  const seenQ = useRef<Promise<unknown>[]>([]);
  const inflight = useRef(new Set<Promise<unknown>>());   // まだ終わっていない seen の書き込み（phase をまたいでも持つ）
  const closed = useRef(new Set<string>());   // この画面で閉じた知らせ（seen の書き込みより先に取り直しが来ても出さない）
  const [newsTry, setNewsTry] = useState(0);   // 取り直しのきっかけ（news が null のままでも effect を回す）
  const closing = useRef<object | null>(null);   // 5 件目の seen を待っている間は閉じるを受けない（待ちごとの札）
  // 入口の順番（先生 12-21）: 航海記（読むものがあれば）→ きのうの一騎打ちの知らせ → 盤面。航海記を見るまで知らせは取らない
  const [storyChk, setStoryChk] = useState(false);
  const member = view?.me?.slot != null;
  // 本番のチームに入った先生のアカウント（how = 'staff'）には航海記を出さない・開かない（12-24 先生）
  const noStory = view?.me?.how === 'staff';
  useEffect(() => {
    if (!onBoardNow || storyChk) return;
    let until = 0;
    try { until = Number(localStorage.getItem('nyStoryAuto')) || 0; } catch { /* 読めなければ毎回見る */ }
    if (phase !== 'play' || !member || noStory || Date.now() < until) { setStoryChk(true); return; }   // 自動で開くのは場面ごとに 1 回（次の場面の時刻まで）
    let alive = true;
    nyStory().then((r) => {
      if (!alive || !nyStoryUnread(r)) return;
      setStory(true);
      try { localStorage.setItem('nyStoryAuto', String(r.next ?? Date.now() + 6 * 3600e3)); } catch { /* 保存できなければ次も開く */ }
    }).catch(() => {}).finally(() => { if (alive) setStoryChk(true); });
    return () => { alive = false; };
  }, [onBoardNow, storyChk, phase, member, noStory]);
  useEffect(() => {
    if (!onBoardNow || news || !storyChk) return;
    let alive = true;   // 取っている間に phase が変わったら古い返事は捨てる
    const p = phase, pend = [...inflight.current];   // 取る前の書き込み待ち（返事の前に書き終わっても数える）
    // 新しく取った分から待ち行列と札を新しくする（phase をまたいで前の seen を持ち越さない）
    const fresh = (all: NyDuelNews[]) => {
      const list = all.filter((x) => !closed.current.has(x.id));
      seenQ.current = [];
      closing.current = null;
      newsFull.current = all.length >= 5;
      // 5 件とも閉じた分（seen の書き込み待ち）なら、書き終えてから 1 回だけ取り直す（待ちが無ければ取り直さない＝繰り返さない）
      if (!list.length && newsFull.current && pend.length) {
        const tok = {};
        closing.current = tok;
        Promise.allSettled(pend).then(() => { if (closing.current === tok) { closing.current = null; if (phaseNow.current === p) { setNewsOf(null); setNewsTry((x) => x + 1); } } });
        return;
      }
      setNewsOf({ p, list });
    };
    nyDuelNews().then((r) => { if (alive) fresh(r.news); }).catch(() => { if (alive) fresh([]); });
    return () => { alive = false; };
  }, [onBoardNow, news, phase, newsTry, storyChk]);
  const closeNews = () => {
    if (!news?.length || closing.current) return;
    // 1 件ずつ（途中で閉じても見た分は出ない）。5 件の最後は、それまでの seen を全部書き終えてから取り直す（書けなければ取り直さない）
    const p = phase;
    closed.current.add(news[0].id);
    const w = nyDuelSeen([news[0].id]);
    inflight.current.add(w);
    const off = () => { inflight.current.delete(w); };
    w.then(off, off);
    seenQ.current.push(w);
    if (news.length === 1) {
      const q = seenQ.current;
      seenQ.current = [];
      if (newsFull.current) {
        const tok = {};
        closing.current = tok;
        // 待っている間に phase が変わったら、もう取り直しが始まっているので何もしない（札が替わっていれば触らない）
        const done = (ok: boolean) => {
          if (closing.current !== tok) return;
          closing.current = null;
          if (phaseNow.current !== p) return;
          if (ok) setNewsOf(null);
          else { newsFull.current = false; setNewsOf({ p, list: [] }); }
        };
        Promise.all(q).then(() => done(true), () => done(false));
        return;
      }
    }
    setNewsOf({ p, list: news.slice(1) });
  };
  const teamName = (slot: number) => view?.teams.find((t) => t.slot === slot)?.name ?? '';
  const resume = (id: string) => nyDuelGet(id).then((g) => g.foe && setDuel({ k: g.done ? 'result' : 'battle', view: g, foe: g.foe })).catch(() => {});
  const back = () => {
    if (staff && screen !== 'hub') {
      setScreen('hub');
      reload();
    } else onBack();
  };

  const openManual = useCallback(() => setManual(true), []);
  // 申請の画面（P00・P01・P02）を初めて開いたときに 1 回だけ説明書を自動で開く（12-20 先生）。誘いのカードから来たときは N04 を閉じてから
  const autoEntry = !!view && !invited && !staff && view.phase === 'apply' && screen === 'auto' && ['choose', 'apply', 'join'].includes(studentScreen(view));
  useEffect(() => {
    if (!autoEntry) return;
    try {
      if (localStorage.getItem(MANUAL_SEEN)) return;
      localStorage.setItem(MANUAL_SEEN, '1');
    } catch {
      return;   // 覚えられない端末では毎回開かない
    }
    setManual(true);
  }, [autoEntry]);

  if (err)
    return (
      <div className="ny-root">
        <div className="ny-page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, color: '#B8C4E8' }}>読み込めませんでした</span>
          <button type="button" className="ny-cta2" style={{ width: 200 }} onClick={reload}>もう一度</button>
          <button type="button" className="ny-cta2" style={{ width: 200 }} onClick={onBack}>もどる</button>
        </div>
      </div>
    );
  if (!view)
    return (
      <div className="ny-root">
        <div className="tr-center"><div className="tr-spinner" /></div>
      </div>
    );

  const auto = screen === 'auto' ? studentScreen(view) : screen;
  const sc = auto === 'result' && screen === 'auto' && busy ? 'board' : auto;
  const resultNews = sc === 'result' && screen === 'auto';   // 生徒は翌朝の知らせを見終えてから結果の画面
  const manualEl = manual && (
    <Suspense fallback={<div className="tr-center" style={{ position: 'fixed', inset: 0, zIndex: 60, background: '#02050E' }}><div className="tr-spinner" /></div>}>
      {/* まだ申し込んでいない子は「きまり」が「申請」に。閉じれば下が申請の画面（P00・P01・P02）*/}
      <NyManual onClose={() => setManual(false)} onApply={view.phase === 'apply' && !view.me && view.can && !invited ? () => setManual(false) : undefined} />
    </Suspense>
  );
  // 誘いのカードから来た（N04）・友達を誘う（N02）は、ほかの画面の代わりに出す
  if (invited)
    return (
      <div className="ny-root">
        <NyInvited token={invited} view={view} now={now} onManual={openManual}
          onClose={() => { setInvited(null); reload(); }}
          onTree={onBack}
          onAuto={() => { setInvited(null); setScreen('join'); reload(); }}
          onOther={() => { setInvited(null); setScreen('choose'); }} />
        {manualEl}
      </div>
    );
  if (inviting && view.phase === 'apply')
    return (
      <div className="ny-root">
        <NyInvite view={view} now={now} onBack={() => { setInviting(false); reload(); }} />
      </div>
    );
  // iPad 横: 盤面を残したまま、右のパネルだけ入れ替える画面（BRIEFING・相手の一覧・アイテム。実装手順_お正月_iPad §4）
  const docked = wide && !boss && !parts && !story && !news?.length && (play?.k === 'brief' || (!play && (duel?.k === 'list' || (!duel && items?.k === 'list'))));
  const boardOn = docked || ((!play || play.k === 'capture') && !duel && !boss && !parts && !story && !news?.length && items?.k !== 'list');
  // 盤面の BGM（板 W03）: 盤面と、そこから開く一覧・確認・アイテム・パーツで鳴らす。出題・占領の演出・対戦（対戦の曲）・結果・航海記・知らせ・説明書では止める
  const bgmOn = sc === 'board' && news?.length === 0 && !story && !manual   // news は航海記を見たあとに届く（null = 取得中）
    && (!play || play.k === 'brief') && (!duel || duel.k === 'list' || duel.k === 'entry') && (!boss || boss.k === 'entry');
  const go = (g: NyStaffGo) => {
    if (g === 'xmas') onXmas?.();
    else if (g === 'entry') setScreen(studentScreen(view));
    else setScreen(g);
  };
  return (
    <div className="ny-root">
      {bgmOn && <BoardBgm />}
      {sc === 'hub' && <NyStaffHub practice={view} real={real} now={now} evnow={seasonEventNowParam()} onClose={onBack} onGo={go} onReload={reload} />}
      {sc === 'choose' && <NyChoose view={view} now={now} onClose={back} onTeam={() => setScreen('apply')} onAuto={() => setScreen('join')} onManual={openManual} />}
      {sc === 'apply' && (
        <NyApply key={`a${view.me?.slot ?? ''}-${view.mine?.length ?? 0}`} view={view} now={now} myName={me.nickname} onClose={back} onDone={reload} onManual={openManual}
          onInvite={view.me?.slot != null && view.phase === 'apply' ? () => setInviting(true) : undefined} />
      )}
      {sc === 'join' && <NyJoin view={view} onClose={back} onDone={reload} onTeam={() => setScreen('apply')} onManual={openManual} />}
      {manualEl}
      {sc === 'draft' && <NyDraft view={view} now={now} onClose={back} onDone={reload} />}
      {sc === 'teams' && <NyStaffTeams real={false} now={now} onClose={back} />}
      {/* 先生は見本（練習の盤面は終わりまで進まない）*/}
      {sc === 'result' && (!resultNews || news?.length === 0) && <NyResult demo={staff} onBack={back} onTickets={onTickets} />}
      {resultNews && !news && <div className="tr-center"><div className="tr-spinner" /></div>}
      {sc === 'teamsReal' && <NyStaffTeams real now={now} onClose={back} />}
      {(sc === 'board' || resultNews) && !play && !duel && !boss && !parts && !story && news && news.length > 0 && view.me?.slot != null && (
        <NyDuelResult
          kind={newsKind(news[0])}
          who={`${newsDate(news[0].at)} · ${news[0].name}（${teamName(news[0].slot)}）`}
          mySlot={view.me.slot}
          foeSlot={news[0].slot}
          foeName={news[0].name}
          info={news[0].info}
          now={now}
          teamName={teamName}
          onBoard={closeNews}
          toResult={resultNews && news.length === 1 && !newsFull.current}
        />
      )}
      {sc === 'board' && !play && duel?.k === 'list' && (
        <NyDuelListScreen kind={duel.kind} now={now} teamName={teamName} onKind={(kind) => setDuel({ k: 'list', kind })} onBack={() => setDuel(null)}
          onPick={(foe, L) => setDuel({ k: 'entry', kind: duel.kind, foe, L })} onResume={resume} />
      )}
      {sc === 'board' && !play && duel?.k === 'entry' && (
        <NyDuelEntry kind={duel.kind} foe={duel.foe} L={duel.L} now={now} teamName={teamName} fromBoard={duel.board} onBack={() => setDuel(duel.board ? null : { k: 'list', kind: duel.kind })}
          // 始める通信の間に戻っていたら、遅れて届いた返事で戦闘に切り替えない（Codex 12-19）
          onStarted={(v) => setDuel((d) => (d === duel ? { k: v.done ? 'result' : 'battle', view: v, foe: v.foe ?? { name: duel.foe.name, slot: duel.foe.slot, top: duel.kind === 'duel' && !!duel.foe.top } } : d))} />
      )}
      {sc === 'board' && !play && duel?.k === 'battle' && (
        <NyDuelBattle key={duel.view.id} init={duel.view} foe={duel.foe} teamName={teamName} onEnd={(v) => setDuel({ k: 'result', view: v, foe: duel.foe })} />
      )}
      {sc === 'board' && !play && duel?.k === 'result' && view.me?.slot != null && (
        <NyDuelResult
          kind={duel.view.kind === 'duel' ? (duel.view.res === 1 ? 'win' : 'lose') : duel.view.res === 1 ? 'pwin' : 'plose'}
          who={`${duel.foe.name}（${teamName(duel.foe.slot)}）`}
          mySlot={view.me.slot}
          foeSlot={duel.foe.slot}
          foeName={duel.foe.name}
          info={duel.view.info}
          next={duel.view.next}
          sparLeft={duel.view.sparLeft}
          mvp={duel.view.mvp}
          now={now}
          teamName={teamName}
          onBoard={() => setDuel(null)}
          onMore={() => setDuel({ k: 'list', kind: 'spar' })}
        />
      )}
      {/* SUPPLY・CAPTURED のトーストから開いたときは、翌朝の知らせを取り終えて閉じてから道具の一覧（取れなかったら [] ）*/}
      {sc === 'board' && !play && !duel && news?.length === 0 && items?.k === 'list' && view.me?.slot != null && (
        <NyItems
          myTeam={teamName(view.me.slot)}
          onBack={() => { setItems(null); setBoardKey((x) => x + 1); }}
          onPick={(id: NyItemId, n: number) => setItems({ k: 'pick', id, n })}
        />
      )}
      {sc === 'board' && !play && !duel && boss?.k === 'entry' && (
        <NyBossEntry cell={boss.cell} onBack={() => setBoss(null)} onStarted={(v) => setBoss({ k: v.done ? 'result' : 'battle', view: v })} />
      )}
      {sc === 'board' && !play && !duel && boss?.k === 'battle' && <NyBossBattle key={boss.view.id} init={boss.view} onEnd={(v) => setBoss({ k: 'result', view: v })} />}
      {sc === 'board' && !play && !duel && boss?.k === 'result' && <NyBossResult view={boss.view} team={view.me?.slot != null ? { slot: view.me.slot, name: teamName(view.me.slot) } : null} onBoard={() => { setBoss(null); setBoardKey((x) => x + 1); }} />}
      {sc === 'board' && !play && !duel && !boss && parts && <NyPartsScreen onBack={() => setParts(false)} />}
      {sc === 'board' && !play && !duel && !boss && !parts && story && (
        <NyStory onBack={() => { setStory(false); setBoardKey((x) => x + 1); }} onParts={() => { setStory(false); setParts(true); }} />
      )}
      {/* 盤面は外さずに隠す（戻るたびに立体の盤面を作り直さない・12-24）。占領の演出だけは今までどおり作り直す。ボス戦の結果（撃破の演出も立体の盤面）の間は外す = 2 枚同時に持たない */}
      {sc === 'board' && boss?.k !== 'result' && (
        <Suspense fallback={boardOn ? <div className="tr-center"><div className="tr-spinner" /></div> : null}>
          <NyBoard
            noStory={noStory}
            key={play?.k === 'capture' ? 'cap' : 'b'}
            hidden={!boardOn}
            who={me.userId + seasonEventNowParam()}
            refresh={boardKey}
            now={now}
            held={docked}
            onClose={back}
            onManual={openManual}
            can={(a) => PLAY_ACTS.has(a) || DUEL_ACTS.has(a) || a === 'items' || a === 'boss' || a === 'parts' || a === 'story'}
            onFoe={(kind, foe, L) => setDuel({ k: 'entry', kind, foe, L, board: true })}
            item={items?.k === 'pick' && !play ? { id: items.id, n: items.n } : null}
            onItemExit={(to) => { setItems(to === 'back' ? { k: 'list' } : null); setBoardKey((x) => x + 1); }}
            onResortie={(cell) => { setItems(null); setPlay({ k: 'brief', cell, support: false }); }}
            onAct={(a, cell) => {
              if (a === 'items') setItems({ k: 'list' });
              else if (a === 'parts') setParts(true);
              else if (a === 'story' && !noStory) setStory(true);
              else if (a === 'boss' && cell != null) setBoss({ k: 'entry', cell });
              else if (a === 'duel' || a === 'spar') setDuel({ k: 'list', kind: a });
              else if (cell != null && PLAY_ACTS.has(a)) setPlay({ k: 'brief', cell, support: a === 'support' });
            }}
            capture={play?.k === 'capture' && play.result.outcome.before && play.result.outcome.after ? { cell: play.result.cell, from: play.result.outcome.before, to: play.result.outcome.after } : null}
            onCaptured={() => setPlay((p) => (p && p.k === 'capture' ? { ...p, k: 'result' } : p))}
          />
        </Suspense>
      )}
      {sc === 'board' && play?.k === 'brief' && (
        <NyBriefScreen
          cell={play.cell}
          support={play.support}
          title={(b) => `${({ atk: '攻撃', neu: '占領', rei: '補強', sup: '支援' } as const)[b.cond.kind]} · ${b.cond.kind === 'neu' ? '中立' : b.cond.kind === 'rei' ? '自軍' : (b.ownName ?? '')}`}
          onBack={() => setPlay(null)}
          onStart={(s) => setPlay({ k: 'play', session: s })}
        />
      )}
      {sc === 'board' && play?.k === 'play' && (
        <PlayScreen
          session={play.session}
          subjectName={subjectJa(play.session.subject)}
          fieldName="RULE THE WAVES"
          group="basic"
          onExit={() => setPlay(null)}
          onDone={() => {}}
          onNyDone={(result, marked) => {
            const id = play.session.sessionId;
            // confirm = 本番のチームに入った先生だけ: 盤面に書く前に「この結果を使うか」を聞く
            const k = result.outcome.effect === 'confirm' ? 'confirm' : result.outcome.effect === 'take' || result.outcome.effect === 'steal' ? 'capture' : 'result';
            setReported({});
            setPlay((p) => (p && p.k === 'play' && p.session.sessionId === id ? { k, session: p.session, result, marked } : p));
          }}
        />
      )}
      {sc === 'board' && play?.k === 'confirm' && (
        <div className="ny-page">
          <div className="ny-scroll">
            <div className="ny-card">
              <span style={{ fontSize: 13 }}>この結果を使いますか？（先生だけの確認）</span>
              <span style={{ fontSize: 15 }}>
                スコア {play.result.summary.score} 点 · 正解 {play.result.summary.correct} / {play.result.summary.total}
                {play.result.judge.atk != null ? ` · 攻撃スコア ${play.result.judge.atk}` : ''}
              </span>
              <span style={{ fontSize: 12, color: '#B8C4E8' }}>使うと {play.result.judge.win ? '成功' : '失敗'} の見込みです。使わないと回数が戻り、同じマスに別の問題で挑戦できます。</span>
              <div className="ny-staffbar">
                {([[true, '使う'], [false, '使わない（再挑戦）']] as const).map(([use, label]) => (
                  <button key={label} type="button" className="ny-chipbtn" disabled={deciding} onClick={() => {
                    const p = play;
                    setDeciding(true);   // 2 つ同時に押さない・失敗したらこの画面のまま（もう一度押せる）
                    setDecideErr(false);
                    decideNyPlay(p.session.sessionId, use).then((r) => {
                      if ('outcome' in r) setPlay({ ...p, k: r.outcome.effect === 'take' || r.outcome.effect === 'steal' ? 'capture' : 'result', result: r });
                      else setPlay({ k: 'brief', cell: p.result.cell, support: p.result.kind === 'sup' });
                    }).catch((e) => {
                      // もう決まっていた（別の端末・送り直し）: 保存済みの結果があれば結果へ・捨てた後なら盤面へ
                      const stored = storedResultOf<NyPlayResult>(e);
                      if (stored) setPlay({ ...p, k: 'result', result: stored });
                      else if (e instanceof TreeApiError && e.code === 'NO_SESSION') setPlay(null);
                      else setDecideErr(true);
                    }).finally(() => setDeciding(false));
                  }}>{label}</button>
                ))}
              </div>
              {decideErr && <span style={{ fontSize: 11, color: '#FF9A9A' }}>送れませんでした。もう一度押してください</span>}
            </div>
          </div>
        </div>
      )}
      {sc === 'board' && play?.k === 'result' && (
        <NyResultScreen
          result={play.result}
          session={play.session}
          marked={play.marked}
          teamName={(slot) => view.teams.find((t) => t.slot === slot)?.name ?? ''}
          onBoard={() => setPlay(null)}
          onReport={async (qid, msg, label, img) => {
            const r = await onReport(play.session.sessionId, qid, msg, label, img);
            if (r !== 'error') setReported((x) => ({ ...x, [qid]: r }));
            return r;
          }}
          reported={reported}
        />
      )}
    </div>
  );
}
