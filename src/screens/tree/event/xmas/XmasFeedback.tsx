/**
 * クリスマス — フィードバック（ボード Y01 スマホ・Y02 iPad・12-18 先生）。
 *   点灯式の最後の「つぎへ」から（XmasCeremony）・途中で閉じた子と 12/24 に開かなかった子は次に開いたとき（XmasFlow・Proxy の state.feedback）。
 *   面白かった・楽しめた・つまらなかった（ラジオボタンの形・いくつでも）＋次回のイベントへの希望（200 字）。選ぶか書くかで送れる。
 *   答える画面には閉じるボタンを置かない（送れなかったときだけ「あとで送る」）・送ったあとは右上の × と「ツリーにもどる」で閉じる。
 *   iPad 横は金のおすそわけなどと同じく左に場面（暗く）・右 400px に中身（.xm-page.is-sheet）
 */
import { useState } from "react";
import { TreeApiError, sendXmasFeedback } from "../../../../lib/treeApi";
import { XMAS_ASSET } from "./XmasParts";
import type { XmasSubProps } from "./xmasTypes";
import "../../../../styles/tree-xmas.css";
import "../../../../styles/tree-xmas-feedback.css";

const OPTS = [
  ["fun", "面白かった"],
  ["enjoy", "楽しめた"],
  ["bored", "つまらなかった"],
] as const;
const MAX = 200;

/** ツリーの頂上の星（9×9 ドット）*/
function Star({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 9 9" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" className="xmfb-star">
      <path fill="#FFD86B" d="M4 0h1v2H4zM3 2h3v1H3zM0 3h9v1H0zM1 4h7v1H1zM2 5h5v1H2zM2 6h2v1H2zM5 6h2v1H5zM1 7h2v1H1zM6 7h2v1H6z" />
      <path fill="#FFF0B0" d="M4 3h1v2H4z" />
    </svg>
  );
}

export function XmasFeedbackScreen({ reload, onClose }: XmasSubProps) {
  const [sel, setSel] = useState<Record<string, boolean>>({});
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const picks = OPTS.map(([k]) => k).filter((k) => sel[k]);
  const ok = picks.length > 0 || text.trim().length > 0;

  const send = async () => {
    if (!ok || sending) return;
    setSending(true);
    setMsg(null);
    try {
      await sendXmasFeedback({ picks, text: text.trim() });
      setSent(true);
      void reload();
    } catch (e) {
      const c = e instanceof TreeApiError ? e.code : "";
      setMsg(c === "NOT_YET" ? "点灯式の日から送れます。" : "送れませんでした。通信状況を確かめて、もう一度押してください。");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="xm-root">
      <img className="xm-dockbg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      <div className="xm-page is-sheet">
        {sent ? (
          <div className="xm-page-body xmfb is-sent" role="status">
            <div className="xmfb-top">
              <span className="xm-arc xmfb-logo">LET THERE BE LIGHT</span>
              <button type="button" className="xmfb-x xm-px2" aria-label="閉じる" onClick={onClose}>
                <span className="xm-px2">
                  <svg viewBox="0 0 7 7" width="14" height="14" shapeRendering="crispEdges" aria-hidden="true">
                    <path fill="currentColor" d="M0 0h2v1H0zM5 0h2v1H5zM1 1h2v1H1zM4 1h2v1H4zM2 2h3v3H2zM1 5h2v1H1zM4 5h2v1H4zM0 6h2v1H0zM5 6h2v1H5z" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="xmfb-thanks">
              <Star size={108} />
              <span className="xm-arc xmfb-ty">THANK YOU!</span>
              <p className="xm-dot xmfb-tyline">
                受け取りました。
                <br />
                次のイベントもお楽しみに！
              </p>
            </div>
            <span className="xmfb-backw">
              <button type="button" className="xmfb-opt xmfb-back xm-px2" onClick={onClose}>
                <span className="xm-px2">
                  <span className="xm-dot" style={{ fontSize: 18 }}>
                    ツリーにもどる
                  </span>
                </span>
              </button>
            </span>
          </div>
        ) : (
          <div className="xm-page-body xmfb">
            <span className="xm-arc xmfb-logo">LET THERE BE LIGHT</span>
            <div className="xmfb-hero">
              <Star size={45} />
              <div className="xmfb-herotext">
                <h2 className="xm-dot xmfb-title">イベントおつかれさま！</h2>
                <p className="xm-dot xmfb-lead">
                  クリスマスのイベント、どうだった？
                  <br />
                  次のイベントづくりに使います。
                </p>
              </div>
            </div>

            <div className="xm-dot xmfb-q">
              <span>今回のイベントはどうだった？</span>
              <span className="xmfb-chip xm-px2">いくつでも</span>
            </div>
            <div className="xmfb-opts" role="group" aria-label="今回のイベントはどうだった？（いくつでも）">
              {OPTS.map(([k, label]) => {
                const on = !!sel[k];
                return (
                  <span key={k} className={`xmfb-optw${on ? " is-on" : ""}`}>
                    <button
                      type="button"
                      className={`xmfb-opt xm-px2${on ? " is-on" : ""}`}
                      aria-pressed={on}
                      disabled={sending}
                      onClick={() => setSel((s) => ({ ...s, [k]: !s[k] }))}
                    >
                      <span className="xm-px2">
                        <svg viewBox="0 0 7 7" width="21" height="21" shapeRendering="crispEdges" aria-hidden="true" className="xmfb-mark">
                          <path fill="currentColor" d="M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2z" />
                          <path fill="currentColor" fillOpacity={on ? 1 : 0} d="M2 2h3v3H2z" />
                        </svg>
                        <span className="xm-dot" style={{ fontSize: 17 }}>
                          {label}
                        </span>
                      </span>
                    </button>
                  </span>
                );
              })}
            </div>

            <label className="xm-dot xmfb-label">
              <span>
                次回のイベントへの希望<span style={{ color: "#9FC3DA" }}>（自由記述）</span>
              </span>
              <span className="xmfb-taw xm-px2">
                <textarea
                  className="xmfb-ta xm-px2"
                  maxLength={MAX}
                  value={text}
                  disabled={sending}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="こんな仕掛けがほしい・こんな問題を解きたい など"
                />
              </span>
            </label>
            <div className="xm-dot xmfb-count">
              {text.length} / {MAX}
            </div>

            {msg && (
              <p className="xm-dot xm-msg" role="alert">
                {msg}
              </p>
            )}
            <span className={`xmfb-sendw${ok ? " is-on" : ""}`}>
              <button type="button" className="xmfb-send xm-px2 xm-dot" disabled={!ok || sending} onClick={send}>
                {sending ? "送っています…" : "送る"}
              </button>
            </span>
            {msg ? (
              // 送れないときだけツリーへ戻れる（送るまで次に開いたときにまた出る）
              <button type="button" className="xm-dot xmfb-later" onClick={onClose}>
                あとで送る
              </button>
            ) : (
              <div className="xm-dot xmfb-hint">1 つ選ぶか、希望を書くと送れる</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
