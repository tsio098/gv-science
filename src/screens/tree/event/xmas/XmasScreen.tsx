/**
 * クリスマスのイベント画面（ボード E01・I01・E05）: 塾全体で 1 本のツリー。
 *   上: 戻る・ロゴ・あと n 日・遊び方 ／ 右上: 虫めがね（0.5 倍 ⇄ 1 倍）
 *   下のボックス: 完成度 % と n / 400（+超えた分）・次のチケットまで・30% から 10% ごとの区切り・節目（10・25・50・80）・
 *     自分の色と飾った数・「自分の分を光らせる」・「マーク演習を解く」（科目は Proxy が自動で決める＝11-30 先生）
 *   場面: 鐘（謎 1）・根元の箱（謎 2）・最後の扉（鐘と箱が解かれたら）は押すと onBell / onBox / onDoor
 * iPad 横（≥900px）は左に場面・右 400px の常設パネル（§12-3）。遊び方（E05）は同じ画面の上に重ねるページ
 * 予告（soon）は遊び方だけ（ノード・バナーから）。終わった後（closed・12/25 まで）は完成したツリー（解くボタンなし）
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { XMAS_SUBJECTS, type XmasResult, type XmasState, type XmasSubject } from '../../../../lib/treeApi';
import { evLeftText, evMd, useEvNow } from '../evTheme';
import { XmasScene, type XmasSceneFx } from './XmasScene';
import { XmasDecorate } from './XmasDecorate';
import { bellTapSeq, xmasSfx } from './xmasSfx';
import { PARTY, PARTY_MUSIC, PARTY_TOAST_MS, SEA_MUSIC, SeaBack, SeaFront, loadSea, seaEnd } from './XmasSea';
import { SEA_END } from './seaScenes';
import { SEA_SECS } from '../../trophy/toastQueue';
import * as SEQ from './xmasSeqData';
import { PxBack, PxHelp, PxOrnament, PxZoom, XMAS_ASSET, XMAS_SUBJECT_JA, XmasGlowCtx, XmasLogo, decodeColors, decodeThreads, decodeXmasTree, nextTicketText, slotXY, smallXY, xmasColor, xmasPct, type XmasGlow } from './XmasParts';
import '../../../../styles/tree-xmas.css';

/** その状態になってから次にツリーを開いたとき 1 回（A04-3 星は fullAt・A04-2 箱は鍵のことばで開けた本人が謎の画面で立てる・A06-3 光の糸は本数）*/
const STAR_SEEN_KEY = 'gvTree.xmasStarSeen';
const BOX_SEEN_KEY = 'gvTree.xmasBoxSeen';
const THREADS_SEEN_KEY = 'gvTree.xmasThreadsSeen';
/** 節目の生き物（E14）: 登場を流した一番大きい節目（数字）*/
const SEA_SEEN_KEY = 'gvTree.xmasSeaSeen';
/** チケットの節目の PARTY（12-06 先生）: 流したときのチケットの枚数（数字）。30% から 10% ごとに 1 枚増えるたび 1 回 */
const PARTY_SEEN_KEY = 'gvTree.xmasPartySeen';
// xm-frozen（LIFF WebView で animation が進まない）も場面の層が出ない（tree-xmas-sea.css）→ トーストだけにする（12-07 Codex）
const reducedMotion = () =>
  typeof window !== 'undefined' && (!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('xm-frozen'));
const lsGet = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const lsSet = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* 保存できない端末は毎回出る */
  }
};

interface Props {
  state: XmasState;
  message?: string | null;
  busy?: boolean;
  onBack: () => void;
  /** 「マーク演習を解く」（始めて出していない挑戦があればその続き）*/
  onPlay: () => void;
  onBell?: (i: number) => void;
  onBox?: () => void;
  onDoor?: () => void;
  /** パネルに足すもの（謎・ボス・贈り物・誘う・ふりかえり・先生用への入口）。各機能の画面が入れる */
  extras?: ReactNode;
  /** 右上（拡大の上）の入口（金のおすそわけ・ボード G02）。あるときは拡大を 1 つ下へ */
  corner?: ReactNode;
  /** 場面に重ねるもの（演出）*/
  overlay?: ReactNode;
  /** 最初から遊び方を開く（予告のノードから）*/
  rulesFirst?: boolean;
  /** A02: 結果の「ツリーに飾る」で戻った（結果の light）。オーナメント・金は A02（はじめて・色違いは A06-4/5）・小さな光は A06-2。終わったら onDecorated */
  decorate?: XmasResult['light'];
  onDecorated?: () => void;
  /** A03 2 PEAL: 5 人そろって自分が鳴らした */
  peal?: boolean;
  /** 節目の生き物の登場を始めた（その節目のトーストを出す・E14）。demo = 先生の確認用（既読を付けない見本のトースト）*/
  onSeaArrive?: (n: number, demo?: boolean) => void;
  /** チケットの節目の PARTY を始めた（n = チケットの枚数・トーストを出す）。demo = 先生の確認用 */
  onParty?: (n: number, demo?: boolean) => void;
}

