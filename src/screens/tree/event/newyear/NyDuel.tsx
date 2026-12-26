/**
 * お正月の一騎打ち・模擬戦（束 E）。ボードの控え board_1218/I02〜I04・I06〜I09 の形
 *   盤面の「一騎打ち／模擬戦」→ I02 相手の一覧 → I03 入口 → I04 対戦（ENGAGE 1 回 = 1 ラウンド・Proxy の記録をそのまま動かす）→ I06〜I08b 結果 → 盤面
 *   翌朝の知らせ（I09）は NewyearFlow が盤面を開いたときに出す
 * Claude の仮（先生に確認）: パーツのわざの絵が無いものは体当たりの絵・1 つのスキルのダメージは 1 つの数で出す・引き分けは負けの画面
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { TreeApiError } from '../../../../lib/treeApi';
import { NyBas } from './NyBas';
import type { NyBossSt, NyDuelBf, NyDuelEv, NyDuelFoe, NyDuelInfo, NyDuelList as NyList, NyDuelNews, NyDuelView, NyLook, NyNb } from './nyApi';
import { nyDuelGet, nyDuelList, nyDuelStart, nyDuelStep, nyDuelTimeout } from './nyApi';
import { hm, NY_ASSET, teamColor, teamGlyph } from './nyTeams';
import { NY_PART } from './nyPartText';
import { NY_DUEL, NY_DUEL_SCALE, NY_DUEL_STATE } from './nyDuelText';
import { CHIP, chipVal, ThirdPick, TimerChip, type PickRow } from './NyBoss';
import { NyStTags, NyTipCard, nyPassives, nyNote, nyStatusTag, nyTraitAdds, nyTraitTip, nyTraits, type NyStTag, type NyTip } from './nyStatusFx';
import { nyBgm } from './nyBgm';
import { NY_POS, nyFxAt, nyPopAt, nyTagAt, useNyWide } from './nyWide';
import { NySnow, WideBg, WideHp, WideSlot, WideTop, WidePick, nyWideAnim, nyWideStage, wideBody } from './NyWideBattle';
import { nyCoinSfx } from './nySfx';
import { NY_BATTLE_SFX, fxSec, nyBattlePreload, nyBattleSfx, nyBattleWarm, nyMoveFx } from './nyBattleFx';
import '../../../../styles/tree-newyear-play.css';
import '../../../../styles/tree-newyear-duel.css';

type Kind = 'duel' | 'spar';
const A = NY_ASSET + 'duel/';
const SPAR_MAX = 3;
const NEU = '#0B1D40';
const BOX = { border: '1.5px solid rgba(0,229,255,.5)', background: '#0A1328', boxShadow: '0 0 20px rgba(0,229,255,.14)' } as const;
const tint = (a: string, b: string, t: number) => {
  const P = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), Q = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + P.map((x, i) => Math.round(x + (Q[i] - x) * t).toString(16).padStart(2, '0')).join('');
};
const hexPath = (cx: number, cy: number, r: number) =>
  'M' + Array.from({ length: 6 }, (_, i) => { const a = ((60 * i - 90) * Math.PI) / 180; return (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); }).join('L') + 'Z';
/** 隣 6 つの並び（Proxy の nb と同じ地図の向き: 右・右上・左上・左・左下・右下）*/
const NB_POS = [[0, 0], [1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
const WHY: Record<string, string> = {
  moved: '相手のコマが動きました。選び直してください', used: '今日の回数は使い切りました', taken: 'ほかの子が先に挑戦しました', home: '本陣にいる子には挑戦できません', in_duel: '終わっていない対戦があります', closed: 'いまは挑戦できません',
  bad_foe: 'この子には挑戦できません', not_member: 'チームに入っていません', event_not_ready: '準備中です', retry: 'もう一度押してください', not_open: 'まだ始まっていません',
  stale: '画面が古かったので読み直しました', late: '時間切れ · 確認中',
};
const whyOf = (e: unknown) => (e instanceof TreeApiError ? WHY[e.code.toLowerCase()] : null) ?? '読み込めませんでした';
const Glyph5 = ({ slot, s = 9, c }: { slot: number; s?: number; c?: string }) => (
  <svg viewBox="0 0 5 5" width={s} height={s} aria-hidden="true" style={{ flex: 'none' }}><path shapeRendering="crispEdges" d={teamGlyph(slot)} fill={c ?? teamColor(slot)} /></svg>
);
const Back = ({ onClick, aria }: { onClick: () => void; aria: string }) => (
  <button type="button" className="ny-x" aria-label={aria} onClick={onClick}>
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="#E8EEFF" strokeWidth="1.6" /></svg>
  </button>
);
const untilText = (next: number | null | undefined, now: number) => {
  if (!next) return '';
  const m = Math.max(0, Math.floor((next - now) / 60_000));
  return `回数の更新まで ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;   // 板 I02（12-21）・盤面の上の帯と同じ言い方
};

/* ───────── I02 相手を選ぶ ───────── */
export function NyDuelListScreen({ kind, now, teamName, onKind, onBack, onPick, onResume }: {
  kind: Kind;
  now: number;
  teamName: (slot: number) => string;
  onKind: (k: Kind) => void;
  onBack: () => void;
  onPick: (foe: NyDuelFoe, L: NyList) => void;
  onResume: (id: string) => void;
}) {
  const [L, setL] = useState<NyList | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [team, setTeam] = useState<number | 'all'>('all');
  const [sel, setSel] = useState<string | null>(null);
  const wide = useNyWide();
  useEffect(() => {
    let dead = false;
    nyDuelList().then((x) => !dead && setL(x)).catch((e) => !dead && setErr(whyOf(e)));
    return () => { dead = true; };
  }, []);
  const duel = kind === 'duel';
  // iPad 横（ボード iP31）: 盤面を残して右のパネルに
  const page = wide ? 'ny-page is-dock nyw-bump' : 'ny-page', X = wide ? 20 : 12;
  if (err || !L)
    return (
      <div className={page}>
        <div className="ny-head"><Back onClick={onBack} aria="盤面へ戻る" /></div>
        {err ? <div className="ny-msg" style={{ position: 'absolute', left: X, right: X, top: 140 }}>{err}</div> : <div className="tr-center"><div className="tr-spinner" /></div>}
      </div>
    );
  // チームの順位 = マスの数の多い順（Claude の仮）
  const slots = [...new Set(L.foes.map((f) => f.slot))];
  const rank = (s: number) => (L.counts ? 1 + L.counts.filter((n, i) => i !== s && n > L.counts![s]).length : null);
  slots.sort((a, b) => (rank(a) ?? 0) - (rank(b) ?? 0) || a - b);
  const src = duel ? L.foes.filter((f) => team === 'all' || f.slot === team) : L.mates;
  const left = duel ? L.duelLeft : L.sparLeft;
  const pick = src.find((f) => f.h === sel) ?? null;
  const go = pick && pick.can && left > 0 && L.open;
  return (
    <div className={page}>
      <div className="ny-head">
        <Back onClick={onBack} aria="盤面へ戻る" />
        <h1 className="ny-h1"><span className="px">{duel ? 'DUEL' : 'PRACTICE'}</span><span className="sub">{duel ? '一騎打ちの相手' : '模擬戦の相手（同じチーム）'}</span></h1>
        <span className="ny-head-r">{untilText(L.next, now)}</span>
      </div>
      <div role="tablist" aria-label="対戦の種類" style={{ position: 'absolute', left: X, right: X, top: wide ? 80 : 64, height: wide ? 52 : 44, display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 1, ...BOX, background: 'rgba(0,229,255,.22)' }}>
        {(['duel', 'spar'] as const).map((k) => {
          const on = kind === k;
          return (
            <button key={k} type="button" role="tab" aria-selected={on} onClick={() => { setSel(null); onKind(k); }} style={{ border: 0, margin: 0, padding: '0 10px', background: on ? '#00E5FF' : '#0A1328', color: on ? '#031B24' : '#E8EEFF', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              {k === 'duel' ? '一騎打ち' : '模擬戦'}<span style={{ fontSize: 11, color: on ? '#0B4652' : '#8A9AC8' }}>残り {k === 'duel' ? L.duelLeft : L.sparLeft}</span>
            </button>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: X, right: X, top: wide ? 144 : 118, height: wide ? 48 : 40, boxSizing: 'border-box', border: '1px solid #15254D', background: 'rgba(10,19,40,.7)', padding: '0 10px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 11, color: '#8A9AC8' }}>あなた</span>
        <span className="rj" style={{ marginLeft: 'auto', fontSize: 18, fontWeight: 700, lineHeight: 1 }}>表面確率 {duel ? L.p.duel : L.p.spar}%</span>
      </div>
      {duel && (
        <div style={{ position: 'absolute', left: X, right: X, top: wide ? 204 : 168, display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 1, background: '#15254D', border: '1.5px solid rgba(0,229,255,.5)' }}>
          {(['all', ...slots] as const).map((k) => {
            const on = team === k, all = k === 'all';
            return (
              <button key={String(k)} type="button" aria-pressed={on} onClick={() => { setTeam(k); setSel(null); }} style={{ height: wide ? 44 : 30, minWidth: 0, display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px', border: 0, margin: 0, background: on ? '#00E5FF' : '#0A1328', color: on ? '#031B24' : '#E8EEFF', cursor: 'pointer' }}>
                <span className="px" style={{ fontSize: 7, width: 8, flex: 'none', color: on ? '#031B24' : '#8A9AC8' }}>{all ? '' : rank(k) ?? ''}</span>
                {!all && <Glyph5 slot={k} c={on ? '#031B24' : undefined} />}
                <span style={{ flex: 1, minWidth: 0, fontSize: 11, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{all ? 'すべて' : teamName(k)}</span>
                <span style={{ flex: 'none', fontSize: 10, color: on ? '#031B24' : '#8A9AC8' }}>{!all && L.counts ? L.counts[k] : ''}</span>
              </button>
            );
          })}
        </div>
      )}
      <div role="list" style={{ position: 'absolute', left: X, right: X, top: (wide ? 204 : 168) + (duel ? (wide ? 45 : 32) * Math.ceil((slots.length + 1) / 3) + 14 : 0), bottom: `calc(${wide ? 96 : 72}px + env(safe-area-inset-bottom, 0px))`, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {src.map((f) => {
          const on = sel === f.h, c = teamColor(f.slot), dis = !f.can, top = duel && !!f.top;
          const p = f.p;
          return (
            <button key={f.h} type="button" role="listitem" className="nyd-row" aria-pressed={on} aria-disabled={dis}
              aria-label={`${f.name}（${teamName(f.slot)}） · 表面確率 ${p}%${f.hit ? ' · 今日はもう挑戦された' : f.home ? ' · 本陣' : ''}`}
              onClick={() => !dis && setSel(on ? null : f.h)}
              style={{ border: `1.5px solid ${on ? '#00E5FF' : '#15254D'}`, background: on ? '#0C1B3A' : '#0A1328', boxShadow: on ? '0 0 14px rgba(0,229,255,.35)' : 'none', opacity: dis ? 0.55 : 1 }}>
              <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: c }} />
              <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Glyph5 slot={f.slot} />
                <span style={{ fontSize: 15, lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</span>
                <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8', whiteSpace: 'nowrap' }}>{teamName(f.slot)}</span>
                {top && !f.hit && <span style={{ fontSize: 9, lineHeight: '14px', height: 14, padding: '0 5px', background: '#3A0C16', border: '1px solid #FF5068', color: '#FFB4C0', whiteSpace: 'nowrap' }}>トップ −10%</span>}
                {f.hit && <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8', whiteSpace: 'nowrap' }}>挑戦済み</span>}
                {duel && f.home && !f.hit && <span style={{ fontSize: 10, lineHeight: 1, color: '#8A9AC8', whiteSpace: 'nowrap' }}>本陣</span>}
              </div>
              <div style={{ flex: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
                <span className="rj" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1, color: dis ? '#5A6A96' : '#FFFFFF' }}>{p}<span style={{ fontSize: 12, color: '#8A9AC8' }}>%</span></span>
                {top && <span style={{ fontSize: 9, lineHeight: 1, color: '#8A9AC8', whiteSpace: 'nowrap' }}>{p + 10} − 10</span>}
              </div>
            </button>
          );
        })}
      </div>
      <div className="ny-bottom">
        {L.current ? (
          <button type="button" className="ny-cta" onClick={() => onResume(L.current!)}>続きから</button>
        ) : go ? (
          <button type="button" className="ny-cta" onClick={() => onPick(pick!, L)}>{duel ? `${pick!.name} に一騎打ち` : `${pick!.name} と模擬戦`}</button>
        ) : (
          <div className="ny-wait">相手を選ぶ</div>
        )}
      </div>
    </div>
  );
}

/* ───────── I03 入口 ───────── */
/** 確認画面 I03 のバスピス（着けているパーツの姿・NyBas の 2 倍）*/
function Bas({ flip, look, alt }: { flip?: boolean; look?: NyLook; alt: string }) {
  return (
    <div style={{ position: 'relative', flex: 'none', width: 152, height: 112, transform: flip ? 'scaleX(-1)' : undefined }}>
      <NyBas skills={look?.parts ?? []} five={!!look?.five} s={2} alt={alt} />
    </div>
  );
}
function TakeHex({ map, foeSlot, mySlot }: { map: NonNullable<NyDuelFoe['map']>; foeSlot: number; mySlot: number }) {
  const R = 21, H = (q: number, r: number) => [75 + R * Math.sqrt(3) * (q + r / 2), 76 + R * 1.5 * r];
  const fc = teamColor(foeSlot), mc = teamColor(mySlot);
  const cells = map.nb.map((o, i) => {
    if (o == null) return null;
    const [x, y] = H(NB_POS[i][0], NB_POS[i][1]);
    const koma = i === 0, cand = !koma && map.take[i];
    const own = o === 'r' ? -1 : o;
    const st = koma ? { f: tint('#0C1B3A', fc, 0.62), s: '#FFFFFF', w: 2, dash: undefined, tc: '#FFFFFF' }
      : cand ? { f: tint('#0C1B3A', fc, 0.45), s: '#00E5FF', w: 1.6, dash: '4 3', tc: '#00E5FF' }
        : o === 'r' ? { f: '#1C2238', s: '#1C3466', w: 1, dash: undefined, tc: '#FFFFFF' }
          : own >= 0 ? { f: tint('#0C1B3A', own === mySlot ? mc : teamColor(own), 0.55), s: own === mySlot ? mc : teamColor(own), w: 1.2, dash: undefined, tc: '#FFFFFF' }
            : { f: NEU, s: '#1C3466', w: 1, dash: undefined, tc: '#FFFFFF' };
    return { i, x, y, d: hexPath(x, y, R - 1), t: koma ? String(map.def) : cand ? '？' : '', fs: cand ? 13 : 9, ...st };
  });
  const k = cells[0];
  const flag = k ? `M${(k.x - 1).toFixed(1)} ${(k.y + 4).toFixed(1)}V${(k.y - 14).toFixed(1)}h9l-3 3l3 3h-7V${(k.y + 4).toFixed(1)}z` : '';
  return (
    <svg viewBox="0 0 150 150" width="150" height="150" role="img" aria-label={`勝てば取れるマス: コマのマス${map.take[0] ? '' : '（取れない）'}と、隣の候補 ${map.take.slice(1).filter(Boolean).length} つのうち 1 つ`} style={{ flex: 'none' }}>
      {cells.map((c) => c && <path key={c.i} d={c.d} fill={c.f} stroke={c.s} strokeWidth={c.w} strokeDasharray={c.dash} strokeLinejoin="round" />)}
      {cells.map((c) => c && c.t && <text key={'t' + c.i} x={c.x.toFixed(1)} y={(c.y + (c.i === 0 ? 12 : 4)).toFixed(1)} textAnchor="middle" fontSize={c.fs} fill={c.tc} fontFamily="DotGothic16, sans-serif">{c.t}</text>)}
      {k && <path d={flag} fill="#E8EEFF" stroke="#02050E" strokeWidth="0.8" />}
    </svg>
  );
}
export function NyDuelEntry({ kind, foe, L, now, teamName, onBack, onStarted, fromBoard }: {
  /** 盤面のコマから入った（戻るは盤面へ）*/
  fromBoard?: boolean;
  kind: Kind;
  foe: NyDuelFoe;
  L: NyList;
  now: number;
  teamName: (slot: number) => string;
  onBack: () => void;
  onStarted: (v: NyDuelView) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const wide = useNyWide();
  const duel = kind === 'duel', fc = teamColor(foe.slot), left = duel ? L.duelLeft : L.sparLeft;
  useEffect(() => nyBattleWarm(), []);
  const start = () => {
    if (busy) return;
    setBusy(true); setErr(null);
    nyDuelStart(foe.h, kind, duel ? foe.cell : null).then(onStarted).catch((e) => {
      setBusy(false);
      // 終わっていない対戦があれば、そこへ
      if (e instanceof TreeApiError && e.code === 'IN_DUEL' && typeof e.detail?.id === 'string') nyDuelGet(e.detail.id).then(onStarted).catch((x) => setErr(whyOf(x)));
      else setErr(whyOf(e));
    });
  };
  const side = (name: ReactNode, slot: number, p: number, top: boolean) => (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Glyph5 slot={slot} s={10} /><span style={{ fontSize: 11, color: '#8A9AC8' }}>{teamName(slot)}</span></div>
      <span style={{ fontSize: 18, lineHeight: 1.1 }}>{name}</span>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><span style={{ fontSize: 11, color: '#8A9AC8' }}>表面確率</span><span className="rj" style={{ fontSize: 38, fontWeight: 700, lineHeight: 0.9, color: '#FFFFFF' }}>{p}</span><span className="rj" style={{ fontSize: 16, fontWeight: 700, color: '#8A9AC8' }}>%</span></div>
      {top && <span style={{ alignSelf: 'flex-start', height: 18, padding: '0 6px', background: '#3A0C16', border: '1px solid #FF5068', fontSize: 10, lineHeight: '18px', color: '#FFB4C0', whiteSpace: 'nowrap' }}>トップ −10%</span>}
    </div>
  );
  // iPad 横（iP32）: 左に 2 人・右のパネルに取れるマスとボタン
  const bigBas = (look: NyLook | undefined, alt: string, flip: boolean) => <div style={{ position: 'absolute', ...(flip ? { left: 374, top: 92 } : { left: 40, top: 480 }), width: 380, height: 280, transform: flip ? 'scaleX(-1)' : undefined }}><NyBas skills={look?.parts ?? []} five={!!look?.five} s={5} alt={alt} /></div>;
  const bigSide = (name: ReactNode, slot: number, p: number, top: boolean, at: { left: number; top: number }) => (
    <div style={{ position: 'absolute', ...at, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><Glyph5 slot={slot} s={16} /><span style={{ fontSize: 16, color: '#C8D2F0' }}>{teamName(slot)}</span></div>
      <span style={{ fontSize: 32, lineHeight: 1.1 }}>{name}</span>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}><span style={{ fontSize: 16, color: '#C8D2F0' }}>表面確率</span><span className="rj" style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.8, color: '#FFFFFF' }}>{p}</span><span className="rj" style={{ fontSize: 28, fontWeight: 700, color: '#C8D2F0' }}>%</span></div>
      {top && <span style={{ height: 28, boxSizing: 'border-box', padding: '0 11px', background: '#3A0C16', border: '1px solid #FF5068', fontSize: 14, lineHeight: '26px', color: '#FFB4C0', whiteSpace: 'nowrap' }}>トップ −10%</span>}
    </div>
  );
  const LR = wide ? 20 : 12;
  return (
    <div className={wide ? 'ny-page is-wide' : 'ny-page'}>
      {wide && (
        <>
          <WideBg shade="rgba(4,8,22,.5)" />
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 400, top: 0, height: 4, background: fc }} />
          <div className="nyd-stage is-wide" style={nyWideStage()}>
            {bigBas(foe.look, foe.name, true)}
            {bigSide(foe.name, foe.slot, foe.p, duel && !!foe.top, { left: 56, top: 130 })}
            <div aria-hidden="true" style={{ position: 'absolute', left: 56, right: 56, top: 404, height: 36, display: 'flex', alignItems: 'center', gap: 24 }}>
              <span style={{ flex: 1, height: 2, background: 'rgba(255,216,107,.45)' }} /><span className="px" style={{ fontSize: 32, color: '#FFD86B', letterSpacing: '.1em' }}>VS</span><span style={{ flex: 1, height: 2, background: 'rgba(255,216,107,.45)' }} />
            </div>
            {bigBas(L.look, 'あなたのバスピス', false)}
            {bigSide('あなた', L.slot, duel ? L.p.duel : L.p.spar, false, { left: 480, top: 530 })}
          </div>
        </>
      )}
      <div className={wide ? 'ny-page is-dock nyw-bump' : 'nyw-pass'}>
      <div className="ny-head">
        <Back onClick={onBack} aria={fromBoard ? '盤面へ戻る' : '相手の一覧へ戻る'} />
        <h1 className="ny-h1"><span className="px">{duel ? 'DUEL' : 'PRACTICE'}</span><span className="sub">{duel ? '一騎打ち' : '模擬戦'}</span></h1>
        <span className="ny-head-r" style={{ whiteSpace: 'pre-line', lineHeight: 1.4 }}>{duel ? `一騎打ち 残り ${left}\n${untilText(L.next, now)}` : `模擬戦 残り ${left}`}</span>
      </div>
      {!wide && <div style={{ position: 'absolute', left: 12, right: 12, top: 66, height: 292, boxSizing: 'border-box', overflow: 'hidden', ...BOX }}>
        <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, right: 0, height: 3, background: fc }} />
        <div style={{ position: 'absolute', left: 14, top: 14, right: 14, height: 118, display: 'flex', alignItems: 'center', gap: 10 }}>
          {side(foe.name, foe.slot, foe.p, duel && !!foe.top)}
          <Bas flip look={foe.look} alt={foe.name} />
        </div>
        <div aria-hidden="true" style={{ position: 'absolute', left: 14, right: 14, top: 140, height: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ flex: 1, height: 1, background: '#15254D' }} /><span className="px" style={{ fontSize: 12, color: '#FFD86B', letterSpacing: '.1em' }}>VS</span><span style={{ flex: 1, height: 1, background: '#15254D' }} />
        </div>
        <div style={{ position: 'absolute', left: 14, top: 162, right: 14, height: 118, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Bas look={L.look} alt="あなたのバスピス" />
          {side('あなた', L.slot, duel ? L.p.duel : L.p.spar, false)}
        </div>
      </div>}
      {duel ? (
        <div style={{ position: 'absolute', left: LR, right: LR, ...(wide ? { top: 92, height: 400, padding: '22px 20px', flexDirection: 'column' as const, alignItems: 'center', gap: 18 } : { top: 370, height: 176, padding: 12, gap: 12 }), boxSizing: 'border-box', display: 'flex', ...BOX }}>
          {foe.map ? <TakeHex map={foe.map} foeSlot={foe.slot} mySlot={L.slot} /> : <div style={{ width: 150, flex: 'none' }} />}
          <div style={{ ...(wide ? { alignSelf: 'stretch' } : { flex: 1, minWidth: 0, justifyContent: 'center' }), display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 13, lineHeight: 1.3 }}>勝てば取れるマス</span>
            <span style={{ fontSize: 12, lineHeight: 1.5, color: '#C8D2F0' }}>旗のマス ＋ <span style={{ color: '#00E5FF' }}>？</span> のどちらか 1 つ</span>
            <span style={{ fontSize: 12, lineHeight: 1.5, color: '#C8D2F0' }}>取ったマスの守備スコア −100</span>
          </div>
        </div>
      ) : (
        <div style={{ position: 'absolute', left: LR, right: LR, ...(wide ? { top: 92, height: 200 } : { top: 370, height: 176 }), boxSizing: 'border-box', padding: 14, display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center', ...BOX }}>
          <span style={{ fontSize: 15, lineHeight: 1.3 }}>盤面は変わらない</span>
          <span style={{ fontSize: 12, lineHeight: 1.6, color: '#00E5FF' }}>模擬戦 1 日 {SPAR_MAX} 回 · 残り {left}</span>
        </div>
      )}
      <div style={{ position: 'absolute', left: LR, right: LR, top: wide ? (duel ? 520 : 320) : 558, display: 'flex', flexDirection: 'column', gap: wide ? 14 : 6 }}>
        {['問題は出ない。枠 2 つにスキルか防御を選んで ENGAGE', 'どちらかの HP が 0 になるまで'].map((t) => (
          <div key={t} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}><span aria-hidden="true" style={{ flex: 'none', width: 6, height: 6, marginTop: 6, background: '#00E5FF' }} /><span style={{ fontSize: 12, lineHeight: 1.5, color: '#C8D2F0' }}>{t}</span></div>
        ))}
        {err && <span className="ny-msg">{err}</span>}
      </div>
      <div className="ny-bottom">
        <button type="button" className="ny-cta" disabled={busy || left <= 0} onClick={start} style={{ height: wide ? 72 : 56, flexDirection: 'column', gap: 6, opacity: busy || left <= 0 ? 0.6 : 1 }}>
          <span style={{ fontSize: 16, lineHeight: 1 }}>{duel ? '一騎打ちを始める' : '模擬戦を始める'}</span>
          <span style={{ fontSize: 11, lineHeight: 1, color: '#0B4652' }}>{duel ? '今日の 1 回を使う' : `模擬戦 残り ${left} → ${Math.max(0, left - 1)}`}</span>
        </button>
      </div>
      </div>
    </div>
  );
}

/* ───────── I04 対戦 ───────── */
type Coin = { st: 'idle' | 'spin' | 'h' | 't' };
interface SkillDef { name: string; short: string; img: string; coins: number[]; eff: string }
const SKILLS: Record<string, SkillDef> = {
  tackle: { name: '体当たり', short: '体当たり', img: A + 'sk_tackle.png', coins: [2, 2], eff: 'コイン 2 枚（威力 2・2）で攻撃します。パーツが無くても、どのラウンドでも選べます。ほかの効果はありません。' },
  guard: { name: '防御', short: '防御', img: A + 'sk_guard.png', coins: [], eff: '相手のスキルを 1 つ防ぎます。防御が 1 つなら相手の 1 つ目のスキル、2 つなら 1 つ目と 2 つ目のスキルに使います。防御のコインが表なら、そのスキルのダメージを受けません。枠を 2 つとも防御にして 2 枚とも表なら、相手に 2.5 の反撃をします（特攻のパーツを着けていると増えます）。' },
  毒牙: { name: '毒牙', short: '毒牙', img: A + 'sk_fang.png', coins: [2, 2], eff: NY_DUEL['毒牙'] },
  チェインライトニング: { name: 'チェインライトニング', short: 'チェイン', img: A + 'sk_chain.png', coins: [1, 1, 1, 1], eff: NY_DUEL['チェインライトニング'] },
};
// パーツのわざ: 絵はボス戦と同じパーツの絵・説明は一騎打ち版（nyDuelText.ts・説明文 §3-2）。演出は体当たりと同じ（Claude の仮）
const skillOf = (k: string): SkillDef => SKILLS[k] ?? {
  name: k, short: k.length > 6 ? k.slice(0, 5) + '…' : k,
  img: NY_PART[k]?.icon ? NY_ASSET + 'parts/' + NY_PART[k].icon + '.png' : A + 'sk_tackle.png',
  coins: NY_PART[k]?.coins ?? [], eff: NY_DUEL[k] ?? '',
};
/** 絵 = duel/fx_<名前>.png（60×60 × 6 コマ・3 倍）・d = 1 回の秒数 */
interface Fx { id: number; src: string; d: number; l: number; t: number; flip: boolean }
interface Pop { id: number; t: string; x: number; y: number; c: string; size: number }
interface Scene {
  hp: { me: number; foe: number };
  poison: { me: number; foe: number };
  bf: { me: NyDuelBf; foe: NyDuelBf };
  st: StPair;
  cs: Record<string, Coin[]>;
  pw: Record<string, number>;
  act: string;
  ek: (string | null)[];
  /** 自分の枠に出す、増えた行動のスキル（枠の id → わざ）*/
  mv: Record<string, string>;
  banner: { en: string; t: string; c: string } | null;
  fxs: Fx[];
  pops: Pop[];
  an: Record<string, string>;
  tide: boolean;
  hid: Record<string, boolean>;
  tags: NyStTag[];
}

/** 選ぶ時間の締め切り（端末の時計）: 受け取ってから limitSec 秒、ただし Proxy の期限（until＝60 秒＋演出と通信の 15 秒）の 15 秒前まで。
 *  開き直したときも Proxy の期限で縮む。Claude の仮: 端末の時計が進んでいると短めに出る（遅れていても受け取りから 60 秒より長くはならない） */
/** 毒・甲・型のほかのチップ（ボス戦と同じ絵と色）。side b = 相手に付けた分（付けられた側に出す）・m = 自分のバフ */
const EX = CHIP.filter((c) => !['poison', 'koh', 'kata'].includes(c.k));
type StPair = { me: Partial<NyBossSt>; foe: Partial<NyBossSt> };
const exVal = (st: StPair, c: (typeof EX)[number], sd: 'me' | 'en') => st[(sd === 'me') === (c.side === 'm') ? 'me' : 'foe'][c.k as keyof NyBossSt];
const BF0 = (): { me: NyDuelBf; foe: NyDuelBf } => ({ me: { koh: 0, kata: [] }, foe: { koh: 0, kata: [] } });
const dueOf = (v: NyDuelView) => Math.min(Date.now() + (v.limitSec || 60) * 1000, v.untilAt ? v.untilAt - 15_000 : Infinity);

/** 3 回目を選ぶ間の枠 = このラウンドで ENGAGE した枠（開き直しても同じ）*/
const thirdPicks = (r: NyDuelView) => (r.third ? [...r.third.slots.map((m) => m ?? 'tackle'), 'guard'].slice(0, 2) : null);
export function NyDuelBattle({ init, foe, teamName, onEnd }: {
  init: NyDuelView;
  foe: { name: string; slot: number; top: boolean };
  teamName: (slot: number) => string;
  onEnd: (v: NyDuelView) => void;
}) {
  const [v, setV] = useState<NyDuelView>(init);
  const [picks, setPicks] = useState<string[]>(() => thirdPicks(init) ?? [init.moves[0] ?? 'tackle', init.slots?.guard === false ? init.moves[0] ?? 'tackle' : 'guard']);
  const [open, setOpen] = useState(0);
  const [tip, setTip] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [fast, setFast] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [end, setEnd] = useState<NyDuelView | null>(init.done ? init : null);
  const [scale, setScale] = useState(1);
  const wide = useNyWide();   // iPad 横: 同じ部品の中で置き場所だけ変える（回しても対戦・選んだスキルが残る）
  const [over, setOver] = useState(false);   // 選ぶ時間（60 秒）が過ぎた → Proxy が終えるのを待つ
  const [due, setDue] = useState(() => dueOf(init));
  const [rows, setRows] = useState<PickRow[]>([]);   // 3 回目を選ぶ画面の「このラウンド」（開き直したあとは分からないので空）
  const vRef = useRef(v);
  vRef.current = v;
  const [tl, setTl] = useState(init.limitSec || 60);
  const endCb = useRef(onEnd);
  endCb.current = onEnd;
  const S = useRef<Scene>({ hp: { me: init.hp.me, foe: init.hp.foe }, poison: { ...init.poison }, bf: init.bf ?? BF0(), st: init.st ?? { me: {}, foe: {} }, cs: {}, pw: {}, act: '', ek: [null, null], mv: {}, banner: null, fxs: [], pops: [], an: {}, tide: false, hid: {}, tags: [] });
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => nyBgm(init.kind === 'duel' ? 'duel' : 'spar'), [init.kind]);
  const [, setTick] = useState(0);
  const paint = useCallback(() => setTick((x) => x + 1), []);
  const timers = useRef(new Set<number>());
  const dead = useRef(false);
  const stale = useRef(false);   // 失敗のあと状態を取り直せていない → 次の ENGAGE は取り直しだけ   // 画面を離れたら、届いた応答の再生を始めない
  const fastRef = useRef(false);
  const rm = useRef(typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const pid = useRef(0);
  useEffect(() => {
    const fit = () => { setScale(Math.min(window.innerWidth / 390, window.innerHeight / 844)); paint(); };
    fit();
    window.addEventListener('resize', fit);
    const T = timers.current;
    dead.current = false;
    nyBattlePreload(NY_BATTLE_SFX);
    return () => { dead.current = true; window.removeEventListener('resize', fit); T.forEach((t) => clearTimeout(t)); };
  }, []);
  useEffect(() => { fastRef.current = fast; }, [fast]);
  useEffect(() => {
    if (!end) return;
    const t = window.setTimeout(() => endCb.current(end), rm.current ? 200 : 900);
    return () => clearTimeout(t);
  }, [end]);
  // 選ぶ時間: 新しいラウンドの画面が来たら 60 秒から（Claude の仮: 端末の時計のずれを避けて until ではなく受け取った時刻から数える）
  const choosing = !end && !busy;
  useEffect(() => { const d = dueOf(v); setDue(d); setTl(Math.max(0, Math.ceil((d - Date.now()) / 1000))); setOver(false); }, [v.ver]);   // eslint-disable-line react-hooks/exhaustive-deps -- 送れなかったときは数え直さない
  useEffect(() => {
    if (!choosing || over) return;
    const id = window.setInterval(() => {
      const l = Math.max(0, Math.ceil((due - Date.now()) / 1000));
      setTl(l);
      if (l <= 0) { setOver(true); setOpen(0); clearInterval(id); }
    }, 250);
    return () => clearInterval(id);
  }, [choosing, over, due]);
  useEffect(() => {
    if (!over || end) return;
    // 時間切れを Proxy に伝えてすぐ終える（前は Proxy の期限＋10 秒まで「確認中…」で何も押せなかった・12-21 先生）。受けられなければ下の GET で待つ
    // 通信が切れた・端末の時計が早くて early のときは 5 秒ごとに送り直す。受けられないあいだは GET でほかの端末の進みに追いつく
    const got = (g: NyDuelView) => { if (dead.current) return; if (g.done) { setV(g); setEnd(g); } else if (g.ver > vRef.current.ver) { setV(g); fixPicks(g); clearRound(); S.current.hp = { me: g.hp.me, foe: g.hp.foe }; S.current.poison = { ...g.poison }; S.current.bf = g.bf ?? BF0(); S.current.st = g.st ?? { me: {}, foe: {} }; paint(); } };
    const tick = () => nyDuelTimeout(v.id, vRef.current.ver).then(got).catch(() => nyDuelGet(v.id).then(got).catch(() => {}));
    tick();
    const id = window.setInterval(tick, 5000);
    return () => clearInterval(id);
  }, [over, end, v.id]);   // eslint-disable-line react-hooks/exhaustive-deps

  const later = (ms: number, f: () => void) => { if (dead.current) return; const t = window.setTimeout(() => { timers.current.delete(t); f(); }, ms); timers.current.add(t); };
  const wait = (ms: number) => (rm.current ? Promise.resolve() : new Promise<void>((r) => later(fastRef.current ? Math.round(ms * 0.2) : ms, r)));
  /** 状態が付いたとき、体（e 相手・p 自分）がその色に 2 回光る（試作 14c の tint）*/
  const tintC = useRef<Record<string, string>>({});
  const tintOn = (who: 'e' | 'p', c: string) => { tintC.current[who] = c; anim(who + 'Tint', 'nyst-tint .28s step-end'); };
  const anim = (k: string, val: string) => {
    S.current.an[k] = 'none'; paint();
    if (rm.current) return;
    later(20, () => { S.current.an[k] = val; paint(); });
  };
  const pop = (t: string, x: number, y: number, c: string, size: number) => {
    if (rm.current) return;
    const id = ++pid.current;
    S.current.pops = [...S.current.pops, { id, t, x, y, c, size }]; paint();
    later(900, () => { S.current.pops = S.current.pops.filter((p) => p.id !== id); paint(); });
  };
  const fx = (name: string, d: number, cx: number, cy: number, flip = false) => {
    if (rm.current) return;
    const id = ++pid.current;
    S.current.fxs = [...S.current.fxs, { id, src: A + 'fx_' + name + '.png', d, l: Math.round(cx - 90), t: Math.round(cy - 90), flip }]; paint();
    later(d * 1000 + 80, () => { S.current.fxs = S.current.fxs.filter((e) => e.id !== id); paint(); });
  };
  const H10 = (x: number) => Math.max(0, Math.round(x * 10));
  /** 毒・甲・型のほかの状態を合わせる。増えた分は札（▼ 火勢 +1 など）→ チップへ（ボス戦と同じ）*/
  const setSt = (next: StPair | undefined) => {
    if (!next) return false;
    const sc = S.current, prev = sc.st, show = !rm.current;
    let n = 0;
    const tags: (() => void)[] = [];
    for (const sd of ['me', 'en'] as const) for (const c of EX) {
      const a = exVal(prev, c, sd), b = exVal(next, c, sd);
      const add = typeof b === 'number' ? (b > (typeof a === 'number' ? a : 0) ? '+' + Math.round((b - (typeof a === 'number' ? a : 0)) * 10) / 10 : null) : b === true && a !== true ? '' : null;
      if (add == null || !show) continue;
      const key = `x-${c.k}-${sd}`, i = n++;
      if (chipVal(a) == null) sc.hid[key] = true;
      tags.push(() => nyStatusTag({
        stage: stageRef.current, get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later,
        tag: { id: ++pid.current, up: (c.side === 'm') !== !!c.flip, name: c.name, add, c: c.c, x: sd === 'me' ? 122 : 254, y: (sd === 'me' ? 398 : 214) + ((i % 3) + 3) * 50 }, target: key, row: sd, tint: (col) => tintOn(sd === 'me' ? 'p' : 'e', col),
        land: () => { delete S.current.hid[key]; anim('chip-' + key, 'nyst-bump .3s steps(2,end)'); },
      }));
    }
    // 形質（守・避・攻）が増えた: ▲ 形質 攻 +1（型になった札は setBf）
    for (const sd of ['me', 'en'] as const) for (const x of show ? nyTraitAdds(prev[sd === 'me' ? 'me' : 'foe'], next[sd === 'me' ? 'me' : 'foe']) : []) {
      const key = `tr${x.t}-${sd}`;
      if (x.fresh) sc.hid[key] = true;
      tags.push(() => nyStatusTag({
        stage: stageRef.current, get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later,
        tag: { id: ++pid.current, up: true, name: x.name, add: x.add, c: x.c, x: sd === 'me' ? 122 : 254, y: sd === 'me' ? 548 : 214 }, target: key, row: sd, tint: (c) => tintOn(sd === 'me' ? 'p' : 'e', c),
        land: () => { delete S.current.hid[key]; anim('chip-' + key, 'nyst-bump .3s steps(2,end)'); },
      }));
    }
    sc.st = next; paint();
    tags.forEach((f) => f());
    return tags.length > 0;
  };
  /** 甲と型を合わせる。増えた甲・新しい型は札（▲ 甲 +1・▲ 守型）→ チップへ。減った・外れたものはそのまま（形質の札は setSt）*/
  const setBf = (s: 'me' | 'en', next: NyDuelBf) => {
    const sc = S.current, k = s === 'me' ? 'me' : 'foe', prev = sc.bf[k];
    const dk = next.koh - prev.koh, nk = next.kata.filter((x) => !prev.kata.includes(x));
    if (!dk && !nk.length && next.kata.length === prev.kata.length) return false;
    const show = !rm.current;
    const tags: { key: string; name: string; add: string; c: string }[] = [];
    if (dk > 0) tags.push({ key: 'koh-' + s, name: '甲', add: '+' + dk, c: '#C9D6EA' });
    if (nk.length) tags.push({ key: 'kata-' + s, name: nk.map((x) => x + '型').join('・'), add: '', c: '#3DF29A' });
    if (show) { if (dk > 0 && prev.koh <= 0) sc.hid['koh-' + s] = true; if (nk.length && !prev.kata.length) sc.hid['kata-' + s] = true; }
    sc.bf = { ...sc.bf, [k]: { koh: next.koh, kata: [...next.kata] } }; paint();
    if (!show) return false;
    tags.forEach((t, i) => nyStatusTag({
      stage: stageRef.current, get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later,
      tag: { id: ++pid.current, up: true, name: t.name, add: t.add, c: t.c, x: s === 'me' ? 122 : 254, y: (s === 'me' ? 548 : 214) + (i + 1) * 50 }, target: t.key, row: s, tint: (c) => tintOn(s === 'me' ? 'p' : 'e', c),
      land: () => { delete S.current.hid[t.key]; anim('chip-' + t.key, 'nyst-bump .3s steps(2,end)'); },
    }));
    return tags.length > 0;
  };
  /** 毒の数を合わせる。増えたら札（▼ 毒 +1）→ チップへ（試作 14c の status）。減ったらそのまま */
  const setPsn = (s: 'me' | 'en', n: number) => {
    const sc = S.current, k = s === 'me' ? 'me' : 'foe', d = n - sc.poison[k];
    if (!d) return false;
    const tag = d > 0 && !rm.current;
    if (tag && sc.poison[k] <= 0) sc.hid[s] = true;
    sc.poison = { ...sc.poison, [k]: n }; paint();
    if (tag) nyStatusTag({
      stage: stageRef.current, get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later,
      tag: { id: ++pid.current, up: false, name: '毒', add: '+' + d, c: '#C77DFF', x: s === 'me' ? 122 : 254, y: s === 'me' ? 548 : 214 }, target: 'psn-' + s, row: s, tint: (c) => tintOn(s === 'me' ? 'p' : 'e', c),
      land: () => { delete S.current.hid[s]; anim('chip-' + s, 'nyst-bump .3s steps(2,end)'); },
    });
    return tag;
  };

  /** 1 ラウンドの記録を動かす（板 I04 の turn と同じ順・時間）*/
  const replay = async (log: NyDuelView['log'], mine: string[]) => {
    const sc = S.current;
    const ek = [...sc.ek];
    for (const tn of log) {
      const side = tn.who === 'A' ? 'me' : 'en', foeSide = side === 'me' ? 'en' : 'me';
      const tx = side === 'me' ? 254 : 122, ty = side === 'me' ? 212 : 532;
      if (tn.cont == null) {   // 3 回目の行動の続きは、同じ番なので札を出さない
      sc.banner = side === 'me' ? { en: 'YOUR TURN', t: 'あなたの番', c: '#FFD86B' } : { en: 'ENEMY TURN', t: foe.name + ' の番', c: teamColor(foe.slot) };
      anim('banner', 'nyd-bannerIn .9s ease-in-out forwards');
      await wait(950);
      sc.banner = null; paint();
      }
      let si = tn.cont ?? 0;
      const sid: string[] = [];   // n つ目のスキルを出した枠（act と skill で同じ枠）
      // n つ目のスキルの枠（自分 = 選んだ枠の n つ目の攻撃・影 = 見えた順）
      const atkSlot = (n: number) => {
        if (side === 'me') { const ids = mine.map((m, i) => (m === 'guard' ? -1 : i)).filter((i) => i >= 0); return 'me' + ((ids[Math.min(n, ids.length - 1)] ?? 0) + 1); }
        // 影: 見えた順に空いている枠へ（防御が見えている枠は使わない）
        const free = ek.findIndex((x) => x == null);
        return 'en' + ((free >= 0 ? free : 1) + 1);
      };
      const guardSlot = (n: number) => {
        if (foeSide === 'me') { const ids = mine.map((m, i) => (m === 'guard' ? i : -1)).filter((i) => i >= 0); return 'me' + ((ids[n] ?? 1) + 1); }
        let c = 0;
        for (let i = 0; i < 2; i++) if (ek[i] === 'guard' && c++ === n) return 'en' + (i + 1);
        const free = ek[n] == null ? n : ek.findIndex((x) => x == null);
        const i = free >= 0 ? free : 1;
        ek[i] = 'guard'; sc.ek = [...ek]; paint();
        return 'en' + (i + 1);
      };
      /** その場の知らせ（Proxy の note）。act = 行動している側。bas = その子・basd／boss = 相手の子 */
      type NyNoteEv = Extract<NyDuelEv, { k: 'note' }> | NonNullable<Extract<NyDuelEv, { k: 'skill' }>['dn']>[number];
      const showNote = async (e: NyNoteEv, act: 'me' | 'en') => {
        if (rm.current || typeof e.t !== 'string') return;
        const mine = (e.side === 'bas') === (act === 'me');   // 自分の子の知らせは下・相手は上
        nyNote({ get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later, id: ++pid.current, side: mine ? (e.side === 'bas' ? 'bas' : 'basd') : 'boss', text: e.t, c: e.c });
        if (e.p) { tintOn(mine ? 'p' : 'e', '#FFFFFF'); nyBattleSfx('buff'); }
        await wait(520);
      };
      for (const e of tn.ev) {
        if (e.k === 'skipped') { if (!rm.current) nyNote({ get: () => S.current.tags, set: (l) => { S.current.tags = l; paint(); }, later, id: ++pid.current, side: side === 'me' ? 'basd' : 'boss', text: 'スキップ', c: '#7DF9FF' }); nyBattleSfx('skip'); await wait(900); continue; }   // 試作の note（▼ スキップ）
        if (e.k === 'note') { await showNote(e as NyNoteEv, side); continue; }
        if (e.k === 'act') {
          const a = e as Extract<NyDuelEv, { k: 'act' }>;
          const id = sid[si] ?? (sid[si] = atkSlot(si));
          if (side === 'en') { const i = Number(id.slice(2)) - 1; if (ek[i] == null) { ek[i] = a.mv; sc.ek = [...ek]; } }
          else sc.mv[id] = a.mv;   // 増えた行動（体当たり・3 回目）も、そのスキルの絵と名前で
          sc.cs[id] = a.coins.map(() => ({ st: 'spin' as const })); sc.pw[id] = 0; sc.act = id; paint();
          await wait(560);
          let cum = 0;
          for (let i = 0; i < a.coins.length; i++) {
            if (i >= a.res.length) break;
            const ok = a.res[i];
            if (ok) cum += a.coins[i];
            sc.cs[id][i] = { st: ok ? 'h' : 't' }; sc.pw[id] = cum; paint();
            if (ok) nyCoinSfx();
            anim('cl' + id + '_' + i, 'nyd-cland .3s ease-out');
            await wait(260);
          }
          await wait(160);
          continue;
        }
        if (e.k === 'skill') {
          const k = e as Extract<NyDuelEv, { k: 'skill' }>;
          const n = si, id = sid[si] ?? (sid[si] = atkSlot(si)); si++;
          const dnPre = (x: NyNoteEv) => x.t === '防御できない' || x.t.startsWith('必ず防ぐ');
          for (const x of k.dn ?? []) if (dnPre(x)) await showNote(x, side);
          if (k.guard) {
            const gid = guardSlot(n);   // n つ目のスキルを防ぐのは n つ目の防御（battle.js turn3 の i < nd）
            const gr = k.gres && k.gres.length ? k.gres : [k.ok];   // 避型・擬態は 2 枚（どれか表で防ぐ）。古い Proxy は 1 枚
            delete sc.mv[gid];   // 防御の枠に体当たりを出したあとは、防御の絵に戻す
            sc.cs[gid] = gr.map(() => ({ st: 'spin' as const })); sc.act = gid; paint();
            await wait(560);
            for (let i = 0; i < gr.length; i++) {
              sc.cs[gid][i] = { st: gr[i] ? 'h' : 't' }; paint(); anim('cl' + gid + '_' + i, 'nyd-cland .3s ease-out');
              if (gr[i]) nyCoinSfx();
              if (i < gr.length - 1) await wait(260);
            }
            await wait(360);
            sc.act = id; paint();
          }
          const [ahp, ohp] = k.hp;
          const mf = nyMoveFx(k.mv);
          if (k.nulled) { pop(k.nulled, tx - 40, ty - 36, '#B8F6FF', 12); await wait(700); }
          else if (mf.self && !k.guard && !(k.dmg && k.dmg > 0)) {
            // 自分に効くスキル（号令など）= その場で跳ねて自分の上に絵（試作 12 の selfCast）
            const [ox, oy] = side === 'me' ? [122, 532] : [254, 212];
            anim(side === 'me' ? 'pPose' : 'ePose', 'nyd-bigPose .6s step-end');
            await wait(420);
            fx(mf.fx, fxSec(mf), ox, oy, side !== 'me'); nyBattleSfx(mf.s);
            if (mf.after) nyBattleSfx(mf.after, 400);
            await wait(800);
          }
          else if (!k.ok && !(k.dmg && k.dmg > 0)) { pop('0', tx - 4, ty - 22, '#8A9AC8', 14); await wait(600); }
          else {
            anim(side === 'me' ? 'pMove' : 'eMove', (side === 'me' ? 'nyd-lungeMe' : 'nyd-lungeEn') + ' .6s ease-in');
            anim(side === 'me' ? 'pPose' : 'ePose', 'nyd-bigPose .6s step-end');
            nyBattleSfx('jump');
            if (mf.elec) nyBattleSfx('charge', 200);
            await wait(420);
            if (k.ok) {
              // 防御のコインが表 = 盾（音 shield → clang）。字は板 I04 どおり「防いだ」
              if (side === 'me') fx('guard', 0.8, 168, 215, true); else fx('guard', 0.8, 208, 537);
              nyBattleSfx('shield'); nyBattleSfx('clang', 140);
              pop('防いだ', tx - 40, ty - 36, '#B8F6FF', 12);
              await wait(800);
            } else {
              const jx = Math.round(Math.random() * 30 - 15), jy = Math.round(Math.random() * 24 - 12);
              fx(mf.fx, fxSec(mf), tx + jx, ty + jy);
              nyBattleSfx(mf.zap ? 'zap1' : mf.s);
              if (foeSide === 'me') nyBattleSfx('hurt', 60);
              if (mf.after) nyBattleSfx(mf.after, 300);
              if (foeSide === 'me') { anim('pFlash', 'nyd-flashWK .28s step-end'); anim('pPose', 'nyd-hurtPose .4s step-end'); anim('pMove', 'nyd-hurtMove .4s ease-out'); anim('wAnim', 'nyd-wshake .3s steps(4,end)'); }
              else { anim('eFlash', 'nyd-flashWK .28s step-end'); anim('ePose', 'nyd-hurtPose .4s step-end'); anim('eMove', 'nyd-hurtMoveE .4s ease-out'); }
              pop(String(H10(k.dmg ?? 0)), tx - 40 + Math.round(Math.random() * 60), ty - 40, foeSide === 'me' ? '#FF5068' : '#FFF3C4', 16);
              await wait(760);
            }
          }
          for (const x of k.dn ?? []) if (!dnPre(x)) await showNote(x, side);
          if (k.back && k.back > 0) pop('−' + H10(k.back), side === 'me' ? 80 : 280, side === 'me' ? 500 : 180, side === 'me' ? '#FF5068' : '#FFF3C4', 12);
          sc.hp = side === 'me' ? { me: ahp, foe: ohp } : { me: ohp, foe: ahp };
          if (k.psn) { const t1 = setPsn(foeSide, k.psn[0]), t2 = setPsn(side, k.psn[1]), t3 = !!k.bf && setBf(side, k.bf[0]), t4 = !!k.bf && setBf(foeSide, k.bf[1]), t5 = setSt(k.st && (side === 'me' ? { me: k.st[0], foe: k.st[1] } : { me: k.st[1], foe: k.st[0] })); if (t1 || t2 || t3 || t4 || t5) await wait(950); }   // 当たった時点の毒（Proxy の記録にあるとき）・札がチップに着くまで待つ
          sc.act = ''; sc.an.pPose = sc.an.ePose = sc.an.pMove = sc.an.eMove = 'none'; paint();
          await wait(300);
          continue;
        }
        if (e.k === 'counter2') {
          const c = e as Extract<NyDuelEv, { k: 'counter2' }>;
          const ax = side === 'me' ? 122 : 254, ay = side === 'me' ? 532 : 212;
          pop('反撃 ' + H10(c.dmg), ax - 52, ay - 40, side === 'me' ? '#FF5068' : '#FFF3C4', 14); nyBattleSfx('clang');
          sc.hp = side === 'me' ? { me: c.hp[0], foe: c.hp[1] } : { me: c.hp[1], foe: c.hp[0] }; paint();
          await wait(500);
        }
      }
      // 番の終わり（ラウンドの終わりの毒もここ）: 記録の HP に合わせる
      const [hA, hB] = tn.hp;
      for (const [s, before, after] of [['en', sc.hp.foe, hB], ['me', sc.hp.me, hA]] as const) {
        const d = H10(before) - H10(after);
        if (d > 0) { pop(String(d), s === 'en' ? 300 : 120, s === 'en' ? 150 : 470, '#C77DFF', 14); nyBattleSfx('poison'); await wait(500); }
      }
      sc.hp = { me: hA, foe: hB }; paint();
    }
  };

  const nextRound = (v.done ? v.rnd : v.rnd + 1) || 1;
  // 選べなくなったわざ（封じ）・防御を選べないラウンドに合わせて枠を直す
  /** 取り直したときは、前に再生した枠のコインと「このラウンド」を消す */
  const clearRound = () => { setRows([]); Object.assign(S.current, { cs: {}, pw: {}, ek: [null, null], mv: {} }); };
  const fixPicks = (r: NyDuelView) => {
    const t = thirdPicks(r);
    if (t) { setPicks(t); return; }
    const m0 = r.moves[0] ?? 'tackle';
    setPicks((p) => p.map((m) => (m === 'guard' ? (r.slots?.guard === false ? m0 : 'guard') : r.moves.includes(m) ? m : m0)));
  };
  const reload = () => nyDuelGet(v.id).then((g) => { stale.current = false; setV(g); fixPicks(g); clearRound(); S.current.hp = { me: g.hp.me, foe: g.hp.foe }; S.current.poison = { ...g.poison }; S.current.bf = g.bf ?? BF0(); S.current.st = g.st ?? { me: {}, foe: {} }; paint(); if (g.done) setEnd(g); }).catch((e) => { stale.current = true; setErr(whyOf(e)); });
  const engage = () => send(null);
  /** third = null: 選んだ枠で ENGAGE・わざ: 3 回目の行動を決めて続きから */
  const send = async (third: string | null) => {
    if (busy || end || over) return;
    if (Date.now() >= due) { setOver(true); setOpen(0); return; }   // タイマーの次の刻みより先に押されても締め切りを過ぎたら送らない
    setBusy(true); setOpen(0); setErr(null); setTip(null);
    if (stale.current) { await reload(); setBusy(false); return; }
    const mine = picks.slice(0, v.slots?.n ?? 2);
    let r: NyDuelView;
    try { r = await nyDuelStep(v.id, mine, false, v.ver, third); }
    catch (e) {
      setErr(whyOf(e));
      if (e instanceof TreeApiError && e.code === 'LATE') setOver(true);   // 期限のあとの 10 秒は確定待ち → 終わるまで GET
      // 取り直し終わるまで押せない（保存済みのラウンドの上に古い画面の選択で進めない）・取り直せなければ次の ENGAGE も取り直し
      await reload();
      setBusy(false);
      return;
    }
    if (dead.current) return;
    if (nextRound >= 9 && !third && !rm.current) { S.current.tide = true; paint(); nyBattleSfx('tide'); await wait(2500); S.current.tide = false; paint(); }
    await replay(r.log, mine);
    const sc = S.current;
    // 古い Proxy（記録に毒の数が無い）でもここで札を出す
    const t1 = setPsn('me', r.poison.me), t2 = setPsn('en', r.poison.foe), t3 = !!r.bf && setBf('me', r.bf.me), t4 = !!r.bf && setBf('en', r.bf.foe), t5 = setSt(r.st);
    if (t1 || t2 || t3 || t4 || t5) await wait(950);
    sc.hp = { me: r.hp.me, foe: r.hp.foe }; sc.poison = { ...r.poison }; sc.bf = r.bf ?? BF0(); sc.st = r.st ?? { me: {}, foe: {} }; sc.act = '';
    if (r.third) setRows(roundRows(mine, r.log)); else { sc.cs = {}; sc.pw = {}; sc.ek = [null, null]; sc.mv = {}; }   // 3 回目を選ぶ間は、このラウンドの枠とコインを残す
    setV(r);
    fixPicks(r);
    setBusy(false);
    if (r.done) setEnd(r);
  };
  /** 3 回目を選ぶ画面の行（板 M08b）: 攻撃 = コインの結果・防御 */
  const roundRows = (mine: string[], log: NyDuelView['log']): PickRow[] => {
    const acts = log.flatMap((t) => (t.who === 'A' ? t.ev : [])).filter((e): e is Extract<NyDuelEv, { k: 'act' }> => e.k === 'act');
    let n = acts.length - mine.filter((m) => m !== 'guard').length;   // ソリトンの体当たりが先に入るラウンドは、枠の分だけ後ろから
    return mine.map((mv, i) => {
      if (mv === 'guard') return { no: i + 1, name: '防御', note: '相手のスキルを 1 つ防ぐ', ink: '#7FB2FF', noteInk: '#A9B6DC' };
      const a = acts[n++], h = a ? a.hits : 0, more = !!a && ((mv === '霹靂' && h > 0) || (mv === 'インパルス' && a.res.every(Boolean)));
      return { no: i + 1, name: skillOf(mv).name, note: !a ? '' : (a.coins.length === 1 ? (h ? '当たった' : '外れた') : `${a.coins.length} 枚中 ${h} 枚`) + (more ? ' · もう 1 回行動' : ''), ink: '#E6B65C', noteInk: more ? '#FFE3A0' : '#A9B6DC' };
    });
  };
  const giveup = () => {
    if (busy || end) return;
    setBusy(true);
    nyDuelStep(v.id, [], true).then((r) => { setV(r); setEnd(r); }).catch((e) => { setErr(whyOf(e)); setBusy(false); });
  };

  const sc = S.current;
  const fc = teamColor(foe.slot), duel = v.kind === 'duel';
  const meMax = v.hp.meMax || 12, foeMax = v.hp.foeMax || 12;
  const hpMe = H10(sc.hp.me), hpEn = H10(sc.hp.foe);
  const tidePct = 5 * Math.max(0, nextRound - 8);
  const nSlots = v.slots?.n ?? 2;
  const menuKeys = [...v.moves, ...(v.slots?.guard === false ? [] : ['guard'])];
  const coinStyle = (c: Coin, i: number, big: boolean, land?: string) => {
    const w = big ? 20 : 14, spin = c.st === 'spin' && !rm.current;
    return {
      box: { position: 'relative' as const, flex: 'none' as const, width: w, height: w, overflow: 'hidden' as const, opacity: c.st === 'idle' ? 0.6 : 1, animation: land ?? 'none' },
      img: { position: 'absolute' as const, left: 0, top: 0, maxWidth: 'none', width: w * 7, height: w, transform: spin ? 'none' : c.st === 't' ? `translateX(-${w * 6}px)` : 'translateX(0)', animation: spin ? `${big ? 'nyd-cspinS' : 'nyd-cspinM'} .24s step-end ${(-0.07 * i).toFixed(2)}s infinite` : 'none' },
      alt: c.st === 'h' ? '表' : c.st === 't' ? '裏' : c.st === 'spin' ? '回っている' : 'コイン',
    };
  };
  const Coins = ({ id, def, big }: { id: string; def: number[]; big: boolean }) => {
    const list = sc.cs[id] ?? def.map(() => ({ st: 'idle' as const }));
    return (
      <div style={{ display: 'flex', flex: 'none', gap: big ? 3 : 2 }}>
        {list.map((c, i) => { const s = coinStyle(c, i, big, sc.an['cl' + id + '_' + i]); return <div key={i} style={s.box}><img className="nyd-pix" src={A + 'coin.png'} alt={s.alt} style={s.img} /></div>; })}
      </div>
    );
  };
  const wear = v.wear ?? init.wear;
  const pvMe = nyPassives(wear?.me.all ?? wear?.me.parts ?? [], true), pvEn = nyPassives(wear?.foe.parts ?? [], true);
  /** 形質（守・避・攻）のチップ: 1 つずつ・数を入れる。型は記録の bf・数は st.tr（古い Proxy は数なし）*/
  const trOf = (sd: 'en' | 'me') => { const k = sd === 'me' ? 'me' : 'foe'; return nyTraits({ kata: sc.bf[k].kata, tr: (sc.st[k] as { tr?: unknown }).tr }); };
  const TIP_EN = { left: 410, top: 438 }, TIP_ME = { left: 28, bottom: 148 };   // 板 iP33。自分の札は下から（長い説明がチップと HP に重ならない）
  const tips: Record<string, NyTip> = {
    // 相手・自分を押すとパッシブスキル（相手のアイテムの枠のパーツは Proxy から来ない）
    'pv-en': { top: 300, wide: { left: 28, top: 146 }, ink: fc, name: foe.name + ' のパッシブスキル', eff: '', list: [NY_DUEL_SCALE, ...pvEn] },
    'pv-me': { top: 250, wide: { left: 28, top: 146 }, ink: '#00E5FF', name: 'あなたのパッシブスキル', eff: '', list: [NY_DUEL_SCALE, ...pvMe] },
    'psn-en': { top: 338, wide: TIP_EN, ink: '#C77DFF', name: '毒 ' + sc.poison.foe, eff: `ラウンドの終わりに、相手は毒 1 つにつき 1.25 ダメージを受けます。いまの毒の数では、基本のダメージは ${sc.poison.foe * 1.25} です（自分がヴェノムや特攻のパーツを着けていると増えます）。毒は 4 つまで重なり、ふつうはダメージのあとに 1 つ減ります。` },
    'psn-me': { top: 572, wide: TIP_ME, ink: '#C77DFF', name: '毒 ' + sc.poison.me, eff: `ラウンドの終わりに、毒 1 つにつき 1.25 ダメージを受けます。いまの毒の数では、基本のダメージは ${sc.poison.me * 1.25} です（相手がヴェノムや特攻のパーツを着けていると増えます）。毒は 4 つまで重なり、ふつうはダメージのあとに 1 つ減ります。` },
    ...Object.fromEntries((['en', 'me'] as const).flatMap((sd) => {
      const b = sc.bf[sd === 'me' ? 'me' : 'foe'], top = sd === 'en' ? 338 : 572, kn = b.kata.map((x) => x + '型');
      return [
        ['koh-' + sd, { top, wide: sd === 'en' ? TIP_EN : TIP_ME, ink: '#C9D6EA', name: '甲 ' + b.koh, eff: NY_DUEL_STATE['甲'] }],
        ['kata-' + sd, kn.length === 1 ? { top, wide: sd === 'en' ? TIP_EN : TIP_ME, ink: '#3DF29A', name: kn[0], eff: NY_DUEL_STATE[kn[0]] ?? '' } : { top, wide: sd === 'en' ? TIP_EN : TIP_ME, ink: '#3DF29A', name: kn.join('・'), eff: '', list: kn.map((n) => ({ name: n, desc: NY_DUEL_STATE[n] ?? '' })) }],
        ...trOf(sd).map((x) => [`tr${x.t}-${sd}`, { top, wide: sd === 'en' ? TIP_EN : TIP_ME, ink: x.c, ...nyTraitTip(x, NY_DUEL_STATE) }]),
      ];
    })),
    ...Object.fromEntries((['en', 'me'] as const).flatMap((sd) => EX.map((c) => {
      const val = chipVal(exVal(sc.st, c, sd));
      return [`x-${c.k}-${sd}`, { top: sd === 'en' ? 338 : 572, wide: sd === 'en' ? TIP_EN : TIP_ME, ink: c.c, name: c.name + (val ? ' ' + val : ''), eff: NY_DUEL_STATE[c.dk ?? c.name] ?? (c.src?.startsWith('part:') ? NY_DUEL[c.src.slice(5)] : '') ?? '' }];
    }))),
    top: { top: 92, wide: { left: 28, top: 134 }, ink: '#FF5068', name: 'トップ −10%', eff: 'いま 1 位のチームの子は、一騎打ちで表面確率が 10% 下がります。模擬戦では下がりません。' },
    tide: { top: 120, wide: { left: 180, top: 134 }, ink: '#00E5FF', name: '潮', eff: '9 ラウンド目から、ラウンドが進むたびに、両方の防御のコインの表面確率が 5% ずつ下がります。甲も増えません。' },
  };
  const an = (k: string) => sc.an[k] && sc.an[k] !== 'none' ? (wide ? nyWideAnim(sc.an[k]) : sc.an[k]) : undefined;
  const T = tip && !end ? tips[tip] : null;
  /** 札を出す・閉じる（ほかの場所を押すと舞台の onClick で閉じる）*/
  const tog = (k: string) => (e: { stopPropagation: () => void }) => { e.stopPropagation(); setTip(tip === k ? null : k); };
  const chip = (s: 'en' | 'me', n: number) => (
    <button type="button" data-st={'psn-' + s} onClick={tog('psn-' + s)} aria-label={`毒 ${n}（押すと効果）`} aria-expanded={tip === 'psn-' + s} style={{ height: 44, margin: '-10px 0', padding: '0 6px', border: 0, background: 'transparent', color: 'inherit', display: 'flex', alignItems: 'center', cursor: 'pointer', opacity: sc.hid[s] ? 0 : 1 }}>
      <span className="nyd-chipDoku" style={{ animation: an('chip-' + s) }}><span className="nyd-icD" aria-hidden="true" style={{ backgroundImage: `url(${A}debuff.png)`, backgroundPosition: '-24px 0' }} /><span className="px" style={{ fontSize: 16, lineHeight: 1, color: '#F4F7FF', padding: '0 6px 0 3px' }}>{n}</span></span>
    </button>
  );
  /** 甲・型のチップ（ボス戦と同じ絵・縁）*/
  const one = (key: string, label: string, c: string, ic: number | [string, number] | undefined, txt: string) => (
      <button key={key} type="button" data-st={key} onClick={tog(key)} aria-label={`${label}（押すと効果）`} aria-expanded={tip === key} style={{ height: 44, margin: '-10px 0', padding: '0 6px', border: 0, background: 'transparent', color: 'inherit', display: 'flex', alignItems: 'center', cursor: 'pointer', opacity: sc.hid[key] ? 0 : 1 }}>
        <span className="nyb-chip" style={{ ['--c' as string]: c, animation: an('chip-' + key) }}>
          {ic != null && <span className="nyd-icD" aria-hidden="true" style={{ backgroundImage: `url(${NY_ASSET}${typeof ic === 'number' || ic[0] === 'buff' ? 'boss/buff14' : 'duel/debuff14'}.png)`, backgroundSize: 'auto 24px', backgroundPosition: `-${(typeof ic === 'number' ? ic : ic[1]) * 24}px 0` }} />}
          <span className="px" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 16, lineHeight: 1, padding: '0 6px 0 3px' }}>{txt}</span>
        </span>
      </button>
  );
  const bfChips = (sd: 'en' | 'me') => {
    const b = sc.bf[sd === 'me' ? 'me' : 'foe'];
    return [b.koh > 0 && one('koh-' + sd, '甲 ' + b.koh, '#C9D6EA', 3, String(b.koh)), b.kata.length > 0 && one('kata-' + sd, b.kata.map((x) => x + '型').join('・'), '#3DF29A', 2, b.kata.join('・')),
      ...trOf(sd).map((x) => one(`tr${x.t}-${sd}`, `${x.name} ${x.n}`, x.c, x.ib, x.ib != null ? String(x.n) : `${x.name} ${x.n}`)),
      ...EX.map((c) => { const val = chipVal(exVal(sc.st, c, sd)); return val != null && one(`x-${c.k}-${sd}`, c.name + (val ? ' ' + val : ''), c.c, c.icon, c.icon ? val || c.name : c.name + (val ? ' ' + val : '')); })];
  };
  const mySlotEl = (no: number) => {
    const key = sc.mv['me' + no] ?? picks[no - 1] ?? 'tackle', sk = skillOf(key), id = 'me' + no, live = sc.pw[id] != null, gk = key === 'guard';
    const def = gk ? (sc.bf.me.kata.includes('避') ? [0, 0] : [0]) : sk.coins;
    if (wide) return (
      <WideSlot key={no} no={no} num={gk ? null : live ? sc.pw[id] : sk.coins.reduce((a, b) => a + b, 0) || ''} live={live} coins={<Coins id={id} def={def} big />} n={(sc.cs[id] ?? def).length} icon={sk.img}
        frame={(!busy && !end && sel === no) || sc.act === id ? 'fr_cyan' : no === 1 ? 'fr_gold' : 'fr_steel'} label={sk.short} aria={`枠 ${no}・${sk.name}（押して選ぶ）`} sel={sel === no} onTap={() => { if (busy || end) return; setOpen(no); setTip(null); }} />
    );
    const frame = open === no || sc.act === id ? 'fr_cyan' : no === 1 ? 'fr_gold' : 'fr_steel', ink = no === 1 ? '#FFD86B' : '#A9B6DC';
    return (
      <div key={no} style={{ position: 'absolute', left: no === 1 ? 265 : 177, top: no === 1 ? 495 : 647, width: 98, height: 136 }}>
        <div style={{ position: 'absolute', left: -10, top: 0, width: 118, height: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          {!gk && <span className="rj" style={{ fontSize: 30, fontWeight: 700, lineHeight: '20px', color: live ? '#FFF3C4' : '#8A9AC8', textShadow: live ? '0 0 10px rgba(255,216,107,.6)' : 'none' }}>{live ? sc.pw[id] : sk.coins.reduce((a, b) => a + b, 0) || ''}</span>}
          <Coins id={id} def={def} big />
        </div>
        <button type="button" onClick={() => { if (busy || end) return; setOpen(open === no ? 0 : no); setTip(null); }} aria-label={`枠 ${no}・${sk.name}（押して選ぶ）`} aria-expanded={open === no} style={{ position: 'absolute', left: 10, top: 26, width: 78, height: 78, padding: 0, border: 0, margin: 0, background: 'transparent', cursor: 'pointer' }}>
          <img className="nyd-pix" src={sk.img} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 78, height: 78 }} />
          <img className="nyd-pix" src={A + frame + '.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 78, height: 78 }} />
        </button>
        <div aria-hidden="true" style={{ position: 'absolute', left: 2, top: 112, width: 94, height: 24, background: ink, clipPath: 'polygon(10px 0,100% 0,84px 100%,0 100%)' }} />
        <span aria-hidden="true" style={{ position: 'absolute', left: 3, top: 113, width: 92, height: 22, background: '#0A0A0C', clipPath: 'polygon(10px 0,100% 0,82px 100%,0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12, lineHeight: 1, whiteSpace: 'nowrap' }}>
          <span className="rj" style={{ fontSize: 15, fontWeight: 700, color: ink }}>{no}</span>{sk.short}
        </span>
      </div>
    );
  };
  const enSlotEl = (i: number) => {
    const key = sc.ek[i], id = 'en' + (i + 1), vis = key != null, sk = vis ? skillOf(key!) : null, live = sc.pw[id] != null;
    const ink = sc.act === id ? '#00E5FF' : fc;
    if (wide) return (
      <div key={i} style={{ position: 'absolute', ...NY_POS.foeSlots[i], width: 116, height: 150 }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 116, height: 26, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          {vis && key !== 'guard' && <span className="rj" style={{ fontSize: 30, fontWeight: 700, lineHeight: '26px', color: live ? '#FFF3C4' : '#8A9AC8' }}>{live ? sc.pw[id] : ''}</span>}
          {vis && sc.cs[id] && <Coins id={id} def={[]} big={sc.cs[id].length <= 4} />}
        </div>
        <div style={{ position: 'absolute', left: 19, top: 32, width: 78, height: 78 }}>
          {vis ? <img className="nyd-pix" src={sk!.img} alt={sk!.name} style={{ position: 'absolute', left: 0, top: 0, width: 78, height: 78 }} />
            : <span role="img" aria-label="まだ見えない行動" className="rj" style={{ position: 'absolute', left: 4, top: 4, width: 70, height: 70, clipPath: 'polygon(28% 0,72% 0,100% 28%,100% 72%,72% 100%,28% 100%,0 72%,0 28%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 700, color: '#A9B6DC', background: '#050B1C' }}>?</span>}
          <img className="nyd-pix" src={A + (sc.act === id ? 'fr_cyan' : 'fr_steel') + '.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 78, height: 78 }} />
        </div>
        <span aria-hidden="true" style={{ position: 'absolute', left: 10, top: 118, width: 96, height: 26, background: '#0A0A0C', border: `1px solid ${ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, lineHeight: 1, whiteSpace: 'nowrap', color: '#E8EEFF' }}>{vis ? sk!.short : '？'}</span>
      </div>
    );
    return (
      <div key={i} style={{ position: 'absolute', left: 14, top: i === 0 ? 96 : 196, width: 70, height: 96 }}>
        <div style={{ position: 'absolute', left: -12, top: 0, width: 94, height: 16, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
          {vis && key !== 'guard' && <span className="rj" style={{ fontSize: 20, fontWeight: 700, lineHeight: '16px', color: live ? '#FFF3C4' : '#8A9AC8' }}>{live ? sc.pw[id] : ''}</span>}
          {vis && sc.cs[id] && <Coins id={id} def={[]} big={false} />}
        </div>
        <div style={{ position: 'absolute', left: 9, top: 20, width: 52, height: 52 }}>
          {vis ? <img className="nyd-pix" src={sk!.img} alt={sk!.name} style={{ position: 'absolute', left: 0, top: 0, width: 52, height: 52 }} />
            : <span role="img" aria-label="まだ見えない行動" className="rj" style={{ position: 'absolute', left: 0, top: 0, width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700, color: '#8A9AC8', background: '#050B1C' }}>?</span>}
          <img className="nyd-pix" src={A + (sc.act === id ? 'fr_cyan' : 'fr_steel') + '.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 52, height: 52 }} />
        </div>
        <span aria-hidden="true" style={{ position: 'absolute', left: 4, top: 76, width: 62, height: 18, background: '#0A0A0C', border: `1px solid ${ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, lineHeight: 1, whiteSpace: 'nowrap', color: '#C8D2F0' }}>{vis ? sk!.short : '？'}</span>
      </div>
    );
  };
  const sel = Math.min(open || 1, nSlots);   // iPad 横: 一覧は出たまま（0 = 1 つ目）
  const cur = picks[sel - 1] ?? 'tackle';
  /** ENGAGE の絵とボタン（100 角。iPad 横は 1.5 倍で右のパネルに）*/
  const eng = (
    <>
      <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50px 50px', animation: rm.current || busy ? 'none' : 'nyd-engPulse 1.8s ease-out infinite' }}><polygon points="30.9,4.0 69.1,4.0 96.0,30.9 96.0,69.1 69.1,96.0 30.9,96.0 4.0,69.1 4.0,30.9" fill="none" stroke="#FFD86B" strokeWidth="2" /></svg>
      <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '50px 50px', animation: rm.current || busy ? 'none' : 'nyd-engSpin 14s linear infinite' }}><polygon points="29.7,1.0 70.3,1.0 99.0,29.7 99.0,70.3 70.3,99.0 29.7,99.0 1.0,70.3 1.0,29.7" fill="none" stroke="rgba(255,216,107,.55)" strokeWidth="1" /><path d="M50 0V7M50 93V100M0 50H7M93 50H100" stroke="#FFD86B" strokeWidth="2" /></svg>
      <button type="button" onClick={engage} aria-label="ENGAGE" style={{ position: 'absolute', left: 8, top: 8, width: 84, height: 84, border: 0, padding: 0, background: '#FFD86B', clipPath: 'polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%)', overflow: 'hidden', cursor: 'pointer' }}>
        <span aria-hidden="true" style={{ position: 'absolute', left: 3, top: 3, width: 78, height: 78, background: '#0A0A0C', clipPath: 'polygon(29.3% 0,70.7% 0,100% 29.3%,100% 70.7%,70.7% 100%,29.3% 100%,0 70.7%,0 29.3%)' }} />
        <span className="rj" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 31, width: 84, textAlign: 'center', fontSize: 19, fontWeight: 700, letterSpacing: '.1em', textIndent: '.1em', lineHeight: 1, color: '#FFD86B' }}>ENGAGE</span>
      </button>
    </>
  );
  const win = end?.res === 1;
  const thirdEl = v.third && !busy && !end && !over ? (
    <ThirdPick key={v.ver} wide={wide} need={{ moves: v.third.moves.map((mv) => ({ mv, n: skillOf(mv).coins.length, coins: skillOf(mv).coins })) }} bossName={foe.name} round={nextRound} gauge={sc.hp.foe / foeMax} gaugeC={fc} left={tl} rm={rm.current}
      rows={rows} eff={(mv) => skillOf(mv).eff} foot={err ? <span className="ny-msg">{err}</span> : null} onGo={(mv) => void send(mv)} />
  ) : null;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#02050E', overflow: 'hidden' }}>
      {wide && <WideBg anim={an('wAnim')} />}
      <div ref={stageRef} className={wide ? 'nyd-stage is-wide' : 'nyd-stage'} onClick={() => { if (tip) setTip(null); }} style={wide ? nyWideStage() : { transform: `translateX(-50%) scale(${scale})` }}>
        <div style={{ position: 'absolute', inset: 0, animation: an('wAnim') }}>
          {!wide && <>
          <img className="nyd-pix" src={A + 'bg.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 798 }} />
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(4,8,22,.28)' }} />
          {!rm.current && <NySnow />}
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 150, background: 'linear-gradient(180deg,rgba(2,5,14,.9),rgba(2,5,14,0))', pointerEvents: 'none' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 640, width: 390, height: 204, background: 'linear-gradient(0deg,rgba(2,5,14,.92),rgba(2,5,14,0))', pointerEvents: 'none' }} />
          </>}
          {wide && !rm.current && <NySnow wide />}
          {[0, 1].map(enSlotEl)}
          <div className={wide ? 'nyw-body0' : undefined} style={wide ? wideBody('foe') : undefined}>
          <div role="button" tabIndex={0} aria-label={`${foe.name}（押すとパッシブスキル）`} aria-expanded={tip === 'pv-en'} onClick={tog('pv-en')} onKeyDown={(e) => { if (e.key === 'Enter') tog('pv-en')(e); }} style={{ position: 'absolute', ...(wide ? { left: 0, top: 0 } : { left: 140, top: 128 }), width: 228, height: 168, cursor: 'pointer', animation: an('eMove') }}>
            <div style={{ position: 'absolute', inset: 0, transform: 'scaleX(-1)' }}>
              <NyBas skills={wear?.foe.parts ?? []} five={!!wear?.foe.five} alt={foe.name} stripAnim={an('ePose') ?? (rm.current ? 'none' : 'nyd-mochi 2.1s step-end -0.6s infinite')} imgAnim={an('eFlash')} tint={[tintC.current.e ?? '', an('eTint')]} />
            </div>
          </div>
          </div>
          <div className={wide ? 'nyw-body0' : undefined} style={wide ? wideBody('me') : undefined}>
          <div role="button" tabIndex={0} aria-label="あなたのバスピス（押すとパッシブスキル）" aria-expanded={tip === 'pv-me'} onClick={tog('pv-me')} onKeyDown={(e) => { if (e.key === 'Enter') tog('pv-me')(e); }} style={{ position: 'absolute', ...(wide ? { left: 0, top: 0 } : { left: 8, top: 450 }), width: 228, height: 168, cursor: 'pointer', animation: an('pMove') }}>
            <NyBas skills={wear?.me.parts ?? []} five={!!wear?.me.five} alt="あなたのバスピス" stripAnim={an('pPose') ?? (rm.current ? 'none' : 'nyd-mochi 1.8s step-end infinite')} imgAnim={an('pFlash')} tint={[tintC.current.p ?? '', an('pTint')]} />
          </div>
          </div>
          {[1, 2].slice(0, nSlots).map(mySlotEl)}
          {sc.fxs.map((e) => { const q = wide ? nyFxAt('duel', { ...e, size: 180 }) : { l: e.l, t: e.t, size: 180 }; return (
            <div key={e.id} aria-hidden="true" style={{ position: 'absolute', left: q.l, top: q.t, width: q.size, height: q.size, overflow: 'hidden', pointerEvents: 'none', transform: e.flip ? 'scaleX(-1)' : undefined }}>
              <img className="nyd-pix" src={e.src} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: q.size * 6, height: q.size, animation: `nyd-fxrun ${e.d}s steps(6,end) forwards` }} />
            </div>
          ); })}
          {sc.pops.map((p) => { const q = wide ? nyPopAt('duel', p) : p; return <span key={p.id} className="nyd-pop" style={{ left: q.x, top: q.y, color: p.c, fontSize: Math.round(q.size * 1.5) }}>{p.t}</span>; })}
          <NyStTags tags={sc.tags} at={wide ? (t) => nyTagAt('duel', t) : undefined} />
          {sc.tide && (
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: wide ? 'visible' : 'hidden', pointerEvents: 'none' }}>
              {([['tide_back', 540, 'nyd-tideDownB', 'nyd-tideR', 0.9], ['tide_front', 570, 'nyd-tideDown', 'nyd-tideL', 0.54]] as const).map(([img, top, down, side, sp]) => (
                <div key={img} style={{ position: 'absolute', left: 0, top: wide ? top - 10 : top, width: wide ? 794 : 390, height: 600, animation: `${down} 2.4s cubic-bezier(.5,0,1,1) forwards` }}>
                  <div style={{ position: 'absolute', left: wide ? -100 : 0, top: 177, width: wide ? 1000 : 390, height: 420, background: '#06183E' }} />
                  <div style={{ position: 'absolute', left: -180, top: 0, width: wide ? 1260 : 900, height: 180, animation: `${side} 2.4s linear forwards` }}>
                    {(wide ? [0, 180, 360, 540, 720, 900, 1080] : [0, 180, 360, 540, 720]).map((x) => (
                      <div key={x} style={{ position: 'absolute', left: x, top: 0, width: 180, height: 180, overflow: 'hidden' }}>
                        <img className="nyd-pix" src={A + img + '.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 1080, height: 180, animation: `nyd-fxrun ${sp}s steps(6,end) infinite` }} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {[{ x: 20, d: '.56s' }, { x: 190, d: '.7s' }, { x: 290, d: '.5s' }, ...(wide ? [{ x: 430, d: '.62s' }, { x: 590, d: '.52s' }] : [])].map((s) => (
                <div key={s.x} style={{ position: 'absolute', left: s.x, top: 477, width: 180, height: 180, overflow: 'hidden', opacity: 0, animation: `nyd-sprayOn .6s linear ${s.d}` }}>
                  <img className="nyd-pix" src={A + 'tide_spray.png'} alt="" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none', width: 1080, height: 180, animation: `nyd-fxrun .6s steps(6,end) ${s.d} both` }} />
                </div>
              ))}
            </div>
          )}
        </div>

        {wide ? (
          <WideTop
            name={<><Glyph5 slot={foe.slot} s={16} /><span style={{ fontSize: 21, lineHeight: 1, color: '#E8EEFF', whiteSpace: 'nowrap' }}>{foe.name}</span><span style={{ fontSize: 15, lineHeight: 1, color: '#A9B6DC', whiteSpace: 'nowrap' }}>{teamName(foe.slot)}</span></>}
            right={<>{choosing && !over && <TimerChip left={tl} label="選ぶ残り時間" rm={rm.current} />}<span className="rj nyd-round" role="img" aria-label={`ラウンド ${nextRound}`} style={{ position: 'static' }}>ROUND <span style={{ color: '#FFD86B' }}>{nextRound}</span></span></>}
            frac={sc.hp.foe / foeMax} col={fc} val={hpEn} aria={`${foe.name} の HP ${hpEn} / ${H10(foeMax)}`}
            below={<><span className="rj nyd-pill">表面確率 {Math.round(v.pb * 100)}%</span>
              {duel && foe.top && <button type="button" className="nyw-tagbtn" onClick={tog('top')} aria-expanded={tip === 'top'}><span style={{ background: '#3A0C16', borderColor: '#FF5068', color: '#FFB4C0' }}>トップ −10%</span></button>}
              {nextRound >= 9 && <button type="button" className="nyw-tagbtn" onClick={tog('tide')} aria-expanded={tip === 'tide'}><span style={{ background: '#06263A', borderColor: '#00E5FF', color: '#B8F6FF' }}>潮 · 防御 −{tidePct}%</span></button>}</>} />
        ) : (
          <>
        <div style={{ position: 'absolute', left: 20, top: 16, maxWidth: 168, display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <Glyph5 slot={foe.slot} s={12} />
          <span style={{ fontSize: 14, lineHeight: 1, minWidth: 0, flexShrink: 0, maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis' }}>{foe.name}</span>
          <span style={{ fontSize: 11, lineHeight: 1, color: '#8A9AC8', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>{teamName(foe.slot)}</span>
        </div>
        <div style={{ position: 'absolute', right: 16, top: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
          {choosing && !over && <TimerChip left={tl} label="選ぶ残り時間" rm={rm.current} />}
          <span className="rj nyd-round" role="img" aria-label={`ラウンド ${nextRound}`} style={{ position: 'static' }}>ROUND <span style={{ color: '#FFD86B' }}>{nextRound}</span></span>
        </div>
        <div aria-hidden="true" style={{ position: 'absolute', left: 20, top: 50, width: 288, height: 6, borderRadius: 3, background: 'rgba(232,238,255,.16)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: '#FFF3C4', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.hp.foe / foeMax).toFixed(4)})`, transition: 'transform .5s ease-out .35s' }} />
          <div style={{ position: 'absolute', inset: 0, background: fc, transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.hp.foe / foeMax).toFixed(4)})`, transition: 'transform .15s steps(2,end)' }} />
        </div>
        <span className="rj" role="img" aria-label={`${foe.name} の HP ${hpEn} / ${H10(foeMax)}`} style={{ position: 'absolute', right: 16, top: 42, fontSize: 22, fontWeight: 700, lineHeight: 1, color: '#FFFFFF' }}>{hpEn}</span>
        <div style={{ position: 'absolute', left: 20, top: 66, display: 'flex', gap: 6, alignItems: 'center' }}>
          <span className="rj nyd-pill">表面確率 {Math.round(v.pb * 100)}%</span>
          {duel && foe.top && (
            <button type="button" onClick={tog('top')} aria-expanded={tip === 'top'} style={{ height: 32, margin: '-6px 0', padding: '6px 0', border: 0, background: 'transparent', cursor: 'pointer', boxSizing: 'border-box' }}>
              <span style={{ display: 'block', height: 20, padding: '0 8px', background: '#3A0C16', border: '1px solid #FF5068', boxSizing: 'border-box', fontSize: 11, lineHeight: '18px', color: '#FFB4C0', whiteSpace: 'nowrap' }}>トップ −10%</span>
            </button>
          )}
        </div>
        {nextRound >= 9 && (
          <button type="button" onClick={tog('tide')} aria-expanded={tip === 'tide'} style={{ position: 'absolute', right: 16, top: 86, height: 32, padding: '6px 0', border: 0, background: 'transparent', cursor: 'pointer', boxSizing: 'border-box' }}>
            <span style={{ display: 'block', height: 20, padding: '0 8px', background: '#06263A', border: '1px solid #00E5FF', boxSizing: 'border-box', fontSize: 11, lineHeight: '18px', color: '#B8F6FF', whiteSpace: 'nowrap' }}>潮 · 防御 −{tidePct}%</span>
          </button>
        )}
          </>
        )}
        <div data-strow="en" style={{ position: 'absolute', ...(wide ? NY_POS.chipsFoe : { left: 142, top: 304, width: 236 }), minHeight: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '15px 3px' }}>{sc.poison.foe > 0 && chip('en', sc.poison.foe)}{bfChips('en')}</div>
        <div data-strow="me" style={{ position: 'absolute', ...(wide ? NY_POS.chipsMe : { left: 12, top: 660, transform: 'translateY(-100%)', width: 176 }), minHeight: 24, display: 'flex', flexWrap: 'wrap-reverse', gap: '15px 3px' }}>{sc.poison.me > 0 && chip('me', sc.poison.me)}{bfChips('me')}</div>
        {T && <NyTipCard tip={T} wide={wide} onClose={() => setTip(null)} />}

        {wide ? (
          <WideHp pill={<span className="rj nyd-pill">表面確率 {Math.round(v.pa * 100)}%</span>} hp={hpMe} max={H10(meMax)} aria={`あなたの HP ${hpMe} / ${H10(meMax)}`} />
        ) : (
          <>
        <div style={{ position: 'absolute', left: 20, top: 706, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, lineHeight: 1, letterSpacing: '.12em', color: '#C8D2F0' }}>あなた</span>
          <span className="rj nyd-pill">表面確率 {Math.round(v.pa * 100)}%</span>
        </div>
        <div aria-hidden="true" style={{ position: 'absolute', left: 20, top: 734, width: 150, height: 6, borderRadius: 3, background: 'rgba(232,238,255,.16)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: '#FFF3C4', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.hp.me / meMax).toFixed(4)})`, transition: 'transform .5s ease-out .35s' }} />
          <div style={{ position: 'absolute', inset: 0, background: hpMe > H10(meMax) / 2 ? '#3DDC97' : hpMe > H10(meMax) / 5 ? '#FFD86B' : '#FF5068', transformOrigin: 'left', transform: `scaleX(${Math.max(0, sc.hp.me / meMax).toFixed(4)})`, transition: 'transform .15s steps(2,end)' }} />
        </div>
        <span className="rj" role="img" aria-label={`あなたの HP ${hpMe} / ${H10(meMax)}`} style={{ position: 'absolute', left: 20, top: 746, fontSize: 26, fontWeight: 700, lineHeight: 1, color: '#FFFFFF' }}>{hpMe}<span style={{ fontSize: 15, color: '#8A9AC8' }}>/{H10(meMax)}</span></span>
        <button type="button" className="nyd-btn" onClick={() => setFast((f) => !f)} aria-pressed={fast} style={{ left: 90, background: fast ? '#FFD86B' : 'rgba(2,5,14,.6)', color: fast ? '#2A1A00' : '#C8D2F0' }}>早送り</button>
        <button type="button" className="nyd-btn" onClick={giveup} style={{ left: 14, background: 'rgba(2,5,14,.6)', color: '#C8D2F0', opacity: busy || end ? 0.35 : 1 }}>降参</button>
          </>
        )}

        {!wide && <div style={{ position: 'absolute', left: 278, top: 648, width: 100, height: 100, opacity: busy || end || over ? 0.3 : 1 }}>
          {eng}
        </div>}
        {!wide && err && <span className="ny-msg" style={{ position: 'absolute', left: 180, right: 16, top: 760 }}>{err}</span>}

        {sc.banner && (
          <div aria-live="polite" style={{ position: 'absolute', ...(wide ? { left: -60, width: 914, top: 392, height: 76, boxSizing: 'border-box' } : { left: 0, top: 392, width: 390, height: 52 }), background: 'rgba(2,5,14,.82)', borderTop: `1px solid ${sc.banner.c}`, borderBottom: `1px solid ${sc.banner.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, animation: an('banner'), pointerEvents: 'none' }}>
            <span className="px" style={{ fontSize: wide ? 15 : 10, letterSpacing: '.12em', color: sc.banner.c }}>{sc.banner.en}</span>
            <span style={{ fontSize: wide ? 22 : 16, color: '#E8EEFF' }}>{sc.banner.t}</span>
          </div>
        )}

        {!wide && open > 0 && !busy && !end && (
          <div role="dialog" aria-label={`枠 ${open} の行動（スキルか防御）`} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 204, maxHeight: 460, boxSizing: 'border-box', borderTop: '1.5px solid #E6B65C', background: '#0A1328', padding: '10px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10, animation: rm.current ? 'none' : 'nyd-sheetIn .22s ease-out' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 36 }}>
              <span style={{ fontSize: 13, color: '#A9B6DC' }}>枠 {open} の行動（スキルか防御）</span>
              <button type="button" onClick={() => setOpen(0)} aria-label="閉じる" style={{ width: 44, height: 36, border: 0, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="#E8EEFF" strokeWidth="1.6" fill="none" /></svg></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 8 }}>
              {menuKeys.map((k) => {
                const sk = skillOf(k), on = k === cur;
                return (
                  <button key={k} type="button" aria-pressed={on} onClick={() => setPicks((p) => p.map((x, i) => (i === open - 1 ? k : x)))} style={{ height: 66, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, padding: '0 4px', border: `1.5px solid ${on ? '#E6B65C' : '#1C2C58'}`, background: on ? '#0C1B3A' : '#050B1C', color: '#E8EEFF', fontSize: 11, cursor: 'pointer', minWidth: 0 }}>
                    <img className="nyd-pix" src={sk.img} alt="" style={{ width: 39, height: 39 }} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>{sk.short}</span>
                  </button>
                );
              })}
            </div>
            {/* パーツのわざの説明は長いので、シートは 204 から 460 まで伸び、それでも入らなければ説明だけ動かす（Claude の仮） */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid #1C2C58', paddingTop: 10, minHeight: 0, overflowY: 'auto' }}>
              <span style={{ fontSize: 15, lineHeight: 1.2 }}>{skillOf(cur).name}</span>
              <span style={{ fontSize: 12, lineHeight: 1.4, color: '#C8D2F0' }}>{skillOf(cur).eff}</span>
            </div>
          </div>
        )}

        {over && !end && (
          <div aria-live="polite" style={{ position: 'absolute', ...(wide ? { left: -60, width: 914, ...NY_POS.end } : { left: 0, top: 384, width: 390, height: 68 }), boxSizing: 'border-box', background: 'rgba(2,5,14,.9)', borderTop: '1px solid #A9B6DC', borderBottom: '1px solid #A9B6DC', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <span className="px" style={{ fontSize: wide ? 26 : 16, letterSpacing: '.1em', color: '#A9B6DC' }}>TIME OVER</span>
            <span style={{ fontSize: wide ? 19 : 15, color: '#E8EEFF' }}>確認中…</span>
          </div>
        )}
        {end && (
          <button type="button" onClick={() => onEnd(end)} style={{ position: 'absolute', ...(wide ? { left: -60, width: 914, ...NY_POS.end } : { left: 0, top: 384, width: 390, height: 68 }), boxSizing: 'border-box', background: 'rgba(2,5,14,.9)', border: 0, borderTop: `1px solid ${win ? '#FFD86B' : '#A9B6DC'}`, borderBottom: `1px solid ${win ? '#FFD86B' : '#A9B6DC'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, cursor: 'pointer' }}>
            <span className="px" style={{ fontSize: wide ? 26 : 16, letterSpacing: '.1em', color: win ? '#FFD86B' : '#A9B6DC' }}>{win ? 'WIN' : end.why === 'timeout' ? 'TIME OVER' : 'LOSE'}</span>
            <span style={{ fontSize: wide ? 19 : 15, color: '#E8EEFF' }}>結果へ ▶</span>
          </button>
        )}
        {!wide && thirdEl}
      </div>
      {wide && (thirdEl ?? (
        <WidePick tabs={[1, 2].slice(0, nSlots).map((n) => skillOf(picks[n - 1] ?? 'tackle').short)} sel={sel} onTab={(n) => { setOpen(n); setTip(null); }} moves={menuKeys.map((k) => { const s = skillOf(k); return { k, name: s.name, icon: s.img, coins: k === 'guard' ? [] : s.coins, eff: s.eff }; })} cur={cur}
          onPick={(k) => setPicks((p) => p.map((x, i) => (i === sel - 1 ? k : x)))} can={!busy && !end && !over} err={err} fast={fast} onFast={() => setFast((f) => !f)} quit={{ t: '降参', on: !busy && !end, tap: giveup }} eng={eng} />
      ))}
    </div>
  );
}

