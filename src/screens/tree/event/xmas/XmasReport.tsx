/**
 * クリスマスの 5 日ごとの AI レポート（ふりかえり E07 のいちばん上・ボード F02 スマホ・F03 iPad・2026-12-05 先生）。
 *   5 つのグループ: 01 まとめ → 02 科目ごと（苦手分野・苦手分野 × 種類・種類の正答率）→ 03 時間の使い方 → 04 間違えやすい傾向 → 05 次の 5 日間。
 *   名前と本文は左・数字は右にそろえる（ツラ合わせ）。空の項目・グループは見出しごと出さない。正解・問番号は出さない（Proxy と先生の確認で守る）。
 *   LINE の ?xr= / REPORT のトーストから来た回・まだ開いていない回は、開く動き（封筒 → カードが上から開く → グループが 1 つずつ・鐘 1 音ずつ → タブに ◀）と音。
 *   動きは transform / opacity / clip-path のコマ送りだけで、基底 = 最後の形（2.4 秒で .is-done・止まる端末でも読める）
 */
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { markTreeEventsSeen, type XmasReport, type XmasReportBody } from '../../../../lib/treeApi';
import { ReportEnvelope } from '../../trophy/XmasToast';
import { XMAS_SUBJECT_JA } from './XmasParts';
import { reportRead, reportSeenKeys, takeReportOpen } from './xmasReportOpen';
import { xmasSfx } from './xmasSfx';
import { reportOpen } from './xmasToastSeq';
import '../../../../styles/tree-xmas-report.css';

const SUBJ_COLOR_ID: Record<string, string> = { chemistry: '#1A9AD6', biology: '#E4566F', 'chemistry-basic': '#2EA875', 'biology-basic': '#C08ED8', 'earth-basic': '#E28B6A' };
/** 科目の色（レポートは日本語名で持つ）*/
const SUBJ_COLOR: Record<string, string> = Object.fromEntries(Object.entries(XMAS_SUBJECT_JA).map(([id, ja]) => [ja, SUBJ_COLOR_ID[id] ?? '#EAF6FF']));
const subjColor = (s: string) => SUBJ_COLOR[s] ?? '#EAF6FF';
/** 種類の色（F02 の TYC）*/
const TYPE_COLOR: Record<string, string> = { 知識: '#C9B6FF', 計算: '#FFD86B', 考察: '#9FE6F2' };
const pct = (ok: number, n: number) => (n ? Math.round((ok * 100) / n) : 0);
/** 80% 以上は水色・65% 未満は桃色 */
const tone = (p: number) => (p >= 80 ? '#9FE6F2' : p < 65 ? '#FFB0BC' : '#EAF6FF');

/** 区切り（Proxy XR_PERIODS）: 届く日と短い期間 */
const jst = (d: number) => Date.parse(`2026-12-${String(d).padStart(2, '0')}T00:00:00+09:00`);
export const XR_SCHEDULE = [
  { n: 1, at: '12/10', end: jst(10), label: '12/5〜12/9', short: '12/5〜9' },
  { n: 2, at: '12/15', end: jst(15), label: '12/10〜12/14', short: '12/10〜14' },
  { n: 3, at: '12/20', end: jst(20), label: '12/15〜12/19', short: '12/15〜19' },
  { n: 4, at: '12/24', end: jst(24), label: '12/20〜12/23', short: '12/20〜23' },
];
/** 次に届く回（区切りが終わって 1 日はまだ届く途中とみなす）*/
const nextOf = (now: number, have: Set<number>) => XR_SCHEDULE.find((p) => !have.has(p.n) && now < p.end + 86400_000) ?? null;

/** グループの見出し（番号・名前・線）*/
function Group({ n, title, delay, children }: { n: string; title: ReactNode; delay: number; children: ReactNode }) {
  return (
    <section className="xr-g xr-sec" style={{ animationDelay: `${delay}s` }}>
      <h3 className="xr-gh xm-dot">
        <span className="xm-arc xr-gn">{n}</span>
        <span>{title}</span>
        <span className="xr-gl" aria-hidden="true" />
      </h3>
      {children}
    </section>
  );
}
const Sq = ({ c }: { c: string }) => <span className="xr-sq" aria-hidden="true" style={{ background: c }} />;
const Ty = ({ t }: { t: string }) => (
  <>
    <span className="xr-x xm-dot" aria-hidden="true">×</span>
    <span className="xr-ty xm-dot xm-px2" style={{ background: TYPE_COLOR[t] ?? '#EAF6FF' }}>
      {t}
    </span>
  </>
);
const OkN = ({ ok, n }: { ok: number; n: number }) => (
  <span className="xr-rm xm-dot">
    {ok} / {n}
    <span className="xr-u"> 問</span>
  </span>
);
function Cell({ k, v, c, sub }: { k: ReactNode; v: string; c: string; sub: string }) {
  return (
    <div className="xr-cell xm-px2">
      <span className="xr-k xm-dot">{k}</span>
      <span className="xr-v xm-arc" style={{ color: c }}>
        {v}
      </span>
      <span className="xr-n xm-dot">{sub}</span>
    </div>
  );
}

