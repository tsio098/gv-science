/**
 * AI塩谷β の画面（vault 実装手順_AI塩谷 §2・ボード ANCHOR_TREE_logo/_ai_tools/board_3〜6）。タブは「聞く」「返事」の 2 つだけ・説明の文は足さない。
 *   聞く: 問題（ID か写真 1 枚）→ 質問・自分の考え（800 字まで と 写真 1 枚・どちらか必須）→ 送る → 受け付けました（board 5）。
 *         Proxy が弾いたときはその場で理由の 1 文と作り方を 1 つ（board 4）。
 *   返事: いちばん新しい件を開いて「ここが違う（self_check は ここを確かめる・first_step は ここに注目）／ここをこう読む／次にやること」・これまで（直近 20 件）。
 * ポーリングしない。開いたとき・タブを切り替えたときに /tree/ai/list を 1 回。写真は送る前に長辺 1,600px の JPEG（1.5 MB 以下）にする。
 * 表示名は「AI塩谷β」（2026-12-02 先生「まだ完全版じゃないので β」）
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AiAskResult, AiItem, AiList, AiQuestionPreview, AiRating } from '../../../lib/treeApi';
import { TreeApiError, askAi, examLabel, fetchAiList, fetchAiPhoto, fetchAiQuestion, rateAi, treeImage } from '../../../lib/treeApi';
import { rootClass } from '../treeTheme';
import { AI_NAME, AiBubble } from './AiNode';
import '../../../styles/tree-ai.css';

const TEXT_MAX = 800;
const IMG_MAX = 1_500_000;
const LONG_SIDE = 1600;
const PREVIEW_WAIT_MS = 400;

interface Props {
  /** 今開いているツリーの科目（問題 ID を探す科目の候補・写真の問題の科目）*/
  subject: string;
  /** 結果画面の「AI塩谷βに聞く」から来たときの問題 ID */
  qid?: string | null;
  /** LINE の通知（?ai=）から来たときの質問 ID → 返事のタブでその件を開く */
  openId?: string | null;
  onBack: () => void;
  /** 未読の数が変わった（ツリーのノードの数字）*/
  onUnread: (n: number | null) => void;
}

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 8 8" aria-hidden="true" shapeRendering="crispEdges">
      <path d="M4 1H5V2H4V3H3V5H4V6H5V7H4V6H3V5H2V3H3V2H4Z" fill="#EAFBFF" />
    </svg>
  );
}
function CameraIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 8 8" aria-hidden="true" shapeRendering="crispEdges">
      <path d="M3 1H5V2H7V7H1V2H3ZM3 3V6H5V3Z" fill="#EAFBFF" />
    </svg>
  );
}

/** 写真 → 長辺 1,600px の JPEG（1.5 MB を超えたら品質・大きさを下げる）*/
// shortcut: 原寸で一度デコードする（48MP の写真は端末のメモリを大きく使う）。落ちる端末が出たら createImageBitmap の縮小デコードに替える
export async function toJpeg(file: Blob): Promise<Blob> {
  const url = URL.createObjectURL(file);
  const c = document.createElement('canvas');
  try {
    const img = await new Promise<HTMLImageElement>((ok, ng) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => ng(new Error('IMAGE'));
      i.src = url;
    });
    let side = LONG_SIDE;
    for (const q of [0.85, 0.72, 0.6, 0.6, 0.5]) {
      const k = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
      c.width = Math.max(1, Math.round(img.naturalWidth * k));
      c.height = Math.max(1, Math.round(img.naturalHeight * k));
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      const b = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/jpeg', q));
      if (b && b.size <= IMG_MAX) return b;
      if (q === 0.6) side = Math.round(side * 0.8);
    }
    throw new Error('TOO_LARGE');
  } finally {
    c.width = 0;
    c.height = 0;
    URL.revokeObjectURL(url);
  }
}

const newCid = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => b.toString(16).padStart(2, '0')).join('');

const md = (ms: number) => {
  const d = new Date(ms);
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
};

