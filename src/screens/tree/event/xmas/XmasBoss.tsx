/**
 * クリスマス — ボス（ボード B01・I02・vault 実装手順_クリスマス §5「ボス」・§9）。最後の扉の先・扉を開けた人で化学か生物を選んでいる人だけ（state.boss.can）。
 *   ENTER（THE LIGHT SHINETH / IN DARKNESS・決まり・「挑む」）→ 出題（PlayScreen の boss＝招待状と同じ: 1 問・制限時間なし・離れたら即採点・1 回だけ）→
 *   正解（ARISE, SHINE; FOR THY LIGHT IS COME・隠しトロフィー・だれよりも先ならチケット ⑨ +1）/ 不正解（AND THE DARKNESS COMPREHENDED IT NOT・
 *   自分の答えと「問題とスクショ」だけ・解答は出さない・再挑戦なし）
 * 問題は「挑む」を押したときに Proxy が選ぶ（POST /tree/xmas/boss/start）。12/24 0:00（始めていれば +30 分）まで
 * 動きは transform だけ（止まっても最後の位置に見える）。音は付けない（shortcut: ボードの鐘の SEQ は効果音の担当がまとめて入れたら足す）
 */
import { useEffect, useRef, useState } from 'react';
import type { XmasBossResult, XmasBossSession } from '../../../../lib/treeApi';
import { TreeApiError, startXmasBoss } from '../../../../lib/treeApi';
import { PlayScreen, bossAnswerText } from '../../PlayScreen';
import { WrongList } from '../../ResultScreen';
import { trophyToast } from '../../trophy/toastItems';
import { rootClass } from '../../treeTheme';
import { Phrases, PxBack, XMAS_ASSET, XMAS_SUBJECT_JA } from './XmasParts';
import type { XmasEntry, XmasSubProps } from './xmasTypes';
import { xmasSfx } from './xmasSfx';
import * as SEQ from './xmasSeqData';
import '../../../../styles/tree-xmas.css';
import '../../../../styles/tree-xmas-boss.css';
// 出題画面のボス（確認の箱・光の輪・泡）とマーク演習（E03）の足し分。xmas のチャンクだけで読む
import '../../../../styles/tree-xmas-boss-play.css';

const ERR: Record<string, string> = {
  BOSS_LOCKED: '扉を開けた人だけが挑めます。',
  BOSS_DONE: 'もう挑戦しました（1 回だけ）。',
  NO_QUESTIONS: 'いま出せる問題がありません。先生に知らせてください。',
  CONTENT_UNAVAILABLE: '問題を読み込めませんでした。少し待ってから、もう一度押してください。',
  EVENT_CLOSED: 'イベントの期間が終わりました。',
};

/** E01 の下のボックスに足す入口: 挑める人には「扉の奥へ」・挑戦の後は結果・だれかが解いたら全員に BOSS CLEAR */
export const bossEntry: XmasEntry = ({ state, open }) => {
  const b = state.boss;
  if (!b) return null;
  const done = b.state === 'correct' || b.state === 'wrong';
  const canGo = b.can && !done && (state.event?.phase === 'open' || b.state === 'opened');
  if (!canGo && !done && !b.cleared) return null;
  return (
    <div className="xm-row xb-entry">
      {b.cleared ? (
        <span className="xm-dot" style={{ fontSize: 12, color: '#C4DDEC' }}>
          <span className="xm-arc xm-chrome xm-gold" style={{ fontSize: 7, marginRight: 8 }}>
            BOSS CLEAR
          </span>
          {b.clearedBy ? `${b.clearedBy.grade} ${b.clearedBy.nickname}` : ''}
        </span>
      ) : done ? (
        <span className="xm-arc" style={{ fontSize: 7, color: b.state === 'correct' ? '#FFD86B' : '#9FC3DA' }}>
          BEYOND THE DOOR · {b.state === 'correct' ? 'CORRECT' : 'CLOSED'}
        </span>
      ) : null}
      {canGo && (
        <button type="button" className="xm-btn2 xm-px2 xb-go" onClick={() => open('boss')} style={{ marginLeft: 'auto' }}>
          <span className="xm-dot" style={{ fontSize: 12 }}>
            扉の奥へ
          </span>
        </button>
      )}
    </div>
  );
};

type Stage = { kind: 'enter' } | { kind: 'play'; session: XmasBossSession } | { kind: 'result'; session: XmasBossSession | null; result: XmasBossResult };

