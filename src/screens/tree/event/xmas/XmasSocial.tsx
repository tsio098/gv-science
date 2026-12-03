/**
 * クリスマス — シークレットサンタ（E09）と友達を誘う（E08）。
 *   シークレットサンタ（送る専用・vault 実装手順_クリスマス §13 の 6）: マーク演習のあと 5% で届いた箱（1 人 1 回・12/22 に未取得なら必ず）を、
 *     相手（学年＋ニックネーム・自分と先生は除く）を選んで、ひとこと 6 つから 1 つ添えて贈る。中身は贈った人にも分からない。12/23 までに贈らなかった箱は消える。
 *     届いた箱は開けた人だけに中身（ランキングのアイコンの飾り 6 種）が見える。贈り主は 12/24 の点灯式で明かす（ここでは出さない）。
 *     はじめて開けた飾りはそのままアイコンに付く（Proxy）・ここで付け替え・外せる（イベントの後もずっと）
 *   友達を誘う（§13 の 4・11-05 先生）: 相手を選ぶと、相手の公式ラインから招待のカードが届く（Proxy が push・shareTargetPicker は使わない）。同じ相手に 1 回・1 日の上限あり
 * 動きは transform だけ（開けた飾りが少し大きくなって戻る）・止まっても中身は見える
 */
import { useEffect, useMemo, useState } from 'react';
import type { XmasState } from '../../../../lib/treeApi';
import { TreeApiError, fetchXmasDeco, fetchXmasGiftTargets, gradeLabel, openXmasGift, sendXmasGift, sendXmasInvite, setXmasDeco } from '../../../../lib/treeApi';
import { DECO_NAME, DECO_RARE, DecoArt, useDecoPaths } from './XmasDeco';
import { PxBack, XMAS_ASSET } from './XmasParts';
import type { XmasEntry, XmasSub, XmasSubProps } from './xmasTypes';
import '../../../../styles/tree-xmas.css';
import '../../../../styles/tree-xmas-social.css';

/** 贈るときに添えるひとこと（Proxy の note 0〜5・11-05 先生 OK）。設定行に 6 つ入っていればそちら */
const NOTES = ['いつも おつかれさま', 'いっしょに がんばろう', 'メリークリスマス！', '本番まで あと少し', 'きみなら できる', 'よいお年を'];
const notesOf = (st: XmasState) => (st.config?.notes?.length === NOTES.length ? st.config.notes : NOTES);
const TILE_COLORS = ['#FF7AB8', '#4FC3FF', '#2DF4C6', '#FFD84A', '#D08BFF'];

/* ── E01 の下のボックスに足す入口 ── */
export const socialEntry: XmasEntry = (p) => <SocialEntry {...p} />;

function SocialEntry({ state, open }: { state: XmasState; open: (sub: XmasSub) => void }) {
  const isOpen = state.event?.phase === 'open';
  const unsent = isOpen && state.gift?.state === 'unsent';
  const recv = state.received ?? [];
  const closed = recv.filter((g) => !g.opened).length;
  const rows = [];
  if (unsent) {
    rows.push(
      <button key="send" type="button" className="xm-btn2 xm-px2 xms-entry is-present" onClick={() => open('gift')}>
        <span className="xm-arc xms-chip" style={{ background: '#FF3B53', color: '#1A0004' }}>PRESENT</span>
        <span className="xm-dot">プレゼントの箱を贈る</span>
      </button>,
    );
  }
  if (closed > 0) {
    rows.push(
      <button key="recv" type="button" className="xm-btn2 xm-px2 xms-entry is-present" onClick={() => open('gift')}>
        <span className="xm-arc xms-chip" style={{ background: '#FFD86B', color: '#1A0E00' }}>FOR YOU</span>
        <span className="xm-dot">届いた箱を開ける</span>
        {closed > 1 && <span className="xm-arc" style={{ marginLeft: 'auto', fontSize: 9 }}>×{closed}</span>}
      </button>,
    );
  } else if (recv.length > 0) {
    rows.push(
      <button key="deco" type="button" className="xm-btn2 xm-px2 xms-entry" onClick={() => open('gift')}>
        <span className="xm-dot">もらった飾り</span>
        <span className="xm-arc" style={{ marginLeft: 'auto', fontSize: 8 }}>▶</span>
      </button>,
    );
  }
  if (isOpen) {
    rows.push(
      <button key="invite" type="button" className="xms-link xm-dot" onClick={() => open('invite')}>
        友達を誘う
      </button>,
    );
  }
  return rows.length ? <>{rows}</> : null;
}