/** 写真を選ぶ（カメラ・アルバム 1 枚）→ 縮めた JPEG と見本の URL */
function usePhoto() {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const seq = useRef(0); // 選び直し・外す・閉じるたびに進める（古い変換の結果を捨てる）
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  useEffect(() => () => { seq.current++; }, []);
  const pick = async (f: File | undefined) => {
    const n = ++seq.current;
    setError(null);
    if (input.current) input.current.value = ''; // 同じ写真をもう一度選べるように
    if (!f) return;
    setBusy(true);
    try {
      const b = await toJpeg(f);
      if (n !== seq.current) return;
      setBlob(b);
      setUrl(URL.createObjectURL(b));
    } catch {
      if (n === seq.current) setError('この写真は使えません。カメラで撮り直すか、別の写真（JPEG）を選んでください');
    } finally {
      if (n === seq.current) setBusy(false);
    }
  };
  const clear = () => {
    seq.current++;
    setBusy(false);
    setBlob(null);
    setUrl(null);
  };
  const el = <input ref={input} type="file" accept="image/*" hidden onChange={(e) => void pick(e.target.files?.[0])} />;
  return { blob, url, error, busy, el, open: () => input.current?.click(), clear };
}

type Pv = { status: 'idle' | 'loading' } | { status: 'ok'; p: AiQuestionPreview; imgs: string[]; imgFailed: boolean } | { status: 'ng' };