export function XmasScreen({ state, message, busy, onBack, onPlay, onBell, onBox, onDoor, extras, corner, overlay, rulesFirst, decorate, onDecorated, peal, onSeaArrive, onParty }: Props) {
  const now = useEvNow();
  const ev = state.event!;
  const cfg = state.config;
  const full = cfg?.full ?? 400;
  const t = state.tree;
  const count = t?.count ?? 0;
  const fillN = Math.min(count, full);
  const over = Math.max(0, count - full);
  const pct = xmasPct(count, full);
  const me = state.me ?? null;
  const [glowMode, setGlowMode] = useState<XmasGlow>(null);
  const glow = glowMode === 'mine';
  const glowCtx = useMemo(() => ({ glow: glowMode, setGlow: setGlowMode }), [glowMode]);
  const [zoom, setZoom] = useState(false);
  // 海底の続きの画像が読めなかったら、場面の下端を背景色へ溶かす（切れ目を出さない保険・12-05 Codex）
  const [extFail, setExtFail] = useState(false);
  const [rules, setRules] = useState(!!rulesFirst || ev.phase === 'soon');
  const [pressed, setPressed] = useState<Set<number>>(() => new Set());
  const vp = useRef<HTMLDivElement>(null);
  // 場面の下の余白 = 下のパネルの高さ＋下の 12px（場面の下端がちょうどパネルの上に来る・固定 208px だと画像の切れ目の先までスクロールできた 12-04 先生）
  const panel = useRef<HTMLDivElement>(null);
  const [panelH, setPanelH] = useState(196);
  useEffect(() => {
    const el = panel.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setPanelH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const dock = useDock();
  // A02: 飾った枠（取り直した tree に入ってから）へ寄って約 3.6 秒。400 個を超えた光の泡・見つからないときは出さない
  const decoXY = useMemo(() => {
    if (!decorate || decorate.kind === 'small') return null;
    const l = decodeXmasTree(t?.tree ?? '', full).find((x) => x.seq === decorate.seq);
    return l && l.slot != null ? slotXY(l.slot) : null;
  }, [decorate, t?.tree, full]);
  // A06-2: 小さな光（取り直した smalls の、その色の最後の 1 つ）
  // 番号（light.small）が取り直した smalls に入ってから。番号の無い前の応答は色の最後の 1 つ（同じ色の別の子のこともある）
  const smallIdx = useMemo(() => {
    if (decorate?.kind !== 'small') return -1;
    const cols = decodeColors(t?.smalls ?? '');
    return decorate.small != null ? (decorate.small < cols.length ? decorate.small : -1) : cols.lastIndexOf(decorate.color);
  }, [decorate, t?.smalls]);
  const [fx, setFx] = useState<XmasSceneFx | null>(null);
  const fxTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(fxTimer.current), []);

  // 節目の生き物（E14）: s10〜s100 = 届いたあと最初に開いたとき 1 回・a10〜a100 = ときどき（音なし）
  const seaReached = useMemo(() => (cfg?.milestones ?? []).filter((m) => SEA_SECS[m] != null && count >= m).sort((a, b) => a - b), [cfg?.milestones, count]);
  const seaTop = seaReached[seaReached.length - 1] ?? 0;
  // チケットの節目の PARTY: 30% から 10% ごとに増えるチケットの枚数（Proxy の tree.tickets）
  const tickets = t?.tickets ?? 0;
  const [sea, setSea] = useState<string | null>(null);
  const seaBusy = useRef(false); // 画像を読んでいる間〜出ている間
  const seaTimer = useRef(0);
  // 画像が読めなかった登場（この画面では飛ばして次の演出へ）・読めなかった／見送ったら effect を回し直す（12-06 Codex）
  const seaFailed = useRef(new Set<string>());
  const [seaRetry, setSeaRetry] = useState(0);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const mounted = useRef(true);
  const seaMusicStop = useRef<(() => void) | undefined>(undefined); // 登場・PARTY の曲（画面を閉じたら止める）
  const playSeaMusic = (seq: Parameters<typeof xmasSfx>[0]) => {
    seaMusicStop.current?.(); // 前の曲の残り（場面の後も 1 秒ほど鳴る）を止めてから
    seaMusicStop.current = xmasSfx(seq, 0);
  };
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(seaTimer.current);
      window.clearTimeout(partyToastTimer.current);
      seaMusicStop.current?.();
    };
  }, []);
  /** 画像を読み終えてから出す（読めなければ出さない）。start() が false なら見送る（読んでいる間に虫めがね・隠れた）。demo = 先生の見本（失敗を seaFailed に入れない＝本物の登場を飛ばさない・12-06 Codex）*/
  const playSea = (kind: string, ms: number, start: () => boolean, onFail?: () => void, demo = false) => {
    seaBusy.current = true;
    void loadSea(kind).then((ok) => {
      if (!mounted.current) return;
      if (!ok) {
        if (!demo) seaFailed.current.add(kind);
        onFail?.();
      }
      if (!ok || !start()) {
        seaBusy.current = false;
        return void setSeaRetry((x) => x + 1);
      }
      setSea(kind);
      seaTimer.current = window.setTimeout(() => {
        seaBusy.current = false;
        setSea(null);
      }, ms);
    });
  };
  // PARTY のトーストは主役が跳ね上がる所で出す（着地に札「+1」とファンファーレ・12-06 23:25 先生）。画面を閉じたら出さない
  const partyToastTimer = useRef(0);
  const partyToastLater = (n: number, demo?: boolean) => {
    window.clearTimeout(partyToastTimer.current);
    partyToastTimer.current = window.setTimeout(() => {
      if (mounted.current) onParty?.(n, demo);
    }, PARTY_TOAST_MS);
  };
  // 先生用: 本番の場面で PARTY を流す（端末の記録 xmasPartySeen は書かない）
  const staffParty = () => {
    if (seaBusy.current || zoomRef.current) return;
    playSea(PARTY, (seaEnd(PARTY) ?? 16) * 1000, () => {
      if (zoomRef.current || document.hidden) return false;
      partyToastLater(Math.max(1, t?.tickets ?? 0), true);
      playSeaMusic(PARTY_MUSIC);
      return true;
    }, undefined, true);
  };
  // 先生用: 本番の場面で節目の登場を流す（端末の記録 xmasSeaSeen は書かない・届いていない節目も流せる）
  const staffSea = (n: number) => {
    if (seaBusy.current || zoomRef.current) return;
    playSea(`s${n}`, Math.max(SEA_SECS[n]!, SEA_END[`s${n}`] ?? 0) * 1000, () => {
      if (zoomRef.current || document.hidden) return false;
      onSeaArrive?.(n, true);
      playSeaMusic(SEA_MUSIC[n]!);
      return true;
    }, undefined, true);
  };
  const [deco, setDeco] = useState<[number, number] | null>(null);
  const focus = useRef<[number, number] | null>(null);
  const doneDeco = useRef(onDecorated);
  doneDeco.current = onDecorated;
  useEffect(() => {
    if (!decorate) return;
    if (decorate.kind === 'small') {
      if (smallIdx < 0) {
        const id = window.setTimeout(() => doneDeco.current?.(), 4000);
        return () => window.clearTimeout(id);
      }
      // 頂上より上の光は縮小の最初の位置だとヘッダーの下に隠れる → ぷくの文字ごと見える所へ寄せる（12-17）
      // 開いた直後は縮小の初期位置（setTimeout 0 で上から 130px）の後に寄せる
      const sid = window.setTimeout(() => {
        const el = vp.current;
        const sy = smallXY(smallIdx)[1] * (zoom ? 1 : dock ? 2 / 3 : 0.5);
        if (el && sy < el.scrollTop + 120) el.scrollTo({ top: Math.max(0, sy - 120), behavior: 'smooth' });
      }, 50);
      setFx({ k: 'small', i: smallIdx });
      xmasSfx(SEQ.fxSmall, 0);
      const id = window.setTimeout(() => {
        setFx(null);
        doneDeco.current?.();
      }, 2300);
      return () => {
        window.clearTimeout(sid);
        window.clearTimeout(id);
      };
    }
    if (!decoXY) {
      const id = window.setTimeout(() => doneDeco.current?.(), 4000); // 取り直しが来なければあきらめる
      return () => window.clearTimeout(id);
    }
    focus.current = decoXY;
    setZoom(true);
    setDeco(decoXY);
    // はじめて・色違いは A06 の音（1 つ目の輪・きらめきが灯る 1.8 秒に合わせて 1.1 秒遅らせる）
    if (decorate.first) xmasSfx(SEQ.fxFirst, 1.1);
    else if (decorate.rare) xmasSfx(SEQ.fxRare, 1.1);
    else xmasSfx(decorate.kind === 'gold' ? SEQ.decorateGold : SEQ.decorate, 0);
    const el = vp.current;
    if (el && zoom) window.setTimeout(() => scrollToFocus(el), 0);
    const id = window.setTimeout(() => {
      setDeco(null);
      doneDeco.current?.();
    }, 3600);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decorate, decoXY?.[0], decoXY?.[1], smallIdx]);

  // 1 回だけの動き（飾る演出の後に 1 つずつ）: A04-3 星が灯る → A04-2 箱が開く → A06-3 光の糸がつながる
  const threadN = useMemo(() => decodeThreads(t?.threads ?? '').length, [t?.threads]); // '~' 7 文字と前の 4 文字が混ざる
  useEffect(() => {
    if (fx || deco || decorate || !t || sea || seaBusy.current) return;
    let next: XmasSceneFx | null = null;
    let ms = 0;
    const starKey = String(t.fullAt ?? 1);
    // 初めて開いた端末は今ある糸を見たことにする（全部がいっせいに伸びないように）
    const seenRaw = lsGet(THREADS_SEEN_KEY);
    if (seenRaw == null) lsSet(THREADS_SEEN_KEY, String(threadN));
    const seenThreads = seenRaw == null ? threadN : Number(seenRaw) || 0;
    if (t.star && lsGet(STAR_SEEN_KEY) !== starKey) {
      lsSet(STAR_SEEN_KEY, starKey);
      next = { k: 'star' };
      ms = 6000;
      xmasSfx(SEQ.starLit, 0);
    } else if (state.box?.open && lsGet(BOX_SEEN_KEY) !== '1') {
      lsSet(BOX_SEEN_KEY, '1');
      next = { k: 'box' };
      ms = 4600;
      xmasSfx(SEQ.boxOpen, 0);
    } else if (seaTop > (Number(lsGet(SEA_SEEN_KEY)) || 0) && !seaFailed.current.has(`s${seaTop}`)) {
      // 一番大きい節目だけ（古い節目をまとめて流さない）。始まった時点で記録（点灯式と同じ・途中で閉じてももう流れない）
      // 画像を待っている間に閉じた・読めなかったときは記録しない（次に開いたとき流れる・12-06 Codex）
      const n = seaTop;
      if (reducedMotion()) {
        lsSet(SEA_SEEN_KEY, String(n));
        // 続けて PARTY も判定する（依存が変わらず見送られていた）。保存できない端末で回り続けないよう、書けたときだけ（12-07 Codex）
        if (lsGet(SEA_SEEN_KEY) === String(n)) setSeaRetry((x) => x + 1);
        return void onSeaArrive?.(n); // トーストだけ
      }
      playSea(`s${n}`, Math.max(SEA_SECS[n]!, SEA_END[`s${n}`] ?? 0) * 1000, () => {
        if (reducedMotion()) return false; // 画像を待つ間に止まりを検知した → 見送り（回し直しでトーストだけ・12-07 Codex）
        lsSet(SEA_SEEN_KEY, String(n));
        onSeaArrive?.(n);
        playSeaMusic(SEA_MUSIC[n]!);
        return true;
      }, () => onSeaArrive?.(n)); // 絵が読めなくてもトーストは出す（記録はしない＝次に開いたとき登場）
      return;
    } else if (tickets > (Number(lsGet(PARTY_SEEN_KEY)) || 0) && !seaFailed.current.has(PARTY)) {
      // チケットの節目の PARTY（12-06 先生）: 生き物の登場の後・一番新しい節目だけ 1 回・始まった時点で記録（登場と同じ決まり）
      const n = tickets;
      if (reducedMotion()) {
        lsSet(PARTY_SEEN_KEY, String(n));
        return void onParty?.(n); // トーストだけ
      }
      playSea(PARTY, (seaEnd(PARTY) ?? 16) * 1000, () => {
        if (reducedMotion()) return false; // 同上
        lsSet(PARTY_SEEN_KEY, String(n));
        partyToastLater(n);
        playSeaMusic(PARTY_MUSIC);
        return true;
      }); // 絵が読めなければ出さない（記録しない＝次に開いたとき）
      return;
    } else if (threadN !== seenThreads) {
      lsSet(THREADS_SEEN_KEY, String(threadN));
      if (threadN > seenThreads) {
        next = { k: 'thread', from: seenThreads };
        ms = 2000;
        xmasSfx(SEQ.fxThread, 0);
      }
    }
    if (!next) return;
    setFx(next);
    // 次の取り直しで effect が走り直しても止めない（タイマーは ref・閉じたときだけ消す）
    fxTimer.current = window.setTimeout(() => setFx(null), ms);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fx, deco, decorate, t, state.box?.open, threadN, sea, seaTop, seaRetry, tickets]);

  // ときどき: 届いた生き物から順に 1 種を 40〜90 秒おき（登場・飾る演出・1 回の動き・虫めがねの間は出さない・隠れている間は見送る）
  const [ambTick, setAmbTick] = useState(0);
  const ambI = useRef(0);
  useEffect(() => {
    if (!seaReached.length || zoom || sea || fx || deco || decorate) return;
    const id = window.setTimeout(() => {
      if (document.hidden || seaBusy.current || reducedMotion()) return void setAmbTick((x) => x + 1);
      const ok = seaReached.filter((m) => !seaFailed.current.has(`a${m}`)); // 読めなかった種類はこの画面では飛ばす
      if (!ok.length) return;
      const k = `a${ok[ambI.current++ % ok.length]}`;
      playSea(k, (SEA_END[k] ?? 16) * 1000 + 200, () => !zoomRef.current && !document.hidden);
    }, 40_000 + Math.random() * 50_000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seaReached, zoom, sea, fx, deco, decorate, ambTick, seaRetry]);
  const skipDeco = () => {
    if (!deco) return;
    setDeco(null);
    doneDeco.current?.();
  };

  // 拡大・縮小したら見やすい所へ（ボードと同じ: 拡大は塔の中ほど・縮小は上から 130px）
  useEffect(() => {
    const el = vp.current;
    if (!el) return;
    const id = window.setTimeout(() => {
      if (zoom && focus.current) {
        scrollToFocus(el);
      } else if (zoom) {
        el.scrollLeft = 342;
        el.scrollTop = 300;
      } else {
        el.scrollLeft = 0;
        el.scrollTop = 130;
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [zoom]);
  // 飾る枠を画面の上の方（パネルに隠れない所）に
  function scrollToFocus(el: HTMLDivElement) {
    const f = focus.current;
    if (!f) return;
    el.scrollLeft = Math.max(0, f[0] - el.clientWidth / 2);
    el.scrollTop = Math.max(0, f[1] - el.clientHeight * 0.3);
    focus.current = null;
  }

  // 押した鐘は 1 分だけかすかに光る（本人の画面だけ・時間は出さない＝11-04 先生）・押すたびに 1.6 秒揺れる（A03）
  const [taps, setTaps] = useState<number[]>(() => [0, 0, 0, 0, 0]);
  const glowT = useRef<number[]>([]);
  useEffect(() => () => glowT.current.forEach((t) => window.clearTimeout(t)), []);
  const bell = (i: number) => {
    setTaps((a) => a.map((v, j) => (j === i ? v + 1 : v)));
    setPressed((s) => new Set(s).add(i));
    window.clearTimeout(glowT.current[i]); // 押し直したら最後に押してから 1 分
    glowT.current[i] = window.setTimeout(() => setPressed((s) => {
      const n = new Set(s);
      n.delete(i);
      return n;
    }), 60_000);
    xmasSfx(bellTapSeq(i), 0);
    onBell?.(i);
  };

  const pending = state.plays?.find((p) => p.pending) ?? null;
  const next = (pending?.subject ?? state.next ?? null) as XmasSubject | null;
  const open = ev.phase === 'open';
  // スマホは 1 ドット 3px（0.5 倍）・iPad 横は 1 ドット 4px（2/3 倍・§12-3）・虫めがねで 1 ドット 6px
  const scale = zoom ? 1 : dock ? 2 / 3 : 0.5;
  const vw = dock ? Math.max(0, window.innerWidth - 400) : window.innerWidth;
  // 縮小のときは場面の中央（塔）を画面の中央に
  const left = zoom ? 0 : Math.round(vw / 2 - (1074 * scale) / 2);
  const ticks = useMemo(() => [30, 40, 50, 60, 70, 80, 90], []);

  return (
    <div className={`xm-root${dock ? ' is-dock' : ''}`}>
      <div ref={vp} className={`xm-vp${zoom ? ' is-zoom' : ''}`} role="region" aria-label="塾のツリー（スクロールで動かせる）" onPointerDown={deco ? skipDeco : undefined}>
        <div style={{ position: 'relative', width: zoom ? 1074 : '100%', height: Math.round(1704 * scale) + (dock ? 0 : panelH + 12), overflow: 'hidden' }}>
          <div className={`xm-scene${extFail ? ' is-noext' : ''}${!zoom && left > 0 ? ' is-gap' : ''}`} style={{ left, transform: zoom ? 'none' : `scale(${scale})` }}>
            {!dock && !extFail && <img className="xm-bg-ext xm-pix" src={`${XMAS_ASSET}scene_ext@6x.png`} alt="" draggable={false} onError={() => setExtFail(true)} />}
            <XmasScene
              tree={t?.tree ?? ''}
              smalls={t?.smalls ?? ''}
              threads={t?.threads ?? ''}
              threadsNew={t?.threadsNew}
              full={full}
              star={!!t?.star}
              mine={me?.mine ?? []}
              mineSmalls={me?.mineSmalls}
              mySmalls={me?.smalls ?? 0}
              myColor={me ? me.color : null}
              glow={glowMode != null}
              group={glowMode === 'group' && me ? me.group : null}
              onBell={open && onBell ? bell : undefined}
              pressed={pressed}
              taps={taps}
              peal={peal}
              bellLetters={state.bells?.letters ?? null}
              onBox={onBox}
              boxOpen={!!state.box?.open}
              keyholes={XMAS_SUBJECTS.map((s) => (state.locks?.find((l) => l.subject === s)?.state === 'open' ? '1' : '0')).join('')}
              boxHint={state.box?.hint ?? null}
              doorVisible={!!state.door?.visible}
              doorOpened={!!state.door?.opened}
              onDoor={onDoor}
              fx={fx}
              hideSeq={deco && decorate ? (decorate.seq ?? null) : null}
              under={sea ? <SeaBack kind={sea} /> : null}
            >
              {sea && <SeaFront kind={sea} />}
              {deco && decorate && <XmasDecorate x={deco[0]} y={deco[1]} color={xmasColor(decorate.color ?? me?.color ?? 0)} gold={decorate.kind === 'gold'} first={!!decorate.first} rare={decorate.rare ?? null} />}
            </XmasScene>
          </div>
        </div>
      </div>
      {overlay}

      <div className="xm-head">
        <button type="button" className="xm-iconbtn xm-px2" aria-label="ツリーへ戻る" onClick={onBack}>
          <PxBack />
        </button>
        <h1 className="xm-head-logo">
          {/* 光の筋は LIGHT の中心に（見出しの左端からの固定値だと 55px 右にずれていた・12-04 先生）*/}
          <span className="xm-rays" aria-hidden="true" style={{ left: '50%', top: 'calc(100% - 11px)', width: 140, height: 140, transform: 'translate(-50%, -50%)' }} />
          <XmasLogo size="head" />
        </h1>
        <span className="xm-days xm-dot">
          {open ? (
            evLeftText(ev.endAt, now).replace(/^あと /, 'あと ')
          ) : ev.phase === 'soon' ? (
            `${evMd(ev.startAt)} から`
          ) : (
            '完成'
          )}
        </span>
        <button type="button" className="xm-iconbtn xm-px2" aria-label="遊び方" onClick={() => setRules(true)}>
          <PxHelp />
        </button>
      </div>

      {corner}
      <button type="button" className={`xm-box xm-zoom${corner ? ' is-low' : ''}`} onClick={() => setZoom((z) => !z)} aria-label={zoom ? '元の大きさに戻す' : '拡大する'} aria-pressed={zoom}>
        <PxZoom zoomed={zoom} />
      </button>

      <div ref={panel} className="xm-box xm-panel">
        <div className="xm-row" style={{ alignItems: 'flex-end' }}>
          <span className="xm-arc xm-chrome xm-gold" style={{ fontSize: 22, lineHeight: 1 }}>
            {pct}%
          </span>
          <span className="xm-arc" style={{ fontSize: 8, paddingBottom: 1 }}>
            {fillN}
            <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA' }}>
              {' '}
              / {full}
            </span>
          </span>
          {over > 0 && (
            <span className="xm-arc" style={{ fontSize: 8, color: '#FFD86B', paddingBottom: 1 }}>
              +{over}
            </span>
          )}
          <span className="xm-dot" style={{ marginLeft: 'auto', fontSize: 12, color: '#C4DDEC', paddingBottom: 1 }}>
            {nextTicketText(count, full)}
          </span>
        </div>
        <div className="xm-bar" role="img" aria-label={`完成度 ${pct}%。30% から 10% ごとにチケット抽選が 1 枚ずつ増える`}>
          <span className="xm-bar-fill" style={{ width: `${pct}%` }} />
          {ticks.map((p) => (
            <span key={p} className="xm-tick" style={{ left: `${p}%` }} />
          ))}
          {(cfg?.milestones ?? []).map((m) => (
            <span key={`m${m}`} className="xm-ms" aria-hidden="true" style={{ left: `${(m * 100) / full}%` }} />
          ))}
        </div>
        {me && (
          <div className="xm-row">
            <PxOrnament color={xmasColor(me.color)} size={12} style={{ filter: `drop-shadow(0 0 5px ${xmasColor(me.color)})` }} />
            <span className="xm-dot" style={{ fontSize: 13 }}>
              あなた{' '}
              <span className="xm-arc" style={{ fontSize: 9 }}>
                {me.lights}
              </span>{' '}
              個
            </span>
            <button type="button" className={`xm-btn2 xm-px2${glow ? ' is-on' : ''}`} aria-pressed={glow} onClick={() => setGlowMode((g) => (g === 'mine' ? null : 'mine'))} style={{ marginLeft: 'auto' }}>
              <span className="xm-dot" style={{ fontSize: 12 }}>
                {glow ? '元に戻す' : '自分の分を光らせる'}
              </span>
            </button>
          </div>
        )}
        {message && <p className="xm-msg xm-dot" style={{ margin: 0 }}>{message}</p>}
        <XmasGlowCtx.Provider value={glowCtx}>{extras}</XmasGlowCtx.Provider>
        {state.staff && (
          <div className="xm-row" style={{ flexWrap: 'wrap', gap: 6 }}>
            <span className="xm-dot" style={{ fontSize: 12, color: '#C4DDEC' }}>先生用 節目の登場</span>
            {(cfg?.milestones ?? []).filter((m) => SEA_SECS[m] != null).map((m) => (
              <button key={m} type="button" className="xm-btn2 xm-px2" disabled={!!(sea || fx || deco || decorate || zoom)} onClick={() => staffSea(m)}>
                <span className="xm-dot" style={{ fontSize: 12 }}>{m}</span>
              </button>
            ))}
            <button type="button" className="xm-btn2 xm-px2" disabled={!!(sea || fx || deco || decorate || zoom)} onClick={staffParty}>
              <span className="xm-dot" style={{ fontSize: 12 }}>チケット</span>
            </button>
          </div>
        )}
        {/* 12/24 0:00 を過ぎても、始めて出していない挑戦は 0:30 まで出せる（Proxy の GRACE_MS・12-04 Codex）*/}
        {(open || pending) && (
          <button type="button" className="xm-cta xm-px2" disabled={busy || (!next && !state.staff)} onClick={onPlay}>
            <span className="xm-px2">
              <span className="xm-dot" style={{ fontSize: 17, lineHeight: 1 }}>
                {pending ? '続きを提出する' : 'マーク演習を解く'}
              </span>
              {!next && !state.staff ? (
                <span className="xm-dot" style={{ fontSize: 11 }}>今日の分は終わり</span>
              ) : next && pending ? (
                <span className="xm-dot" style={{ fontSize: 11 }}>{XMAS_SUBJECT_JA[next]}</span>
              ) : null}
            </span>
          </button>
        )}
      </div>

      {rules && <XmasRules state={state} onClose={() => (ev.phase === 'soon' ? onBack() : setRules(false))} />}
    </div>
  );
}

/** iPad 横（≥900px）は右に常設パネル */
function useDock() {
  const q = '(min-width: 900px)';
  const [m, setM] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(q).matches);
  useEffect(() => {
    const mq = window.matchMedia?.(q);
    if (!mq) return;
    const f = () => setM(mq.matches);
    mq.addEventListener?.('change', f);
    return () => mq.removeEventListener?.('change', f);
  }, []);
  return m;
}

/** 遊び方（ボード E05）。説明の文は足さない（11-04 先生）*/
export function XmasRules({ state, onClose }: { state: XmasState; onClose: () => void }) {
  const ev = state.event!;
  const cfg = state.config;
  const full = cfg?.full ?? 400;
  const orn = Math.round((cfg?.orn ?? 0.8) * 100);
  const gold = Math.round((cfg?.gold ?? 0.95) * 100);
  const wd = (ms: number) => '日月火水木金土'[new Date(ms + 9 * 3600_000).getUTCDay()];
  return (
    <div className="xm-page is-sheet" role="dialog" aria-label="遊び方" style={{ zIndex: 10 }}>
      <div className="xm-page-body" style={{ gap: 12 }}>
        <div className="xm-page-head">
          <button type="button" className="xm-iconbtn xm-px2" aria-label="閉じる" onClick={onClose} style={{ background: 'rgba(234,246,255,.14)', boxShadow: 'none' }}>
            <svg viewBox="0 0 7 7" width="14" height="14" shapeRendering="crispEdges" aria-hidden="true">
              <path fill="#EAF6FF" d="M0 0h1v1H0zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM4 4h1v1H4zM5 5h1v1H5zM6 6h1v1H6zM6 0h1v1H6zM5 1h1v1H5zM4 2h1v1H4zM2 4h1v1H2zM1 5h1v1H1zM0 6h1v1H0z" />
            </svg>
          </button>
          <h1 className="xm-dot" style={{ margin: 0, fontSize: 20, fontWeight: 'normal', textShadow: '2px 2px 0 #02101E' }}>
            遊び方
          </h1>
          <span style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }} aria-label="LET THERE BE LIGHT">
            <span className="xm-arc" style={{ fontSize: 6, letterSpacing: '.2em', color: '#FFF3C4' }}>
              LET THERE BE
            </span>
            <span className="xm-arc xm-chrome xm-glow" style={{ fontSize: 14, lineHeight: 1 }}>
              LIGHT
            </span>
          </span>
        </div>
        <Sec>
          <span className="xm-dot" style={{ fontSize: 17, lineHeight: 1.5 }}>
            みんなで海の底に
            <br />
            クリスマスツリーを作ろう
          </span>
          <span className="xm-dot" style={{ fontSize: 13, color: '#C4DDEC' }}>
            {evMd(ev.startAt)}（{wd(ev.startAt)}）〜 {evMd(ev.endAt - 1)}（{wd(ev.endAt - 1)}）
          </span>
        </Sec>
        <Sec n="1" title="マーク演習を解く">
          <ul className="xm-list xm-dot">
            <li>{Math.round((cfg?.limitMs ?? 2_400_000) / 60_000)} 分。1 日 {cfg?.daily ?? 2} 回まで</li>
          </ul>
        </Sec>
        <Sec n="2" title="オーナメントを飾る">
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: 10, background: 'rgba(234,246,255,.06)' }}>
              <PxOrnament color="#577F8B" size={15} style={{ filter: 'drop-shadow(0 0 6px #577F8B)' }} />
              <span className="xm-dot" style={{ fontSize: 13 }}>
                <span className="xm-arc" style={{ fontSize: 10 }}>
                  {orn}
                </span>{' '}
                点以上で 1 個
              </span>
            </span>
            <span style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: 10, background: 'rgba(255,216,107,.1)' }}>
              <PxOrnament color="#FFD86B" size={15} style={{ filter: 'drop-shadow(0 0 6px #FFD86B)' }} />
              <span className="xm-dot" style={{ fontSize: 13 }}>
                <span className="xm-arc" style={{ fontSize: 10, color: '#FFD86B' }}>
                  {gold}
                </span>{' '}
                点以上は金のオーナメント
              </span>
            </span>
          </div>
          <ul className="xm-list xm-dot">
            <li>
              <b>{full} 個</b>でツリーが完成
            </li>
          </ul>
        </Sec>
        <Sec n="3" title="チケット抽選">
          <ul className="xm-list xm-dot">
            <li>30% で 1 枚、10% ごとに +1（最大 8 枚）</li>
            <li>12/25 5:00 に抽選。飾った数が多いほど当たりやすい</li>
            <li>使えるのは {ev.ticketFrom ? evMd(ev.ticketFrom) : '12/26'} だけ</li>
          </ul>
        </Sec>
        <Sec n="!" title="途中で画面を離れると終了" warn />
        <span className="xm-dot" style={{ fontSize: 12, color: '#9FC3DA', textAlign: 'center' }}>
          完成したツリーは 12/25 まで見られます
        </span>
      </div>
    </div>
  );
}

function Sec({ n, title, warn, children }: { n?: string; title?: string; warn?: boolean; children?: ReactNode }) {
  return (
    <div className="xm-box" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {title && (
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span className="xm-arc" style={{ fontSize: 10, color: warn ? '#FF8A8A' : '#FFD86B' }}>
            {n}
          </span>
          <span className="xm-dot" style={{ fontSize: 16 }}>
            {title}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
