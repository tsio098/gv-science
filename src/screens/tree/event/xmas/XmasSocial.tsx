/**
 * クリスマス — シークレットサンタ（E09）と友達を誘う（E08）。
 *   シークレットサンタ（送る専用・vault 実装手順_クリスマス §13 の 6）: マーク演習のあと 5% で届いた箱（1 人 1 回・12/22 に未取得なら必ず）を、
 *     相手（学年＋ニックネーム・自分と先生は除く）を選んで、ひとこと 6 つから 1 つ添えて贈る。中身は贈った人にも分からない。12/23 までに贈らなかった箱は消える。
 *     届いた箱は開けた人だけに中身（ランキングのアイコンの飾り 6 種）が見える。贈り主は 12/24 の点灯式で明かす（ここでは出さない）。
 *     はじめて開けた飾りはそのままアイコンに付く（Proxy）・ここで付け替え・外せる（イベントの後もずっと）
 *   友達を誘う（§13 の 4・11-05 先生）: 相手を選ぶと、相手の公式ラインから招待のカードが届く（Proxy が push・shareTargetPicker は使わない）。同じ相手に 1 回・1 日の上限あり
 * 動き（ボード A06 の 6 送った・7 WELCOME・9 贈る・10 開ける）は transform / opacity だけ・止まっても最後の形（SENT・中身）が見える
 */
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { TreeMe, XmasState } from "../../../../lib/treeApi";
import {
  TreeApiError,
  fetchXmasDeco,
  fetchXmasGiftTargets,
  gradeLabel,
  openXmasGift,
  sendXmasGift,
  sendXmasInvite,
  setXmasDeco,
} from "../../../../lib/treeApi";
import { DECO_NAME, DECO_RARE, DecoArt, useDecoPaths } from "./XmasDeco";
import { PxBack, XMAS_ASSET } from "./XmasParts";
import { xmasSfx } from "./xmasSfx";
import * as SEQ from "./xmasSeqData";
import type { XmasEntry, XmasSub, XmasSubProps } from "./xmasTypes";
import "../../../../styles/tree-xmas.css";
import "../../../../styles/tree-xmas-social.css";
import "../../../../styles/tree-xmas-moments.css";

/** 贈るときに添えるひとこと（Proxy の note 0〜5・11-05 先生 OK）。設定行に 6 つ入っていればそちら */
const NOTES = [
  "いつも おつかれさま",
  "いっしょに がんばろう",
  "メリークリスマス！",
  "本番まで あと少し",
  "きみなら できる",
  "よいお年を",
];
const notesOf = (st: XmasState) =>
  st.config?.notes?.length === NOTES.length ? st.config.notes : NOTES;
const TILE_COLORS = ["#FF7AB8", "#4FC3FF", "#2DF4C6", "#FFD84A", "#D08BFF"];

/* ── ボード A06・E08 のドット絵（パスはボードのまま）── */
const BOX_RIBBON =
  "M3 0h1v1H3zM6 0h1v1H6zM4 1h2v1H4zM4 2h2v1H4zM4 3h2v1H4zM0 4h10v1H0zM4 5h2v1H4zM4 6h2v1H4zM4 7h2v1H4zM4 8h2v1H4zM4 9h2v1H4z";
const BOX_RED =
  "M0 2h4v1H0zM6 2h4v1H6zM0 3h4v1H0zM6 3h4v1H6zM0 5h4v1H0zM6 5h4v1H6zM0 6h4v1H0zM6 6h4v1H6zM0 7h4v1H0zM6 7h4v1H6zM0 8h4v1H0zM6 8h4v1H6z";
/** 白金のオーナメント（4×5）*/
export function PlatinumOrn({
  w,
  h,
  className,
  style,
}: {
  w: number;
  h: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 4 5"
      width={w}
      height={h}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={style}
    >
      <path fill="#D9C27A" d="M1 0h2v1H1z" />
      <path fill="#FFF6DA" d="M0 1h4v4H0z" />
      <path fill="#FFFFFF" d="M0 1h1v1H0zM1 2h1v1H1z" />
      <path fill="#E8C870" d="M3 3h1v2H3zM2 4h1v1H2z" />
    </svg>
  );
}