function AskTab({ subject, initialQid, remaining, onSent }: { subject: string; initialQid: string | null; remaining: number | null; onSent: (r: AiAskResult) => void }) {
  const [mode, setMode] = useState<'id' | 'photo'>('id');
  const [qid, setQid] = useState(initialQid ?? '');
  const [pv, setPv] = useState<Pv>({ status: 'idle' });
  const [text, setText] = useState('');
  const [note, setNote] = useState<string | null>(null);
  const [rejected, setRejected] = useState<{ message: string; hint?: string } | null>(null);
  const [sending, setSending] = useState(false);
  const pPhoto = usePhoto();
  const tPhoto = usePhoto();
  // 送信の鍵（中身を変えたら新しくする）。通信が切れて押し直しても Proxy が同じ質問として扱う
  const cid = useRef(newCid());
  useEffect(() => { cid.current = newCid(); }, [qid, mode, text, pPhoto.blob, tPhoto.blob]);

  useEffect(() => {
    const id = qid.trim();
    if (mode !== 'id' || !id) {
      setPv({ status: 'idle' });
      return;
    }
    let alive = true;
    setPv({ status: 'loading' });
    const t = window.setTimeout(() => {
      fetchAiQuestion(subject, id)
        .then(async (p) => {
          const paths = [p.img.lead, p.img.body].filter((x): x is string => !!x);
          const imgs = await Promise.all(paths.map((x) => treeImage(x).catch(() => '')));
          if (alive) setPv({ status: 'ok', p, imgs: imgs.filter(Boolean), imgFailed: imgs.some((u) => !u) });
        })
        .catch(() => alive && setPv({ status: 'ng' }));
    }, PREVIEW_WAIT_MS);
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, [qid, mode, subject]);

  const paste = async () => {
    setNote(null);
    try {
      if (!navigator.clipboard?.readText) throw new Error('no clipboard');
      const t = (await navigator.clipboard.readText()).trim();
      if (t) setQid(t);
      else setNote('コピーした ID がありません。結果画面で「コピー」を押してから貼り付けてください');
    } catch {
      setNote('この画面では自動で貼り付けられません。入力欄を長押しして貼り付けてください');
    }
  };

  const hasProblem = mode === 'id' ? pv.status === 'ok' : !!pPhoto.blob;
  const hasThought = !!text.trim() || !!tPhoto.blob;
  const noLeft = remaining === 0;
  const canSend = hasProblem && hasThought && !sending && !noLeft && !pPhoto.busy && !tPhoto.busy;

  const send = async () => {
    if (!canSend) return;
    setSending(true);
    setNote(null);
    setRejected(null);
    try {
      const r = await askAi({
        cid: cid.current,
        subject,
        qid: mode === 'id' && pv.status === 'ok' ? pv.p.qid : undefined,
        problemImg: mode === 'photo' ? pPhoto.blob : null,
        text: text.trim() || undefined,
        thoughtImg: tPhoto.blob,
      });
      if (r.status === 'rejected') setRejected({ message: r.message ?? '自分の考えを作ってから提出すること', hint: r.hint });
      else onSent(r);
    } catch (e) {
      const code = e instanceof TreeApiError ? e.code : '';
      setNote(
        code === 'DAILY_LIMIT' ? '今日はもう聞けません。また明日'
          : code === 'QID_NOT_FOUND' ? 'この ID の問題は見つかりません'
            : code === 'IMG_TOO_LARGE' || code === 'BAD_IMAGE' ? 'この写真は使えません。別の写真を選んでください'
              : '送れませんでした。もう一度押してください',
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="ai-block">
        <div className="ai-row">
          <label htmlFor="ai-qid" className="ai-label">問題</label>
          <div className="ai-seg">
            <button type="button" className={`ai-px ai-chip${mode === 'id' ? ' is-on' : ''}`} aria-pressed={mode === 'id'} onClick={() => setMode('id')}>ID</button>
            <button type="button" className={`ai-px ai-chip${mode === 'photo' ? ' is-on' : ''}`} aria-pressed={mode === 'photo'} onClick={() => setMode('photo')}>写真</button>
          </div>
        </div>
        {mode === 'id' ? (
          <>
            <div className="ai-px ai-frame">
              <div className="ai-px ai-field ai-idfield">
                <input
                  id="ai-qid"
                  value={qid}
                  onChange={(e) => setQid(e.target.value)}
                  placeholder="結果画面の問題 ID を貼り付け"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
                <button type="button" className="ai-px ai-small" onClick={() => void paste()}>貼り付け</button>
              </div>
            </div>
            {pv.status === 'loading' && <div className="ai-px ai-paper ai-paper-ph">読み込み中…</div>}
            {pv.status === 'ng' && <div className="ai-note">この ID の問題は見つかりません</div>}
            {pv.status === 'ok' && (
              <div className="ai-px ai-paper" role="group" aria-label={`${examLabel(pv.p.exam)} ${pv.p.label}`}>
                <span className="ai-paper-label">{examLabel(pv.p.exam)} · {pv.p.label}</span>
                {pv.imgs.map((u) => <img key={u} src={u} alt="問題" />)}
                {pv.imgFailed && <span className="ai-paper-label" role="alert">画像を読み込めませんでした（ID は確認できています）</span>}
              </div>
            )}
          </>
        ) : (
          <>
            {pPhoto.el}
            {pPhoto.url ? (
              <div className="ai-photo">
                <img src={pPhoto.url} alt="問題の写真" />
                <button type="button" className="ai-px ai-small" onClick={pPhoto.clear}>撮り直す</button>
              </div>
            ) : (
              <button type="button" className="ai-px ai-small ai-cam" onClick={pPhoto.open}><CameraIcon />問題の写真を選ぶ</button>
            )}
            {pPhoto.busy && <div className="ai-tiny">写真を縮めています…</div>}
            {pPhoto.error && <div className="ai-note" role="alert">{pPhoto.error}</div>}
          </>
        )}
        {note && <div className="ai-note" role="alert">{note}</div>}
      </div>

      <div className="ai-block">
        <label htmlFor="ai-idea" className="ai-label">質問・自分の考え</label>
        <div className="ai-px ai-frame">
          <textarea id="ai-idea" className="ai-px ai-field ai-idea" value={text} maxLength={TEXT_MAX} onChange={(e) => { setText(e.target.value); setRejected(null); }} />
        </div>
        {rejected && (
          <div className="ai-px ai-alert-frame" role="alert">
            <div className="ai-px ai-alert">
              {rejected.message.replace(/。/, '。\n')}
              {rejected.hint && <span className="ai-alert-hint">{rejected.hint}</span>}
            </div>
          </div>
        )}
        {tPhoto.el}
        {tPhoto.url && (
          <div className="ai-photo">
            <img src={tPhoto.url} alt="考えの写真" />
            <button type="button" className="ai-px ai-small" onClick={tPhoto.clear}>外す</button>
          </div>
        )}
        <div className="ai-row">
          {!tPhoto.url && <button type="button" className="ai-px ai-small ai-cam" onClick={tPhoto.open}><CameraIcon />写真を添える</button>}
          <span className="ai-tiny">写真に名前を写さない</span>
        </div>
        {tPhoto.busy && <div className="ai-tiny">写真を縮めています…</div>}
        {tPhoto.error && <div className="ai-note" role="alert">{tPhoto.error}</div>}
      </div>

      <div className="ai-foot">
        {remaining != null && <span className="ai-left">今日あと {remaining} 回</span>}
        <button type="button" className="ai-px ai-send" disabled={!canSend} onClick={() => void send()}>
          {sending ? '送っています…' : '送る'}
        </button>
      </div>
    </>
  );
}

function ReplySection({ color, title, children }: { color: string; title: string; children: React.ReactNode }) {
  return (
    <div className="ai-sec">
      <span className="ai-sec-h" style={{ color }}><i style={{ background: color }} />{title}</span>
      {children}
    </div>
  );
}

function Problem({ item }: { item: AiItem }) {
  const [imgs, setImgs] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      let urls: string[] = [];
      if (item.qid) {
        const p = await fetchAiQuestion(item.subject, item.qid);
        urls = await Promise.all([p.img.lead, p.img.body].filter((x): x is string => !!x).map((x) => treeImage(x)));
      } else if (item.problemImg) {
        own = URL.createObjectURL(await fetchAiPhoto(item.id, 'p'));
        urls = [own];
      }
      if (alive) setImgs(urls);
      else if (own) URL.revokeObjectURL(own);
    };
    let own: string | null = null;
    load().catch(() => alive && setFailed(true));
    return () => {
      alive = false;
      if (own) URL.revokeObjectURL(own);
    };
  }, [item]);
  if (failed || (imgs && !imgs.length)) return <div className="ai-note">問題を表示できません（写真は 3 日で消えます）</div>;
  if (!imgs) return <div className="ai-px ai-paper ai-paper-ph">読み込み中…</div>;
  return <div className="ai-px ai-paper">{imgs.map((u) => <img key={u} src={u} alt="問題" />)}</div>;
}

