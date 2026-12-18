/**
 * お正月「RULE THE WAVES」の画面の切り替え（TreeRoot から別チャンクで開く）。vault 実装手順_お正月_ClaudeCode
 *   生徒: 時期と自分の状態で開く画面を決める（申請の受付中 = P00 → P01／P02・締め切りのあと = P02／P03・開催中 = 盤面）
 *   先生: 先生用の入口（NyStaffHub）から。先生の申請・挑戦は Proxy が練習の盤面（newyear-2027:staff）にする
 * 状態は GET /tree/newyear/team。開いたとき・画面から戻ったとき・送った後に取り直す（締め切り〜ドラフト中だけ 30 秒ごとにも）
 */
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import type { TreeMe } from '../../../../lib/treeApi';
import { seasonEventNowParam } from '../../../../lib/treeApi';
import { useEvNow } from '../evTheme';
import type { NyTeamView } from './nyApi';
import { nyTeam } from './nyApi';
import { NyApply, NyChoose, NyJoin } from './NyEntry';
import { NyDraft } from './NyDraft';
// 盤面は three.js ごと別チャンク（申請・ドラフトの画面では読まない）
const NyBoard = lazy(() => import('./board/NyBoard').then((m) => ({ default: m.NyBoard })));
import type { NyStaffGo } from './NyStaff';
import { NyStaffHub, NyStaffTeams } from './NyStaff';
import '../../../../styles/tree-newyear.css';

interface Props {
  me: TreeMe;
  onBack: () => void;
  /** 先生用: クリスマスの画面を開く（12/26 まで続くので入口を残す）*/
  onXmas?: () => void;
}

type Screen = 'hub' | 'auto' | 'choose' | 'apply' | 'join' | 'draft' | 'teams' | 'teamsReal' | 'board';

/** 生徒の画面（時期と状態から）*/
function studentScreen(v: NyTeamView): Screen {
  const inTeam = v.me?.slot != null;
  if (v.phase === 'apply') {
    if (v.me?.how === 'wait') return 'join';
    if (inTeam) return 'apply';
    return 'choose';
  }
  if (v.phase === 'closed' || v.phase === 'draft') return inTeam ? 'draft' : 'join';
  // 開催中・終わり = 盤面（束 C）
  return inTeam ? 'board' : 'join';
}

export function NewyearFlow({ me, onBack, onXmas }: Props) {
  const staff = me.grade === '先生';
  const now = useEvNow();
  const [view, setView] = useState<NyTeamView | null>(null);
  const [real, setReal] = useState<NyTeamView | null>(null);
  const [err, setErr] = useState(false);
  const [screen, setScreen] = useState<Screen>(staff ? 'hub' : 'auto');
  const [n, setN] = useState(0);
  const shown = useRef(false);
  const load = useCallback(() => {
    // 一度出したあとの取り直しの失敗は、いまの画面のまま（ドラフト中の 30 秒ごと）
    nyTeam()
      .then((v) => {
        shown.current = true;
        setErr(false);
        setView(v);
      })
      .catch(() => !shown.current && setErr(true));
    if (staff) nyTeam(true, true).then(setReal).catch(() => setReal(null));
  }, [staff]);
  useEffect(() => {
    load();
  }, [load, n]);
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
  const back = () => {
    if (staff && screen !== 'hub') {
      setScreen('hub');
      reload();
    } else onBack();
  };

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

  const sc = screen === 'auto' ? studentScreen(view) : screen;
  const go = (g: NyStaffGo) => {
    if (g === 'xmas') onXmas?.();
    else if (g === 'entry') setScreen(studentScreen(view));
    else setScreen(g);
  };
  return (
    <div className="ny-root">
      {sc === 'hub' && <NyStaffHub practice={view} real={real} now={now} evnow={seasonEventNowParam()} onClose={onBack} onGo={go} onReload={reload} />}
      {sc === 'choose' && <NyChoose view={view} now={now} onClose={back} onTeam={() => setScreen('apply')} onAuto={() => setScreen('join')} />}
      {sc === 'apply' && <NyApply key={`a${view.me?.slot ?? ''}-${view.mine?.length ?? 0}`} view={view} now={now} myName={me.nickname} onClose={back} onDone={reload} />}
      {sc === 'join' && <NyJoin view={view} onClose={back} onDone={reload} onTeam={() => setScreen('apply')} />}
      {sc === 'draft' && <NyDraft view={view} now={now} onClose={back} onDone={reload} />}
      {sc === 'teams' && <NyStaffTeams real={false} now={now} onClose={back} />}
      {sc === 'teamsReal' && <NyStaffTeams real now={now} onClose={back} />}
      {sc === 'board' && (
        <Suspense fallback={<div className="tr-center"><div className="tr-spinner" /></div>}>
          <NyBoard now={now} onClose={back} />
        </Suspense>
      )}
    </div>
  );
}
