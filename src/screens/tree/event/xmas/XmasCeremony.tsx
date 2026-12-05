/**
 * クリスマス — ライブ（A05・12/23 23 時〜24 時）・点灯式とふりかえり（E06・E07・12/24）。
 *   点灯式: 12/24 にはじめて開いたとき 1 回だけ（XmasFlow が state.ceremony で開く・始まった時点で markXmasSeen({ ceremony: true })）。
 *     1 灯り（開催 12/5〜12/23 の 19 日を 1 日 0.35 秒ずつ・DAY n / 19・その日の数＝state.days・自分の分は強く）→ 2 成績推移 → 3 苦手な分野と種類 → 4 シークレットサンタの贈り主 → 5 みんなの数字（state.stats）。
 *     贈り主をまだ見ていない子（state.reveal）には 12/24 中に贈り主の場面だけ（ceremony が false のとき）。見た箱は markXmasSeen({ reveal })
 *     state.days が無い（古い Proxy）ときは飾った順を 19 段に等分して灯し、その日の数は出さない
 *   ふりかえり: 成績推移・苦手（科目のタブ・typesBySubject が無ければ種類は全体）・全体の正答率（自分の解答だけ・GET /tree/xmas/recap）。カードを画像で保存（PlayShot と同じ modern-screenshot）。「伸び」は出さない
 *   ライブ: 12/23 23:00〜24:00 に開いている人の画面で同じ演出（ボード A05 の座標・秒数のまま・約 10 秒）。時刻はサーバー（state.event.now）。
 *     予告（TONIGHT）は 12/23 5:00 から。22:55〜23:00 に E01 を開いている人は入口の行が数え、23:00 ちょうどに始める（問い合わせない）。
 *     始まったら /tree/xmas を 1 回取り直す（22:55〜23:00 に開いていた人も「ライブを見た」に記録されるように）
 * 動きは transform / opacity だけ。アニメーションが動かない端末でも最後の状態（灯った・着いた）が見える
 */
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { XmasRecap, XmasReport, XmasState } from "../../../../lib/treeApi";
import {
  fetchXmasRecap,
  gradeLabel,
  markXmasSeen,
} from "../../../../lib/treeApi";
import { DECO_NAME, DecoTile, useDecoPaths } from "./XmasDeco";
import {
  PxBack,
  PxOrnament,
  XMAS_ASSET,
  XMAS_GOLD,
  XMAS_SUBJECT_JA,
  XmasLogo,
  bubbleXY,
  decodeColors,
  decodeXmasTree,
  slotXY,
  smallXY,
  xmasColor,
} from "./XmasParts";
import { dayStep, lightingStep, pctOf, trendXY } from "./xmasRecapMath";
import { XMAS_SEQ, xmasSfx } from "./xmasSfx";
import * as SEQ from "./xmasSeqData";
import type { XmasEntry, XmasSub, XmasSubProps } from "./xmasTypes";
import "../../../../styles/tree-xmas.css";
import "../../../../styles/tree-xmas-ceremony.css";
import "../../../../styles/tree-xmas-moments.css";

/** 開催日数（12/5〜12/23・state.days が無いとき）*/
const DAYS = 19;
const STEP_MS = 350;
const DAY_MS = 86_400_000;
/** 日本時間の M/D */
const md = (ms: number) => {
  const d = new Date(ms + 9 * 3600_000);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
};
/** 開催期間の札（12/5-12/23）*/
const spanLabel = (st: XmasState) =>
  st.event ? `${md(st.event.startAt)}-${md(st.event.endAt - 1)}` : "";
const SUBJ_COLOR: Record<string, string> = {
  chemistry: "#1A9AD6",
  biology: "#E4566F",
  "chemistry-basic": "#2EA875",
  "biology-basic": "#C08ED8",
  "earth-basic": "#E28B6A",
};
const TYPE_JA: Record<string, string> = {
  tf: "正誤",
  calc: "計算",
  reason: "考察",
};

/** サーバーの時刻（開いたときの state.event.now と端末の時計の差で進める）*/
function useServerNow(state: XmasState, tick = 1000) {
  const off = useRef((state.event?.now ?? Date.now()) - Date.now());
  const [now, setNow] = useState(() => Date.now() + off.current);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now() + off.current), tick);
    return () => window.clearInterval(t);
  }, [tick]);
  return now;
}

/* ── E01 の入口（今夜のライブ・ふりかえり）── */
export const ceremonyEntry: XmasEntry = (p) => <CeremonyEntry {...p} />;