const RATINGS: { r: AiRating; label: string }[] = [
  { r: '◎', label: 'とても役立った' },
  { r: '○', label: '役立った' },
  { r: '△', label: 'いまいち' },
  { r: '×', label: '役立たなかった' },
];
type OnRated = (id: string, rating: AiRating, reason: string | null) => void;

/** 返事の評価（◎ ○ △ ×・理由は任意）。記録に載り、AI塩谷βの直しに使う */
function RateBox({ item, onRated }: { item: AiItem; onRated: OnRated }) {
  const [rating, setRating] = useState<AiRating | null>(item.myRating);
  const [reason, setReason] = useState(item.myReason ?? '');
  const [state, setState] = useState<'idle' | 'sending' | 'ng'>('idle');
  const dirty = rating !== item.myRating || reason.trim() !== (item.myReason ?? '');
  const send = async () => {
    if (!rating) return;
    setState('sending');
    try {
      const r = await rateAi(item.id, rating, reason.trim());
      onRated(item.id, r.rating, r.reason);
      setState('idle');
    } catch {
      setState('ng');
    }
  };
  return (
    <div className="ai-block ai-rate">
      <span className="ai-label">この返事はどうだった？</span>
      <div className="ai-seg" role="radiogroup" aria-label="評価">
        {RATINGS.map((x) => (
          <button key={x.r} type="button" role="radio" aria-checked={rating === x.r} aria-label={x.r + ' ' + x.label} className={'ai-px ai-chip ai-rate-chip' + (rating === x.r ? ' is-on' : '')} onClick={() => setRating(x.r)}>
            {x.r}
          </button>
        ))}
      </div>
      <span className="ai-tiny">{RATINGS.map((x) => x.r + ' ' + x.label).join('　')}</span>
      {rating && (
        <div className="ai-px ai-frame">
          <textarea className="ai-px ai-field ai-idea ai-rate-why" value={reason} maxLength={200} placeholder="理由（なくてもよい）" aria-label="理由" onChange={(e) => setReason(e.target.value)} />
        </div>
      )}
      {state === 'ng' && <div className="ai-note" role="alert">送れませんでした。もう一度押してください</div>}
      {rating && (dirty || state === 'sending'
        ? <button type="button" className="ai-px ai-small" disabled={state === 'sending'} onClick={() => void send()}>{state === 'sending' ? '送っています…' : item.myRating ? '評価を送り直す' : '評価を送る'}</button>
        : <span className="ai-tiny" role="status">評価を送りました（ありがとう）</span>)}
    </div>
  );
}

