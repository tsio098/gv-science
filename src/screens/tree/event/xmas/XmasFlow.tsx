/**
 * クリスマス「LET THERE BE LIGHT」の画面の切り替え（TreeRoot から別チャンクで開く・vault 実装手順_クリスマス §14-4）。
 *   ツリー（E01）→「マーク演習を解く」（POST /tree/xmas/start {}・科目は自動）→ 出題（PlayScreen の xmas・40 分）→ 結果（E04・E13）→ ツリー
 *   謎・ボス・贈り物・誘う・ふりかえり・点灯式・ライブは各ファイルの画面（XmasSub）。先生用はイベントの状況（EventStaffScreen）から
 * 状態は GET /tree/xmas の 1 回（ポーリングしない＝負荷と安全 §5）。開いたとき・画面から戻ったとき・提出の後に取り直す
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { TreeMe, XmasResult as XmasResultData, XmasSession, XmasState } from '../../../../lib/treeApi';
import { TreeApiError, fetchXmas, ringXmasBell, startXmas } from '../../../../lib/treeApi';
import { PlayScreen } from '../../PlayScreen';
import { level50Toast, trophyToast, xmasNoticeToast, xmasPartyToast } from '../../trophy/toastItems';
import type { ToastItem } from '../../trophy/toastQueue';
import { seaToastShown } from '../../trophy/useToasts';
import { rootClass } from '../../treeTheme';
import { XMAS_SUBJECT_JA } from './XmasParts';
import { XmasResult } from './XmasResult';
import { BELLS_RING, xmasSfx } from './xmasSfx';
import { XmasScreen } from './XmasScreen';
import { XmasBoxScreen, XmasDoorScreen, puzzleEntry } from './XmasPuzzles';
import { XmasBossScreen, bossEntry } from './XmasBoss';
import { XmasGiftScreen, XmasInviteScreen, XmasThankYou, XmasWelcome, socialEntry } from './XmasSocial';
import { GoldGiftButton, XmasGoldGiftScreen, XmasGoldRecvScreen } from './XmasGoldGift';
import { XmasCeremonyScreen, XmasLiveScreen, XmasRecapScreen, ceremonyEntry } from './XmasCeremony';
import { XmasFeedbackScreen } from './XmasFeedback';
import type { XmasSub, XmasSubProps } from './xmasTypes';
import '../../../../styles/tree-xmas.css';

interface Props {
  me: TreeMe;
  /** 最初に開く画面（ノードの予告から = 遊び方・LINE の通知から = 箱など）*/
  initialSub?: XmasSub | null;
  onBack: () => void;
  pushToasts: (items: ToastItem[]) => void;
  /** キューを待たずにいま出す（TreeRoot の toasts.showNow・既読もそこで）*/
  showToastNow?: (item: ToastItem, also?: string[]) => void;
  /** 問題を解いている間（通知を止める）*/
  onSolving: (on: boolean) => void;
  subjectName: (s: string) => string;
  onReport: (sessionId: string, qid: string, message: string, label: string, img: string | null) => Promise<'sent' | 'already' | 'error'>;
}

type Stage = { kind: 'tree' } | { kind: 'play'; session: XmasSession } | { kind: 'result'; session: XmasSession; result: XmasResultData; marked: string[] } | { kind: 'sub'; sub: XmasSub };

const ERR: Record<string, string> = {
  DAILY_LIMIT: '今日の分は終わりました。また明日。',
  NOT_TODAY: '今日の分は終わりました。また明日。',
  NO_SETS: 'いま出せるマーク演習がありません。先生に知らせてください。',
  EVENT_CLOSED: 'イベントの期間が終わりました。',
  EVENT_NOT_READY: 'イベントの準備中です。少し待ってから開いてください。',
};