function Body({ r }: { r: XmasReportBody }) {
  const subjects = r.subjects ?? [];
  const [si, setSi] = useState(0);
  const s = subjects[Math.min(si, subjects.length - 1)];
  const multi = subjects.length > 1;
  const t = r.time;
  const timeOn = !!t && (t.fast.n + t.slow.n > 0 || t.heavy.length > 0 || t.quick.length > 0);
  const combos = (list: typeof t.heavy) =>
    list.map((h, k) => (
      <div key={k} className="xr-row">
        <div className="xr-rh">
          <Sq c={subjColor(h.subject)} />
          <span className="xr-rn xm-dot">{h.field}</span>
          <Ty t={h.type} />
          <span className="xr-rm xm-dot">
            <span className="xr-u">平均 </span>
            {h.avg}
          </span>
        </div>
        <p className="xr-rt xm-dot">
          {h.ok} / {h.n} 問正解。{h.note}
        </p>
      </div>
    ));
  return (
    <div className="xr-body">
      <Group n="01" title="まとめ" delay={1.0}>
        <p className="xr-rt xm-dot xr-summary">{r.summary}</p>
        {subjects.length > 0 && (
          <div className="xr-rows">
            {subjects.map((x) => (
              <div key={x.name} className="xr-row is-line">
                <Sq c={subjColor(x.name)} />
                <span className="xm-dot xr-sname">{x.name}</span>
                {x.scores && (
                  <span className="xm-dot xr-scores">
                    {x.scores}
                    <span className="xr-u"> 点</span>
                  </span>
                )}
                <span className="xr-rm xm-dot">
                  {x.plays}
                  <span className="xr-u"> 回</span>
                </span>
              </div>
            ))}
          </div>
        )}
        {subjects.some((x) => x.exams?.length) && (
          <>
            <h4 className="xr-sh xm-dot">
              演習ごとの得点<span className="xr-r">自分 / 平均（解いた人）</span>
            </h4>
            <div className="xr-rows is-2">
              {subjects.flatMap((x) =>
                (x.exams ?? []).map((e) => (
                  <div key={`${x.name}${e.k}`} className="xr-row is-line">
                    <Sq c={subjColor(x.name)} />
                    <span className="xm-dot xr-sname">
                      {x.name} {e.k} 回目
                    </span>
                    <span className="xm-dot xr-u">{e.date}</span>
                    <span className="xr-rm xm-dot">
                      <span style={e.avg == null ? undefined : { color: e.score >= e.avg ? '#9FE6F2' : '#FFB0BC' }}>{e.score}</span>
                      <span className="xr-u">{e.max !== 100 ? ` / ${e.max}` : ''} 点 · 平均 </span>
                      {e.avg ?? '—'}
                      <span className="xr-u">（{e.avg == null ? '解いた人が少ない' : `${e.n} 人`}）</span>
                    </span>
                  </div>
                )),
              )}
            </div>
          </>
        )}
      </Group>
      {s && (s.weak.length > 0 || s.cross.length > 0 || s.types.length > 0) && (
        <Group n="02" title={multi ? '科目ごと' : s.name} delay={1.08}>
          {multi && (
            <div role="tablist" aria-label="科目" className="xr-seg" style={{ gridTemplateColumns: `repeat(${subjects.length},minmax(0,1fr))` }}>
              {subjects.map((x, k) => (
                <button
                  key={x.name}
                  type="button"
                  role="tab"
                  aria-selected={x === s}
                  className="xr-segb xm-px2 xm-dot"
                  style={{ boxShadow: `inset 0 -3px 0 ${x === s ? subjColor(x.name) : 'rgba(0,0,0,0)'}` }}
                  onClick={() => setSi(k)}
                >
                  <Sq c={subjColor(x.name)} />
                  {x.name}
                  <span className="xr-segn">{x.plays} 回</span>
                </button>
              ))}
            </div>
          )}
          {s.weak.length > 0 && (
            <>
              <h4 className="xr-sh xm-dot">
                苦手分野<span className="xr-r">正解 / 問題数</span>
              </h4>
              <div className="xr-rows is-2">
                {s.weak.map((w, k) => (
                  <div key={k} className="xr-row">
                    <div className="xr-rh">
                      <span className="xr-rn xm-dot">{w.field}</span>
                      <OkN ok={w.ok} n={w.n} />
                    </div>
                    {w.note && <p className="xr-rt xm-dot">{w.note}</p>}
                  </div>
                ))}
              </div>
            </>
          )}
          {s.cross.length > 0 && (
            <>
              <h4 className="xr-sh xm-dot">苦手分野 × 種類</h4>
              <div className="xr-rows is-2">
                {s.cross.map((c, k) => (
                  <div key={k} className="xr-row">
                    <div className="xr-rh">
                      <span className="xr-rn xm-dot">{c.field}</span>
                      <Ty t={c.type} />
                      <OkN ok={c.ok} n={c.n} />
                    </div>
                    {c.note && <p className="xr-rt xm-dot">{c.note}</p>}
                  </div>
                ))}
              </div>
            </>
          )}
          {s.types.length > 0 && (
            <>
              <h4 className="xr-sh xm-dot">問題の種類（正答率）</h4>
              <div className="xr-cells" style={{ gridTemplateColumns: `repeat(${s.types.length},minmax(0,1fr))` }}>
                {s.types.map((y) => (
                  <Cell
                    key={y.type}
                    k={
                      <>
                        <Sq c={TYPE_COLOR[y.type] ?? '#EAF6FF'} />
                        {y.type}
                      </>
                    }
                    v={`${pct(y.ok, y.n)}%`}
                    c={tone(pct(y.ok, y.n))}
                    sub={`${y.ok} / ${y.n} 問`}
                  />
                ))}
              </div>
            </>
          )}
        </Group>
      )}
      {timeOn && (
        <Group n="03" title="時間の使い方" delay={1.16}>
          {t.fast.n + t.slow.n > 0 && (
            <div className="xr-cells" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>
              <Cell k="60 秒未満で答えた" v={t.fast.n ? `${pct(t.fast.ok, t.fast.n)}%` : '—'} c={tone(pct(t.fast.ok, t.fast.n))} sub={`${t.fast.n} 問の正答率`} />
              <Cell k="60 秒以上かけた" v={t.slow.n ? `${pct(t.slow.ok, t.slow.n)}%` : '—'} c={tone(pct(t.slow.ok, t.slow.n))} sub={`${t.slow.n} 問の正答率`} />
            </div>
          )}
          {t.heavy.length > 0 && (
            <>
              <h4 className="xr-sh xm-dot">
                時間がかかっている問題{t.avg && <span className="xr-r">全体の平均 {t.avg}</span>}
              </h4>
              <div className="xr-rows is-2">{combos(t.heavy)}</div>
            </>
          )}
          {t.quick.length > 0 && (
            <>
              <h4 className="xr-sh xm-dot">さっと答えて落とした問題</h4>
              <div className="xr-rows is-2">{combos(t.quick)}</div>
            </>
          )}
        </Group>
      )}
      {r.habits.length > 0 && (
        <Group n="04" title="間違えやすい傾向" delay={1.24}>
          <div className="xr-rows">
            {r.habits.map((h, k) => (
              <div key={k} className="xr-row is-line is-top">
                <span className="xm-arc xm-px2 xr-bang" aria-hidden="true">
                  !
                </span>
                <p className="xr-rt xm-dot" style={{ fontSize: 14 }}>
                  {h}
                </p>
              </div>
            ))}
          </div>
        </Group>
      )}
      {(r.next.length > 0 || !!r.advice) && (
        <Group n="05" title="次の 5 日間" delay={1.32}>
          {r.next.length > 0 && (
            <>
              <h4 className="xr-sh xm-dot">次にやること</h4>
              <div className="xr-rows is-2">
                {r.next.map((x, k) =>
                  x.field ? (
                    <div key={k} className="xr-row">
                      <div className="xr-rh">
                        {x.subject && <Sq c={subjColor(x.subject)} />}
                        <span className="xr-rn xm-dot">{x.field}</span>
                        <span className="xr-rm xm-dot">
                          <span className="xm-arc xm-px2 xr-route">ROUTE</span>
                          {x.q > 0 && (
                            <>
                              {x.q}
                              <span className="xr-u"> 問</span>
                            </>
                          )}
                        </span>
                      </div>
                      {x.note && <p className="xr-rt xm-dot">{x.note}</p>}
                    </div>
                  ) : (
                    <div key={k} className="xr-row">
                      <p className="xr-rt xm-dot">{x.note}</p>
                    </div>
                  ),
                )}
              </div>
            </>
          )}
          {r.advice && (
            <>
              <h4 className="xr-sh xm-dot">アドバイス</h4>
              <div className="xm-px2 xr-advice">
                <div className="xm-px2 xr-advice-in">
                  <p className="xr-rt xm-dot">{r.advice}</p>
                </div>
              </div>
            </>
          )}
        </Group>
      )}
    </div>
  );
}