function ReplyCard({ item, onRated }: { item: AiItem; onRated: OnRated }) {
  const [showQ, setShowQ] = useState(false);
  const r = item.reply;
  const quote = (q: string) => (q ? <span className="ai-q">「{q.replace(/^「|」$/g, '')}」</span> : null);
  return (
    <>
      <div className="ai-px ai-frame">
        <div className="ai-px ai-card">
          <div className="ai-card-head">
            <span>{md(item.createdAt)} ・ {item.label}</span>
            {(item.qid || item.problemImg) && (
              <button type="button" className="ai-link" onClick={() => setShowQ((v) => !v)} aria-expanded={showQ}>問題を見る</button>
            )}
          </div>
          {showQ && <Problem item={item} />}
          {item.text && <p className="ai-mine">自分の考え: {item.text}</p>}
          {item.status === 'pending' && <p className="ai-body">返事待ち</p>}
          {item.status === 'dropped' && <p className="ai-body">先生から直接返します</p>}
          {item.status === 'expired' && <p className="ai-body">写真の期限が切れました</p>}
          {item.status === 'answered' && r && (
            <>
              {r.wrong.length > 0 && (
                <ReplySection color="#FF7A45" title={item.kind === 'self_check' ? 'ここを確かめる' : item.kind === 'first_step' ? 'ここに注目' : 'ここが違う'}>
                  {r.wrong.map((w, i) => <p key={i} className="ai-body">{quote(w.quote)}{w.why}</p>)}
                </ReplySection>
              )}
              {r.read.length > 0 && (
                <ReplySection color="#2DF4C6" title="ここをこう読む">
                  {r.read.map((x, i) => <p key={i} className="ai-body">{quote(x.quote)}{x.how}</p>)}
                </ReplySection>
              )}
              {r.next && (
                <ReplySection color="#EAFBFF" title="次にやること">
                  <p className="ai-body">{r.next}</p>
                </ReplySection>
              )}
              {item.photoNote && <p className="ai-tiny">{item.photoNote}</p>}
            </>
          )}
        </div>
      </div>
      {item.status === 'answered' && r && <RateBox item={item} onRated={onRated} />}
    </>
  );
}

const statusText = (it: AiItem) => (it.status === 'answered' ? '返事あり' : it.status === 'dropped' ? '先生から' : it.status === 'expired' ? '期限切れ' : '返事待ち');