/** A06-6 LINE で送った: カードが少し沈んで右上へ飛び、緑のチェックが跳ねる（fxSent）*/
function SentFx({ count }: { count: number }) {
  useEffect(() => {
    xmasSfx(SEQ.fxSent, 0);
  }, []);
  return (
    <div
      className="xmf-stage"
      role="status"
      style={{ background: "linear-gradient(180deg,#0B2A4C,#040B1A)" }}
    >
      <div
        className="xm-px2 xmf-flyoff"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "calc(50% - 80px)",
          top: 40,
          width: 160,
          padding: 2,
          background: "#3D74B8",
        }}
      >
        <div
          className="xm-px2"
          style={{
            background: "#06142C",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span
            style={{
              height: 50,
              background: "linear-gradient(180deg,#123A6A,#071A38)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="xm-arc xm-chrome xm-glow" style={{ fontSize: 14 }}>
              LIGHT
            </span>
          </span>
          <span
            className="xm-dot"
            style={{ padding: 8, fontSize: 11, lineHeight: 1.5 }}
          >
            海の底のツリー、いま {count} 個。いっしょに灯そう
          </span>
        </div>
      </div>
      <span
        className="xmf-center xmf-pop"
        style={{ top: 92, gap: 8, animationDelay: "1.1s" }}
      >
        <span
          className="xm-px2"
          style={{
            width: 44,
            height: 44,
            background: "#06C755",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            viewBox="0 0 7 5"
            width="21"
            height="15"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <path
              fill="#02101E"
              d="M6 0h1v1H6zM5 1h1v1H5zM4 2h1v1H4zM0 2h1v1H0zM1 3h1v1H1zM3 3h1v1H3zM2 4h1v1H2z"
            />
          </svg>
        </span>
        <span className="xm-arc" style={{ fontSize: 9, color: "#CFF4D8" }}>
          SENT
        </span>
      </span>
    </div>
  );
}

/** A06-9 箱を贈る: 箱がひと沈みして上へ消える → SENT!（fxGive）*/
function GiveFx({ toName }: { toName: string }) {
  useEffect(() => {
    xmasSfx(SEQ.fxGive, 0);
  }, []);
  return (
    <div
      className="xmf-stage"
      style={{ background: "linear-gradient(180deg,#2A0710,#06142C)" }}
    >
      <span
        className="xmf-center xm-dot"
        style={{ top: 40, fontSize: 12, color: "#FFD3D5" }}
      >
        {toName} に贈る
      </span>
      <svg
        className="xmf-boxup"
        viewBox="0 0 10 10"
        width="50"
        height="50"
        shapeRendering="crispEdges"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "calc(50% - 25px)",
          top: 96,
          animationDelay: ".6s",
        }}
      >
        <path fill="#FFD86B" d={BOX_RIBBON} />
        <path fill="#FF3B53" d={BOX_RED} />
        <path fill="#A0142C" d="M0 9h4v1H0zM6 9h4v1H6z" />
      </svg>
      <span
        className="xmf-center xmf-stamp"
        style={{ top: 110, gap: 6, animationDelay: "1.6s" }}
      >
        <span className="xm-arc xm-chrome xmf-red" style={{ fontSize: 13 }}>
          SENT!
        </span>
        <span className="xm-dot" style={{ fontSize: 12, color: "#FFD3D5" }}>
          中身は開けた人だけが知る
        </span>
      </span>
    </div>
  );
}

/** A06-10 箱を開ける: ふたが跳ね上がり、飾りを付けた自分のアイコンが浮かぶ（fxRecv・星のリースは RARE のグリッサンドを足す）*/
function RecvFx({
  item,
  me,
  paths,
}: {
  item: string;
  me: TreeMe;
  paths: ReturnType<typeof useDecoPaths>;
}) {
  useEffect(() => {
    xmasSfx(SEQ.fxRecv, 0);
    if (item === "star_wreath") xmasSfx(SEQ.fxRare, 0);
  }, [item]);
  return (
    <div style={{ position: "relative", height: 150 }} aria-hidden="true">
      <span
        style={{
          position: "absolute",
          left: "calc(50% - 25px)",
          top: 96,
          width: 50,
          height: 50,
        }}
      >
        <span
          className="xmf-up"
          style={{
            position: "absolute",
            left: -5,
            top: -74,
            width: 60,
            height: 60,
            animationDelay: "1s",
            filter: "drop-shadow(0 0 10px rgba(255,236,170,.6))",
          }}
        >
          <span
            className="xm-dot xmf-tile"
            style={{
              position: "absolute",
              left: 15,
              top: 15,
              width: 30,
              height: 30,
              fontSize: 15,
            }}
          >
            {[...(me.nickname || "？")][0]}
          </span>
          <span style={{ position: "absolute", left: 0, top: 0 }}>
            <DecoArt item={item} size={60} paths={paths} />
          </span>
        </span>
        <svg
          viewBox="0 0 10 6"
          width="50"
          height="30"
          shapeRendering="crispEdges"
          style={{ position: "absolute", left: 0, top: 20 }}
        >
          <path
            fill="#FF3B53"
            d="M0 0h4v1H0zM6 0h4v1H6zM0 1h4v1H0zM6 1h4v1H6zM0 2h4v1H0zM6 2h4v1H6zM0 3h4v1H0zM6 3h4v1H6zM0 4h4v1H0zM6 4h4v1H6z"
          />
          <path fill="#FFD86B" d="M4 0h2v6H4z" />
          <path fill="#A0142C" d="M0 5h4v1H0zM6 5h4v1H6z" />
        </svg>
        <svg
          className="xmf-lid"
          viewBox="0 0 10 4"
          width="50"
          height="20"
          shapeRendering="crispEdges"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: "translate(20px,-24px) rotate(34deg)",
            animationDelay: ".7s",
          }}
        >
          <path
            fill="#FFD86B"
            d="M3 0h1v1H3zM6 0h1v1H6zM4 1h2v1H4zM0 2h10v2H0z"
          />
          <path fill="#FF3B53" d="M0 2h4v2H0zM6 2h4v2H6z" />
        </svg>
      </span>
    </div>
  );
}