export function XmasBossScreen({ state, me, reload, onClose, pushToasts, setSolving, subjectName, onReport }: XmasSubProps) {
  const b = state.boss;
  const done = b?.state === 'correct' || b?.state === 'wrong';
  const [stage, setStage] = useState<Stage>(() =>
    done ? { kind: 'result', session: null, result: { correct: b?.state === 'correct', results: [], cleared: false } } : { kind: 'enter' },
  );
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const staff = me.grade === '先生';
  // 扉の奥へ（ボード B01 の I）: まだ挑んでいないときに開いたら
  useEffect(() => {
    if (!done) xmasSfx(SEQ.bossInvite, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = async () => {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const s = await startXmasBoss();
      xmasSfx(SEQ.bossQuestion, 0);
      setSolving(true);
      setStage({ kind: 'play', session: s });
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      setMsg(ERR[code] ?? '始められませんでした。通信状況を確かめて、もう一度押してください。');
      void reload();
    } finally {
      setBusy(false);
    }
  };

  if (stage.kind === 'play') {
    const subj = stage.session.subject;
    return (
      <PlayScreen
        session={stage.session}
        subjectName={XMAS_SUBJECT_JA[subj] ?? subjectName(subj)}
        fieldName="BEYOND THE DOOR"
        group="basic"
        onExit={() => {
          setSolving(false);
          void reload();
          onClose();
        }}
        onDone={() => {}}
        onBossConfirm={() => xmasSfx(SEQ.bossConfirm, 0)}
        onBossDone={(result) => {
          setSolving(false);
          xmasSfx(result.correct ? SEQ.bossCorrect : SEQ.bossWrong, 0);
          pushToasts((result.trophies ?? []).map((t) => trophyToast(t, subjectName(t.subject))));
          setStage({ kind: 'result', session: stage.session, result });
          void reload();
        }}
      />
    );
  }
  if (stage.kind === 'result') return <BossResult session={stage.session} result={stage.result} onClose={onClose} onReport={onReport} />;

  // ENTER（扉の奥へ・挑む前）
  const resume = b?.state === 'opened';
  return (
    <div className="xm-root xb-root xb-enter">
      <span className="xb-dark" aria-hidden="true" />
      <Bubbles n={6} />
      <span className="xb-santa" aria-hidden="true">
        <span className="xb-lamp" />
        <img className="xm-pix" src={`${XMAS_ASSET}character.png`} alt="" />
      </span>
      <div className="xm-head">
        <button type="button" className="xm-iconbtn xm-px2" aria-label="ツリーへ戻る" onClick={onClose}>
          <PxBack />
        </button>
      </div>
      <Verse lines={['THE LIGHT SHINETH', 'IN DARKNESS']} cite="JOHN 1:5" tone="cyan" />
      <div className="xm-box xb-rules">
        {msg && (
          <p className="xm-msg xm-dot" role="alert" style={{ margin: 0 }}>
            {msg}
          </p>
        )}
        <ul className="xm-list xm-dot" style={{ fontSize: 12 }}>
          <li>1 回だけ・やり直しなし・時間制限なし</li>
          <li>画面を離れたらその時点で採点</li>
          {resume && <li>前に開いた問題です。開いてから 15 秒を過ぎていると、決めた答えで採点します</li>}
          {staff && <li>先生用（記録しない）</li>}
        </ul>
        <button type="button" className="xb-cta xm-px2" disabled={busy} onClick={() => void go()}>
          <span className="xm-dot">{busy ? '…' : '挑む'}</span>
        </button>
      </div>
    </div>
  );
}

/** 正解・不正解（ボード B01 の 3 CORRECT・4 WRONG）*/
function BossResult({ session, result, onClose, onReport }: { session: XmasBossSession | null; result: XmasBossResult; onClose: () => void; onReport: XmasSubProps['onReport'] }) {
  const layer = useRef<HTMLDivElement>(null);
  const shotLayer = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState(false);
  if (result.correct) {
    return (
      <div className="xm-root xb-root xb-correct" ref={layer}>
        <span className="xb-rays" aria-hidden="true" />
        <Bubbles n={10} gold />
        <Verse lines={['ARISE, SHINE;', 'FOR THY LIGHT IS COME']} cite="ISAIAH 60:1" tone="gold" />
        <div className="xb-gifts" aria-hidden="true">
          <span className="xb-gift xb-tro">
            <img src={`${XMAS_ASSET}trophy_xmas.png`} alt="" />
          </span>
          {result.cleared && (
            <span className="xb-gift xb-tic xm-px2">
              <span className="xm-px2">
                <img className="xm-pix" src={`${XMAS_ASSET}topper_anchor.png`} alt="" />
              </span>
              <span className="xm-arc xb-stamp">+1</span>
            </span>
          )}
        </div>
        <img className="xm-pix xb-santa2" src={`${XMAS_ASSET}character.png`} alt="" aria-hidden="true" />
        <div className="xm-box xb-card">
          <span className="xm-arc" style={{ fontSize: 7, color: '#FFD86B' }}>
            SECRET TROPHY
          </span>
          <span className="xm-dot" style={{ fontSize: 15 }}>
            <Phrases text="神よ、|我らみなを|祝福し給え" />
          </span>
          {result.cleared && (
            <span className="xm-dot" style={{ fontSize: 12, color: '#C4DDEC' }}>
              <Phrases text="チケット抽選が全員ぶん +1 枚|（⑨ サンタの錨）" />
            </span>
          )}
        </div>
        <div className="xb-foot">
          <button type="button" className="xb-cta is-gold xm-px2" onClick={onClose}>
            <span className="xm-dot">ツリーへ</span>
          </button>
        </div>
      </div>
    );
  }
  const mine = result.results.filter((r) => !r.correct);
  return (
    <div className="xm-root xb-root xb-wrong" ref={layer}>
      <span className="xb-lamp2" aria-hidden="true" />
      <Bubbles n={6} />
      <Verse lines={['AND THE DARKNESS', 'COMPREHENDED IT NOT']} cite="JOHN 1:5" tone="cyan" />
      {shot && session && mine.length > 0 ? (
        <div className={`xb-shots ${rootClass()}`}>
          <WrongList results={result.results} session={session} layer={shotLayer} onReport={(qid, m, label, img) => onReport(session.sessionId, qid, m, label, img)} />
        </div>
      ) : session && result.results.length > 0 ? (
        // ボード B01 の 4 WRONG: 自分の答えだけ（解答は出さない）
        <div className="xm-box xb-card is-low">
          <div className="xm-dot" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, fontSize: 13 }}>
            <span style={{ color: '#9FC3DA', flex: 'none' }}>あなた</span>
            <span className="xm-arc" style={{ fontSize: 10, lineHeight: 1.6, textAlign: 'right', overflowWrap: 'anywhere' }}>
              {result.results.map((r) => bossAnswerText(session.questions[r.qid], r.value)).join(' / ')}
            </span>
          </div>
        </div>
      ) : (
        <div className="xm-box xb-card is-low">
          <span className="xm-dot" style={{ fontSize: 13, color: '#9FC3DA' }}>
            THIS DOOR IS CLOSED
          </span>
        </div>
      )}
      <div className="xb-foot">
        {session && mine.length > 0 && (
          <button type="button" className="xb-cta is-blue xm-px2" onClick={() => setShot((v) => !v)}>
            <span className="xm-dot">{shot ? '閉じる' : '問題とスクショ'}</span>
          </button>
        )}
        <button type="button" className="xb-cta is-blue xm-px2" onClick={onClose}>
          <span className="xm-dot">ツリーへ</span>
        </button>
      </div>
      {/* スクショのプレビューの置き場（XmasResult と同じ・ここは .xb-root ごとスクロールするので固定が要る）*/}
      <div ref={shotLayer} className={`xm-shotlayer ${rootClass()}`} />
    </div>
  );
}