export function AiScreen({ subject, qid = null, openId = null, onBack, onUnread }: Props) {
  const [tab, setTab] = useState<'ask' | 'reply'>(openId ? 'reply' : 'ask');
  const [sent, setSent] = useState(false);
  const [list, setList] = useState<AiList | null>(null);
  const [listError, setListError] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(openId);

  const reqNo = useRef(0); // いちばん新しい一覧の応答だけ使う
  const load = useCallback((read: string | null) => {
    const n = ++reqNo.current;
    setListError(false);
    fetchAiList(read)
      .then((l) => {
        if (n !== reqNo.current) return;
        setList(l);
        onUnread(l.unread);
      })
      .catch(() => n === reqNo.current && setListError(true));
  }, [onUnread]);

  // 開いたとき 1 回（今日の残りと、返事のタブの中身）。返事のタブでは開いている件を既読にする
  useEffect(() => {
    load(openId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const items = list?.items ?? [];
  // 開く件: 指定（通知・押した）→ いちばん新しい未読の返事 → いちばん新しい件
  const shownId = openItem ?? items.find((i) => !i.read && i.status !== 'pending')?.id ?? items[0]?.id ?? null;
  const shown = items.find((i) => i.id === shownId) ?? null;
  const goReply = () => {
    setTab('reply');
    setSent(false);
    if (shownId) setOpenItem(shownId); // 既読にした件を開いたままにする（次の未読に飛ばない）
    load(shownId);
  };
  const pick = (id: string) => {
    setOpenItem(id);
    const it = items.find((i) => i.id === id);
    if (it && !it.read && it.status !== 'pending') load(id);
  };

  return (
    <div className={`${rootClass()} ai-root`}>
      <div className="ai-screen">
        <div className="ai-head">
          <button type="button" className="ai-px ai-back" aria-label="もどる" onClick={onBack}>
            <span className="ai-px"><BackIcon /></span>
          </button>
          <span className="ai-title">{AI_NAME}</span>
        </div>
        <div className="ai-tabs">
          <button type="button" className={`ai-px ai-tab${tab === 'ask' ? ' is-on' : ''}`} aria-pressed={tab === 'ask'} onClick={() => { setTab('ask'); setSent(false); }}>聞く</button>
          <button type="button" className={`ai-px ai-tab${tab === 'reply' ? ' is-on' : ''}`} aria-pressed={tab === 'reply'} onClick={goReply}>返事</button>
        </div>

        {tab === 'ask' && sent && (
          <>
            <div className="ai-sent">
              <div className="ai-sent-icon">
                <div className="ai-px ai-cube-b ai-cube-big"><div className="ai-px ai-cube-f"><AiBubble size={40} /></div></div>
              </div>
              <span className="ai-sent-t" role="status">受け付けました</span>
              <span className="ai-sent-s">返事が届いたら LINE で知らせます</span>
            </div>
            <button type="button" className="ai-px ai-back-wide" onClick={onBack}><span className="ai-px">もどる</span></button>
          </>
        )}
        {tab === 'ask' && !sent && (
          <AskTab
            subject={subject}
            initialQid={qid}
            remaining={list ? list.remaining : null}
            onSent={(r) => {
              setSent(true);
              setList((l) => (l ? { ...l, remaining: r.remaining ?? l.remaining } : l));
            }}
          />
        )}

        {tab === 'reply' && (
          <>
            {listError && <div className="ai-note">読み込めませんでした。<button type="button" className="ai-link" onClick={() => load(shownId)}>もう一度</button></div>}
            {!list && !listError && <div className="ai-note">読み込み中…</div>}
            {list && !items.length && <div className="ai-note">まだ質問はありません</div>}
            {list && openItem && !shown && <div className="ai-note">この返事は見つかりません</div>}
            {shown && (
              <ReplyCard
                key={shown.id}
                item={shown}
                onRated={(id, myRating, myReason) => setList((l) => (l ? { ...l, items: l.items.map((i) => (i.id === id ? { ...i, myRating, myReason } : i)) } : l))}
              />
            )}
            {items.length > (shown ? 1 : 0) && (
              <div className="ai-hist">
                <span className="ai-label">これまで</span>
                {items.filter((i) => i.id !== shownId).map((i) => (
                  <button key={i.id} type="button" className="ai-px ai-hist-row" onClick={() => pick(i.id)}>
                    <span>{md(i.createdAt)} ・ {i.label}</span>
                    <span className={i.status === 'answered' ? 'is-ans' : ''}>{!i.read && i.status !== 'pending' ? '● ' : ''}{statusText(i)}</span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