/**
 * E08-3 / A06-7 誘われた子が開いたとき（1 回）: WELCOME・「〇〇 さんに誘われました」・白金・2 個分（me.firstLight のときだけ）・解く／ツリー（fxWelcome）。
 * state.me.invitedBy が無ければ何も出さない。いつ出すか（1 回だけ）は呼ぶ側（XmasFlow）が決める
 */
export function XmasWelcome({
  state,
  onPlay,
  onClose,
}: {
  state: XmasState;
  onPlay: () => void;
  onClose: () => void;
}) {
  const who = state.me?.invitedBy;
  useEffect(() => {
    if (who) xmasSfx(SEQ.fxWelcome, 0);
  }, [who]);
  if (!who) return null;
  return (
    <div className="xm-root">
      <img
        className="xm-pix"
        src={`${XMAS_ASSET}scene@6x.png`}
        alt=""
        draggable={false}
        style={{
          position: "absolute",
          left: "calc(50% - 269px)",
          top: -130,
          width: 537,
          height: 852,
        }}
      />
      <div className="xmf-welcome-dim" aria-hidden="true" />
      <div
        className="xm-box xmf-welcome xmf-up"
        role="dialog"
        aria-label="WELCOME"
      >
        <span
          className="xm-arc xm-chrome xm-glow xmf-stamp"
          style={{ fontSize: 16, animationDelay: ".5s" }}
        >
          WELCOME
        </span>
        <span
          className="xm-dot xmf-in"
          style={{ fontSize: 16, lineHeight: 1.5, animationDelay: ".8s" }}
        >
          <span style={{ color: "#FFF3C4" }}>
            {gradeLabel(who.grade)} {who.nickname}
          </span>{" "}
          さんに
          <br />
          誘われました
        </span>
        <span style={{ position: "relative", width: 40, height: 50 }}>
          <span
            className="xmf-ring"
            style={{
              position: "absolute",
              left: -10,
              top: -5,
              width: 60,
              height: 60,
              borderRadius: "50%",
              boxShadow: "0 0 0 3px #FFE9A0,0 0 14px #FFE9A0",
              animationDelay: "1.4s",
            }}
          />
          <PlatinumOrn
            w={40}
            h={50}
            className="xmf-pop"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              filter: "drop-shadow(0 0 10px #FFE9A0)",
              animationDelay: "1.2s",
            }}
          />
        </span>
        {state.me?.firstLight && (
          <span
            className="xm-dot xmf-in"
            style={{
              fontSize: 14,
              lineHeight: 1.6,
              color: "#DCEBF6",
              animationDelay: "1.6s",
            }}
          >
            あなたの最初のオーナメントは
            <br />
            <b>白金・2 個分</b>
          </span>
        )}
        <span
          className="xm-dot"
          style={{ fontSize: 12, lineHeight: 1.6, color: "#9FC3DA" }}
        >
          <span className="xm-ph">
            マーク演習に挑戦すると、{who.nickname} さんの灯りと
          </span>
          <span className="xm-ph">
            光の糸でつながる（80 点に届かなくても OK）
          </span>
        </span>
        <button type="button" className="xm-cta xm-px2" onClick={onPlay}>
          <span className="xm-px2" style={{ height: 52 }}>
            <span className="xm-dot" style={{ fontSize: 16 }}>
              マーク演習を解く
            </span>
          </span>
        </button>
        <button type="button" className="xm-dot xmf-textlink" onClick={onClose}>
          ツリーを見る
        </button>
      </div>
    </div>
  );
}

/**
 * L02-2 抽選のあと・外れた人（E01 の下のボックスに 1 回・案）: THANK YOU・当たった人数・自分の灯りと小さな光。
 * 抽選が終わっていない・当たった人には何も出さない。いつ出すか（1 回だけ）は呼ぶ側（ツリーの担当）が決める
 */