/* ── 共通: 見出し・相手の一覧 ── */
function Head({ en, ja, onBack }: { en: string; ja: string; onBack: () => void }) {
  return (
    <div className="xm-page-head">
      <button type="button" className="xm-iconbtn xm-px2" aria-label="ツリーへ戻る" onClick={onBack}>
        <PxBack />
      </button>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <span className="xm-arc" style={{ fontSize: 8, color: '#FF8A98' }}>{en}</span>
        <span className="xm-dot" style={{ fontSize: 18 }}>{ja}</span>
      </span>
    </div>
  );
}

type Target = { key: string; grade: string; nickname: string };
function useTargets() {
  const [list, setList] = useState<Target[] | null>(null);
  const [err, setErr] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    let alive = true;
    setErr(false);
    fetchXmasGiftTargets()
      .then((r) => alive && setList(r.targets ?? []))
      .catch(() => alive && setErr(true));
    return () => {
      alive = false;
    };
  }, [n]);
  return { list, err, retry: () => setN((x) => x + 1) };
}

function TargetPicker({ list, err, retry, pick, onPick, done }: { list: Target[] | null; err: boolean; retry: () => void; pick: string | null; onPick: (k: string) => void; done?: Set<string> }) {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const s = q.trim();
    return (list ?? []).filter((t) => !s || t.nickname.includes(s) || t.grade.includes(s));
  }, [list, q]);
  if (err) {
    return (
      <div className="xm-row">
        <span className="xm-note xm-dot">一覧を読み込めませんでした。</span>
        <button type="button" className="xm-btn2 xm-px2" style={{ marginLeft: 'auto' }} onClick={retry}>
          <span className="xm-dot" style={{ fontSize: 12 }}>もう一度</span>
        </button>
      </div>
    );
  }
  if (!list) return <span className="xm-note xm-dot">読み込み中…</span>;
  return (
    <>
      {list.length > 8 && (
        <input className="xm-input xms-search" type="search" placeholder="ニックネームでさがす" value={q} onChange={(e) => setQ(e.target.value)} aria-label="ニックネームでさがす" />
      )}
      <div className="xms-people" role="listbox" aria-label="相手">
        {shown.map((t, i) => {
          const on = pick === t.key;
          const sent = !!done?.has(t.key);
          return (
            <button key={t.key} type="button" role="option" aria-selected={on} disabled={sent} className={`xms-person xm-px2${on ? ' is-on' : ''}`} onClick={() => onPick(t.key)}>
              <span className="xms-tile xm-px2" style={{ background: TILE_COLORS[i % TILE_COLORS.length] }}>{[...t.nickname][0]}</span>
              <span className="xm-dot xms-grade">{gradeLabel(t.grade)}</span>
              <span className="xm-dot xms-name">{t.nickname}</span>
              {sent && <span className="xm-arc" style={{ marginLeft: 'auto', fontSize: 7, color: '#9FE6F2' }}>SENT</span>}
            </button>
          );
        })}
        {!shown.length && <span className="xm-note xm-dot">見つかりません</span>}
      </div>
    </>
  );
}

