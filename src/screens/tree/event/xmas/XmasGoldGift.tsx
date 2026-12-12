/**
 * クリスマス — 金のおすそわけ（ボード G01/G02・12-12 先生）。
 *   送る（goldgift）: 金を 2 個以上持っている子が相手（プレゼントと同じ一覧）を選ぶ → 送る前の注意 → SENT!（ツリーへ戻る）。
 *     使った金 2 個は抽選に数えない（ツリーの飾りはそのまま）・取り消せない。
 *   受け取る（goldrecv）: いつもの通知（GOLD GIFT）から開く → 科目を 1 つ選ぶ → その科目の次の 1 回だけ 80% 以上で金（届かなくても使い切り）。
 * 動きは transform / opacity だけ（xmf-pop・止まっても最後の形が見える）
 */
import { useState } from "react";
import {
  TreeApiError,
  chooseXmasGold,
  fetchXmasGoldTargets,
  gradeLabel,
  sendXmasGold,
  type XmasSubject,
} from "../../../../lib/treeApi";
import { Head, TargetPicker, useTargets } from "./XmasSocial";
import { XMAS_ASSET, XMAS_SUBJECT_JA } from "./XmasParts";
import type { XmasSubProps } from "./xmasTypes";
import "../../../../styles/tree-xmas.css";
import "../../../../styles/tree-xmas-social.css";
import "../../../../styles/tree-xmas-moments.css";

/** 金のオーナメント（3×4 ドット）*/
export function GoldOrn({ w = 15, dim = false }: { w?: number; dim?: boolean }) {
  return (
    <svg
      viewBox="0 0 3 4"
      width={w}
      height={(w * 4) / 3}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{
        display: "block",
        opacity: dim ? 0.4 : 1,
        filter: dim ? undefined : "drop-shadow(0 0 5px rgba(255,216,107,.8))",
      }}
    >
      <path fill="#96A0AA" d="M1 0h1v1H1z" />
      <path fill="#FFD86B" d="M0 1h3v3H0z" />
      <path fill="#FFFFFF" fillOpacity=".75" d="M0 1h1v1H0z" />
      <path fill="#B07A1E" d="M2 3h1v1H2z" />
    </svg>
  );
}

/** E01 の右上（拡大の上）の入口（ボード G02）: 金の数・2 個未満は灰色で押せない。届いて科目を選んでいなければ押せる（選ぶ画面へ）*/
export function GoldGiftButton({ state, open }: Pick<XmasSubProps, "state" | "open">) {
  const g = state.goldGift;
  if (!g || state.event?.phase !== "open" || state.staff) return null;
  const pick = !!g.recv && !g.recv.subject;
  const can = pick || g.golds >= g.cost;
  return (
    <span className="xm-gold-entry">
      <button
        type="button"
        className={`xm-box${can ? " xm-gbox" : ""}`}
        disabled={!can}
        aria-label={
          pick
            ? "金のおすそわけが届いた（科目をえらぶ）"
            : can
              ? `金のおすそわけ（金 ${g.golds} 個）`
              : `金のおすそわけ（金が ${g.cost} 個そろうと使える）`
        }
        onClick={() => open(pick ? "goldrecv" : "goldgift")}
      >
        <GoldOrn dim={!can} />
      </button>
      <span className={`xm-arc xm-px2 xm-gold-badge${can ? "" : " is-off"}${pick ? " is-new" : ""}`} aria-hidden="true">
        {pick ? "!" : g.golds}
      </span>
    </span>
  );
}

/** 送る id（UUID の形・古い iOS は randomUUID が無いので getRandomValues から）*/
const newId = () => {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const h = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
};

const SEND_ERR: Record<string, string> = {
  TARGET_FULL: "この人にはもう金のおすそわけが届いています（まだ使っていない）。別の人を選んでください。",
  NOT_ENOUGH_GOLD: "金が足りません。",
  EVENT_CLOSED: "期間が終わったので送れません。",
  BAD_TARGET: "この相手には送れません。",
  STAFF_NO_GIFT: "先生用アカウントは送れません。",
};