export function XmasThankYou({ state }: { state: XmasState }) {
  const l = state.lottery;
  if (!l?.done || l.won) return null;
  return (
    <div
      className="xm-box"
      style={{
        padding: 14,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        background: "rgba(3,10,28,.86)",
      }}
    >
      <span className="xm-arc" style={{ fontSize: 7, color: "#9FE6F2" }}>
        THANK YOU
      </span>
      <span className="xm-dot" style={{ fontSize: 15, lineHeight: 1.5 }}>
        抽選が終わりました · 当たったのは{" "}
        <span className="xm-arc" style={{ fontSize: 11, color: "#FFD86B" }}>
          {l.winners}
        </span>{" "}
        人
      </span>
      <span
        className="xm-dot"
        style={{ fontSize: 12, lineHeight: 1.6, color: "#C4DDEC" }}
      >
        {state.me && (
          <>
            あなたの灯り {state.me.lights} 個 · 小さな光 {state.me.smalls} 個
            <br />
          </>
        )}
        ツリーは 12/25 まで見られます
      </span>
    </div>
  );
}

/* ── E01 の下のボックスに足す入口 ── */
export const socialEntry: XmasEntry = (p) => <SocialEntry {...p} />;

function SocialEntry({
  state,
  open,
}: {
  state: XmasState;
  open: (sub: XmasSub) => void;
}) {
  const isOpen = state.event?.phase === "open";
  const unsent = isOpen && state.gift?.state === "unsent";
  const recv = state.received ?? [];
  const closed = recv.filter((g) => !g.opened).length;
  const rows = [];
  if (unsent) {
    rows.push(
      <button
        key="send"
        type="button"
        className="xm-btn2 xm-px2 xms-entry is-present"
        onClick={() => open("gift")}
      >
        <span
          className="xm-arc xms-chip"
          style={{ background: "#FF3B53", color: "#1A0004" }}
        >
          PRESENT
        </span>
        <span className="xm-dot">プレゼントの箱を贈る</span>
      </button>,
    );
  }
  if (closed > 0) {
    rows.push(
      <button
        key="recv"
        type="button"
        className="xm-btn2 xm-px2 xms-entry is-present"
        onClick={() => open("gift")}
      >
        <span
          className="xm-arc xms-chip"
          style={{ background: "#FFD86B", color: "#1A0E00" }}
        >
          FOR YOU
        </span>
        <span className="xm-dot">届いた箱を開ける</span>
        {closed > 1 && (
          <span className="xm-arc" style={{ marginLeft: "auto", fontSize: 9 }}>
            ×{closed}
          </span>
        )}
      </button>,
    );
  } else if (recv.length > 0) {
    rows.push(
      <button
        key="deco"
        type="button"
        className="xm-btn2 xm-px2 xms-entry"
        onClick={() => open("gift")}
      >
        <span className="xm-dot">もらった飾り</span>
        <span className="xm-arc" style={{ marginLeft: "auto", fontSize: 8 }}>
          ▶
        </span>
      </button>,
    );
  }
  if (isOpen) {
    rows.push(
      <button
        key="invite"
        type="button"
        className="xms-link xm-dot"
        onClick={() => open("invite")}
      >
        友達を誘う
      </button>,
    );
  }
  return rows.length ? <>{rows}</> : null;
}

/* ── 共通: 見出し・相手の一覧 ── */
export function Head({
  en,
  ja,
  onBack,
  color = "#FF8A98",
}: {
  en: string;
  ja: string;
  onBack: () => void;
  /** 英字の色（金のおすそわけは金）*/
  color?: string;
}) {
  return (
    <div className="xm-page-head">
      <button
        type="button"
        className="xm-iconbtn xm-px2"
        aria-label="ツリーへ戻る"
        onClick={onBack}
      >
        <PxBack />
      </button>
      <span style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        <span className="xm-arc" style={{ fontSize: 8, color }}>
          {en}
        </span>
        <span className="xm-dot" style={{ fontSize: 18 }}>
          {ja}
        </span>
      </span>
    </div>
  );
}

type Target = { key: string; grade: string; nickname: string; full?: boolean };
/** 相手の一覧（fetcher = 贈り物・誘う / 金のおすそわけ）*/
export function useTargets(fetcher: () => Promise<{ targets: Target[] }> = fetchXmasGiftTargets) {
  const [list, setList] = useState<Target[] | null>(null);
  const [err, setErr] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    let alive = true;
    setErr(false);
    fetcher()
      .then((r) => alive && setList(r.targets ?? []))
      .catch(() => alive && setErr(true));
    return () => {
      alive = false;
    };
  }, [n, fetcher]);
  return { list, err, retry: () => setN((x) => x + 1) };
}