const WELCOME_SEEN_KEY = 'gvTree.xmasWelcomeSeen';
const welcomeSeen = () => {
  try {
    return localStorage.getItem(WELCOME_SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

export function XmasFlow({ me, initialSub, onBack, pushToasts, showToastNow, onSolving, subjectName, onReport }: Props) {
  const [state, setState] = useState<XmasState | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const [stage, setStage] = useState<Stage>(initialSub ? { kind: 'sub', sub: initialSub } : { kind: 'tree' });
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reported, setReported] = useState<Record<string, 'sent' | 'already'>>({});
  // A02: 80% 以上の結果から「ツリーに飾る」で戻ったら、ツリーでサンタが飾りに来る
  // 小さな光は A06-2（塔の下から浮かぶ）
  const [decorate, setDecorate] = useState<XmasResultData['light']>(null);
  // A03 2 PEAL: 5 人そろって自分が鳴らした（鐘の動き・光の泡 約 8 秒）
  const [peal, setPeal] = useState(false);
  const alive = useRef(true);
  // StrictMode（開発）は付けて外して付け直す → 付けたときに true に戻す
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);
  // 止まりの検知: 3 秒ごとに見えない 0.2 秒の動きを流し、1.5 秒で終わらなければ（LIFF WebView で animation が進まない）
  // html.xm-frozen → 消えては困る部品を最後の形で見せる（tree-xmas.css）。一度付けたらそのまま
  useEffect(() => {
    const probe = document.createElement('i');
    probe.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
    document.body.appendChild(probe);
    let t = 0;
    const tick = () => {
      if (document.documentElement.classList.contains('xm-frozen') || typeof probe.animate !== 'function') return;
      if (document.hidden) return void (t = window.setTimeout(tick, 3000)); // 隠れている間は止まって当然
      const a = probe.animate([{ transform: 'none' }, { transform: 'translateX(1px)' }], 200);
      t = window.setTimeout(() => {
        if (a.playState !== 'finished' && !document.hidden) document.documentElement.classList.add('xm-frozen');
        a.cancel();
        t = window.setTimeout(tick, 1500);
      }, 1500);
    };
    tick();
    return () => {
      window.clearTimeout(t);
      probe.remove();
    };
  }, []);

  const reloadSeq = useRef(0);
  const reload = useCallback(async () => {
    const seq = ++reloadSeq.current;
    try {
      const st = await fetchXmas();
      if (!alive.current) return null;
      // 後から出した取り直しが先に返っていたら、古い応答で上書きしない（12-05 Codex）
      if (seq !== reloadSeq.current) return st;
      setState(st);
      setLoadErr(false);
      return st;
    } catch {
      if (alive.current && seq === reloadSeq.current) setLoadErr(true);
      return null;
    }
  }, []);
  useEffect(() => {
    void reload();
    // LINE から戻ったとき取り直す（開いたまま 0:00 をまたぐと「今日の分は終わり」のままだった・12-04 Codex）
    const onVis = () => {
      if (document.visibilityState === 'visible') void reload();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [reload]);
  // 予告を開いたまま開始時刻（12/5 0:00）をまたいだら取り直す（12-04 Codex）。集中しないよう 1〜4 秒ずらす
  const soonLeft = state?.event?.phase === 'soon' ? state.event.startAt - state.event.now : null;
  useEffect(() => {
    if (soonLeft == null || soonLeft > 6 * 3600_000) return;
    let t2: number | undefined;
    // 取れなかったら 15 秒後にもう 1 回（12-04 Codex）
    const t = window.setTimeout(() => void reload().then((st) => { if (!st) t2 = window.setTimeout(() => void reload(), 15_000); }), Math.max(0, soonLeft) + 1000 + Math.random() * 3000);
    return () => { window.clearTimeout(t); window.clearTimeout(t2); };
  }, [soonLeft, reload]);
  // 開催中に開いたまま区切り（毎日 0:00＝回数の回復・12/23 23:00＝ライブ）をまたいだら取り直す。
  // ライブは GET で「見た」印と x_live が付く（LIFF だけでライブに入ると付かなかった・12-04 Codex）。1〜21 秒ずらす（負荷と安全 §5）
  // 解答中は取り直さない（「n 回目」が変わる・提出で取り直す）。隠れている間は戻ったときの取り直しに任せる。失敗したら 15 秒後にもう 1 回
  const openNow = state?.event?.phase === 'open' ? state.event.now : null;
  const liveFrom = state?.live?.from ?? null;
  const stageKind = useRef(stage.kind);
  stageKind.current = stage.kind;
  useEffect(() => {
    if (openNow == null) return;
    const JST = 9 * 3600_000, DAY = 86400_000;
    const nextDay = (Math.floor((openNow + JST) / DAY) + 1) * DAY - JST;
    const at = liveFrom != null && liveFrom > openNow ? Math.min(nextDay, liveFrom) : nextDay;
    let t2: number | undefined;
    let off = false;
    const go = (retry: boolean) => {
      if (off || stageKind.current === 'play' || document.visibilityState !== 'visible') return;
      void reload().then((st) => { if (!st && retry && !off) t2 = window.setTimeout(() => go(false), 15_000); });
    };
    const t = window.setTimeout(() => go(true), at - openNow + 1000 + Math.random() * 20_000);
    return () => { off = true; window.clearTimeout(t); window.clearTimeout(t2); };
  }, [openNow, liveFrom, reload]);

  // 12/24 の点灯式（その日にはじめて開いたとき 1 回だけ・Proxy の ceremony）・12/23 23:00〜24:00 のライブは、ツリーを開いたら自動で出す
  // 種類ごとに 1 回（23:00 のライブや歓迎を出した後でも、開いたまま 12/24 0:00 を迎えたら点灯式が出る・12-04 Codex）
  const autoOpened = useRef(new Set<'welcome' | 'ceremony' | 'live' | 'feedback'>());
  // E08 WELCOME: 誘われた子が挑戦する前に開いたとき 1 回（端末に印）
  const [welcome, setWelcome] = useState(false);
  const closeWelcome = () => {
    try {
      localStorage.setItem(WELCOME_SEEN_KEY, '1');
    } catch {
      /* 保存できない端末は毎回出る */
    }
    setWelcome(false);
  };
  useEffect(() => {
    if (!state || welcome || stage.kind !== 'tree') return;
    const done = autoOpened.current;
    if (!done.has('welcome') && state.me?.invitedBy && !state.me.tried && state.event?.phase === 'open' && !welcomeSeen()) {
      done.add('welcome');
      setWelcome(true);
    } else if (!done.has('ceremony') && (state.ceremony || (state.reveal && state.reveal.length > 0))) {
      done.add('ceremony');
      setStage({ kind: 'sub', sub: 'ceremony' });
    } else if (!done.has('feedback') && state.feedback && !state.ceremony) {
      // フィードバック（Y01）: 点灯式の途中で閉じた子・12/24 に開かなかった子は次に開いたとき（送るまで・Proxy の feedback）
      done.add('feedback');
      setStage({ kind: 'sub', sub: 'feedback' });
    } else if (!done.has('live') && state.live?.now) {
      done.add('live');
      setStage({ kind: 'sub', sub: 'live' });
    }
  }, [state, stage.kind, welcome]);

  const solving = stage.kind === 'play';
  useEffect(() => {
    onSolving(solving);
    return () => onSolving(false);
  }, [solving, onSolving]);

  const play = async () => {
    if (busy) return;
    setBusy(true);
    setMessage(null);
    try {
      const s = await startXmas();
      setStage({ kind: 'play', session: s });
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      setMessage(ERR[code] ?? 'マーク演習を始められませんでした。通信状況を確かめて、もう一度押してください。');
      void reload();
    } finally {
      setBusy(false);
    }
  };

  const startPeal = () => {
    xmasSfx(BELLS_RING, 0);
    setPeal(true);
    window.setTimeout(() => alive.current && setPeal(false), 8200);
  };
  // 5 人のうち先に押した 4 人: 押した応答は rung:false → 10 秒後と 61 秒後に取り直し、1 分以内に押していて鳴っていたら同じ演出（12-03 先生「演出は 5 人だけ」）
  const bellPress = useRef({ at: 0, timers: [] as number[] });
  useEffect(() => () => bellPress.current.timers.forEach((t) => window.clearTimeout(t)), []);
  const bell = (i: number) => {
    const at = Date.now();
    ringXmasBell(i)
      .then((r) => {
        // 鳴ったあとは誰が押しても rung:true → 鳴らした本人（ringer）にだけ。いなかった人はトーストだけ（11-04 先生）
        if (r.ringer) startPeal();
        if (r.rung) return void reload();
        const bp = bellPress.current;
        bp.at = at;
        bp.timers.forEach((t) => window.clearTimeout(t));
        bp.timers = [10_000, 61_000].map((ms) => window.setTimeout(() => {
          void reload().then((st) => {
            if (!st?.bells?.rung || !bp.at || Date.now() - bp.at > 62_000) return;
            bp.at = 0; // 1 回だけ
            bp.timers.forEach((t) => window.clearTimeout(t));
            startPeal();
          });
        }, ms));
      })
      .catch(() => {});
  };

  const toTree = () => {
    setStage({ kind: 'tree' });
    void reload();
  };
  const open = (sub: XmasSub) => {
    // 23:00 の数え（CeremonyEntry）から入ったライブも「自動で出した」に数える（戻ったときにもう一度自動で開かない・12-15 Codex）
    if (sub === 'live') autoOpened.current.add('live');
    // 点灯式の最後から開いたフィードバックも同じ（送った直後に閉じて、取り直す前の state で自動でもう一度開かない）
    if (sub === 'feedback') autoOpened.current.add('feedback');
    setStage({ kind: 'sub', sub });
  };

  if (!state) {
    return (
      <div className={rootClass()}>
        <div className="tr-center">
          <div>{loadErr ? 'イベントを読み込めませんでした。' : '読み込み中…'}</div>
          {loadErr && (
            <button type="button" className="tr-ghost" style={{ width: 240 }} onClick={() => void reload()}>
              もう一度読み込む
            </button>
          )}
          <button type="button" className="tr-ghost" style={{ width: 240 }} onClick={onBack}>
            ツリーへ戻る
          </button>
        </div>
      </div>
    );
  }
  if (!state.event) {
    return (
      <div className={rootClass()}>
        <div className="tr-center">
          <div>クリスマスのイベントは開いていません。</div>
          <button type="button" className="tr-ghost" style={{ width: 240 }} onClick={onBack}>
            ツリーへ戻る
          </button>
        </div>
      </div>
    );
  }

  if (stage.kind === 'play') {
    const subj = stage.session.subject;
    // E03「· n 回目」: その科目の今日の何回目か（state は始める前の値・続きからなら数え済み）
    const p = state.plays?.find((x) => x.subject === subj);
    // today は今日の回数の枠（済んだ数ではない）→ 済んだ数 = today − todayLeft（12-04 Codex: 初回が「3 回目」と出ていた）
    const round = p ? p.today - p.todayLeft + (stage.session.resumed || p.pending ? 0 : 1) : undefined;
    return (
      <PlayScreen
        xmasRound={round}
        session={stage.session}
        subjectName={XMAS_SUBJECT_JA[subj] ?? subjectName(subj)}
        fieldName="LET THERE BE LIGHT"
        group="basic"
        onExit={toTree}
        onDone={() => {}}
        onXmasDone={(result, marked) => {
          pushToasts([
            ...(result.trophies ?? []).map((t) => trophyToast(t, subjectName(t.subject))),
            ...(result.level50 ? [level50Toast(result.level50, subjectName(result.level50.subject))] : []),
          ]);
          const id = stage.session.sessionId;
          setStage((s) => (s.kind === 'play' && s.session.sessionId === id ? { kind: 'result', session: s.session, result, marked } : s));
          void reload();
        }}
      />
    );
  }
  if (stage.kind === 'result') {
    const left = state.plays ? state.plays.reduce((n, p) => n + p.todayLeft, 0) : null;
    return (
      <XmasResult
        result={stage.result}
        session={stage.session}
        marked={stage.marked}
        todayLeft={left}
        full={state.config?.full ?? 400}
        onTree={() => {
          const l = stage.result.light;
          setDecorate(l && (l.kind === 'small' || (l.seq != null && !l.bubble)) ? l : null);
          toTree();
        }}
        onAgain={left ? () => void play() : undefined}
        onReport={async (qid, msg, label, img) => {
          const r = await onReport(stage.session.sessionId, qid, msg, label, img);
          if (r !== 'error') setReported((x) => ({ ...x, [qid]: r }));
          return r;
        }}
        reported={reported}
        locks={state.locks}
        onGift={stage.result.gift ? () => open('gift') : undefined}
      />
    );
  }

  const sp: XmasSubProps = { state, me, reload, onClose: toTree, open, pushToasts, showToastNow, setSolving: onSolving, subjectName, onReport };
  if (stage.kind === 'sub') {
    const S = {
      box: XmasBoxScreen,
      door: XmasDoorScreen,
      boss: XmasBossScreen,
      gift: XmasGiftScreen,
      invite: XmasInviteScreen,
      recap: XmasRecapScreen,
      ceremony: XmasCeremonyScreen,
      live: XmasLiveScreen,
      goldgift: XmasGoldGiftScreen,
      goldrecv: XmasGoldRecvScreen,
      feedback: XmasFeedbackScreen,
    }[stage.sub];
    // 各画面は hooks を使うので要素として描く（関数として呼ばない）
    return <S {...sp} />;
  }

  if (welcome) {
    return (
      <XmasWelcome
        state={state}
        onPlay={() => {
          closeWelcome();
          void play();
        }}
        onClose={closeWelcome}
      />
    );
  }
  const entries = [puzzleEntry, bossEntry, socialEntry, ceremonyEntry].map((f, i) => <span key={i} style={{ display: 'contents' }}>{f({ state, open })}</span>);
  entries.push(<XmasThankYou key="thanks" state={state} />);
  return (
    <XmasScreen
      state={state}
      message={message}
      busy={busy}
      onBack={onBack}
      onPlay={() => void play()}
      onBell={bell}
      onBox={() => {
        open('box');
        void reload(); // 開いたままの画面だと、ほかの子が開けた錠前・箱が古いまま（12-05 Codex）
      }}
      onDoor={() => open('door')}
      extras={entries}
      corner={state.goldGift && state.event.phase === 'open' && !state.staff ? <GoldGiftButton state={state} open={open} /> : null}
      rulesFirst={initialSub == null && state.event.phase === 'soon'}
      decorate={decorate}
      onDecorated={() => setDecorate(null)}
      peal={peal}
      onSeaArrive={(n, demo) => {
        if (demo) {
          // 先生の確認用: キーを毎回変えて何度でも出す・既読（seen・xmasSeaToast）を付けない・タップで移動しない（演出の確認の見本と同じ）
          const it = xmasNoticeToast({ key: `demo:${Date.now()}:xmas_ms:${n}`, type: 'milestone', n, count: n, full: state.config?.full ?? 400 });
          if (it) pushToasts([{ ...it, xmas: it.xmas && { ...it.xmas, seenKey: undefined, open: undefined } }]);
          return;
        }
        // 節目のトースト（ツリーで先に見ていれば出さない＝登場だけ。同じ回は shown・開き直した後は端末の記録で・12-06 Codex）
        if (seaToastShown() >= n) return;
        const it = xmasNoticeToast({ key: `xmas_ms:${n}`, type: 'milestone', n, count: state.tree?.count ?? n, full: state.config?.full ?? 400 });
        if (it) pushToasts([it]);
      }}
      onParty={(n, demo) => pushToasts([xmasPartyToast(n, demo)])}
    />
  );
}