/* ── 送る（G01 の 1・2）── */
export function XmasGoldGiftScreen({ state, reload, onClose }: XmasSubProps) {
  const g = state.goldGift;
  const golds = g?.golds ?? 0;
  const cost = g?.cost ?? 2;
  const isOpen = state.event?.phase === "open" && !state.staff;
  const t = useTargets(fetchXmasGoldTargets);
  const [to, setTo] = useState<string | null>(null);
  const [step, setStep] = useState<"list" | "confirm" | "sent">("list");
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [fullNow, setFullNow] = useState<string[]>([]);
  const [sent, setSent] = useState<string | null>(null);
  /** 送る id（相手ごと・届いたら捨てる）: 応答が途切れて押し直しても金を二重に使わない（Proxy が同じ id を 1 回分に）*/
  const [sendId, setSendId] = useState<{ to: string; id: string } | null>(null);
  const target = t.list?.find((x) => x.key === to) ?? null;
  const toName = target ? `${gradeLabel(target.grade)} ${target.nickname}` : "";
  const canSend = isOpen && golds >= cost;

  const send = async () => {
    if (!to || sending) return;
    setSending(true);
    setMsg(null);
    try {
      const id = sendId?.to === to ? sendId.id : newId();
      setSendId({ to, id });
      await sendXmasGold(to, id);
      setSendId(null);
      setSent(toName);
      setStep("sent");
      setTo(null);
      void reload();
    } catch (e) {
      const c = e instanceof TreeApiError ? e.code : "";
      // Proxy が「送れていない」と答えた失敗だけ次に新しい id。通信の失敗・502 などは届いたか分からないので同じ id のまま（押し直しは 1 回分）
      if (c in SEND_ERR) setSendId(null);
      if (c === "TARGET_FULL") {
        setFullNow((a) => [...a, to]);
        setTo(null);
        t.retry();
      }
      if (c === "NOT_ENOUGH_GOLD") void reload();
      setStep("list");
      setMsg(SEND_ERR[c] ?? "送れませんでした。通信状況を確かめて、もう一度押してください。");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="xm-root xmg">
      <img className="xm-dockbg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      <div className="xm-page is-sheet">
        <div className="xm-page-body">
          <Head en="GOLD GIFT" ja="金のおすそわけ" onBack={onClose} color="#FFD86B" />

          {step === "sent" && sent ? (
            <div className="xm-box xms-card" role="status" style={{ alignItems: "center", textAlign: "center", gap: 16, padding: "28px 16px" }}>
              <span className="xm-arc xm-chrome xm-gold" style={{ fontSize: 16 }}>
                SENT!
              </span>
              <span className="xmf-pop" style={{ display: "flex", gap: 10 }}>
                <GoldOrn w={30} />
                <GoldOrn w={30} />
              </span>
              <span className="xm-dot" style={{ fontSize: 16, lineHeight: 1.6 }}>
                <span className="xm-ph">{sent} に</span>
                <span className="xm-ph">金のおすそわけを送った</span>
              </span>
              <button type="button" className="xm-cta xm-px2" onClick={onClose}>
                <span className="xm-px2">
                  <span className="xm-dot" style={{ fontSize: 16 }}>
                    ツリーへ戻る
                  </span>
                </span>
              </button>
            </div>
          ) : (
            <div className="xm-box xms-card">
              <span className="xm-dot" style={{ fontSize: 13, lineHeight: 1.6, color: "#DCEBF6" }}>
                <span className="xm-ph">好きな科目で 1 回だけ</span>
                <span className="xm-ph">
                  <b className="xmg-b">80% 以上で金</b>になる
                </span>
              </span>
              <span className="xm-dot xm-note">
                あなたの金 <span className="xm-arc" style={{ fontSize: 10, color: "#FFD86B" }}>{golds}</span> 個
                {golds < cost && ` · ${cost} 個そろうと送れる`}
              </span>
              <TargetPicker list={t.list} err={t.err} retry={t.retry} pick={to} onPick={setTo} showFull fullNow={fullNow} />
              <button type="button" className="xm-cta xm-px2" disabled={!to || !canSend} onClick={() => setStep("confirm")}>
                <span className="xm-px2">
                  <span className="xm-dot" style={{ fontSize: 15 }}>
                    {!isOpen
                      ? state.staff
                        ? "先生用アカウントは送れません"
                        : "期間が終わりました"
                      : golds < cost
                        ? `金が ${cost} 個そろうと送れる`
                        : to
                          ? `${toName} に送る`
                          : "送る相手をえらぶ"}
                  </span>
                </span>
              </button>
            </div>
          )}

          {msg && (
            <p className="xm-msg xm-dot" style={{ margin: 0 }} role="alert">
              {msg}
            </p>
          )}
        </div>
      </div>

      {step === "confirm" && target && (
        <div className="xmg-veil">
          <div className="xm-box xmg-dialog" role="dialog" aria-modal="true" aria-label="送る前の注意">
            <span className="xm-arc xm-chrome xm-gold" style={{ fontSize: 12, textAlign: "center" }}>
              CAUTION
            </span>
            <span className="xm-dot" style={{ fontSize: 16, lineHeight: 1.5, textAlign: "center" }}>
              <span className="xm-ph">{toName} に</span>
              <br />
              <span className="xm-ph">金のおすそわけを送る？</span>
            </span>
            <div className="xmg-count">
              <span className="xm-dot" style={{ fontSize: 12, color: "#C4DDEC" }}>
                あなたの金
              </span>
              <span className="xm-arc" style={{ fontSize: 14, color: "#FFD86B" }}>
                {golds}
              </span>
              <span className="xm-arc" style={{ fontSize: 10, color: "#9FC3DA" }}>
                →
              </span>
              <span className="xm-arc" style={{ fontSize: 14, color: "#FF8A98" }}>
                {golds - cost}
              </span>
            </div>
            <ul className="xmg-ul xm-dot">
              <li>
                金のオーナメントを <b className="xmg-b">{cost} 個使う</b>。使った {cost} 個は抽選に数えなくなるので、
                <b className="xmg-b">あなたの抽選の確率は下がる</b>
              </li>
              <li>
                送ったら<b className="xmg-b">取り消せない</b>
              </li>
              <li>
                相手は科目を 1 つ選び、その科目の<b className="xmg-b">次の 1 回だけ</b> 80% 以上で金になる（80% に届かなくても、その 1 回で使い切り）
              </li>
            </ul>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="xm-btn2 xm-px2 xmg-cancel" autoFocus disabled={sending} onClick={() => setStep("list")}>
                <span className="xm-dot" style={{ fontSize: 13 }}>
                  やめる
                </span>
              </button>
              <button type="button" className="xm-cta xm-px2" style={{ flex: 1.6 }} disabled={sending} onClick={() => void send()}>
                <span className="xm-px2">
                  <span className="xm-dot" style={{ fontSize: 14 }}>
                    {sending ? "送っています…" : `金を ${cost} 個使って送る`}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── 受け取る（G01 の 3）── */
export function XmasGoldRecvScreen({ state, reload, onClose }: XmasSubProps) {
  const recv = state.goldGift?.recv ?? null;
  const subjects = (state.subjects ?? []) as XmasSubject[];
  const [pick, setPick] = useState<XmasSubject | null>(subjects.length === 1 ? subjects[0]! : null);
  const [chosen, setChosen] = useState<XmasSubject | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const done = chosen ?? recv?.subject ?? null;
  const name = (s: string) => XMAS_SUBJECT_JA[s] ?? s;
  const from = recv ? `${recv.from.grade ? `${gradeLabel(recv.from.grade)} ` : ""}${recv.from.nickname}` : "";

  const choose = async () => {
    if (!recv || !pick || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const r = await chooseXmasGold(recv.id, pick);
      setChosen(r.subject);
      void reload();
    } catch (e) {
      const c = e instanceof TreeApiError ? e.code : "";
      if (c === "ALREADY_CHOSEN") void reload();
      setMsg(
        c === "ALREADY_CHOSEN"
          ? "もう科目を選んでいます。"
          : c === "EVENT_CLOSED"
            ? "期間が終わったので選べません。"
            : c === "NO_GIFT"
              ? "このおすそわけはもう使いました。"
              : "選べませんでした。通信状況を確かめて、もう一度押してください。",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="xm-root xmg">
      <img className="xm-dockbg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      <div className="xm-page is-sheet">
        <div className="xm-page-body">
          <Head en="GOLD GIFT" ja="金のおすそわけ" onBack={onClose} color="#FFD86B" />

          {done ? (
            <div className="xm-box xms-card" role="status" style={{ alignItems: "center", textAlign: "center", gap: 16, padding: "28px 16px" }}>
              <span className="xm-arc xm-chrome xm-gold xmf-pop" style={{ fontSize: 14 }}>
                80% LINE
              </span>
              <span className="xm-dot" style={{ fontSize: 16, lineHeight: 1.6 }}>
                <span className="xm-ph">{name(done)}の次の 1 回は</span>
                <br />
                <span className="xm-ph">80% 以上で金のオーナメント</span>
              </span>
              {!recv?.started && (
                <span className="xm-px2 xm-dot xmg-hint">
                  <span className="xm-ph">ツリーの{name(done)}のノードに</span>
                  <br />
                  <span className="xm-ph">金のしるし（解き始めるまで）</span>
                </span>
              )}
              <button type="button" className="xm-cta xm-px2" onClick={onClose}>
                <span className="xm-px2">
                  <span className="xm-dot" style={{ fontSize: 16 }}>
                    ツリーへ戻る
                  </span>
                </span>
              </button>
            </div>
          ) : recv ? (
            <div className="xm-box xms-card">
              <span className="xm-arc xm-chrome xm-gold" style={{ fontSize: 12, textAlign: "center" }}>
                FOR YOU
              </span>
              <span className="xm-dot xm-note" style={{ textAlign: "center" }}>
                {from} から
              </span>
              <span className="xm-dot" style={{ fontSize: 13, lineHeight: 1.6, color: "#DCEBF6", textAlign: "center" }}>
                どの科目で使う？
                <br />
                <span className="xm-ph">その科目の次の 1 回だけ、</span>
                <b className="xmg-b xm-ph">80% 以上で金</b>
              </span>
              <div className="xms-people" role="radiogroup" aria-label="使う科目">
                {subjects.map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={pick === s}
                    className={`xms-person xm-px2${pick === s ? " is-on" : ""}`}
                    onClick={() => setPick(s)}
                  >
                    <span className="xm-dot" style={{ flex: 1, fontSize: 14 }}>
                      {name(s)}
                    </span>
                    <span className="xm-arc" style={{ fontSize: 9, color: "#9FC3DA", textDecoration: "line-through" }}>
                      95%
                    </span>
                    <span className="xm-arc" style={{ fontSize: 9, color: "#9FC3DA" }}>
                      →
                    </span>
                    <span className="xm-arc" style={{ fontSize: 10, color: "#FFD86B" }}>
                      80%
                    </span>
                  </button>
                ))}
              </div>
              <button type="button" className="xm-cta xm-px2" disabled={!pick || busy || state.event?.phase !== "open"} onClick={() => void choose()}>
                <span className="xm-px2">
                  <span className="xm-dot" style={{ fontSize: 15 }}>
                    {busy ? "選んでいます…" : pick ? `${name(pick)}で使う` : "科目をえらぶ"}
                  </span>
                </span>
              </button>
            </div>
          ) : (
            <div className="xm-box xms-card">
              <span className="xm-dot xm-note">金のおすそわけは届いていません（使い終わったか、まだ届いていない）。</span>
            </div>
          )}

          {msg && (
            <p className="xm-msg xm-dot" style={{ margin: 0 }} role="alert">
              {msg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