function CeremonyEntry({
  state,
  open,
}: {
  state: XmasState;
  open: (sub: XmasSub) => void;
}) {
  const now = useServerNow(state);
  const live = state.live;
  const fired = useRef(false);
  const before = live ? live.from - now : Infinity;
  // 22:55〜23:00 に開いている人: 23:00 ちょうどにライブへ（1 回だけ）
  useEffect(() => {
    if (!live || fired.current || state.event?.phase !== "open") return;
    if (before <= 0 && now < live.until && before > -5000) {
      fired.current = true;
      open("live");
    }
  }, [before, now, live, open, state.event?.phase]);
  const rows: ReactNode[] = [];
  if (live && state.event?.phase === "open") {
    if (now >= live.from && now < live.until) {
      rows.push(
        <button
          key="live"
          type="button"
          className="xm-btn2 xm-px2 is-on xmc-entry"
          onClick={() => open("live")}
        >
          <LiveChip />
          <span className="xm-dot">サンタが来ている</span>
        </button>,
      );
    } else if (now < live.from && now >= live.from - 18 * 3600_000) {
      // 予告は当日の朝 5:00（23:00 の 18 時間前）から
      const near = before <= 5 * 60_000;
      const s = Math.max(0, Math.ceil(before / 1000));
      rows.push(
        <div key="tonight" className="xm-row xmc-entry-row">
          <span className="xmc-livechip xm-arc">TONIGHT</span>
          <span className="xm-arc" style={{ fontSize: 9, color: "#FF8A98" }}>
            {near
              ? `あと ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
              : "23:00-24:00"}
          </span>
        </div>,
      );
    }
  }
  if (state.me && state.me.tried > 0 && state.event?.phase !== "soon") {
    rows.push(
      <button
        key="recap"
        type="button"
        className="xm-btn2 xm-px2 xmc-entry"
        onClick={() => open("recap")}
      >
        <span className="xm-dot">ふりかえり</span>
        <span className="xm-arc" style={{ fontSize: 8, marginLeft: "auto" }}>
          ▶
        </span>
      </button>,
    );
  }
  return rows.length ? <>{rows}</> : null;
}

/** LIVE の札（点滅する白い点・A05）*/
function LiveChip({ style }: { style?: CSSProperties }) {
  return (
    <span className="xm-px2 xmf-livechip" style={style}>
      <i aria-hidden="true" />
      <span className="xm-arc" style={{ fontSize: 9 }}>
        LIVE
      </span>
    </span>
  );
}

/* ── 場面（点灯式・ライブ共通。灯りは step 以下の日だけ点く）── */
function SceneLayer({
  state,
  step,
  steps,
  children,
}: {
  state: XmasState;
  step: number;
  steps: number;
  children?: ReactNode;
}) {
  const full = state.config?.full ?? 400;
  const lights = decodeXmasTree(state.tree?.tree ?? "", full);
  const mine = new Set(state.me?.mine ?? []);
  const smalls = decodeColors(state.tree?.smalls ?? "");
  const n = lights.length;
  const days = state.days?.length ? state.days : null;
  let bub = 0;
  const vw =
    typeof window === "undefined" ? 390 : Math.min(window.innerWidth, 600);
  const scale = vw / 1074;
  return (
    <div
      className="xmc-scene-wrap"
      style={{ width: vw, height: Math.round(1704 * scale * 0.62) }}
    >
      <div className="xmc-scene" style={{ transform: `scale(${scale})` }}>
        <img
          className="xm-pix"
          src={`${XMAS_ASSET}scene@6x.png`}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1074,
            height: 1704,
          }}
          draggable={false}
        />
        {smalls.map((c, i) => {
          const on = lightingStep(i, smalls.length, steps) <= step;
          const col = xmasColor(c);
          const [x, y] = smallXY(i);
          return (
            <span
              key={`s${i}`}
              className="xm-small"
              style={{
                left: x,
                top: y,
                background: col,
                boxShadow: `0 0 10px 2px ${col}`,
                opacity: on ? 0.85 : 0,
              }}
            />
          );
        })}
        {lights.map((l, i) => {
          const on =
            (days ? dayStep(i, n, days) : lightingStep(i, n, steps)) <= step;
          const me = mine.has(l.seq);
          const c =
            l.kind === "gold"
              ? XMAS_GOLD
              : l.first
                ? "#FFE9A0"
                : xmasColor(l.color);
          const [x, y] = l.slot == null ? bubbleXY(bub++) : slotXY(l.slot);
          const g = me ? 44 : l.kind === "gold" ? 33 : 21;
          return (
            <span
              key={l.seq}
              className={`xmc-light${me ? " is-me" : ""}`}
              style={{ left: x, top: y, opacity: on ? 1 : 0.08 }}
            >
              <span
                className="xmc-halo"
                style={{
                  left: 4 - g / 2,
                  top: 6 - g / 2,
                  width: g,
                  height: g,
                  background: `radial-gradient(circle,${me ? "#FFFFFF" : c} 0,rgba(0,0,0,0) 68%)`,
                }}
              />
              <PxOrnament color={c} size={9} />
            </span>
          );
        })}
        {state.tree?.star && step >= steps - 1 && (
          <img
            className="xm-pix"
            src={`${XMAS_ASSET}topper_star.png`}
            alt="頂上の星"
            style={{
              position: "absolute",
              left: 506,
              top: 408,
              width: 74,
              height: 78,
              filter: "drop-shadow(0 0 14px rgba(255,236,170,.95))",
            }}
          />
        )}
        {children}
      </div>
    </div>
  );
}

/* ── 点灯式（E06）── */
type CStep = "light" | "trend" | "weak" | "giver" | "all";

export function XmasCeremonyScreen({ state, me, onClose }: XmasSubProps) {
  const revealOnly = !state.ceremony;
  const givers = state.reveal ?? [];
  const order: CStep[] = revealOnly
    ? ["giver"]
    : [
        "light",
        "trend",
        "weak",
        ...(givers.length ? (["giver"] as CStep[]) : []),
        "all",
      ];
  const [i, setI] = useState(0);
  const cur = order[i] ?? "all";
  const [step, setStep] = useState(0);
  const recap = useRecap(!revealOnly);
  const markedRef = useRef(false);
  const steps = state.days?.length || DAYS;

  // 「見た」は点灯が始まった時点（途中で閉じてももう流れない・11-04 先生）
  useEffect(() => {
    if (revealOnly || markedRef.current) return;
    markedRef.current = true;
    void markXmasSeen({ ceremony: true }).catch(() => {});
  }, [revealOnly]);
  // 贈り主の場面を出したら、その箱は見た（A06-11 の音も 1 回）
  const revealed = useRef(false);
  useEffect(() => {
    if (cur !== "giver" || revealed.current || !givers.length) return;
    revealed.current = true;
    xmasSfx(SEQ.fxReveal, 0);
    void markXmasSeen({ reveal: givers.map((g) => g.id) }).catch(() => {});
  }, [cur, givers]);
  // 1 日 0.35 秒ずつ灯る（setInterval で日を進める＝CSS のアニメが止まる端末でも灯る）
  useEffect(() => {
    if (cur !== "light") return;
    xmasSfx(XMAS_SEQ.lighting);
    const t = window.setInterval(
      () => setStep((s) => (s >= steps - 1 ? s : s + 1)),
      STEP_MS,
    );
    return () => window.clearInterval(t);
  }, [cur, steps]);
  const lit = step >= steps - 1;
  const next = () => (i + 1 < order.length ? setI(i + 1) : onClose());
  const dayCount = state.days?.[step];
  const start = state.event?.startAt;

  return (
    <div className="xm-root xmc-root">
      {cur === "light" ? (
        <div className="xmc-light-page">
          <div className="xmc-top">
            <span
              className="xmc-chip xm-arc xm-px2"
              style={{ marginLeft: "auto" }}
            >
              LIGHTING · 12/24
            </span>
          </div>
          <div className="xmf-day" aria-live="polite">
            <span
              className="xm-arc"
              style={{ fontSize: 8, color: "#9FC3DA", letterSpacing: ".1em" }}
            >
              DAY {step + 1} / {steps}
            </span>
            {start != null && (
              <span
                className="xm-arc"
                style={{
                  fontSize: 20,
                  color: "#FFF3C4",
                  textShadow: "2px 2px 0 #02101E",
                }}
              >
                {md(start + step * DAY_MS)}
              </span>
            )}
            <div className="xmf-daybar" aria-hidden="true">
              <span
                style={{ width: `${Math.round(((step + 1) / steps) * 100)}%` }}
              />
            </div>
            {dayCount != null && (
              <span
                className="xm-dot"
                style={{
                  fontSize: 13,
                  color: "#DCEBF6",
                  textShadow: "1px 1px 0 #02101E",
                }}
              >
                <span
                  className="xm-arc"
                  style={{ fontSize: 10, color: "#FFD86B" }}
                >
                  {dayCount}
                </span>{" "}
                個
              </span>
            )}
          </div>
          <SceneLayer state={state} step={step} steps={steps} />
          <div
            className="xmc-foot"
            style={{ flexDirection: "column", alignItems: "stretch" }}
          >
            {lit && <XmasLogo size="head" style={{ alignSelf: "center" }} />}
            <span style={{ display: "flex", gap: 8 }}>
              {!lit && (
                <button
                  type="button"
                  className="xm-btn2 xm-px2"
                  style={{ flex: 1, height: 52 }}
                  onClick={() => setStep(steps - 1)}
                >
                  <span className="xm-dot" style={{ fontSize: 14 }}>
                    とばす
                  </span>
                </button>
              )}
              <button
                type="button"
                className="xm-btn2 xm-px2 is-on"
                style={{ flex: 1.4, height: 52 }}
                onClick={next}
              >
                <span className="xm-dot" style={{ fontSize: 15 }}>
                  つぎへ ▶
                </span>
              </button>
            </span>
          </div>
        </div>
      ) : (
        <div className="xm-page">
          <div className="xm-page-body">
            {cur === "trend" && <TrendCard recap={recap} state={state} />}
            {cur === "weak" && <WeakCard recap={recap} />}
            {cur === "giver" && (
              <GiverCard givers={givers} state={state} nickname={me.nickname} />
            )}
            {cur === "all" && <AllCard state={state} />}
            <button type="button" className="xm-cta xm-px2" onClick={next}>
              <span className="xm-px2">
                <span className="xm-dot" style={{ fontSize: 16 }}>
                  {i + 1 < order.length ? "つぎへ ▶" : "ツリーを見る"}
                </span>
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function useRecap(on = true) {
  const [r, setR] = useState<XmasRecap | null | "error">(null);
  useEffect(() => {
    if (!on) return;
    let alive = true;
    fetchXmasRecap()
      .then((x) => alive && setR(x.recap))
      .catch(() => alive && setR("error"));
    return () => {
      alive = false;
    };
  }, [on]);
  return r;
}

function Head({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="xmc-head">
      <span className="xm-arc xmf-tag">{tag}</span>
      <h2 className="xm-dot xmf-title">{title}</h2>
    </div>
  );
}

function Loading({ r }: { r: XmasRecap | null | "error" }) {
  return (
    <p className="xm-note xm-dot">
      {r === "error"
        ? "ふりかえりを読み込めませんでした。"
        : r === null
          ? "読み込み中…"
          : "まだマーク演習の記録がありません。"}
    </p>
  );
}

const ARC = "'Press Start 2P',monospace";
const DOT = "'DotGothic16','Hiragino Sans',sans-serif";

/* 2 成績推移（1 回ずつ・日付の位置・科目ごとの線と凡例・0/50/100% と日付の目盛り・80% / 95% の点線・点を押すと吹き出し・線の端に %）。座標はボード E06 の 334×230 */
function TrendCard({
  recap,
  state,
}: {
  recap: XmasRecap | null | "error";
  state: XmasState;
}) {
  const ev = state.event!;
  const [sel, setSel] = useState<string | null>(null);
  const r = recap && recap !== "error" ? recap : null;
  const plays = r?.plays ?? [];
  const subjects = [...new Set(plays.map((p) => p.subject))];
  const Y = (pct: number) => 10 + (100 - pct) * 1.9;
  const XY = (at: number, rate: number) => {
    const [x, y] = trendXY(at, rate, ev.startAt, ev.endAt, 300, 190);
    return [30 + x, 10 + y] as const;
  };
  const nd = Math.max(1, Math.round((ev.endAt - ev.startAt) / DAY_MS));
  const ticks = [
    ...new Set([
      0,
      Math.round(((nd - 1) * 5) / 16),
      Math.round(((nd - 1) * 10) / 16),
      nd - 1,
    ]),
  ];
  const series = subjects.map((s) => ({
    s,
    c: SUBJ_COLOR[s] ?? "#EAF6FF",
    name: XMAS_SUBJECT_JA[s] ?? s,
    pts: plays
      .filter((p) => p.subject === s)
      .map((p, k) => {
        // 得点（100 点満点・古い組は正答率×100）
        const pct = p.max ? pctOf(p.score ?? 0, p.max) : pctOf(p.correct, p.total);
        const [x, y] = XY(p.at, pct / 100);
        return {
          key: `${s}|${k}`,
          x,
          y,
          pct,
          k,
          at: p.at,
          white: p.judge === "orn" || p.judge === "gold",
        };
      }),
  }));
  const tip = series
    .flatMap((v) => v.pts.map((p) => ({ ...p, name: v.name })))
    .find((p) => p.key === sel);
  const gold = r ? Math.round(r.lines.gold * 100) : 95;
  const orn = r ? Math.round(r.lines.orn * 100) : 80;
  return (
    <div className="xm-box xmc-card">
      <Head tag={`YOUR LIGHT · ${spanLabel(state)}`} title="あなたの成績推移" />
      {!r || !plays.length ? (
        <Loading r={recap} />
      ) : (
        <>
          <div style={{ display: "flex", gap: 16 }}>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                className="xm-dot"
                style={{ fontSize: 11, color: "#9FC3DA" }}
              >
                全体の正答率
              </span>
              <span
                className="xm-arc xm-chrome xm-gold"
                style={{ fontSize: 24 }}
              >
                {pctOf(r.overall.correct, r.overall.total)}%
              </span>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                className="xm-dot"
                style={{ fontSize: 11, color: "#9FC3DA" }}
              >
                挑戦
              </span>
              <span>
                <span className="xm-arc" style={{ fontSize: 14 }}>
                  {plays.length}
                </span>
                <span className="xm-dot" style={{ fontSize: 12 }}>
                  {" "}
                  回
                </span>
              </span>
            </span>
          </div>
          <div
            style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
            aria-label="凡例"
          >
            {series.map((v) => (
              <span
                key={v.s}
                style={{ display: "flex", alignItems: "center", gap: 6 }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: 14, height: 2, background: v.c }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: v.c,
                    marginLeft: -10,
                  }}
                />
                <span
                  className="xm-dot"
                  style={{ fontSize: 12, color: "#DCEBF6" }}
                >
                  {v.name}
                </span>
              </span>
            ))}
          </div>
          <div className="xmf-chart">
            <svg
              viewBox="0 0 334 230"
              role="img"
              aria-label={`得点の推移。${series.map((v) => `${v.name} ${v.pts[0]!.pct} 点から ${v.pts[v.pts.length - 1]!.pct} 点`).join("、")}`}
            >
              {[0, 50, 100].map((p) => (
                <g key={p}>
                  <line
                    x1={30}
                    x2={330}
                    y1={Y(p)}
                    y2={Y(p)}
                    stroke="rgba(234,246,255,.1)"
                  />
                  <text
                    x={0}
                    y={Y(p) + 3}
                    fontSize={7}
                    fill="#6F93AB"
                    fontFamily={ARC}
                  >
                    {p}
                  </text>
                </g>
              ))}
              <line
                x1={30}
                x2={330}
                y1={Y(gold)}
                y2={Y(gold)}
                stroke="rgba(255,216,107,.8)"
                strokeDasharray="3 3"
              />
              <line
                x1={30}
                x2={330}
                y1={Y(orn)}
                y2={Y(orn)}
                stroke="rgba(159,230,242,.7)"
                strokeDasharray="3 3"
              />
              <text
                x={34}
                y={Y(gold) - 5}
                fontSize={10}
                fill="#FFE9A0"
                fontFamily={DOT}
              >
                {gold} 点 金
              </text>
              <text
                x={34}
                y={Y(orn) + 12}
                fontSize={10}
                fill="#CFF4FA"
                fontFamily={DOT}
              >
                {orn} 点 オーナメント
              </text>
              {ticks.map((d) => (
                <text
                  key={d}
                  x={XY(ev.startAt + d * DAY_MS, 0)[0]}
                  y={220}
                  fontSize={6}
                  fill="#6F93AB"
                  fontFamily={ARC}
                  textAnchor="middle"
                >
                  {md(ev.startAt + d * DAY_MS)}
                </text>
              ))}
              {series.map(
                (v) =>
                  v.pts.length > 1 && (
                    <polyline
                      key={v.s}
                      points={v.pts.map((p) => `${p.x},${p.y}`).join(" ")}
                      fill="none"
                      stroke={v.c}
                      strokeWidth={2}
                    />
                  ),
              )}
              {series.map((v) =>
                v.pts.map((p) => (
                  <g
                    key={p.key}
                    className="xmf-pt"
                    role="button"
                    tabIndex={0}
                    aria-label={`${v.name} ${md(p.at)} ${p.pct} 点`}
                    aria-pressed={sel === p.key}
                    onClick={() => setSel((x) => (x === p.key ? null : p.key))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSel((x) => (x === p.key ? null : p.key));
                      }
                    }}
                  >
                    <circle cx={p.x} cy={p.y} r={22} fill="transparent" />
                    <circle cx={p.x} cy={p.y} r={6.5} fill="#071630" />
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={3.5}
                      fill={p.white ? "#FFFFFF" : "#071630"}
                      stroke={v.c}
                      strokeWidth={2}
                    />
                  </g>
                )),
              )}
              {series.map((v, k) => {
                const last = v.pts[v.pts.length - 1]!;
                return (
                  <text
                    key={v.s}
                    x={Math.max(0, last.x - 34)}
                    y={last.y + (k === 0 ? -24 : 10) + 10}
                    fontSize={11}
                    fill="#EAF6FF"
                    fontFamily={DOT}
                  >
                    {v.name} {last.pct}
                  </text>
                );
              })}
            </svg>
            {tip && (
              <span
                className="xm-px2 xm-dot xmf-tip"
                style={{
                  left: `${(Math.min(170, Math.max(0, tip.x - 80)) / 334) * 100}%`,
                  top: `${((tip.y - 38) / 230) * 100}%`,
                }}
              >
                {tip.name} · {md(tip.at)} · {tip.k + 1} 回目 · {tip.pct} 点
              </span>
            )}
          </div>
          <span
            className="xm-dot"
            style={{ fontSize: 11, lineHeight: 1.6, color: "#9FC3DA" }}
          >
            中の白い点 = オーナメントを飾れた回。点を押すと日付と得点
          </span>
        </>
      )}
    </div>
  );
}

/* 3 苦手な分野と種類（科目のタブ・科目ごとに分野 5 つ・種類 3 つ。typesBySubject が無い古い Proxy は種類を全体で）*/
const TYPE_KEYS = ["tf", "calc", "reason"];
function WeakCard({ recap }: { recap: XmasRecap | null | "error" }) {
  const [tab, setTab] = useState(0);
  const r = recap && recap !== "error" ? recap : null;
  const subs = r
    ? [
        ...new Set([
          ...r.weak.map((w) => w.subject as string),
          ...Object.keys(r.typesBySubject ?? {}),
        ]),
      ]
    : [];
  const s = subs[Math.min(tab, subs.length - 1)] ?? "";
  const sc = SUBJ_COLOR[s] ?? "#55BDCE";
  const fields = r ? r.weak.filter((w) => w.subject === s).slice(0, 5) : [];
  const worst = fields[0] ?? null;
  const typeSrc = (r?.typesBySubject ? r.typesBySubject[s] : r?.types) ?? {};
  const types = TYPE_KEYS.filter((k) => typeSrc[k]).map(
    (k) => [k, typeSrc[k]!] as const,
  );
  const orn = r ? Math.round(r.lines.orn * 100) : 80;
  return (
    <div className="xm-box xmc-card">
      <Head tag="NEXT LIGHT" title="苦手な分野と種類" />
      {!r || (!fields.length && !types.length) ? (
        <Loading r={recap} />
      ) : (
        <>
          {subs.length > 1 && (
            <div
              role="tablist"
              style={{ display: "flex", gap: 6, flexWrap: "wrap" }}
            >
              {subs.map((x, k) => (
                <button
                  key={x}
                  type="button"
                  role="tab"
                  aria-selected={x === s}
                  className="xm-px2 xm-dot xmf-tab"
                  style={{
                    background:
                      x === s
                        ? (SUBJ_COLOR[x] ?? "#55BDCE")
                        : "rgba(234,246,255,.08)",
                    color: x === s ? "#FFFFFF" : "#C4DDEC",
                  }}
                  onClick={() => setTab(k)}
                >
                  {XMAS_SUBJECT_JA[x] ?? x}
                </button>
              ))}
            </div>
          )}
          {/* key: タブを替えたら棒がもう一度伸びる */}
          <div
            key={s}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            {worst && (
              <div className="xm-px2" style={{ padding: 2, background: sc }}>
                <div
                  className="xm-px2"
                  style={{
                    padding: "10px 12px",
                    background: "#0B1D3A",
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                  }}
                >
                  <span
                    className="xm-dot"
                    style={{ fontSize: 11, color: "#9FC3DA" }}
                  >
                    いちばん苦手
                  </span>
                  <span className="xm-dot" style={{ fontSize: 15 }}>
                    {worst.name}{" "}
                    <span className="xm-arc" style={{ fontSize: 11 }}>
                      {pctOf(worst.correct, worst.total)}%
                    </span>
                  </span>
                  <span
                    className="xm-dot"
                    style={{ fontSize: 11, color: "#9FC3DA" }}
                  >
                    {worst.total} 問中 {worst.correct} 問正解 · ROUTE
                    で復習できる
                  </span>
                </div>
              </div>
            )}
            {fields.length > 0 && (
              <>
                <span
                  className="xm-dot"
                  style={{ fontSize: 12, color: "#9FC3DA" }}
                >
                  分野（正答率の低い順）
                </span>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 9 }}
                >
                  {fields.map((f, k) => {
                    const p = pctOf(f.correct, f.total);
                    return (
                      <div
                        key={`${f.subject}|${f.field}`}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 4,
                        }}
                      >
                        <span
                          style={{
                            display: "flex",
                            alignItems: "baseline",
                            gap: 8,
                          }}
                        >
                          <span
                            className="xm-dot"
                            style={{ fontSize: 12, color: "#DCEBF6" }}
                          >
                            {f.name}
                          </span>
                          <span
                            className="xm-dot"
                            style={{ fontSize: 10, color: "#6F93AB" }}
                          >
                            {f.total} 問
                          </span>
                          <span
                            className="xm-arc"
                            style={{
                              marginLeft: "auto",
                              fontSize: 9,
                              color: "#EAF6FF",
                            }}
                          >
                            {p}%
                          </span>
                        </span>
                        <div className="xmf-bar" aria-label={`${f.name} ${p}%`}>
                          <span
                            style={{
                              width: `${p}%`,
                              background: sc,
                              animationDelay: `${(k * 0.08).toFixed(2)}s`,
                            }}
                          />
                          <i aria-hidden="true" style={{ left: `${orn}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
            {types.length > 0 && (
              <>
                <span
                  className="xm-dot"
                  style={{ fontSize: 12, color: "#9FC3DA", marginTop: 4 }}
                >
                  種類
                </span>
                <div className="xmf-kinds">
                  {types.map(([k, v]) => {
                    const p = pctOf(v.correct, v.total);
                    return (
                      <div key={k} className="xm-px2">
                        <span className="xm-dot" style={{ fontSize: 12 }}>
                          {TYPE_JA[k]}
                        </span>
                        <span
                          className="xm-arc"
                          style={{ fontSize: 12, color: "#EAF6FF" }}
                        >
                          {p}%
                        </span>
                        <span className="xmf-kbar" aria-hidden="true">
                          <span
                            style={{
                              width: `${p}%`,
                              background: sc,
                              animationDelay: ".4s",
                            }}
                          />
                        </span>
                        <span
                          className="xm-dot"
                          style={{ fontSize: 10, color: "#6F93AB" }}
                        >
                          {v.total} 問
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* 4 シークレットサンタの贈り主（E09-5・A06-11: ??? が 1.3 秒震えて名前が押される・中身の飾り・あなたが贈った相手）*/
function GiverCard({
  givers,
  state,
  nickname,
}: {
  givers: NonNullable<XmasState["reveal"]>;
  state: XmasState;
  nickname: string;
}) {
  const recv = state.received ?? [];
  const paths = useDecoPaths(true);
  const to = state.gift?.to;
  return (
    <>
      {givers.map((g) => {
        const item = recv.find((x) => x.id === g.id)?.item ?? null;
        return (
          <div
            key={g.id}
            className="xm-box xmc-card"
            style={{
              alignItems: "center",
              textAlign: "center",
              gap: 12,
              padding: "22px 18px",
            }}
          >
            <span
              className="xm-arc xm-chrome xmf-red"
              style={{ fontSize: 12, lineHeight: 1.6 }}
            >
              YOUR SECRET SANTA
            </span>
            {item && (
              <span
                style={{
                  width: 88,
                  height: 88,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <DecoTile item={item} tile={44} paths={paths}>
                  <span
                    className="xm-px2 xm-dot xmf-tile"
                    style={{ width: 44, height: 44, fontSize: 22 }}
                  >
                    {[...(nickname || "？")][0]}
                  </span>
                </DecoTile>
              </span>
            )}
            <span className="xm-dot" style={{ fontSize: 13, color: "#9FC3DA" }}>
              {item ? `${DECO_NAME[item] ?? item}を` : ""}贈ってくれたのは
            </span>
            <span className="xmf-reveal-name">
              <span
                className="xm-arc xmf-q"
                aria-hidden="true"
                style={{ top: 4, fontSize: 20, color: "#FF8A98" }}
              >
                ???
              </span>
              <span
                className="xm-dot xmf-stamp"
                style={{
                  top: 0,
                  fontSize: 24,
                  color: "#FFF3C4",
                  textShadow: "2px 2px 0 #02101E",
                  animationDelay: "1.3s",
                }}
              >
                {g.from
                  ? `${gradeLabel(g.from.grade)} ${g.from.nickname}`
                  : "だれか"}
              </span>
              {Array.from({ length: 8 }, (_, k) => (
                <span
                  key={k}
                  aria-hidden="true"
                  style={{
                    left: "calc(50% - 2px)",
                    right: "auto",
                    top: 18,
                    width: 4,
                    height: 4,
                    transform: `rotate(${k * 45}deg)`,
                  }}
                >
                  <span
                    className="xmf-burst"
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      width: 4,
                      height: 4,
                      background: "#FFF5C8",
                      boxShadow: "0 0 6px #FFD86B",
                      animationDelay: "1.35s",
                    }}
                  />
                </span>
              ))}
            </span>
          </div>
        );
      })}
      {to && (
        <div className="xm-box xmc-card" style={{ gap: 8 }}>
          <span className="xm-dot" style={{ fontSize: 12, color: "#9FC3DA" }}>
            あなたが贈った相手
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <svg
              viewBox="0 0 10 10"
              width="24"
              height="24"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <path fill="#FFD86B" d="M4 0h2v10H4zM0 4h10v1H0z" />
              <path
                fill="#FF3B53"
                d="M0 2h4v2H0zM6 2h4v2H6zM0 5h4v5H0zM6 5h4v5H6z"
              />
            </svg>
            <span className="xm-dot" style={{ fontSize: 18 }}>
              {gradeLabel(to.grade)} {to.nickname}
            </span>
          </span>
          <span className="xm-dot" style={{ fontSize: 11, color: "#9FC3DA" }}>
            中身は相手だけが知っている
          </span>
        </div>
      )}
    </>
  );
}

/* 5 みんなで灯した海（state.stats が無い古い Proxy はその行を出さない）*/
function AllCard({ state }: { state: XmasState }) {
  const t = state.tree;
  const st = state.stats;
  const smalls = Math.floor((t?.smalls ?? "").length / 2);
  const row = (k: string, v: ReactNode) => (
    <div className="xmf-row">
      <span className="xm-dot xmf-k">{k}</span>
      <span className="xmf-v">{v}</span>
    </div>
  );
  const A = (v: ReactNode, color?: string, size = 12) => (
    <span className="xm-arc" style={{ fontSize: size, color }}>
      {v}
    </span>
  );
  const D = (v: string) => (
    <span className="xm-dot" style={{ fontSize: 12 }}>
      {v}
    </span>
  );
  return (
    <div className="xm-box xmc-card">
      <Head tag={`ALL OF US · ${spanLabel(state)}`} title="みんなで灯した海" />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {st &&
          row(
            "解いた問題",
            <>
              <span
                className="xm-arc xm-chrome xm-gold"
                style={{ fontSize: 18 }}
              >
                {st.questions.toLocaleString("en-US")}
              </span>
              {D(" 問")}
            </>,
          )}
        {st &&
          row(
            "マーク演習",
            <>
              {A(st.plays)}
              {D(" 回 · 合計 ")}
              {A(Math.round(st.minutes / 60))}
              {D(" 時間")}
            </>,
          )}
        {row(
          "オーナメント",
          <>
            {A(t?.count ?? 0, "#FFD86B")}
            {D(
              ` 個（金 ${t?.golds ?? 0}${st ? ` · 色違い ${st.rares}` : ""}）`,
            )}
          </>,
        )}
        {row(
          "小さな光",
          <>
            {A(smalls, "#AA99B9")}
            {D(" 個")}
          </>,
        )}
        {st?.rateFirst != null &&
          st.rateLast != null &&
          row(
            "塾全体の正答率",
            <>
              {state.event && A(`${md(state.event.startAt)} `)}
              {A(`${st.rateFirst}%`, "#9FC3DA", 10)}
              {D(" → ")}
              {A(`${st.rateLast}%`, "#FFF3C4")}
            </>,
          )}
        {st &&
          row(
            "プレゼント",
            <>
              {A(st.gifts, "#FF8A98")}
              {D(" 箱が届いた")}
            </>,
          )}
        {row(
          "鐘 · 箱 · 扉",
          <span className="xm-dot" style={{ fontSize: 12, color: "#FFF0B0" }}>
            {`${state.bells?.rung ? "鳴った" : "—"} · ${state.box?.open ? "開いた" : "—"} · ${state.door?.firstOpened ? "開いた" : "—"}`}
          </span>,
        )}
        {row(
          "チケット抽選",
          <>
            {A((t?.tickets ?? 0) + (state.boss?.cleared ? 1 : 0), "#FF8A98")}
            {D(" 枚 · 12/25 5:00")}
          </>,
        )}
      </div>
    </div>
  );
}

/* 5 日ごとの AI レポート（先生が確認して送った分・新しい順。区切りのタブ）*/
function ReportCard({ reports }: { reports: XmasReport[] }) {
  // LINE の通知（?xr=<区切り>）から来たらその回を開く
  const [tab, setTab] = useState(() => {
    const xr = Number(new URLSearchParams(window.location.search).get("xr"));
    return Math.max(0, reports.findIndex((r) => r.period === xr));
  });
  const cur = reports[Math.min(tab, reports.length - 1)];
  const r = cur.report;
  const sub = { fontSize: 12, color: "#9FC3DA" } as const;
  const text = { fontSize: 14, lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap" } as const;
  const section = (title: string, body: ReactNode) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span className="xm-dot" style={sub}>
        {title}
      </span>
      {body}
    </div>
  );
  const items = (list: { head: string; note: string }[]) => (
    <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
      {list.map((x, k) => (
        <li key={k} className="xm-dot" style={text}>
          {x.head && <span style={{ color: "#FFD86B" }}>{x.head}　</span>}
          {x.note}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="xm-box xmc-card">
      <Head tag="AI REPORT" title="5 日ごとのレポート" />
      {reports.length > 1 && (
        <div role="tablist" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {reports.map((x, k) => (
            <button
              key={x.period}
              type="button"
              role="tab"
              aria-selected={k === tab}
              className="xm-px2 xm-dot xmf-tab"
              style={{
                background: k === tab ? "#55BDCE" : "rgba(234,246,255,.08)",
                color: k === tab ? "#FFFFFF" : "#C4DDEC",
              }}
              onClick={() => setTab(k)}
            >
              {x.label}
            </button>
          ))}
        </div>
      )}
      <div key={cur.period} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <span className="xm-dot" style={sub}>
          {cur.label} の演習から · AI が分析し、先生が確認しました
        </span>
        <p className="xm-dot" style={text}>
          {r.summary}
        </p>
        {r.weak.length > 0 && section("苦手な分野", items(r.weak.map((x) => ({ head: x.name, note: x.note }))))}
        {r.style.length > 0 && section("問題の種類・時間の使い方", items(r.style.map((x) => ({ head: x.label, note: x.note }))))}
        {r.habits.length > 0 && section("間違えやすいところ", items(r.habits.map((note) => ({ head: "", note }))))}
        {r.next.length > 0 && section("次にやること", items(r.next.map((note) => ({ head: "", note }))))}
        {r.advice && section("アドバイス", <p className="xm-dot" style={text}>{r.advice}</p>)}
      </div>
    </div>
  );
}

/* ── ふりかえり（E07・12/25 までいつでも）── */
export function XmasRecapScreen({ state, onClose }: XmasSubProps) {
  const recap = useRecap();
  const card = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const save = async () => {
    const el = card.current;
    if (!el || saving) return;
    setSaving(true);
    setErr(null);
    try {
      const { domToCanvas } = await import("modern-screenshot");
      const canvas = await domToCanvas(el, {
        scale: Math.min(2, window.devicePixelRatio || 1),
        backgroundColor: "#040B1A",
      });
      const blob = await new Promise<Blob | null>((ok) =>
        canvas.toBlob(ok, "image/png"),
      );
      if (!blob) throw new Error("blob");
      const file = new File([blob], `let-there-be-light-${Date.now()}.png`, {
        type: "image/png",
      });
      let shared = false;
      try {
        if (
          typeof navigator.share === "function" &&
          navigator.canShare?.({ files: [file] })
        ) {
          await navigator.share({ files: [file] });
          shared = true;
        }
      } catch {
        shared = true; // キャンセル
      }
      if (!shared) {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      }
    } catch {
      setErr("画像を作れませんでした。もう一度お試しください。");
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="xm-root">
      <div className="xm-page">
        <div className="xm-page-body">
          <div className="xm-page-head">
            <button
              type="button"
              className="xm-iconbtn xm-px2"
              aria-label="ツリーへ戻る"
              onClick={onClose}
            >
              <PxBack />
            </button>
            <h1
              className="xm-dot"
              style={{ margin: 0, fontSize: 20, fontWeight: "normal" }}
            >
              ふりかえり
            </h1>
          </div>
          {recap && recap !== "error" && !!recap.reports?.length && (
            <ReportCard reports={recap.reports} />
          )}
          <div ref={card} className="xmc-shot">
            <XmasLogo size="head" style={{ marginBottom: 4 }} />
            <TrendCard recap={recap} state={state} />
            <WeakCard recap={recap} />
          </div>
          {err && (
            <p className="xm-msg xm-dot" style={{ margin: 0 }}>
              {err}
            </p>
          )}
          <button
            type="button"
            className="xm-btn2 xm-px2"
            disabled={saving || !recap || recap === "error"}
            onClick={() => void save()}
            style={{ height: 48 }}
          >
            <span className="xm-dot">
              {saving ? "画像を作っています…" : "画像で保存"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── ライブ（A05）── */
/** 泡の尾 12 粒（ボード A05 の renderVals のまま）*/
const keyRand = (i: number) => {
  const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return v - Math.floor(v);
};
const TRAIL = Array.from({ length: 12 }, (_, i) => ({
  left: 330 - i * 18 + Math.floor(keyRand(i) * 10),
  top: -20 + i * 18 + Math.floor(keyRand(i + 30) * 10),
  size: i % 3 ? 5 : 8,
  delay: `${(i * 0.32).toFixed(2)}s`,
}));

export function XmasLiveScreen({ state, reload, onClose }: XmasSubProps) {
  const now = useServerNow(state, 250);
  const from = state.live?.from ?? 0;
  const until = state.live?.until ?? 0;
  const [t0, setT0] = useState<number | null>(null);
  // 23:00 より前に開いた（入口の数え）ときは 23:00 ちょうどに始める・後なら開いたときに始める。
  // 始まったら 1 回だけ取り直す（22:55〜23:00 に開いた人は、この読み込みで「ライブを見た」になる）
  useEffect(() => {
    if (t0 != null || now < from) return;
    setT0(Date.now());
    xmasSfx(XMAS_SEQ.live);
    void reload();
  }, [now, from, t0, reload]);
  const sec = t0 == null ? -1 : (Date.now() - t0) / 1000;
  const words = sec >= 5.4;
  const over = until > 0 && now >= until;
  return (
    <div className="xm-root xmc-root">
      <div className="xmc-light-page">
        <div className="xmc-top">
          <XmasLogo size="head" />
          <LiveChip style={{ marginLeft: "auto" }} />
        </div>
        <SceneLayer state={state} step={DAYS} steps={DAYS}>
          {/* ボードの電話（390×844・場面を 0.5 倍・-74/-130 ずらし）の座標のまま、場面の上に 2 倍で重ねる */}
          {t0 != null && (
            <div className="xmf-live" aria-hidden="true">
              <span className="xmf-pillar" />
              <span className="xmf-wave" />
              <span className="xmf-wave2" />
              {TRAIL.map((t, i) => (
                <span
                  key={i}
                  className="xmf-tr"
                  style={{
                    left: t.left,
                    top: t.top,
                    width: t.size,
                    height: t.size,
                    animationDelay: t.delay,
                  }}
                />
              ))}
              <SleighArt />
            </div>
          )}
        </SceneLayer>
        <div
          className="xmc-foot"
          style={{ flexDirection: "column", alignItems: "stretch", gap: 12 }}
        >
          {(words || over) && (
            <p className="xm-arc xm-chrome xm-glow xmc-merry">
              MERRY CHRISTMAS
              <br />
              TO ALL
            </p>
          )}
          <button
            type="button"
            className="xm-btn2 xm-px2"
            onClick={onClose}
            style={{ height: 48 }}
          >
            <span className="xm-dot">ツリーへ</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/** イルカ 2 頭のそりに乗ったサンタ（ボード A05 の .fly のまま・サンタは character.png・そりとイルカはドットの SVG）。基底の位置＝着いた後 */
const SLED_RED =
  "M33 3h4v1H33zM32 4h6v1H32zM2 5h31v1H2zM37 5h2v1H37zM2 6h31v1H2zM37 6h2v1H37zM37 7h2v1H37zM2 8h30v1H2zM37 8h2v1H37zM4 9h28v1H4zM33 9h5v1H33zM6 10h26v1H6zM33 10h4v1H33zM8 11h24v1H8z";
const SLED_GOLD =
  "M2 4h30v1H2zM39 11h1v1H39zM7 12h1v1H7zM18 12h1v1H18zM28 12h1v1H28zM39 12h1v1H39zM7 13h1v1H7zM18 13h1v1H18zM28 13h1v1H28zM38 13h1v1H38zM7 14h1v1H7zM18 14h1v1H18zM28 14h1v1H28zM37 14h1v1H37zM0 15h37v1H0z";
const SLED_INK =
  "M33 2h4v1H33zM2 3h31v1H2zM37 3h1v1H37zM1 4h1v1H1zM38 4h1v1H38zM1 5h1v1H1zM33 5h4v1H33zM39 5h1v1H39zM1 6h1v1H1zM33 6h1v1H33zM36 6h1v1H36zM39 6h1v1H39zM1 7h1v1H1zM32 7h1v1H32zM36 7h1v1H36zM39 7h1v1H39zM1 8h1v1H1zM32 8h5v1H32zM39 8h1v1H39zM2 9h2v1H2zM32 9h1v1H32zM38 9h1v1H38zM4 10h2v1H4zM32 10h1v1H32zM37 10h1v1H37zM39 10h1v1H39zM6 11h2v1H6zM32 11h5v1H32zM38 11h1v1H38zM40 11h1v1H40zM6 12h1v1H6zM8 12h10v1H8zM19 12h9v1H19zM29 12h3v1H29zM38 12h1v1H38zM40 12h1v1H40zM6 13h1v1H6zM8 13h1v1H8zM17 13h1v1H17zM19 13h1v1H19zM27 13h1v1H27zM29 13h1v1H29zM37 13h1v1H37zM39 13h1v1H39zM0 14h7v1H0zM8 14h10v1H8zM19 14h9v1H19zM29 14h8v1H29zM38 14h1v1H38zM37 15h1v1H37zM0 16h37v1H0z";
const DOL_BODY =
  "M12 1h1v1H12zM11 2h3v1H11zM1 3h1v1H1zM10 3h5v1H10zM1 4h1v1H1zM6 4h15v1H6zM2 5h1v1H2zM4 5h15v1H4zM20 5h2v1H20zM2 6h24v1H2zM2 7h2v1H2zM1 8h1v1H1zM1 9h1v1H1z";
const DOL_BELLY = "M5 7h20v1H5zM6 8h15v1H6zM13 9h1v1H13z";
const DOL_INK =
  "M12 0h1v1H12zM11 1h1v1H11zM13 1h1v1H13zM1 2h1v1H1zM10 2h1v1H10zM14 2h1v1H14zM0 3h1v1H0zM2 3h1v1H2zM6 3h4v1H6zM15 3h6v1H15zM0 4h1v1H0zM2 4h1v1H2zM4 4h2v1H4zM21 4h1v1H21zM1 5h1v1H1zM3 5h1v1H3zM22 5h4v1H22zM1 6h1v1H1zM26 6h1v1H26zM1 7h1v1H1zM4 7h1v1H4zM25 7h1v1H25zM0 8h1v1H0zM2 8h2v1H2zM5 8h1v1H5zM21 8h4v1H21zM0 9h1v1H0zM2 9h1v1H2zM6 9h7v1H6zM14 9h7v1H14zM1 10h1v1H1zM13 10h1v1H13z";
function SleighArt() {
  return (
    <div className="xmf-fly" role="img" aria-label="イルカのそりに乗ったサンタ">
      <div style={{ position: "absolute", inset: 0, transform: "scaleX(-1)" }}>
        <div className="xmf-bv">
          <svg
            viewBox="0 0 220 60"
            width="220"
            height="60"
            style={{
              position: "absolute",
              left: 0,
              top: 30,
              overflow: "visible",
            }}
            aria-hidden="true"
          >
            <path
              d="M78 52 L134 34 M78 54 L160 64"
              stroke="#FFD86B"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          <img
            className="xm-pix"
            src={`${XMAS_ASSET}character.png`}
            alt=""
            style={{
              position: "absolute",
              left: -14,
              top: -8,
              width: 116,
              height: 108,
              filter: "drop-shadow(0 0 10px rgba(255,236,170,.5))",
            }}
          />
          <svg
            viewBox="0 0 42 18"
            width="84"
            height="36"
            shapeRendering="crispEdges"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              top: 70,
              filter: "drop-shadow(0 0 6px rgba(255,59,83,.5))",
            }}
          >
            <path fill="#FF3B53" d={SLED_RED} />
            <path fill="#FFD86B" d={SLED_GOLD} />
            <path fill="#6A0414" d="M2 7h30v1H2z" />
            <path fill="#0A1634" d={SLED_INK} />
          </svg>
          {[
            [132, 44],
            [158, 76],
          ].map(([x, y]) => (
            <svg
              key={x}
              viewBox="0 0 27 12"
              width="54"
              height="24"
              shapeRendering="crispEdges"
              aria-hidden="true"
              style={{ position: "absolute", left: x, top: y }}
            >
              <path fill="#6FA8D6" d={DOL_BODY} />
              <path fill="#CFE6F5" d={DOL_BELLY} />
              <path fill="#02101E" d="M19 5h1v1H19z" />
              <path fill="#0A1634" d={DOL_INK} />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}