export function TargetPicker({
  list,
  err,
  retry,
  pick,
  onPick,
  done,
  showFull,
  fullNow,
}: {
  list: Target[] | null;
  err: boolean;
  retry: () => void;
  pick: string | null;
  onPick: (k: string) => void;
  done?: Set<string>;
  /** 箱を 3 個受け取った人を灰色に（シークレットサンタ・12-07 先生／金のおすそわけ = 使っていないおすそわけを持っている人）*/
  showFull?: boolean;
  fullNow?: string[];
}) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const s = q.trim();
    return (list ?? []).filter(
      (t) => !s || t.nickname.includes(s) || t.grade.includes(s),
    );
  }, [list, q]);
  if (err) {
    return (
      <div className="xm-row">
        <span className="xm-note xm-dot">一覧を読み込めませんでした。</span>
        <button
          type="button"
          className="xm-btn2 xm-px2"
          style={{ marginLeft: "auto" }}
          onClick={retry}
        >
          <span className="xm-dot" style={{ fontSize: 12 }}>
            もう一度
          </span>
        </button>
      </div>
    );
  }
  if (!list) return <span className="xm-note xm-dot">読み込み中…</span>;
  return (
    <>
      {list.length > 8 && (
        <input
          className="xm-input xms-search"
          type="search"
          placeholder="ニックネームでさがす"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="ニックネームでさがす"
        />
      )}
      <div className="xms-people" role="listbox" aria-label="相手">
        {shown.map((t, i) => {
          const on = pick === t.key;
          const sent = !!done?.has(t.key);
          const full =
            !sent && !!showFull && (!!t.full || !!fullNow?.includes(t.key));
          return (
            <button
              key={t.key}
              type="button"
              role="option"
              aria-selected={on}
              disabled={sent || full}
              className={`xms-person xm-px2${on ? " is-on" : ""}`}
              style={full ? { opacity: 0.45 } : undefined}
              onClick={() => onPick(t.key)}
            >
              <span
                className="xms-tile xm-px2"
                style={{ background: TILE_COLORS[i % TILE_COLORS.length] }}
              >
                {[...t.nickname][0]}
              </span>
              <span className="xm-dot xms-grade">{gradeLabel(t.grade)}</span>
              <span className="xm-dot xms-name">{t.nickname}</span>
              {sent && (
                <span
                  className="xm-arc"
                  style={{ marginLeft: "auto", fontSize: 7, color: "#9FE6F2" }}
                >
                  SENT
                </span>
              )}
              {full && (
                <span
                  className="xm-arc"
                  style={{ marginLeft: "auto", fontSize: 7, color: "#9FC3DA" }}
                >
                  FULL
                </span>
              )}
            </button>
          );
        })}
        {!shown.length && (
          <span className="xm-note xm-dot">見つかりません</span>
        )}
      </div>
    </>
  );
}

