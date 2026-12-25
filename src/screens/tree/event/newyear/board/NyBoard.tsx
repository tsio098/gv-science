/**
 * お正月の盤面の画面（束 C・ボード M01 の枠: 上の帯・右のボタン・下の枠／マスのシート）。three.js は nyWorld.ts（このチャンクの中だけ）
 *   - 盤面は GET /tree/newyear/board。開いたとき・画面に戻ったとき・60 秒ごとに取り直す（盤面は 1 行なので軽い）
 *   - シートのボタン（攻撃・占領・補強・支援・ボス戦）と 一騎打ち・模擬戦・パーツは束 D・E・G でつなぐ（can が false のものは押せない）
 *   - capture: 挑戦で占領・奪取したマスの演出（M10）を開いてすぐに流し、終わったら「結果へ」
 *   - item: アイテムでマスを選ぶ（ボード ⑪ M13・束 F）。使えるマスだけ光る → 選ぶ → 使う（POST /tree/newyear/item/use）。再出撃は使ってから挑戦の前の画面へ
 */
import { ManualBtn } from '../NyParts';
import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { NyBoardView, NyDuelFoe, NyDuelList, NyItemId } from '../nyApi';
import { nyBoard, nyDuelList, nyKomaMove, nyUseItem } from '../nyApi';
import { TreeApiError } from '../../../../../lib/treeApi';
import { ITEM_WHY, nyItem, nyItemImg } from '../nyItemText';
import { mdhm } from '../nyTeams';
import { NY_DOCK, useNyWide } from '../nyWide';
import { NY_ASSET } from '../nyTeams';
import type { NySheet } from './nyWorld';
import { nyFlat, nyGl } from './nyGl';
import { bootWorld } from './nyWorld';

type World = ReturnType<typeof bootWorld>;
export type NyBoardAct = 'attack' | 'capture' | 'reinforce' | 'support' | 'boss' | 'duel' | 'spar' | 'parts' | 'items' | 'story';
/** 占領・奪取の演出（守りは点）*/
export interface NyCapture { cell: number; from: { own: number; def: number }; to: { own: number; def: number } }
const CHALLENGE = new Set(['attack', 'capture', 'reinforce']);
// shortcut: 書き終えたことは書き終えた 1 回の読み込みでしか知らせない（そこで通信が切れたら出ない）。困ったら ny_plays に確認済みの列を足す
const REC_JA: Record<string, string> = { take: '占領', steal: '奪取', reinforce: '補強', support: '支援マーク', hold: '守備スコアはそのまま', fail: '奪取ならず', miss: '届かず', marked: '支援マークは付いていた', changed: '盤面が変わっていた', late: '採点だけ', closed: '終了後' };

const CANT = 'この端末では盤面を描けませんでした';

// 前に見た盤面（お正月を開き直したとき、取り直しを待たずにまず出す・12-24）。アプリを閉じるまで・書き残しの知らせ recovered は持たない
// who = だれの盤面か（ログアウトして別の子が入っても前の子の盤面を出さない・Codex 12-24）
let lastV: { who: string; v: NyBoardView } | null = null;