/* ───────── I06〜I08b 結果・I09 翌朝の知らせ ───────── */
const REDC = 'linear-gradient(180deg,#FFFFFF 0%,#FFE0E4 30%,#FF8A98 52%,#A0142C 52%,#E0405A 74%,#FFC4CC 100%)';
const SEAC = 'linear-gradient(180deg,#FFFFFF 0%,#D8F8FF 30%,#62CCF2 52%,#1E5AA8 52%,#2F8FD2 74%,#9FE6F2 100%)';
const TINC = 'linear-gradient(180deg,#FFFFFF 0%,#E4E8D8 30%,#A9B09A 52%,#4C523F 52%,#6E7560 72%,#C7CDB5 100%)';
type RKind = 'win' | 'lose' | 'pwin' | 'plose' | 'mlost' | 'mheld';
function ResultHex({ map, mySlot }: { map: NonNullable<NyDuelInfo['map']>; mySlot: number }) {
  const R = 17, P = (q: number, r: number) => [75 + R * Math.sqrt(3) * (q + r / 2), 59 + R * 1.5 * r];
  const mc = teamColor(mySlot);
  return (
    <svg viewBox="0 0 150 118" width="225" height="177" role="img" aria-label={`取ったマス ${map.took.filter(Boolean).length} つ`}>
      {map.nb.map((o: NyNb[number], i) => {
        if (o == null) return null;
        const [x, y] = P(NB_POS[i][0], NB_POS[i][1]), got = map.took[i], own = o === 'r' ? -1 : o;
        const f = got ? tint('#0C1B3A', mc, 0.7) : o === 'r' ? '#1C2238' : own === mySlot ? tint('#0C1B3A', mc, 0.3) : own >= 0 ? tint('#0C1B3A', teamColor(own), 0.3) : NEU;
        const s = got ? '#FFFFFF' : own === mySlot ? tint('#0C1B3A', mc, 0.6) : own >= 0 ? tint('#0C1B3A', teamColor(own), 0.7) : '#1C3466';
        return (
          <g key={i}>
            <path d={hexPath(x, y, R - 1)} fill={f} stroke={s} strokeWidth={got ? 2 : 1} strokeLinejoin="round" />
            {got && map.def[i] != null && <text x={x.toFixed(1)} y={(y + 3).toFixed(1)} textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="DotGothic16, sans-serif">{map.def[i]}</text>}
          </g>
        );
      })}
    </svg>
  );
}
export function NyDuelResult({ kind, who, mySlot, foeSlot, foeName, info, next, sparLeft, mvp, now, teamName, onBoard, onMore, toResult }: {
  /** 閉じると結果の画面（終わったあとの最後の知らせ）*/
  toResult?: boolean;
  kind: RKind;
  /** 上の段（相手の名前とチーム・知らせは日付つき）*/
  who: string;
  mySlot: number;
  foeSlot: number;
  foeName: string;
  info?: NyDuelInfo | null;
  next?: number | null;
  sparLeft?: number | null;
  mvp?: number;
  now: number;
  teamName: (slot: number) => string;
  onBoard: () => void;
  /** 模擬戦（I02 の模擬戦のタブ）へ */
  onMore?: () => void;
}) {
  const wide = useNyWide();   // iPad 横: 左に大きな結果・右のパネルに内訳（並びの入れ物 .nyp-l／.nyp-r はスマホでは素通し）
  const lit = { frame: '#55BDCE', btnBg: '#55BDCE' }, tin = { frame: '#A9B09A', btnBg: '#A9B09A' }, sea = { frame: '#3D74B8', btnBg: '#55BDCE' };
  const B = {
    win: { ...lit, crumb: '· 一騎打ち', big: 'WIN', bigC: REDC, msg: '一騎打ちで勝った', sec: '' },
    lose: { ...tin, crumb: '· 一騎打ち', big: 'LOSE', bigC: TINC, msg: '一騎打ちで敗れた', sec: '模擬戦' },
    pwin: { ...sea, crumb: '· 模擬戦', big: 'WIN', bigC: SEAC, msg: '模擬戦で勝った', sec: 'もう一度' },
    plose: { ...sea, crumb: '· 模擬戦', big: 'LOSE', bigC: SEAC, msg: '模擬戦で敗れた', sec: 'もう一度' },
    mlost: { ...tin, crumb: '· けさの知らせ', big: 'LOSE', bigC: TINC, msg: '一騎打ちで敗れた', sec: '' },
    mheld: { ...lit, crumb: '· けさの知らせ', big: 'WIN', bigC: REDC, msg: '一騎打ちで守った', sec: '' },
  }[kind];
  type Row = { k: string; s?: string; a?: string; v: string; num?: boolean; c?: string };
  const D = (x: number) => String(Math.round(x / 10));
  const cells = info?.cells ?? [], kTook = !!info?.map?.took[0];
  const tomorrow = next && next <= now ? 'いま' : next ? (Math.floor((next + 9 * 3600_000) / 86400_000) > Math.floor((now + 9 * 3600_000) / 86400_000) ? 'あす ' : '') + hm(next) : '';
  const rows: Row[] = (() => {
    switch (kind) {
      case 'win': return [
        ...cells.map((c, i) => ({ k: i === 0 && kTook ? `${foeName} のコマのマス` : `隣の${teamName(foeSlot)}のマス`, s: '守備スコア', a: D(c.before), v: D(c.after), num: true })),
        ...(info ? [{ k: `${teamName(mySlot)}のマス`, a: String(info.mine[0]), v: String(info.mine[1]), num: true }] : []),
        { k: 'MVP スコア', v: '+' + (mvp ?? 0), num: true },
      ];
      case 'lose': return [{ k: 'マス', v: '変わらない' }, ...(tomorrow ? [{ k: '次の一騎打ち', v: tomorrow }] : [])];
      case 'pwin': case 'plose': return [{ k: '盤面', v: '変わらない' }, { k: '模擬戦 残り', v: `${sparLeft ?? 0}/${SPAR_MAX}`, num: true }];
      case 'mlost': return [
        ...cells.map((_, i) => ({ k: i === 0 && kTook ? 'あなたのコマのマス' : '隣のマス', v: `${teamName(foeSlot)}へ`, c: '#FFE58A' })),
        ...(info ? [{ k: `${teamName(mySlot)}のマス`, a: String(info.foe[0]), v: String(info.foe[1]), num: true }] : []),
        ...(kTook ? [{ k: 'あなたのコマ', v: '近くの自軍のマスへ' }] : []),
      ];
      default: return [{ k: 'マス', v: '変わらない' }];
    }
  })();
  return (
    <div className={wide ? 'nyp is-split is-duel nyw-bump' : 'nyp'}>
      {wide && <WideBg shade="rgba(4,11,26,.62)" />}
      <div className="nyp-in">
        <div className="nyp-head">
          <span style={{ flex: 1, minWidth: 0, height: 16, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
            <span className="arc" style={{ fontSize: 9, lineHeight: '16px' }}>RULE THE WAVES</span>
            <span className="dot" style={{ fontSize: 13, lineHeight: '16px', color: '#9FC3DA' }}>{B.crumb}</span>
          </span>
          <button type="button" className="nyp-icon px2" aria-label={toResult ? '結果へ進む' : '盤面へ戻る'} onClick={onBoard}>
            <span className="px2"><svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true"><path shapeRendering="crispEdges" d="M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z" fill="#EAF6FF" /></svg></span>
          </button>
        </div>
        <div className="nyp-body" style={{ padding: '4px 16px 16px' }}>
          <div className="nyp-l" style={wide ? nyWideStage() : undefined}>
          <div className="px box" style={{ background: B.frame }}>
            <div className="px" style={{ padding: '18px 16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="dot" style={{ fontSize: 13, lineHeight: 1, color: '#9FC3DA' }}>{who}</span>
              <span className="arc chrome" style={{ fontSize: 40, lineHeight: 1, backgroundImage: B.bigC }}>{B.big}</span>
              <span className="dot" style={{ fontSize: 16, lineHeight: 1, color: '#FFFFFF' }}>{B.msg}</span>
            </div>
          </div>
          {kind === 'win' && info?.map && (
            <div className="px2 box"><div className="px2" style={{ padding: '12px 14px', display: 'flex', justifyContent: 'center' }}><ResultHex map={info.map} mySlot={mySlot} /></div></div>
          )}
          </div>
          <div className="nyp-r">
          <div className="px2 box">
            <div className="px2" style={{ padding: '2px 14px', display: 'flex', flexDirection: 'column' }}>
              {rows.map((r, i) => (
                <div key={r.k + i} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 42, borderTop: i ? '1px solid rgba(234,246,255,.1)' : 0 }}>
                  <span className="dot" style={{ fontSize: 13, color: '#EAF6FF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.k}</span>
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
                    {r.s && <span className="dot" style={{ fontSize: 11, color: '#9FC3DA' }}>{r.s}</span>}
                    {r.a && <span className="arc" style={{ fontSize: 8, color: '#9FC3DA' }}>{r.a} →</span>}
                    <span className={r.num ? 'arc' : 'dot'} style={{ fontSize: r.num ? 11 : 13, color: r.c ?? (r.num ? '#FFFFFF' : '#EAF6FF') }}>{r.v}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
        <div className="nyp-foot">
          <div className="pxtop" style={{ padding: '2px 2px 0', background: '#3D74B8' }}>
            <div className="pxtop" style={{ padding: '16px 16px calc(26px + env(safe-area-inset-bottom, 0px))', background: '#06142C', display: 'flex', gap: 8 }}>
              <button type="button" className="nyp-cta px2 dot" style={{ flex: 1, background: B.btnBg }} onClick={onBoard}>{toResult ? '結果へ' : '盤面へ'}</button>
              {B.sec && onMore && (
                <button type="button" className="px2" onClick={onMore} style={{ flex: 'none', height: 52, padding: 2, boxSizing: 'border-box', background: '#3D74B8', border: 0, cursor: 'pointer' }}>
                  <span className="px2 dot" style={{ height: '100%', boxSizing: 'border-box', padding: '0 16px', background: '#071630', color: '#EAF6FF', fontSize: 13, display: 'flex', alignItems: 'center' }}>{B.sec}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
/** 翌朝の知らせ（I09）の 1 件 */
export const newsKind = (n: NyDuelNews): RKind => (n.res === 1 ? 'mheld' : 'mlost');
/** 知らせの日付（対戦を終えた日・JST）*/
export const newsDate = (at: number) => {
  const d = new Date(at + 9 * 3600_000);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
};