/* ── シークレットサンタ（E09）── */
export function XmasGiftScreen({ state, me, reload, onClose }: XmasSubProps) {
  const isOpen = state.event?.phase === "open";
  const staff = !!state.staff;
  const notes = notesOf(state);
  const t = useTargets();
  const [to, setTo] = useState<string | null>(null);
  // 箱は 1 人 3 個まで・同じ相手には 1 回（12-07 先生）。sent が無い古い Proxy は to の 1 人
  const g0 = state.gift;
  const sentList = g0?.sent ?? (g0?.to ? [{ ...g0.to, key: "" }] : []);
  // この画面で贈った相手のうち、まだ取り直した gift.sent に載っていない分を残りの数と SENT に足す
  const [justSent, setJustSent] = useState<string[]>([]);
  const serverKeys = new Set(sentList.map((x) => x.key));
  const pending = g0?.sent
    ? justSent.filter((k) => !serverKeys.has(k))
    : g0?.state === "sent"
      ? []
      : justSent;
  const sentKeys = new Set([...serverKeys, ...pending]);
  const left = (g0?.unsent ?? 1) - pending.length;
  /** 贈ろうとして満員だった相手（一覧を取り直すまで灰色に）*/
  const [fullNow, setFullNow] = useState<string[]>([]);
  const canSend = isOpen && g0?.state === "unsent" && left > 0;
  const [note, setNote] = useState(0);
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const recv = state.received ?? [];
  /** 開けた中身（この画面で開けた分）*/
  const [opened, setOpened] = useState<Record<string, string>>({});
  const [opening, setOpening] = useState<string | null>(null);
  const [deco, setDeco] = useState<{
    items: string[];
    deco: string | null;
  } | null>(null);
  const [wearBusy, setWearBusy] = useState(false);
  const hasItems = recv.some((g) => g.opened) || Object.keys(opened).length > 0;
  const paths = useDecoPaths(recv.length > 0);

  useEffect(() => {
    if (!hasItems) return;
    let alive = true;
    fetchXmasDeco()
      .then((r) => alive && setDeco(r))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [hasItems, Object.keys(opened).length]);

  const target = t.list?.find((x) => x.key === to) ?? null;
  const toName = target ? `${gradeLabel(target.grade)} ${target.nickname}` : "";

  const send = async () => {
    if (!to || sending) return;
    setSending(true);
    setMsg(null);
    try {
      await sendXmasGift(to, note);
      setSentTo(toName);
      setJustSent((a) => [...a, to]);
      setTo(null);
      void reload();
    } catch (e) {
      const c = e instanceof TreeApiError ? e.code : "";
      if (c === "TARGET_FULL") {
        setFullNow((a) => [...a, to]);
        setTo(null);
        t.retry();
      } else if (c === "ALREADY_SENT_TO" || c === "ALREADY_SENT") {
        setTo(null);
        void reload();
      }
      setMsg(
        c === "ALREADY_SENT"
          ? "この箱はもう贈りました。"
          : c === "EVENT_CLOSED" || c === "NO_GIFT"
            ? "箱はもう贈れません。"
            : c === "BAD_TARGET"
              ? "この相手には贈れません。"
              : c === "TARGET_FULL"
                ? "この人にはもう箱が 3 つ届いています。別の人を選んでください。"
                : c === "ALREADY_SENT_TO"
                  ? "この人にはもう贈りました。別の人を選んでください。"
                  : "贈れませんでした。通信状況を確かめて、もう一度押してください。",
      );
    } finally {
      setSending(false);
    }
  };

  const openBox = async (id: string) => {
    if (opening) return;
    setOpening(id);
    setMsg(null);
    try {
      const r = await openXmasGift(id);
      setOpened((o) => ({ ...o, [id]: r.item }));
      void reload();
    } catch {
      setMsg(
        "開けられませんでした。通信状況を確かめて、もう一度押してください。",
      );
    } finally {
      setOpening(null);
    }
  };

  const wear = async (item: string) => {
    if (wearBusy) return;
    setWearBusy(true);
    try {
      const r = await setXmasDeco(deco?.deco === item ? null : item);
      setDeco((d) =>
        d ? { ...d, deco: r.deco } : { items: [item], deco: r.deco },
      );
    } catch {
      setMsg("付けられませんでした。もう一度押してください。");
    } finally {
      setWearBusy(false);
    }
  };

  return (
    <div className="xm-root">
      <img
        className="xm-dockbg xm-pix"
        src={`${XMAS_ASSET}scene@6x.png`}
        alt=""
        draggable={false}
      />
      <div className="xm-page is-sheet">
        <div className="xm-page-body">
          <Head en="SECRET SANTA" ja="シークレットサンタ" onBack={onClose} />

          {sentTo || (state.gift?.state === "sent" && !canSend) ? (
            <div className="xm-box xms-card" role="status">
              {sentTo ? (
                <GiveFx toName={sentTo} />
              ) : (
                <span className="xm-arc xms-head" style={{ color: "#FF8A98" }}>
                  SENT!
                </span>
              )}
              <span
                className="xm-dot"
                style={{ fontSize: 16, lineHeight: 1.5 }}
              >
                {sentTo ? (
                  <span className="xm-ph">{sentTo} に</span>
                ) : (
                  sentList.map((x) => (
                    <span key={x.key} className="xm-ph">
                      {gradeLabel(x.grade)} {x.nickname} に
                    </span>
                  ))
                )}
                <span className="xm-ph">プレゼントの箱を贈った</span>
              </span>
              <span className="xm-note xm-dot">
                <span className="xm-ph">中身はあなたには分からないまま。</span>
                <span className="xm-ph">相手が開けると、相手だけに見える</span>
              </span>
            </div>
          ) : null}
          {canSend ? (
            <div className="xm-box xms-card">
              <span className="xm-arc xms-head" style={{ color: "#FF8A98" }}>
                PRESENT BOX!
              </span>
              <span
                className="xm-dot"
                style={{ fontSize: 16, lineHeight: 1.5 }}
              >
                {sentList.length ? "まだ箱がある" : "プレゼントの箱が届いた"}
                {left > 1 && (
                  <span
                    className="xm-arc"
                    style={{ marginLeft: 8, fontSize: 11 }}
                  >
                    ×{left}
                  </span>
                )}
              </span>
              <span className="xm-note xm-dot">
                <span className="xm-ph">だれかに贈ろう。中身は</span>
                <span className="xm-ph">あなたにも分からない。</span>
                <span className="xm-ph">開けた人だけが知っている</span>
              </span>
              <span className="xm-dot" style={{ fontSize: 14 }}>
                だれに贈る？
                <span className="xm-note" style={{ marginLeft: 6 }}>
                  （相手には 12/24 の点灯式まで、あなたの名前は出ない）
                </span>
              </span>
              <TargetPicker
                list={t.list}
                err={t.err}
                retry={t.retry}
                pick={to}
                onPick={setTo}
                done={sentKeys}
                showFull
                fullNow={fullNow}
              />
              <div
                className="xms-notes"
                role="radiogroup"
                aria-label="ひとこと"
              >
                {notes.map((n, i) => (
                  <button
                    key={i}
                    type="button"
                    role="radio"
                    aria-checked={note === i}
                    className={`xms-note xm-px2${note === i ? " is-on" : ""}`}
                    onClick={() => setNote(i)}
                  >
                    <span className="xm-dot">{n}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="xm-cta xm-px2"
                disabled={!to || sending || staff}
                onClick={() => void send()}
              >
                <span
                  className="xm-px2"
                  style={{
                    background: !to || staff ? undefined : "#FF3B53",
                    color: !to || staff ? undefined : "#1A0004",
                  }}
                >
                  <span className="xm-dot" style={{ fontSize: 15 }}>
                    {staff
                      ? "先生用アカウントは贈れません"
                      : sending
                        ? "贈っています…"
                        : to
                          ? `${toName} に贈る`
                          : "贈る相手をえらぶ"}
                  </span>
                </span>
              </button>
            </div>
          ) : null}

          {recv.map((g) => {
            const item = opened[g.id] ?? g.item;
            const rare = item ? DECO_RARE[item] : null;
            const worn = !!item && deco?.deco === item;
            return (
              <div key={g.id} className="xm-box xms-card">
                <div className="xm-row">
                  <span
                    className="xm-arc xm-px2 xms-chip"
                    style={{ background: "#FFD86B", color: "#1A0E00" }}
                  >
                    FOR YOU
                  </span>
                  <span
                    className="xm-dot xm-note"
                    style={{ marginLeft: "auto" }}
                  >
                    From{" "}
                    <span className="xm-arc" style={{ fontSize: 9 }}>
                      ???
                    </span>{" "}
                    · 点灯式でわかる
                  </span>
                </div>
                {g.note != null && notes[g.note] && (
                  <span className="xm-dot xms-says">「{notes[g.note]}」</span>
                )}
                {!item ? (
                  <>
                    <span
                      className="xm-dot"
                      style={{ fontSize: 16, lineHeight: 1.5 }}
                    >
                      <span className="xm-ph">だれかから</span>
                      <span className="xm-ph">プレゼントの箱が</span>
                      <span className="xm-ph">届いた</span>
                    </span>
                    <button
                      type="button"
                      className="xm-cta xm-px2"
                      disabled={opening === g.id}
                      onClick={() => void openBox(g.id)}
                    >
                      <span className="xm-px2">
                        <span className="xm-dot" style={{ fontSize: 16 }}>
                          {opening === g.id ? "開けています…" : "開ける"}
                        </span>
                      </span>
                    </button>
                  </>
                ) : (
                  <>
                    {opened[g.id] && (
                      <RecvFx item={item} me={me} paths={paths} />
                    )}
                    <div className="xm-row" style={{ gap: 14 }}>
                      <span
                        className={`xms-art${opened[g.id] ? " is-new" : ""}`}
                      >
                        <span className="xms-art-tile xm-px2" />
                        <DecoArt item={item} size={88} paths={paths} />
                      </span>
                      <span
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 6,
                          minWidth: 0,
                        }}
                      >
                        {rare && (
                          <span
                            className="xm-arc"
                            style={{ fontSize: 7, color: rare[1] }}
                          >
                            {rare[0]}
                          </span>
                        )}
                        <span className="xm-dot" style={{ fontSize: 16 }}>
                          {DECO_NAME[item] ?? item}
                        </span>
                        <span className="xm-note xm-dot">
                          ランキングのあなたのアイコンに付けられる
                        </span>
                        <button
                          type="button"
                          className={`xm-btn2 xm-px2${worn ? " is-on" : ""}`}
                          disabled={wearBusy || !deco}
                          aria-pressed={worn}
                          onClick={() => void wear(item)}
                        >
                          <span className="xm-dot" style={{ fontSize: 12 }}>
                            {worn ? "付けている · 外す" : "アイコンに付ける"}
                          </span>
                        </button>
                      </span>
                    </div>
                  </>
                )}
              </div>
            );
          })}

          {msg && (
            <p className="xm-msg xm-dot" style={{ margin: 0 }}>
              {msg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── 友達を誘う（E08）── */
const INVITE_ERR: Record<string, string> = {
  ALREADY_INVITED: "この友達にはもう送りました。",
  DAILY_LIMIT: "今日はもう送れません。また明日。",
  PUSH_FAILED:
    "送れませんでした（相手が公式ラインを友だち追加していない可能性があります）。",
  NOT_READY: "いまは送れません。先生に知らせてください。",
  EVENT_CLOSED: "イベントの期間が終わりました。",
  BAD_TARGET: "この相手には送れません。",
};

export function XmasInviteScreen({ state, reload, onClose }: XmasSubProps) {
  const staff = !!state.staff;
  const isOpen = state.event?.phase === "open";
  const t = useTargets();
  const [to, setTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const [msg, setMsg] = useState<string | null>(null);
  const [left, setLeft] = useState<string | null>(null);
  /** 送れた回数（A06-6 の演出を毎回やり直す key）*/
  const [sentN, setSentN] = useState(0);
  const inv = state.invites;

  const send = async () => {
    if (!to || sending) return;
    setSending(true);
    setMsg(null);
    try {
      const r = await sendXmasInvite(to);
      setDone((d) => new Set(d).add(to));
      setLeft(`今日 ${r.sentToday} / ${r.daily}`);
      setTo(null);
      setSentN((n) => n + 1);
      void reload();
    } catch (e) {
      const c = e instanceof TreeApiError ? e.code : "";
      if (c === "ALREADY_INVITED") setDone((d) => new Set(d).add(to));
      setMsg(
        INVITE_ERR[c] ??
          "送れませんでした。通信状況を確かめて、もう一度押してください。",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="xm-root">
      <img
        className="xm-dockbg xm-pix"
        src={`${XMAS_ASSET}scene@6x.png`}
        alt=""
        draggable={false}
      />
      <div className="xm-page is-sheet">
        <div className="xm-page-body">
          <Head en="INVITE" ja="友達を誘う" onBack={onClose} />
          <div className="xm-box xms-card">
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <svg
                viewBox="0 0 40 16"
                width="120"
                height="48"
                shapeRendering="crispEdges"
                aria-hidden="true"
                style={{ flex: "none" }}
              >
                <path
                  d="M6 9 L34 9"
                  stroke="#FFF3C4"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                  fill="none"
                />
                <path fill="#96A0AA" d="M4 4h1v1H4z" />
                <path fill="#54A6A7" d="M3 5h3v3H3z" />
                <path fill="#FFFFFF" fillOpacity=".75" d="M3 5h1v1H3z" />
                <path fill="#AA99B9" fillOpacity=".3" d="M35 8h2v2H35z" />
                <path
                  fill="#AA99B9"
                  d="M35 7h2v1H35zM34 8h1v2H34zM37 8h1v2H37zM35 10h2v1H35z"
                />
                <path fill="#FFFFFF" d="M19 8h2v2H19z" />
              </svg>
              <span
                className="xm-dot"
                style={{ fontSize: 15, lineHeight: 1.6 }}
              >
                <span className="xm-ph">誘った友達が</span>
                <span className="xm-ph" style={{ color: "#FFE9A0" }}>
                  初めてマーク演習に挑戦
                </span>
                <span className="xm-ph">すると、ふたりの灯りが</span>
                <span className="xm-ph" style={{ color: "#FFE9A0" }}>
                  光の糸
                </span>
                <span className="xm-ph">でつながる</span>
              </span>
            </div>
            <span className="xm-note xm-dot">
              <span className="xm-ph">
                10〜11 月に遊んでいなかった友達なら、最初のオーナメントは 2
                個分。
              </span>
              <span className="xm-ph">入れるのは GV Science の生徒だけ</span>
            </span>
            {inv && (
              <div className="xmf-counts">
                <span
                  className="xm-px2"
                  style={{ background: "rgba(234,246,255,.06)" }}
                >
                  <span
                    className="xm-dot"
                    style={{ fontSize: 11, color: "#9FC3DA" }}
                  >
                    誘った
                  </span>
                  <span className="xm-arc" style={{ fontSize: 14 }}>
                    {inv.sent}
                    <span className="xm-dot" style={{ fontSize: 12 }}>
                      {" "}
                      人
                    </span>
                  </span>
                </span>
                <span
                  className="xm-px2"
                  style={{ background: "rgba(255,243,196,.08)" }}
                >
                  <span
                    className="xm-dot"
                    style={{ fontSize: 11, color: "#9FC3DA" }}
                  >
                    つながった
                  </span>
                  <span
                    className="xm-arc"
                    style={{ fontSize: 14, color: "#FFF3C4" }}
                  >
                    {inv.joined}
                    <span className="xm-dot" style={{ fontSize: 12 }}>
                      {" "}
                      人
                    </span>
                  </span>
                </span>
              </div>
            )}
          </div>
          {isOpen && (
            <div className="xm-box xms-card">
              {sentN > 0 && !to && (
                <SentFx key={sentN} count={state.tree?.count ?? 0} />
              )}
              <TargetPicker
                list={t.list}
                err={t.err}
                retry={t.retry}
                pick={to}
                onPick={setTo}
                done={done}
              />
              {left && <span className="xm-note xm-dot">{left}</span>}
              <button
                type="button"
                className="xm-cta xm-px2"
                disabled={!to || sending || staff}
                onClick={() => void send()}
              >
                <span
                  className="xm-px2"
                  style={{
                    background: !to || staff ? undefined : "#06C755",
                    color: !to || staff ? undefined : "#FFFFFF",
                  }}
                >
                  <span className="xm-dot" style={{ fontSize: 15 }}>
                    {staff
                      ? "先生用アカウントは送れません"
                      : sending
                        ? "送っています…"
                        : "LINE で送る"}
                  </span>
                </span>
              </button>
            </div>
          )}
          {msg && (
            <p className="xm-msg xm-dot" style={{ margin: 0 }}>
              {msg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