const START = Date.parse('2026-12-25T00:00:00+09:00'), H = 3600_000;
const dayStart = (d: number) => (d <= 1 ? START : START + 5 * H + (d - 2) * 24 * H);
const hmLeft = (ms: number) => {
  const m = Math.max(0, Math.floor(ms / 60_000));
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
};
const BOX = { border: '1.5px solid rgba(0,229,255,.5)', boxShadow: '0 0 20px rgba(0,229,255,.14)' };
const BTN = { width: 44, height: 44, border: 0, margin: 0, padding: 0, background: '#0A1328', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' } as const;
const I16 = ({ d, ink = '#E8EEFF', w = 1.4 }: { d: string[]; ink?: string; w?: number }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">{d.map((p) => <path key={p} d={p} fill="none" stroke={ink} strokeWidth={w} />)}</svg>
);
const DG_PAN = 'M8 1.5v13M1.5 8h13M8 1.5l-2 2M8 1.5l2 2M8 14.5l-2-2M8 14.5l2-2M1.5 8l2-2M1.5 8l2 2M14.5 8l-2-2M14.5 8l-2 2';
const DG_ROT = 'M11.6 5.2A5.4 5.4 0 1 0 13.2 9.6M13.6 2.4v3.6H10';
const BOSS_EYE = 'M2 1h3v1H2zM1 2h1v1H1zM5 2h1v1H5zM0 3h1v1H0zM6 3h1v1H6zM1 4h1v1H1zM5 4h1v1H5zM2 5h3v1H2zM3 3h1v1H3zM1 6h1v1H1zM3 6h1v1H3zM5 6h1v1H5z';

export function NyBoard({ now, onClose, onAct, can, capture, onCaptured, item, onItemExit, onResortie, onFoe, onManual, held, hidden, refresh, who, noStory }: {
  /** 航海記の入口を出さない（本番のチームに入った先生のアカウント）*/
  noStory?: boolean;
  /** ほかの画面（挑戦・一騎打ち・ボス戦・パーツ・航海記…）の間は外さずに隠す = 戻ったとき立体の盤面を作り直さない（12-24）。隠している間は描かない・取り直さない */
  hidden?: boolean;
  /** 値が変わったら盤面を取り直す（アイテム・ボス戦・航海記のあと）*/
  refresh?: number;
  /** 前に見た盤面をだれの分として持つか */
  who?: string;
  /** iPad 横: 右のパネルに別の画面（BRIEFING・相手の一覧・アイテム）が出ている間は見えるだけ */
  held?: boolean;
  /** 説明書（ムービー）を開く・右上の道具の下（12-20 先生）*/
  onManual?: () => void;
  /** 盤面のコマから一騎打ち・模擬戦の入口（I01 → I03）*/
  onFoe?: (kind: 'duel' | 'spar', foe: NyDuelFoe, L: NyDuelList) => void;
  now: number;
  /** アイテムでマスを選ぶ（M13）。n = 持っている数 */
  item?: { id: NyItemId; n: number } | null;
  /** 一覧へ戻る（back）・盤面へ（board）*/
  onItemExit?: (to: 'back' | 'board') => void;
  /** 再出撃を使ったマスへ挑む */
  onResortie?: (cell: number) => void;
  onClose: () => void;
  onAct?: (act: NyBoardAct, cell: number | null) => void;
  /** つないだボタンだけ押せる（無ければ onAct があれば全部）*/
  can?: (act: NyBoardAct) => boolean;
  capture?: NyCapture | null;
  onCaptured?: () => void;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const world = useRef<World | null>(null);
  const [v, setV] = useState<NyBoardView | null>(!capture && who && lastV?.who === who ? lastV.v : null);   // 占領の演出は新しい盤面で始める
  const [fresh, setFresh] = useState(false);   // この画面で新しい盤面を取れたか（前に見た盤面のうちは、見る・動かすだけ。挑戦などは押せない）
  const [err, setErr] = useState<string | null>(null);
  const [sh, setSh] = useState<NySheet | null>(null);
  const [rot, setRot] = useState(false);
  const [booted, setBooted] = useState(false);
  const [gen, setGen] = useState(0);   // 描画が失われて作り直した回数
  const [flat, setFlat] = useState(nyGl.flat);   // 平面の軽い盤面（立体を描けない端末は自動で・ツールのボタンでも切り替えられる）
  const toFlat = (on: boolean) => {
    nyFlat(on); setFlat(on);
    try { world.current?.dispose(); } catch { /* 片づけに失敗しても作り直す */ }
    world.current = null; lostAt.current = []; setSh(null); setRot(false); setBooted(false); setErr(null); setGen((x) => x + 1);
  };
  const lostAt = useRef<number[]>([]);
  const stopped = () => lostAt.current.length >= 3;   // 30 秒に 3 回失われた → 「もう一度」を押すまで作り直さない
  const again = useRef(0);   // 作り直しの予約（0 = なし）
  const [n, setN] = useState(0);
  const [capDone, setCapDone] = useState(false);
  const [err2, setErr2] = useState<string | null>(null);   // アイテムを使えなかった理由（選び直すと消える）
  useEffect(() => setErr2(null), [sh?.i]);
  const [rec, setRec] = useState<NonNullable<NyBoardView['recovered']> | null>(null);
  const [iDone, setIDone] = useState<string | null>(null);
  const [iBusy, setIBusy] = useState(false);
  const [mvBusy, setMvBusy] = useState(false);
  useEffect(() => { if (v?.recovered) setRec(v.recovered); }, [v]);
  const capStarted = useRef(false);
  // I01: 選んだマスにほかの子のコマがあれば、相手の一覧（表面確率・挑めるか）を取る。名前の札は盤面に出さず、タップしたときだけ見せる（12-19 先生）
  const [duelL, setDuelL] = useState<NyDuelList | null>(null);
  const others = sh && !item && v?.koma ? v.koma.filter((k) => k.cell === sh.i && !k.me) : [];
  const needL = fresh && others.length > 0 && !!onFoe;
  // 盤面を取り直すたびに一覧も取り直す（古い一覧・失敗したままを残さない）
  useEffect(() => {
    setDuelL(null);
    if (!needL) return;
    let dead = false;
    nyDuelList().then((x) => { if (!dead) setDuelL(x); }).catch(() => {});
    return () => { dead = true; };
  }, [needL, v, sh?.i]);   // マスを選び直したときも（失敗したままにしない）

  useEffect(() => {
    let dead = false;
    nyBoard()
      .then((x) => {
        if (x.recovered) setRec(x.recovered);   // 追い越された返事でも、書き残しの知らせは捨てない（1 回しか返らない）
        if (dead) return;
        if (who) lastV = { who, v: { ...x, recovered: undefined } };
        setV(x); setErr(stopped() ? CANT : null); setFresh(true);
      })
      .catch(() => { if (!dead) setErr('読み込めませんでした'); });
    return () => { dead = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- who は開いている間変わらない
  }, [n]);
  const hid = useRef(hidden);
  hid.current = hidden;
  // 隠していた盤面に戻った・アイテムなどのあと → 取り直す（最初の 1 回は上の読み込み）
  const shown0 = useRef(true);
  useEffect(() => {
    if (shown0.current) { shown0.current = false; return; }
    if (!hidden) setN((x) => x + 1);
  }, [hidden, refresh]);
  useEffect(() => { if (booted) world.current?.pause(!!hidden); }, [hidden, booted]);
  useEffect(() => { setIDone(null); }, [item?.id]);   // 外さなくなったので、前のアイテムの「使った」を持ち越さない
  useEffect(() => {
    const id = window.setInterval(() => !hid.current && document.visibilityState === 'visible' && setN((x) => x + 1), 60_000);
    const vis = () => !hid.current && document.visibilityState === 'visible' && setN((x) => x + 1);
    document.addEventListener('visibilitychange', vis);
    return () => { window.clearInterval(id); document.removeEventListener('visibilitychange', vis); };
  }, []);
  // 少し待ってから作り直す（描画が失われた直後は、新しく作ってもすぐ失われる・three.js が落ちる）
  const retry = () => { window.clearTimeout(again.current); again.current = window.setTimeout(() => { again.current = 0; setGen((x) => x + 1); }, 600); };
  // 盤面を立ち上げる（1 回）→ 取り直すたびに update
  const names = useRef(new Map<number, string>());
  useEffect(() => {
    if (!v?.ready || !v.cells || !stageRef.current) return;
    names.current = new Map(v.teams.map((t) => [t.slot, t.name]));
    const data = { map: v.map, day: v.day, cells: v.cells, slot: v.slot, isolated: v.isolated ?? [], marks: v.marks ?? [], koma: v.koma ?? [], done: v.done ?? [], moves: v.me?.moves ?? 0 };
    if (!world.current) {
      // 立ち上げるのは見えてから（隠れている間は大きさが 0・アプリが裏の間は作ってもまた失われる → 戻ると取り直しで来る）。作り直しを待っている間も作らない
      if (hidden || document.hidden || again.current || stopped()) return;
      try {
        world.current = bootWorld(stageRef.current, NY_ASSET, { onSelect: setSh, teamName: (s) => names.current.get(s) ?? '' });
        world.current.update(data);
        world.current.home();
        setBooted(true);
      } catch {
        world.current?.dispose();   // 途中まで立ち上がった分を片づける（「もう一度」で最初から）
        world.current = null;
        // 1 回目は軽い描き方で、それでも描けなければ平面の盤面で自動でやり直す
        if (!nyGl.lite) { nyGl.lite = true; retry(); }
        else if (!nyGl.flat) { nyFlat(true); setFlat(true); retry(); }
        else setErr(CANT);
      }
    } else world.current.update(data);
  }, [v, hidden, gen]);
  // 描画が失われたら（iPhone・iPad はメモリが苦しいと隠れている盤面の WebGL を捨てる）作り直す。隠れている間なら、戻ったときに（12-24）
  useEffect(() => {
    const cv = booted ? stageRef.current?.querySelector('canvas') : null;
    if (!cv) return;
    const lost = (e?: Event) => {
      e?.stopImmediatePropagation();   // three.js に「復元して」と言わせない（捨てた盤面まで復活してメモリを倍使う）
      nyGl.lite = true;
      try { world.current?.dispose(); } catch { /* 片づけに失敗しても作り直す */ }
      cv.remove();
      world.current = null;
      setSh(null);
      setRot(false);   // 新しい盤面は「動かす」から始まる
      setBooted(false);
      setCapDone(true);   // 占領の演出の途中なら「結果へ」は出す
      // 30 秒に 3 回失われたら自動では作り直さない（メモリが足りないまま繰り返さない・「もう一度」で作り直せる・Codex 12-24）
      const t = Date.now();
      lostAt.current = [...lostAt.current.filter((x) => t - x < 30_000), t];
      if (!stopped()) retry();
      else if (!nyGl.flat) { nyFlat(true); setFlat(true); lostAt.current = []; retry(); }   // 立体が何度も失われる端末は平面の盤面に切り替える
      else setErr(CANT);
    };
    if (world.current?.isLost()) { lost(); return; }   // ここに来る前にもう失われていた
    cv.addEventListener('webglcontextlost', lost, true);
    return () => cv.removeEventListener('webglcontextlost', lost, true);
  }, [booted]);
  useEffect(() => () => { window.clearTimeout(again.current); world.current?.dispose(); world.current = null; }, []);
  // アイテムのモード（盤面を描けてから・再出撃は一度挑んだマス = done）
  useEffect(() => {
    if (!booted || !world.current) return;
    world.current.pick(item && !iDone ? item.id : null, v?.done ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booted, item?.id, iDone]);
  useEffect(() => {
    if (!booted || !capture || capStarted.current || !world.current) return;
    capStarted.current = true;
    world.current.select(null);
    world.current.capture(capture.cell, capture.from, capture.to, () => setCapDone(true));
  }, [booted, capture]);
  const capOn = !!capture;
  // iPad 横（ボード iP01・iP02・iP05・iP09）: 右に常設のパネル。占領の演出だけ全面
  const wide = useNyWide(), dock = wide && !capOn, R = dock ? NY_DOCK : 0;
  const F = <A, B>(phone: A, pad: B): A | B => (dock ? pad : phone);
  const capReady = capDone || !!err || (!!v && !v.ready);   // 盤面を描けなくても結果へは行ける

  const w = world.current;
  const day = v?.day ?? 1;
  const clockK = day >= 12 ? '終了まで' : '回数の更新まで', clockV = hmLeft(dayStart(day >= 12 ? 13 : day + 1) - now);
  const act = (a: NyBoardAct, cell: number | null = null) => onAct?.(a, cell);
  const ok = (a: string) => fresh && !!onAct && (!can || can(a as NyBoardAct));
  const spent = !!sh && CHALLENGE.has(sh.act) && !!v?.done?.includes(sh.i);
  // 途中の挑戦: いまの盤面で挑めなくても（隣の自軍が取られた等）続きから開ける
  const going = !!sh && !!v?.going?.includes(sh.i);
  const pips = v?.left != null ? Array.from({ length: Math.max(v.daily ?? 6, v.left ?? 0) }, (_, i) => i < (v.left ?? 0)) : null;   // 今日の回数（チームの人数で変わる・増援も）
  // アイテムのシート（M13）
  const it = item ? nyItem(item.id) : null;
  const pc = item && sh && w ? w.cellInfo(sh.i) : null;
  const tname = (o: number) => (o < 0 ? '中立' : o === v?.slot ? '自軍' : names.current.get(o) ?? '');
  const pickV = pc ? (pc.fog ? '霧の中のマス' : pc.own < 0 ? '中立のマス' : `${tname(pc.own)} のマス · 守備スコア ${pc.def}`) : '';
  const prevV = !pc || !item ? '' : item.id === 'torpedo' ? `守備スコア ${pc.def} → ${Math.round(pc.def * 7) / 10}`
    : item.id === 'mine' ? '次にこのマスに挑戦した敵の攻撃スコアが 20% 下がります'
    : item.id === 'fortress' ? `${mdhm(now + 48 * H)} まで取られません`
    : item.id === 'toride' ? `守備スコア ${pc.def} → ${Math.round(pc.def * 12) / 10}（${mdhm(now + 24 * H)} まで）`
    : item.id === 'bombard' ? (() => { const me = pc.rng.filter((o) => o === v?.slot).length, foe = pc.rng.filter((o) => o != null && o >= 0 && o !== v?.slot).length, fog = pc.rng.filter((o) => o == null).length; return `敵 ${foe} マス・自軍 ${me} マス・中立 ${pc.rng.length - me - foe - fog} マス${fog ? `・霧の中 ${fog} マス` : ''}が中立になります`; })()
    : '';
  const useItem = async () => {
    if (!item || !sh || iBusy) return;
    setIBusy(true);
    try {
      const r = await nyUseItem({ item: item.id, cell: sh.i });
      if (item.id === 'resortie') { setIBusy(false); onResortie?.(sh.i); return; }   // 外さなくなったので、ここで戻す（Codex 12-24）
      setIDone(r.item === 'torpedo' ? `${tname(pc?.own ?? -1)} のマス の守備スコアを ${r.before} から ${r.after} に下げました。`
        : r.item === 'mine' ? '機雷を置きました。ほかのチームには見えません。'
        : r.item === 'fortress' ? `要塞化しました。${mdhm(r.until ?? now)} まで取られません。`
        : r.item === 'toride' ? `砦化しました。${mdhm(r.until ?? now)} まで守備スコアが 20% 上がります。`
        : `${r.neutral ?? 0} マスが中立に戻りました。`);
      w?.select(null);
      setN((x) => x + 1);
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      setIDone(null);
      setErr2(ITEM_WHY[code] || '使えませんでした。もう一度試してください。');
      if (code === 'RETRY' || code === 'NO_ITEM') setN((x) => x + 1);
    }
    setIBusy(false);
  };

  /* 下の枠の中身（iPad 横は右のパネルの中身・字と間だけ F() で変える）*/
  const wait = v && !fresh && !err && <span role="status" style={{ fontSize: F(12, 14), lineHeight: 1.4, color: '#00E5FF' }}>盤面を更新しています…</span>;
  const itemBody = it && item && (
    <>
      {wait}
      <div style={{ display: 'flex', alignItems: 'center', gap: F(10, 14) }}>
        <img src={nyItemImg(item.id)} alt="" width={F(36, 72)} height={F(36, 72)} style={{ display: 'block', flex: 'none', imageRendering: 'pixelated' }} />
        <h2 style={{ margin: 0, fontSize: F(15, 22), lineHeight: 1.25, fontWeight: 400 }}>{it.name}</h2>
        <span className="px" style={{ fontSize: F(8, 11), color: '#FFD86B' }}>×{Math.max(0, item.n - (iDone ? 1 : 0))}</span>
      </div>
      <p style={{ margin: 0, fontSize: F(12, 14), lineHeight: 1.6, color: '#C8D2F0' }}>{it.text}</p>
      {sh && !iDone && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: F(6, 12), paddingTop: F(9, 18), borderTop: '1px solid #15254D' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}><span style={{ width: F(64, 84), flex: 'none', fontSize: F(11, 13), color: F('#8A9AC8', '#A9B6DC') }}>選んだマス</span><span style={{ fontSize: F(13, 15), lineHeight: 1.45 }}>{pickV}</span></div>
          {prevV && <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}><span style={{ width: F(64, 84), flex: 'none', fontSize: F(11, 13), color: F('#8A9AC8', '#A9B6DC') }}>使うと</span><span style={{ fontSize: F(13, 15), lineHeight: 1.45, color: '#FFD86B' }}>{prevV}</span></div>}
        </div>
      )}
      {!sh && !iDone && <div style={{ height: F(30, 'auto'), display: 'flex', alignItems: 'center', gap: 8, paddingTop: F(9, 18), borderTop: '1px solid #15254D', fontSize: F(12, 14), color: '#00E5FF' }}>光る点線のマスをタップして選んでください</div>}
      {(iDone || err2) && <div role="status" style={{ padding: '10px 12px', background: 'rgba(255,216,107,.12)', border: '1px solid rgba(255,216,107,.4)', fontSize: F(13, 15), lineHeight: 1.5, color: '#FFD86B' }}>{iDone ?? err2}</div>}
    </>
  );
  const itemBtns = it && item && (
      <div style={{ display: 'grid', gridTemplateColumns: iDone || (item.id === 'resortie' && !sh) ? 'minmax(0,1fr)' : 'minmax(0,1fr) minmax(0,1fr)', gap: 8 }}>
        {!iDone && (item.id !== 'resortie' || sh) && (() => {
          const on = !!sh && !iBusy && fresh;
          return <button type="button" disabled={!on} onClick={() => void useItem()} style={{ height: F(48, 60), border: 0, margin: 0, padding: 0, background: on ? '#00E5FF' : '#16305E', color: on ? '#031B24' : '#8A9AC8', boxShadow: on ? '0 0 12px rgba(0,229,255,.5)' : 'none', font: 'inherit', fontSize: F(15, 18), cursor: on ? 'pointer' : 'default' }}>{item.id === 'resortie' ? 'このマスに挑戦する' : '使う'}</button>;
        })()}
        {!iDone && <button type="button" disabled={iBusy} onClick={() => (sh ? w?.select(null) : onItemExit?.('back'))} style={{ height: F(48, 60), boxSizing: 'border-box', border: '1.5px solid rgba(0,229,255,.5)', margin: 0, padding: 0, background: 'transparent', color: '#E8EEFF', font: 'inherit', fontSize: F(15, 18), cursor: 'pointer' }}>{sh ? '選び直す' : 'やめる'}</button>}
        {iDone && <button type="button" onClick={() => onItemExit?.('board')} style={{ height: F(48, 60), boxSizing: 'border-box', border: '1.5px solid #00E5FF', margin: 0, padding: 0, background: 'transparent', color: '#E8EEFF', font: 'inherit', fontSize: F(15, 18), cursor: 'pointer' }}>盤面へ</button>}
      </div>
  );
  const num = sh && (
    <span style={{ marginLeft: F('auto', 0), flex: 'none', display: 'flex', alignItems: 'baseline', gap: F(5, 10) }}>
      <span style={{ fontSize: F(11, 14), color: F('#8A9AC8', '#A9B6DC') }}>{sh.numK}</span>
      <span className="rj" style={{ fontSize: F(24, 56), fontWeight: 700, lineHeight: F(0.9, 0.8), color: sh.numC }}>{sh.num}</span>
      <span style={{ fontSize: F(11, 14), color: F('#8A9AC8', '#A9B6DC') }}>{sh.numSub}</span>
    </span>
  );
  const taker = sh ? v?.who?.[sh.i] : undefined;   // 占領したプレイヤー（板 M01・iP02）
  const mainBody = (
    <>
    {wait}
    {!sh ? (
      <>
        <div style={{ display: 'flex', flexDirection: 'column', gap: F(5, 10) }}>
          <span style={{ fontSize: F(14, 22), lineHeight: 1.3 }}>どこに挑戦する？</span>
          <span style={{ fontSize: F(11, 13), lineHeight: F(1.4, 1.6), color: F('#8A9AC8', '#A9B6DC') }}>光る点線のマスに挑戦できる{F(' · ', <br />)}1 マスに 1 人 1 回 · 角の灯 = 守備スコア</span>
        </div>
        {/* 途中の挑戦（そのマスが霧の中になっていても入れる）*/}
        {!!v?.going?.length && ok('attack') && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(3, v.going.length)},minmax(0,1fr))`, gap: 6 }}>
            {v.going.slice(0, 3).map((c, k) => (
              <button key={c} type="button" className="ny-cta" style={{ fontSize: F(13, 15) }} onClick={() => act('attack', c)}>{v.going!.length > 1 ? `途中の挑戦 ${k + 1}` : '途中の挑戦を続ける'}</button>
            ))}
            {v.going.length > 3 && <span style={{ gridColumn: '1 / -1', fontSize: 11, color: '#8A9AC8' }}>ほか {v.going.length - 3} つ（どれかを終えると出る）</span>}
          </div>
        )}
        {rec && (
          <button type="button" className="ny-wait" style={{ height: 'auto', minHeight: 44, padding: '6px 10px', color: '#E8EEFF', fontSize: F(12, 14), lineHeight: 1.5, background: 'transparent', cursor: 'pointer' }} onClick={() => setRec(null)}>
            前回の挑戦の結果（{rec.score} 点 · 正解 {rec.correct}/{rec.total} · {REC_JA[rec.effect] ?? '反映済み'}）✕
          </button>
        )}
        {v?.slot != null && (
          <div style={{ display: 'grid', gridTemplateColumns: F('repeat(4,minmax(0,1fr))', 'repeat(2,minmax(0,1fr))'), gap: 1, background: 'rgba(0,229,255,.22)', border: '1.5px solid rgba(0,229,255,.5)' }}>
            {([['一騎打ち', 'duel', v.me?.duelLeft != null ? `残り ${v.me.duelLeft}` : null, '#FFD86B'], ['模擬戦', 'spar', v.me?.sparLeft != null ? `残り ${v.me.sparLeft}` : null, '#00E5FF'], ['わたしのコマ', 'me', v.me ? `${v.me.moves}/${v.me.got ?? v.me.moves}` : null, '#E8EEFF'], ['パーツ', 'parts', null, '#FFD86B']] as const).map(([t, k, sub, col]) => {
              const on = k === 'me' ? !!v.me : ok(k);
              return (
                <button key={k} type="button" disabled={!on} onClick={() => (k === 'me' ? w?.me() : act(k))} style={{ height: F(44, 92), border: 0, margin: 0, padding: 0, background: '#0A1328', color: on ? '#E8EEFF' : '#5A6A96', cursor: on ? 'pointer' : 'default', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: F(4, 10) }}>
                  <span style={{ fontSize: F(12, 17), lineHeight: 1 }}>{t}</span>
                  {sub && <span style={{ fontSize: F(10, 13), lineHeight: 1, color: col }}>{sub}</span>}
                </button>
              );
            })}
          </div>
        )}
      </>
    ) : (
      <div style={{ display: 'flex', flexDirection: 'column', gap: F(9, 18) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: F(8, 10), minHeight: F(30, 44) }}>
          <svg viewBox="0 0 7 7" width={F(12, 16)} height={F(12, 16)} aria-hidden="true" style={{ flex: 'none' }}><path shapeRendering="crispEdges" d={sh.g} fill={sh.c} /></svg>
          <h2 style={{ margin: 0, fontSize: F(15, 22), lineHeight: 1.25, fontWeight: 400, minWidth: 0 }}>{sh.title}</h2>
          {!dock && num}
          <button type="button" aria-label="閉じる" onClick={() => w?.select(null)} style={{ width: F(30, 44), height: F(30, 44), flex: 'none', border: 0, margin: F('0 -4px 0 0', '0 -10px 0 auto'), padding: 0, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="#8A9AC8" strokeWidth="1.6" /></svg>
          </button>
        </div>
        {dock && num}
        {taker !== undefined && (
          <div style={{ display: 'flex', alignItems: 'baseline', gap: F(8, 12) }}>
            <span style={{ flex: 'none', fontSize: F(11, 13), color: F('#8A9AC8', '#A9B6DC') }}>占領したプレイヤー</span>
            <span style={{ fontSize: F(14, 18), lineHeight: F(1.35, 1.4), minWidth: 0, overflowWrap: 'anywhere', color: '#E8EEFF' }}>{taker ?? 'なし（包囲で占領）'}</span>
          </div>
        )}
        {sh.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', flexDirection: F('row', 'column'), gap: F(4, 6) }}>
            {sh.tags.map((t) => (
              <span key={t.t} style={{ height: F(22, 36), boxSizing: 'border-box', padding: F('0 7px', '0 12px'), border: `1px solid ${t.bd}`, background: t.bg, display: 'flex', alignItems: 'center', gap: F(5, 9), fontSize: F(11, 14), color: t.c }}>
                <svg viewBox="0 0 7 7" width={F(9, 14)} height={F(9, 14)} aria-hidden="true"><path shapeRendering="crispEdges" d={t.i} fill={t.c} /></svg>{t.t}
              </span>
            ))}
          </div>
        )}
        {sh.cond && (
          <div style={{ display: 'flex', flexDirection: F('row', 'column'), alignItems: F('baseline', 'stretch'), gap: F(8, 6), paddingTop: F(7, 16), borderTop: '1px solid #15254D' }}>
            <span style={{ flex: 'none', fontSize: F(11, 13), color: F('#8A9AC8', '#A9B6DC') }}>{sh.condK}</span>
            <span style={{ fontSize: F(12, 16), lineHeight: F(1.45, 1.6), color: sh.condC }}>{sh.cond}</span>
          </div>
        )}
        {duelL && others.length > 0 && (
        // 本陣などに何人もいるときは、この中だけ動かす（閉じる・マスのボタンが外に出ないように）
        <div style={{ ...F({ maxHeight: '34vh', overflowY: 'auto' as const }, {}), display: 'flex', flexDirection: 'column', gap: F(9, 16) }}>
        {others.map((k, n) => {
          const mate = k.slot === duelL.slot, pool = mate ? duelL.mates : duelL.foes;
          // 同じマス・チーム・名前で相手を引く（同じ名前が同じマスに 2 人いれば順に）。一覧の見える範囲は盤面と同じ（Proxy nyVisionOf）
          const nth = others.slice(0, n).filter((o) => o.slot === k.slot && o.name === k.name).length;
          const f = pool.filter((x) => x.cell === k.cell && x.slot === k.slot && x.name === k.name)[nth];
          if (!f) return null;
          const tn = names.current.get(k.slot) ?? '';
          const left = mate ? duelL.sparLeft : duelL.duelLeft;
          const no = !duelL.open ? 'いまは挑戦できません' : duelL.current ? '終わっていない対戦があります' : !mate && f.hit ? (duelL.day >= 12 ? '挑戦済み' : '挑戦済み · あす 5:00 から挑戦できる') : !mate && f.home ? '本陣にいる子には挑戦できません' : left <= 0 || !f.can ? '今日の回数は使い切りました' : null;
          // 取れるマスはボード I01・I03 と同じ決まりの言い方（霧の中の隣も候補になるので、ここでは言い分けない）
          const info2 = no ?? (mate ? `表面確率 あなた ${duelL.p.spar}% 対 ${f.p}%` : `表面確率 あなた ${duelL.p.duel}% 対 ${f.p}%${f.top ? '（トップ −10%）' : ''} · 勝てばこのマス＋隣の${tn}のマス 1 つ`);
          return (
            <div key={`${k.slot}-${k.name}-${n}`} style={{ display: 'flex', flexDirection: 'column', gap: F(8, 12), paddingTop: F(7, 16), borderTop: '1px solid #15254D' }}>
              <div style={{ minHeight: 36, display: 'flex', flexDirection: 'column', gap: F(5, 8) }}>
                <span style={{ fontSize: F(14, 17), lineHeight: 1.3 }}>{f.name} · {tn}{!mate && f.top ? ' · いま 1 位' : ''}</span>
                <span style={{ fontSize: F(11, 13), lineHeight: F(1.4, 1.6), color: F('#8A9AC8', '#A9B6DC') }}>{info2}</span>
              </div>
              {!no && (
                <button type="button" onClick={() => onFoe?.(mate ? 'spar' : 'duel', f, duelL)}
                  style={mate
                    ? { height: F(48, 60), boxSizing: 'border-box', border: '1.5px solid #00E5FF', margin: 0, padding: 0, background: 'transparent', color: '#E8EEFF', font: 'inherit', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5 }
                    : { height: F(48, 60), border: 0, margin: 0, padding: 0, background: '#FFD86B', color: '#2A1A00', boxShadow: '0 0 12px rgba(255,216,107,.5)', font: 'inherit', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                  <span style={{ fontSize: F(15, 18), lineHeight: 1 }}>{mate ? '模擬戦をする' : '一騎打ちを申し込む'}</span>
                  <span style={{ fontSize: F(11, 12), lineHeight: 1, color: mate ? '#8A9AC8' : '#6A4A10' }}>{mate ? `模擬戦 残り ${left}` : '今日の 1 回を使う'}</span>
                </button>
              )}
            </div>
          );
        })}
        </div>
        )}
        {/* I01: 緑の点線のマス = 自分のコマを動かせる（動かしたら盤面を取り直す・動かせなくても取り直す）*/}
        {sh.mv && !item && (v?.me?.moves ?? 0) > 0 && (
          <button type="button" className="ny-cta2" disabled={mvBusy || !fresh} onClick={() => { setMvBusy(true); nyKomaMove(sh.i).catch(() => {}).finally(() => { setMvBusy(false); w?.select(null); setN((x) => x + 1); }); }} style={{ borderColor: '#3DF29A', fontSize: F(15, 18) }}>
            コマを動かす（あと {v?.me?.moves}）
          </button>
        )}
        {going ? (
          <button type="button" className="ny-cta" disabled={!ok('attack')} onClick={() => act('attack', sh.i)}>続きから</button>
        ) : sh.act && !spent ? (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${sh.sup ? 2 : 1},minmax(0,1fr))`, gap: 8 }}>
            <button type="button" className="ny-cta" disabled={!ok(sh.act)} onClick={() => act(sh.act as NyBoardAct, sh.i)} style={ok(sh.act) ? undefined : { background: '#050B1C', color: '#5A6A96', boxShadow: 'none' }}>{sh.btn}</button>
            {sh.sup && <button type="button" className="ny-cta2" disabled={!ok('support')} onClick={() => act('support', sh.i)} style={{ borderColor: ok('support') ? '#00E5FF' : '#2A3A66', color: ok('support') ? '#E8EEFF' : '#5A6A96', fontSize: F(15, 18) }}>支援</button>}
          </div>
        ) : (
          (spent || sh.why) && <div className="ny-wait" style={{ height: F(44, 56), borderStyle: 'dashed', color: F('#8A9AC8', '#A9B6DC'), fontSize: F(12, 14) }}>{spent ? 'このマスは挑戦済み' : sh.why}</div>
        )}
      </div>
    )}
    </>
  );
  const mainFoot = (
    <>
    {v?.slot != null && (pips || v.boss != null || v.items != null) && (
      <div style={{ display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', ...F<CSSProperties, CSSProperties>({ gap: pips && pips.length > 7 ? 7 : 9, paddingTop: 10, borderTop: '1px solid #15254D' }, { gap: 10, flexWrap: 'wrap' }) }}>
        {pips && (
          <>
            <span style={{ fontSize: F(11, 13), color: F('#8A9AC8', '#A9B6DC') }}>{F('今日', '今日の挑戦')}</span>
            <span role="img" aria-label={`今日の挑戦 ${pips.length} 回のうち残り ${v.left} 回`} style={{ display: 'flex', gap: F(pips.length > 7 ? 2 : 3, pips.length > 8 ? 2 : 4) }}>
              {pips.map((on, i) => <span key={i} style={{ display: 'block', width: F(pips.length > 7 ? 5 : 8, pips.length > 8 ? 8 : 12), height: F(14, 20), boxSizing: 'border-box', background: on ? '#00E5FF' : 'transparent', border: `1px solid ${on ? '#00E5FF' : '#2A3A66'}`, boxShadow: on ? '0 0 8px rgba(0,229,255,.6)' : 'none' }} />)}
            </span>
            <span style={{ fontSize: F(12, 15) }}>残り {v.left}</span>
          </>
        )}
        {v.boss != null && (
          <>
            {!dock && <span aria-hidden="true" style={{ width: 1, height: 16, background: '#1A2D60' }} />}
            <span style={{ marginLeft: F(0, 'auto'), fontSize: F(12, 15), display: 'flex', alignItems: 'center', gap: F(5, 7) }}><svg viewBox="0 0 7 7" width={F(12, 14)} height={F(12, 14)} aria-hidden="true"><path shapeRendering="crispEdges" fill="#B8F6FF" d={BOSS_EYE} /></svg>ボス {v.boss}</span>
          </>
        )}
        {dock && <span aria-hidden="true" style={{ flexBasis: '100%', height: 6 }} />}
        {/* 航海記（束 H・Claude の仮: 入口はここ）。板 M01 のこの段はアイテムだけだが、航海記の入口はほかに無いので残す */}
        {!noStory && <button type="button" disabled={!ok('story')} onClick={() => act('story')} style={{ ...F<CSSProperties, CSSProperties>({ marginLeft: 'auto', height: 44 }, { flex: '1 1 0', height: 52 }), boxSizing: 'border-box', padding: F(pips && pips.length > 7 ? '0 8px' : '0 12px', '0 12px'), border: `1.5px solid rgba(255,80,104,${F('.55', '.7')})`, background: 'transparent', color: '#E8EEFF', fontSize: F(12, 15) }}>航海記</button>}
        {v.items != null && (
          <button type="button" disabled={!ok('items')} onClick={() => act('items')} style={{ ...F<CSSProperties, CSSProperties>({ height: 44 }, { flex: '1 1 0', height: 52, justifyContent: 'center' }), boxSizing: 'border-box', padding: F(pips && pips.length > 7 ? '0 8px' : '0 12px', '0 12px'), border: '1.5px solid rgba(0,229,255,.45)', background: 'transparent', color: '#E8EEFF', display: 'flex', alignItems: 'center', gap: F(8, 10) }}>
            <span style={{ fontSize: F(12, 15) }}>アイテム</span><span className="px" style={{ fontSize: F(8, 11), color: '#00E5FF' }}>{v.items}</span>
          </button>
        )}
      </div>
    )}
    </>
  );

  return (
    <div className={`ny-page${wide ? (capOn ? ' is-wide is-cap' : ' is-wide') : ''}${held ? ' nyw-held' : ''}`} {...(held || hidden ? { inert: '' } : {})} style={{ background: '#050B1E', overflow: 'hidden', ...(hidden ? { display: 'none' } : {}) }}>
      <div ref={stageRef} role="region" aria-label={`${flat ? '平面' : '立体'}の盤面（ドラッグで動かす・2 本指で回す・マスをタップ）`} style={{ position: 'absolute', left: 0, top: 0, bottom: 0, right: R, touchAction: 'none' }} />
      {(!v || (v.ready && !booted && !err)) && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, right: R, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#8A9AC8', pointerEvents: 'none' }}>海を描いています…</div>}
      {v && !v.ready && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, right: R, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#8A9AC8', pointerEvents: 'none' }}>12/25 0:00 に開戦</div>}
      {err && <div style={{ position: 'absolute', left: 24, right: 24 + R, top: '40%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}><span style={{ fontSize: 13, color: '#B8C4E8' }}>{err}</span><button type="button" className="ny-cta2" style={{ width: 200 }} onClick={() => { lostAt.current = []; setN((x) => x + 1); }}>もう一度</button></div>}
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: R, top: 0, height: 120, background: 'linear-gradient(180deg,rgba(2,5,14,.85),rgba(2,5,14,0))', pointerEvents: 'none' }} />

      <div className="ny-head">
        <button type="button" className="ny-x" aria-label={item ? 'アイテムへ戻る' : 'ツリーへ戻る'} onClick={capOn ? onCaptured : item ? () => !iBusy && onItemExit?.(iDone ? 'board' : 'back') : onClose}><I16 d={['M10 3L5 8l5 5']} w={1.6} /></button>
        <h1 aria-label="RULE THE WAVES 紅白お年玉チャレンジ" style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 7, fontWeight: 400 }}>
          <span className="px" style={{ fontSize: 10, lineHeight: 1, letterSpacing: '.14em', color: '#E8EEFF' }}>RULE THE WAVES</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, lineHeight: 1, color: '#8A9AC8' }}>
            <span aria-hidden="true" style={{ display: 'flex' }}><span style={{ display: 'block', width: 6, height: 6, background: '#FF5068' }} /><span style={{ display: 'block', width: 6, height: 6, background: '#E8EEFF' }} /></span>紅白お年玉チャレンジ
          </span>
        </h1>
        {!dock && <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 7 }}>
          <span className="px" style={{ fontSize: 8, lineHeight: 1, letterSpacing: '.08em', color: '#8A9AC8' }}>DAY <span style={{ color: '#E8EEFF' }}>{String(Math.min(day, 12)).padStart(2, '0')}</span>/12</span>
          <span style={{ fontSize: 11, lineHeight: 1, color: '#8A9AC8' }}>{clockK} {clockV}</span>
        </div>}
      </div>

      <div className="nyb-tools" style={{ position: 'absolute', right: 12, top: 66, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
      <div style={{ display: 'flex', flexDirection: dock ? 'row' : 'column', gap: 1, background: 'rgba(0,229,255,.22)', ...BOX }}>
        <button type="button" aria-pressed={rot} aria-label={rot ? 'ドラッグで回す（いま）' : 'ドラッグで動かす（いま）'} onClick={() => w && setRot(w.dg() === 'rotate')} style={{ ...BTN, background: rot ? '#00E5FF' : '#0A1328' }}><I16 d={[rot ? DG_ROT : DG_PAN]} ink={rot ? '#031B24' : '#E8EEFF'} /></button>
        <button type="button" aria-label="左に回す" onClick={() => w?.rl()} style={BTN}><I16 d={['M4.4 5.2A5.4 5.4 0 1 1 2.8 9.6', 'M2.4 2.4v3.6H6']} /></button>
        <button type="button" aria-label="右に回す" onClick={() => w?.rr()} style={BTN}><I16 d={['M11.6 5.2A5.4 5.4 0 1 0 13.2 9.6', 'M13.6 2.4v3.6H10']} /></button>
        {!flat && <button type="button" aria-label="傾き（斜め・真上・低く）" onClick={() => w?.tl()} style={BTN}><I16 d={['M8 2.5l5.5 5.5L8 13.5L2.5 8z']} /></button>}
        <button type="button" aria-label="近づく" onClick={() => w?.zi()} style={BTN}><I16 d={['M3 8h10M8 3v10']} /></button>
        <button type="button" aria-label="離れる" onClick={() => w?.zo()} style={BTN}><I16 d={['M3 8h10']} /></button>
        {!capOn && <button type="button" aria-pressed={flat} aria-label={flat ? '立体の盤面に戻す' : '平面の軽い盤面に切り替える'} onClick={() => toFlat(!flat)} style={{ ...BTN, flexDirection: 'column', gap: 3, color: flat ? '#00E5FF' : '#E8EEFF', fontSize: 9, lineHeight: 1 }}><I16 d={[flat ? 'M8 2l5 2.8v6.4L8 14l-5-2.8V4.8zM3 4.8l5 2.8l5-2.8M8 7.6V14' : 'M8 2.5l4.8 2.75v5.5L8 13.5l-4.8-2.75v-5.5z']} ink={flat ? '#00E5FF' : '#E8EEFF'} />{flat ? '立体' : '平面'}</button>}
      </div>
      {onManual && !item && !capOn && <ManualBtn onClick={onManual} />}
      </div>

      {capOn && (
        <div style={{ position: 'absolute', ...(wide ? { right: 20, width: 400, boxSizing: 'border-box', bottom: 'calc(20px + env(safe-area-inset-bottom, 0px))', ...(capReady ? { ...BOX, background: 'rgba(10,19,40,.94)', padding: 18 } : {}) } : { left: 12, right: 12, bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))' }), display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          {!capReady && <span style={{ fontSize: wide ? 13 : 11, color: '#8A9AC8' }}>タップで飛ばす</span>}
          {capReady && <button type="button" className="ny-cta" style={wide ? { height: 60, fontSize: 18 } : undefined} onClick={onCaptured}>結果へ ▶</button>}
        </div>
      )}
      {!dock && item && it && !capOn && <div style={{ position: 'absolute', left: 12, right: 12, bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))', background: 'rgba(10,19,40,.94)', ...BOX, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>{itemBody}{itemBtns}</div>}
      {!dock && !capOn && !item && <div style={{ position: 'absolute', left: 12, right: 12, bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))', background: 'rgba(10,19,40,.94)', ...BOX, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>{mainBody}{mainFoot}</div>}
      {dock && (
        <div className="nyw-dock">
          <div style={{ flex: 'none', height: 76, boxSizing: 'border-box', padding: '0 24px', borderBottom: '1px solid #15254D', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="px" style={{ fontSize: 12, lineHeight: 1, letterSpacing: '.08em', color: '#A9B6DC' }}>DAY <span style={{ color: '#E8EEFF' }}>{String(Math.min(day, 12)).padStart(2, '0')}</span>/12</span>
            <span style={{ fontSize: 14, lineHeight: 1, color: '#A9B6DC' }}>{clockK} <span className="rj" style={{ fontSize: 20, fontWeight: 700, color: '#E8EEFF' }}>{clockV}</span></span>
          </div>
          <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', WebkitOverflowScrolling: 'touch', padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>{item ? itemBody : mainBody}</div>
          {(item || v?.slot != null) && <div style={{ flex: 'none', padding: '18px 24px calc(24px + env(safe-area-inset-bottom, 0px))', borderTop: '1px solid #15254D' }}>{item ? itemBtns : mainFoot}</div>}
        </div>
      )}
    </div>
  );
}