/** 英語の聖書の言葉の見出し（訳は付けない・ボード B01）*/
function Verse({ lines, cite, tone }: { lines: string[]; cite: string; tone: 'cyan' | 'gold' }) {
  return (
    <h1 className={`xb-verse is-${tone}`} aria-label={`${lines.join(' ')} — ${cite}`}>
      {lines.map((l, i) => (
        <span key={i} className="xm-arc xb-vl" style={{ animationDelay: `${0.2 + i * 0.25}s` }}>
          {l}
        </span>
      ))}
      <span className="xm-arc xb-cite">{cite}</span>
    </h1>
  );
}

/** 昇る泡（位置は固定・止まってもその位置に見える）*/
const BUB: [number, number, number][] = [
  [8, 62, 6], [22, 78, 4], [34, 70, 8], [52, 84, 5], [66, 66, 6], [80, 76, 4], [90, 60, 7], [14, 88, 5], [44, 92, 4], [74, 90, 6],
];
function Bubbles({ n, gold }: { n: number; gold?: boolean }) {
  return (
    <>
      {BUB.slice(0, n).map(([x, y, sz], i) => (
        <span key={i} className={`xb-bub${gold ? ' is-gold' : ''}`} aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, width: sz, height: sz, animationDelay: `${i * 0.35}s` }} />
      ))}
    </>
  );
}