/** 見出し（封筒・AI REPORT · 5 DAYS）*/
function ReportHead({ op, wait = false }: { op: boolean; wait?: boolean }) {
  return (
    <div className="xr-head">
      <span className="xm-px2 xr-well" style={wait ? { opacity: 0.8, background: 'radial-gradient(circle,rgba(159,230,242,.18),#040B1A 72%)' } : undefined}>
        {/* 開くとき: ふたが開く 0.10・手紙 0.20（ボード F02 の MOTION）・まだ届いていなければ閉じた封筒 */}
        <ReportEnvelope anim={op} t0={-0.98} closed={wait} />
      </span>
      <span className="xr-head-t">
        <span className="xm-arc xr-tag">AI REPORT · 5 DAYS</span>
        <span className="xm-dot xr-title">5 日ごとのレポート</span>
      </span>
    </div>
  );
}

/** レポートのカード（届いた回が 1 つ以上）*/
export function ReportCard({ reports, now }: { reports: XmasReport[]; now: number }) {
  // 開く回: LINE / トーストから来た回 → いちばん新しい回（F05）。来た回・まだ開いていない回は開く動きと音
  const [init] = useState(() => {
    const want = takeReportOpen();
    const i = want != null ? reports.findIndex((r) => r.period === want) : -1;
    const tab = Math.max(0, i);
    return { tab, op: i >= 0 || !reports[tab]?.opened };
  });
  const [tab, setTab] = useState(init.tab);
  // 既読の保存はサーバーの opened だけで決める（LINE から来た回は reportRead に入っているが、まだ保存していない・Codex 12-05）
  const [opened, setOpened] = useState(() => new Set(reports.filter((r) => r.opened).map((r) => r.period)));
  const [done, setDone] = useState(!init.op);
  const cur = reports[Math.min(tab, reports.length - 1)];
  // 開いた回は既読（タブの点・E01 の NEW・REPORT のトースト）
  useEffect(() => {
    const p = cur.period;
    reportRead.add(p);
    if (opened.has(p)) return;
    setOpened((s) => new Set(s).add(p));
    markTreeEventsSeen(reportSeenKeys(p)).catch(() => {});
  }, [cur.period, opened]);
  useEffect(() => {
    if (!init.op) return;
    xmasSfx(reportOpen, 0.05);
    const t = window.setTimeout(() => setDone(true), 2400);
    return () => window.clearTimeout(t);
  }, [init.op]);
  const next = useMemo(() => nextOf(now, new Set(reports.map((r) => r.period))), [now, reports]);
  return (
    <div className={`xm-box xr-card${init.op ? ' is-op' : ''}${done ? ' is-done' : ''}`}>
      <ReportHead op={init.op} />
      <div role="tablist" aria-label="レポートの回" className="xr-tabs">
        {reports.map((x, k) => {
          const sel = k === tab;
          const sched = XR_SCHEDULE.find((p) => p.n === x.period);
          return (
            <button
              key={x.period}
              type="button"
              role="tab"
              aria-selected={sel}
              className="xr-tab xm-px2 xm-dot"
              onClick={() => setTab(k)}
            >
              <span className="xr-tab-n">第{x.period}回</span>
              <span className="xr-tab-d">{sched?.short ?? x.label}</span>
              {!sel && !opened.has(x.period) && <span className="xr-unread" aria-label="未読" />}
            </button>
          );
        })}
        {init.op && (
          <span className="xm-arc xr-cur" aria-hidden="true">
            ◀
          </span>
        )}
        {next && <span className="xm-dot xr-nextnote">第{next.n}回は {next.at}</span>}
      </div>
      <div key={cur.period} className="xr-unf">
        <Body r={cur.report} />
        <span className="xm-dot xr-foot">AI が分析し、先生が確認しました</span>
      </div>
    </div>
  );
}

/** まだ届いていない（F02-4・F03-3）: 次の回が届く日と仕組み。届く回が無ければ出さない */
export function ReportWaiting({ now }: { now: number }) {
  const next = nextOf(now, new Set());
  if (!next) return null;
  return (
    <div className="xm-box xr-card is-wait">
      <ReportHead op={false} wait />
      <div className="xm-px2 xr-wait">
        <span className="xm-dot xr-wait-h">
          {next.n === 1 ? 'はじめの' : '次の'}レポートは <span className="xm-arc" style={{ fontSize: 11 }}>{next.at}</span> に届く
        </span>
        <p className="xr-rt xm-dot" style={{ fontSize: 13, color: '#C4DDEC' }}>
          {next.label} に解いたマーク演習を AI が読み、先生が確認してから送ります。届いたら公式 LINE でお知らせします。
        </p>
      </div>
    </div>
  );
}