/* ── シークレットサンタ（E09）── */
export function XmasGiftScreen({ state, reload, onClose }: XmasSubProps) {
  const isOpen = state.event?.phase === 'open';
  const staff = !!state.staff;
  const canSend = isOpen && state.gift?.state === 'unsent';
  const notes = notesOf(state);
  const t = useTargets();
  const [to, setTo] = useState<string | null>(null);
  const [note, setNote] = useState(0);
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const recv = state.received ?? [];
  /** 開けた中身（この画面で開けた分）*/
  const [opened, setOpened] = useState<Record<string, string>>({});
  const [opening, setOpening] = useState<string | null>(null);
  const [deco, setDeco] = useState<{ items: string[]; deco: string | null } | null>(null);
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
  const toName = target ? `${gradeLabel(target.grade)} ${target.nickname}` : '';

  const send = async () => {
    if (!to || sending) return;
    setSending(true);
    setMsg(null);
    try {
      await sendXmasGift(to, note);
      setSentTo(toName);
      void reload();
    } catch (e) {
      const c = e instanceof TreeApiError ? e.code : '';
      setMsg(
        c === 'ALREADY_SENT' ? 'この箱はもう贈りました。' : c === 'EVENT_CLOSED' || c === 'NO_GIFT' ? '箱はもう贈れません。' : c === 'BAD_TARGET' ? 'この相手には贈れません。' : '贈れませんでした。通信状況を確かめて、もう一度押してください。',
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
      setMsg('開けられませんでした。通信状況を確かめて、もう一度押してください。');
    } finally {
      setOpening(null);
    }
  };

  const wear = async (item: string) => {
    if (wearBusy) return;
    setWearBusy(true);
    try {
      const r = await setXmasDeco(deco?.deco === item ? null : item);
      setDeco((d) => (d ? { ...d, deco: r.deco } : { items: [item], deco: r.deco }));
    } catch {
      setMsg('付けられませんでした。もう一度押してください。');
    } finally {
      setWearBusy(false);
    }
  };

  return (
    <div className="xm-root">
      <img className="xm-dockbg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      <div className="xm-page is-sheet">
        <div className="xm-page-body">
          <Head en="SECRET SANTA" ja="シークレットサンタ" onBack={onClose} />

          {sentTo || (state.gift?.state === 'sent' && !canSend) ? (
            <div className="xm-box xms-card" role="status">
              <span className="xm-arc xms-head" style={{ color: '#FF8A98' }}>SENT!</span>
              <span className="xm-dot" style={{ fontSize: 16, lineHeight: 1.5 }}>
                {sentTo && <span className="xm-ph">{sentTo} に</span>}
                <span className="xm-ph">プレゼントの箱を贈った</span>
              </span>
              <span className="xm-note xm-dot">
                <span className="xm-ph">中身はあなたには分からないまま。</span>
                <span className="xm-ph">相手が開けると、相手だけに見える</span>
              </span>
            </div>
          ) : canSend ? (
            <div className="xm-box xms-card">
              <span className="xm-arc xms-head" style={{ color: '#FF8A98' }}>PRESENT BOX!</span>
              <span className="xm-dot" style={{ fontSize: 16, lineHeight: 1.5 }}>プレゼントの箱が届いた</span>
              <span className="xm-note xm-dot">
                <span className="xm-ph">だれかに贈ろう。中身は</span>
                <span className="xm-ph">あなたにも分からない。</span>
                <span className="xm-ph">開けた人だけが知っている</span>
              </span>
              <span className="xm-dot" style={{ fontSize: 14 }}>
                だれに贈る？
                <span className="xm-note" style={{ marginLeft: 6 }}>（相手には 12/24 の点灯式まで、あなたの名前は出ない）</span>
              </span>
              <TargetPicker list={t.list} err={t.err} retry={t.retry} pick={to} onPick={setTo} />
              <div className="xms-notes" role="radiogroup" aria-label="ひとこと">
                {notes.map((n, i) => (
                  <button key={i} type="button" role="radio" aria-checked={note === i} className={`xms-note xm-px2${note === i ? ' is-on' : ''}`} onClick={() => setNote(i)}>
                    <span className="xm-dot">{n}</span>
                  </button>
                ))}
              </div>
              <button type="button" className="xm-cta xm-px2" disabled={!to || sending || staff} onClick={() => void send()}>
                <span className="xm-px2" style={{ background: !to || staff ? undefined : '#FF3B53', color: !to || staff ? undefined : '#1A0004' }}>
                  <span className="xm-dot" style={{ fontSize: 15 }}>
                    {staff ? '先生用アカウントは贈れません' : sending ? '贈っています…' : to ? `${toName} に贈る` : '贈る相手をえらぶ'}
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
                  <span className="xm-arc xm-px2 xms-chip" style={{ background: '#FFD86B', color: '#1A0E00' }}>FOR YOU</span>
                  <span className="xm-dot xm-note" style={{ marginLeft: 'auto' }}>
                    From <span className="xm-arc" style={{ fontSize: 9 }}>???</span> · 点灯式でわかる
                  </span>
                </div>
                {g.note != null && notes[g.note] && <span className="xm-dot xms-says">「{notes[g.note]}」</span>}
                {!item ? (
                  <>
                    <span className="xm-dot" style={{ fontSize: 16, lineHeight: 1.5 }}>
                      <span className="xm-ph">だれかから</span>
                      <span className="xm-ph">プレゼントの箱が</span>
                      <span className="xm-ph">届いた</span>
                    </span>
                    <button type="button" className="xm-cta xm-px2" disabled={opening === g.id} onClick={() => void openBox(g.id)}>
                      <span className="xm-px2">
                        <span className="xm-dot" style={{ fontSize: 16 }}>{opening === g.id ? '開けています…' : '開ける'}</span>
                      </span>
                    </button>
                  </>
                ) : (
                  <div className="xm-row" style={{ gap: 14 }}>
                    <span className={`xms-art${opened[g.id] ? ' is-new' : ''}`}>
                      <span className="xms-art-tile xm-px2" />
                      <DecoArt item={item} size={88} paths={paths} />
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                      {rare && (
                        <span className="xm-arc" style={{ fontSize: 7, color: rare[1] }}>
                          {rare[0]}
                        </span>
                      )}
                      <span className="xm-dot" style={{ fontSize: 16 }}>{DECO_NAME[item] ?? item}</span>
                      <span className="xm-note xm-dot">ランキングのあなたのアイコンに付けられる</span>
                      <button type="button" className={`xm-btn2 xm-px2${worn ? ' is-on' : ''}`} disabled={wearBusy || !deco} aria-pressed={worn} onClick={() => void wear(item)}>
                        <span className="xm-dot" style={{ fontSize: 12 }}>{worn ? '付けている · 外す' : 'アイコンに付ける'}</span>
                      </button>
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {msg && <p className="xm-msg xm-dot" style={{ margin: 0 }}>{msg}</p>}
        </div>
      </div>
    </div>
  );
}

/* ── 友達を誘う（E08）── */
const INVITE_ERR: Record<string, string> = {
  ALREADY_INVITED: 'この友達にはもう送りました。',
  DAILY_LIMIT: '今日はもう送れません。また明日。',
  PUSH_FAILED: '送れませんでした（相手が公式ラインを友だち追加していない可能性があります）。',
  NOT_READY: 'いまは送れません。先生に知らせてください。',
  EVENT_CLOSED: 'イベントの期間が終わりました。',
  BAD_TARGET: 'この相手には送れません。',
};

export function XmasInviteScreen({ state, onClose }: XmasSubProps) {
  const staff = !!state.staff;
  const isOpen = state.event?.phase === 'open';
  const t = useTargets();
  const [to, setTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const [msg, setMsg] = useState<string | null>(null);
  const [left, setLeft] = useState<string | null>(null);

  const send = async () => {
    if (!to || sending) return;
    setSending(true);
    setMsg(null);
    try {
      const r = await sendXmasInvite(to);
      setDone((d) => new Set(d).add(to));
      setLeft(`今日 ${r.sentToday} / ${r.daily}`);
      setTo(null);
      setMsg('送りました。');
    } catch (e) {
      const c = e instanceof TreeApiError ? e.code : '';
      if (c === 'ALREADY_INVITED') setDone((d) => new Set(d).add(to));
      setMsg(INVITE_ERR[c] ?? '送れませんでした。通信状況を確かめて、もう一度押してください。');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="xm-root">
      <img className="xm-dockbg xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" draggable={false} />
      <div className="xm-page is-sheet">
        <div className="xm-page-body">
          <Head en="INVITE" ja="友達を誘う" onBack={onClose} />
          <div className="xm-box xms-card">
            <span className="xm-dot" style={{ fontSize: 15, lineHeight: 1.6 }}>
              <span className="xm-ph">誘った友達が</span>
              <span className="xm-ph" style={{ color: '#FFE9A0' }}>初めてマーク演習に挑戦</span>
              <span className="xm-ph">すると、ふたりの灯りが</span>
              <span className="xm-ph" style={{ color: '#FFE9A0' }}>光の糸</span>
              <span className="xm-ph">でつながる</span>
            </span>
            <span className="xm-note xm-dot">
              <span className="xm-ph">10〜11 月に遊んでいなかった友達なら、最初のオーナメントは 2 個分。</span>
              <span className="xm-ph">入れるのは GV Science の生徒だけ</span>
            </span>
          </div>
          {isOpen && (
            <div className="xm-box xms-card">
              <TargetPicker list={t.list} err={t.err} retry={t.retry} pick={to} onPick={setTo} done={done} />
              {left && <span className="xm-note xm-dot">{left}</span>}
              <button type="button" className="xm-cta xm-px2" disabled={!to || sending || staff} onClick={() => void send()}>
                <span className="xm-px2" style={{ background: !to || staff ? undefined : '#06C755', color: !to || staff ? undefined : '#FFFFFF' }}>
                  <span className="xm-dot" style={{ fontSize: 15 }}>{staff ? '先生用アカウントは送れません' : sending ? '送っています…' : 'LINE で送る'}</span>
                </span>
              </button>
            </div>
          )}
          {msg && <p className="xm-msg xm-dot" style={{ margin: 0 }}>{msg}</p>}
        </div>
      </div>
    </div>
  );
}
