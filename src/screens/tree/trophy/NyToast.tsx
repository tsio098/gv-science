/**
 * お正月「RULE THE WAVES」の通知 22 枚（ボード ⑩ R02・12-18 先生 OK）。
 * 札の組み立て・色・動きはボードの t()（png_nb/newyear/codex/trophy_ticket_1218/make/r02.py・gen.py）をそのまま写した（CSS は tree-ny-toast.css）。
 * 絵は public/tree/newyear/toast/（ボードの絵と同じ sha256）・道具は items/・ボスは board/。音は event/newyear/nySfx.ts（useToasts が鳴らす）。
 * 基底の形 = 最後の形。止まったら .is-done で動きを外す（クリスマスの通知と同じ）
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { toastSpeed } from './labSpeed';
import { toastWidth, type NyLook, type ToastItem } from './toastQueue';
import '../../../styles/tree-ny-toast.css';

const A = '/tree/newyear/toast/';
type Tone = 'E' | 'L' | 'H' | 'F' | 'Z' | 'N' | 'R' | 'G' | 'T' | 'M';

const GOLD = 'linear-gradient(180deg,#FFFFFF 0%,#FFF7D6 30%,#FFD86B 52%,#B07A1E 52%,#F2B83A 74%,#FFF0B0 100%)';
const REDC = 'linear-gradient(180deg,#FFFFFF 0%,#FFD6DC 30%,#FF5A6E 52%,#B3203E 52%,#D8405A 72%,#FFB0BC 100%)';
const TIN = 'linear-gradient(180deg,#FFFFFF 0%,#E4E8D8 30%,#A9B09A 52%,#6E7560 52%,#8A927A 72%,#C7CDB5 100%)';
const CY = 'linear-gradient(180deg,#FFFFFF 0%,#C9FAFF 30%,#00E5FF 52%,#0089A8 52%,#2CC8E0 74%,#B8F7FF 100%)';
const PUR = 'linear-gradient(180deg,#FFFFFF 0%,#F1E6FF 30%,#C9A2FF 52%,#8A4FE0 52%,#A870F0 74%,#E6D2FF 100%)';
const BLUE = 'linear-gradient(180deg,#FFFFFF 0%,#D6E4FF 30%,#4F8BFF 52%,#2C5FD0 52%,#6EA0FF 74%,#D6E4FF 100%)';
/** 枠・光・見出し・地・判・残り時間の点線（ボードの FR・GL・CH・BGS・STC・TC）*/
const FR: Record<Tone, string> = {
  E: 'linear-gradient(120deg,#E8323C 0 30%,#FFFFFF 30% 46%,#FFD86B 46% 100%)',
  L: 'linear-gradient(120deg,#FF8A3C 0%,#E8323C 100%)',
  H: 'linear-gradient(120deg,#C77DFF 0%,#4F8BFF 50%,#00E5FF 100%)',
  F: 'linear-gradient(90deg,#FFD84A 0 14px,#FF5A6E 14px calc(100% - 14px),#FFD84A calc(100% - 14px))',
  Z: '#A9B09A',
  N: 'linear-gradient(120deg,#00E5FF 0%,#4F8BFF 100%)',
  R: 'linear-gradient(120deg,#FF5068 0%,#FFB0BC 100%)',
  G: 'linear-gradient(120deg,#FFF3C4 0%,#FFD86B 50%,#C9790A 100%)',
  T: 'linear-gradient(90deg,#FF5068 0 34%,#7A3A9A 34% 42%,#4F8BFF 42% 100%)',
  M: 'linear-gradient(120deg,#4F8BFF 0%,#F1F7FF 46%,#FF5068 100%)',
};
const GL: Record<Tone, string> = {
  E: 'rgba(255,138,60,.5)', L: 'rgba(255,138,60,.45)', H: 'rgba(199,125,255,.5)', F: 'rgba(255,90,110,.55)', Z: 'rgba(169,176,154,.3)', N: 'rgba(0,229,255,.4)',
  R: 'rgba(255,80,104,.5)', G: 'rgba(255,216,107,.6)', T: 'rgba(79,139,255,.5)', M: 'rgba(79,139,255,.55)',
};
const CH: Record<Tone, string> = { E: GOLD, L: GOLD, H: PUR, F: GOLD, Z: TIN, N: CY, R: REDC, G: GOLD, T: BLUE, M: BLUE };
const BGS: Partial<Record<Tone, string>> = {
  Z: 'linear-gradient(180deg,#2B3026,#14170F)', F: 'linear-gradient(180deg,#3A0A18,#14040A)', G: 'linear-gradient(180deg,#4A0C16,#16040A)',
};
const STC: Partial<Record<Tone, CSSProperties>> = {
  F: { background: '#FFD84A', color: '#5A0A1C', boxShadow: '3px 3px 0 #7A0C24' },
  H: { background: '#3D74B8', color: '#EAF6FF', boxShadow: '3px 3px 0 #02050E' },
  Z: { background: '#A9B09A', color: '#181B12', boxShadow: '3px 3px 0 #4C523F' },
  G: { background: '#E8323C', color: '#FFFFFF', boxShadow: '3px 3px 0 #5A0A1C' },
};
const TC: Record<Tone, string> = { E: '#FFD86B', L: '#FFD86B', H: '#C77DFF', F: '#FF5A6E', Z: '#A9B09A', N: '#00E5FF', R: '#FF5068', G: '#FFD86B', T: '#4F8BFF', M: '#9FC0FF' };

/** 札ごとの色・アイコンの動き・地の飾り・外の飾り・枠の揺れ（ボード R02 の s1〜s4）*/
const LOOK: Record<NyLook, { k: Tone; ic?: string; inner?: 'wave' | 'fog' | 'sheen' | 'start' | 'dark'; outer?: ('bub' | 'burst' | 'conf' | 'saca' | 'bub1')[]; body?: 'shake' | 'shake2' }> = {
  event: { k: 'E', inner: 'wave', outer: ['bub', 'burst'] },
  secret: { k: 'H', inner: 'fog', outer: ['bub', 'burst'] },
  first: { k: 'F', outer: ['burst'], body: 'shake' },
  oops: { k: 'Z', ic: 'nt-tilt', outer: ['bub1'] },
  result: { k: 'N', ic: 'nt-hoist', inner: 'wave' },
  victory: { k: 'G', inner: 'sheen', outer: ['burst', 'conf', 'saca'] },
  ticket: { k: 'G', ic: 'nt-drop2', inner: 'sheen', outer: ['burst'] },
  mini: { k: 'M', ic: 'nt-drop2', outer: ['burst'] },
  entry: { k: 'N', ic: 'nt-spin' },
  last: { k: 'L', ic: 'nt-slide', inner: 'wave' },
  team: { k: 'R', ic: 'nt-slam' },
  draft: { k: 'N', ic: 'nt-unroll' },
  start: { k: 'E', ic: 'nt-horai', inner: 'start' },
  taken: { k: 'T', body: 'shake2' },
  taken3: { k: 'T', body: 'shake2' },
  day: { k: 'N' },
  lose: { k: 'R', ic: 'nt-coin' },
  held: { k: 'G', ic: 'nt-coin' },
  boss: { k: 'N', ic: 'nt-rise', inner: 'dark', body: 'shake' },
  down: { k: 'R', ic: 'nt-sink', inner: 'wave', outer: ['burst', 'bub'] },
  supply: { k: 'N', ic: 'nt-slide', outer: ['bub'] },
  captured: { k: 'R' },
};

const Ph = ({ text }: { text: string }) => (
  <>
    {text.split('|').map((x, i) => (
      <span key={i} className="nt-ph">
        {x}
      </span>
    ))}
  </>
);
const pix = (src: string, w: number, h: number, style?: CSSProperties) => <img className="nt-pix" src={src} alt="" width={w} height={h} style={{ width: w, height: h, ...style }} />;
const plain = (src: string, w: number, h: number) => <img src={src} alt="" width={w} height={h} style={{ display: 'block', width: w, height: h, maxWidth: 'none' }} />;

/** FIRST の杯（ボード gen.py の cupF・赤）*/
const DF = 'M3 2H13V3H15V6H14V7H12V8H11V9H10V10H9V12H11V13H12V15H4V13H5V12H7V10H6V9H5V8H4V7H2V6H1V3H3ZM2 4V6H4V4ZM12 4V6H14V4Z';
const DZ = 'M3 2H13V3H14V4H13V5H12V8H11V9H10V10H9V12H11V13H12V15H4V13H5V12H7V10H6V9H5V8H4V7H2V6H1V3H3ZM2 4V6H4V4Z';
const grad = (id: string, s: [number, string][]) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    {s.map(([o, c], i) => (
      <stop key={i} offset={o} stopColor={c} />
    ))}
  </linearGradient>
);
function CupF({ s }: { s: number }) {
  return (
    <svg viewBox="0 1 17 16" width={s} height={s} aria-hidden="true" style={{ overflow: 'visible', display: 'block' }}>
      <defs>
        {grad('nt-f', [[0, '#FFFFFF'], [0.22, '#FFD6DC'], [0.5, '#FF5A6E'], [0.5, '#7A0C24'], [0.62, '#B3203E'], [1, '#FFB0BC']])}
        {grad('nt-fs', [[0, '#6A1024'], [1, '#22040C']])}
      </defs>
      <path transform="translate(1 1)" d={DF} fillRule="evenodd" fill="url(#nt-fs)" stroke="#06121A" strokeWidth=".7" style={{ paintOrder: 'stroke' }} />
      <path d={DF} fillRule="evenodd" fill="url(#nt-f)" stroke="#06121A" strokeWidth=".7" style={{ paintOrder: 'stroke' }} />
    </svg>
  );
}
/** OOPS の杯（cupZ・ひびの入った錫）*/
function CupZ({ s }: { s: number }) {
  return (
    <svg viewBox="0 1 18 16" width={s} height={s} aria-hidden="true" style={{ overflow: 'visible', display: 'block' }}>
      <defs>
        {grad('nt-z', [[0, '#FFFFFF'], [0.22, '#E4E8D8'], [0.5, '#A9B09A'], [0.5, '#4C523F'], [0.62, '#6E7560'], [1, '#C7CDB5']])}
        {grad('nt-zs', [[0, '#4A5040'], [1, '#181B12']])}
      </defs>
      <path transform="translate(1 1)" d={DZ} fillRule="evenodd" fill="url(#nt-zs)" stroke="#06121A" strokeWidth=".7" style={{ paintOrder: 'stroke' }} />
      <path d={DZ} fillRule="evenodd" fill="url(#nt-z)" stroke="#06121A" strokeWidth=".7" style={{ paintOrder: 'stroke' }} />
      <path d="M8 2.2V3.6H9V4.9H7.9V6.4" fill="none" stroke="#06121A" strokeWidth=".6" />
    </svg>
  );
}
/** 裏返るマス（赤 = 自分のチーム → 青 = 取った側・ボードの flip）*/
const HX = 'M12 1H36L47 21L36 41H12L1 21Z';
function Hx({ c, s, cls }: { c: string; s: number; cls: string }) {
  return (
    <svg className={cls} viewBox="0 0 48 42" width={s} height={Math.round((s * 42) / 48)} aria-hidden="true" style={{ display: 'block', position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      <path d={HX} fill={c} stroke="#02050E" strokeWidth="2" />
      <path d="M14 5H34L42 19" fill="none" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="3" />
    </svg>
  );
}
const Flip = ({ s, n = '' }: { s: number; n?: string }) => (
  <span style={{ position: 'relative', display: 'block', width: s, height: Math.round((s * 42) / 48) }}>
    <Hx c="#FF5068" s={s} cls={`nt-hxa ${n}`} />
    <Hx c="#4F8BFF" s={s} cls={`nt-hxb ${n}`} />
  </span>
);
const CONF: [number, string, number][] = [[20, '#E8323C', 1.2], [58, '#FFFFFF', 1.35], [96, '#FFD86B', 1.25], [140, '#FFFFFF', 1.5], [182, '#E8323C', 1.3], [222, '#FFD86B', 1.45], [262, '#FFFFFF', 1.2], [284, '#E8323C', 1.55]];

function icon(look: NyLook, img?: string): ReactNode {
  switch (look) {
    case 'event':
    case 'secret':
      return plain(`${A}cup.png`, 39, 42);
    case 'first':
      return <CupF s={38} />;
    case 'oops':
      return <CupZ s={36} />;
    case 'result':
      return pix(`${A}flag.png`, 48, 48);
    case 'victory':
    case 'team':
      return pix(`${A}castle.png`, 44, 44);
    case 'ticket':
      return plain(`${A}win.png`, 33, 47);
    case 'mini':
      return plain(`${A}mini.png`, 33, 47);
    case 'entry':
      return pix(`${A}voyage.png`, 48, 48);
    case 'last':
      return pix(`${A}ship.png`, 76, 56);
    case 'draft':
    case 'day':
      return pix(`${A}report.png`, 48, 48);
    case 'start':
      return pix(`${A}conch.png`, 48, 32);
    case 'taken':
      return <Flip s={40} />;
    case 'taken3':
      return (
        <span style={{ position: 'relative', display: 'block', width: 44, height: 40 }}>
          {([[0, 0, 'nt-h1'], [21, 0, 'nt-h2'], [10, 20, 'nt-h3']] as const).map(([x, y, n]) => (
            <span key={n} style={{ position: 'absolute', left: x, top: y }}>
              <Flip s={22} n={n} />
            </span>
          ))}
        </span>
      );
    case 'lose':
    case 'held':
      return pix(`${A}coin.png`, 40, 40);
    case 'boss':
      return pix('/tree/newyear/board/boss_anglerfish.png', 48, 48);
    case 'down':
      return pix(img ?? `${A}squid.png`, 48, 48);
    case 'supply':
      return pix(img ?? '/tree/newyear/items/torpedo.png', 48, 48);
    case 'captured':
      return (
        <span style={{ position: 'relative', display: 'block', width: 48, height: 48 }}>
          <span className="nt-yank" style={{ position: 'absolute', inset: 0 }}>
            {pix(img ?? '/tree/newyear/items/torpedo.png', 48, 48)}
          </span>
          <span className="nt-hook" style={{ position: 'absolute', inset: 0 }}>
            {pix('/tree/newyear/items/capture.png', 48, 48)}
          </span>
        </span>
      );
  }
}

export function NyToastCard({ item, more = 0, peek = false, wide, out = false, onTap }: { item: ToastItem; more?: number; peek?: boolean; wide: boolean; out?: boolean; onTap: () => void }) {
  const w = toastWidth(item, wide);
  const slotRef = useRef<HTMLDivElement>(null);
  const inRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  const ny = item.ny!;
  const look = ny.look;
  const L = LOOK[look];
  const k = L.k;
  useLayoutEffect(() => {
    const sp = toastSpeed();
    if (sp === 1) return;
    try {
      for (const an of slotRef.current?.getAnimations({ subtree: true }) ?? []) an.playbackRate = sp;
    } catch {
      /* 古い端末は通常の速さ */
    }
  }, [out]);
  // 入場の保険（クリスマスの通知と同じ）: 1.5 秒で描き終わっていなければ最後の形に・動きの終わり（開戦は「開戦」の字が 3.8 秒）でも
  useEffect(() => {
    const sp = toastSpeed();
    const check = window.setTimeout(() => {
      const el = inRef.current;
      if (el && /100%/.test(getComputedStyle(el).clipPath || '')) setDone(true);
    }, 1500 / sp);
    const t = window.setTimeout(() => setDone(true), (look === 'start' ? 4300 : 3600) / sp);
    return () => {
      window.clearTimeout(check);
      window.clearTimeout(t);
    };
  }, [look]);

  const tap = peek ? 'タップで次へ' : item.trophy ? 'タップで詳細' : ny.open === 'tickets' ? 'タップでチケット' : ny.open === 'items' ? 'タップで道具' : ny.open ? 'タップで盤面' : '';
  const aria = `${item.head}。${item.main.replace(/\|/g, '')}。${item.sub ?? ''}。${tap}`;
  const right = ny.right ?? '';
  const inner =
    L.inner === 'wave' ? (
      <>
        <span className="nt-wv nt-w1" />
        <span className="nt-wv nt-w2" />
      </>
    ) : L.inner === 'fog' ? (
      <>
        <span className="nt-fog nt-f1" />
        <span className="nt-fog nt-f2" />
      </>
    ) : L.inner === 'sheen' ? (
      <span className="nt-sheen" />
    ) : L.inner === 'dark' ? (
      <span className="nt-dark" />
    ) : L.inner === 'start' ? (
      <>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <span key={i} className={`nt-rg nt-r${i}`} />
        ))}
        <span className="nt-wv nt-w1" />
        <span className="nt-wv nt-w2" />
      </>
    ) : null;
  const name =
    look === 'start' ? (
      <span className="nt-kai nt-brush" style={{ fontSize: 29, lineHeight: 1, letterSpacing: '.14em', color: '#FFFFFF', textShadow: '2px 2px 0 #A0142C,3px 3px 0 #02050E' }}>
        {item.main}
      </span>
    ) : k === 'H' ? (
      // 隠し: 「???」が明滅して消え、名前が打ち出される（霧が晴れたあと）
      <span style={{ position: 'relative', display: 'block' }}>
        <span className="tt-arc nt-qq" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 3, fontSize: 11, color: '#C77DFF' }}>
          ???
        </span>
        <span className="tt-dot nt-sname nt-main" style={{ display: 'block' }}>
          <Ph text={item.main} />
        </span>
      </span>
    ) : (
      <span className="tt-dot nt-nm nt-main">
        <Ph text={item.main} />
      </span>
    );
  return (
    <div ref={slotRef} className={`tt-slot nt-slot${done ? ' is-done' : ''}${out ? ' is-out' : ''}`} style={{ width: w + 14 }}>
      <button
        type="button"
        className={`tt-toast nt-card nt-go nt-k-${look}`}
        style={{ width: w, filter: `drop-shadow(4px 4px 0 #02050E) drop-shadow(0 0 12px ${GL[k]})` }}
        aria-label={aria}
        onClick={onTap}
      >
        <span className="nt-beam" aria-hidden="true" style={{ width: w }} />
        <span ref={inRef} className={`nt-in${L.body ? ` nt-${L.body}` : ''}`} style={{ display: 'block' }}>
          <span className="nt-px" style={{ display: 'block', padding: 4, background: FR[k] }}>
            <span className="nt-px nt-body" style={{ background: BGS[k] ?? 'linear-gradient(180deg,#12244F,#050B1C)' }}>
              {inner}
              {/* LAST CALL の船だけは枠なしで大きく（R09 案 A）*/}
              <span className={look === 'last' ? undefined : 'nt-px2 nt-well'} style={look === 'last' ? { position: 'relative', flex: 'none' } : { background: `radial-gradient(circle,${GL[k]},rgba(2,5,14,.9) 76%)` }}>
                {look === 'day' && <span className="nt-sunr" />}
                <span className={L.ic ?? (look === 'taken' || look === 'taken3' || look === 'captured' ? '' : 'nt-pop')} style={{ display: 'block', position: 'relative' }}>
                  {icon(look, ny.img)}
                </span>
              </span>
              <span className="nt-text">
                <span className="tt-arc nt-clip nt-head nt-headtxt" style={{ backgroundImage: CH[k] }}>
                  {item.head}
                </span>
                {name}
                {look === 'mini' && (
                  <span style={{ display: 'flex', gap: 4 }} aria-hidden="true">
                    {Array.from({ length: ny.lamps ?? 11 }, (_, i) => (
                      <span key={i} className="nt-lamp" style={{ width: 12, height: 8, background: '#FFD86B', animationDelay: `${(0.62 + i * 0.09).toFixed(2)}s` }} />
                    ))}
                  </span>
                )}
                <span className="nt-nm nt-row">
                  {item.sub && <span className="tt-dot nt-sub">{item.sub}</span>}
                  {more > 0 && <span className="tt-arc tt-more">ほか {more} 件</span>}
                  {right && <span className="tt-arc nt-right">{right}</span>}
                </span>
              </span>
              <span className="nt-flash" aria-hidden="true" />
              <span className="nt-timerbox" aria-hidden="true">
                <span className="nt-timer" style={{ background: `repeating-linear-gradient(90deg,${TC[k]} 0 8px,rgba(0,0,0,0) 8px 10px)` }} />
              </span>
            </span>
          </span>
        </span>
        <span aria-hidden="true">
          {L.outer?.includes('bub') && (
            <>
              <span className="nt-bub" style={{ left: 78, bottom: 6 }} />
              <span className="nt-bub nt-b2" style={{ left: 150, bottom: 2 }} />
              <span className="nt-bub nt-b3" style={{ left: 236, bottom: 8 }} />
            </>
          )}
          {L.outer?.includes('bub1') && <span className="nt-bub nt-b3" style={{ left: 40, bottom: 16 }} />}
          {L.outer?.includes('burst') && <span className="nt-burst" />}
          {L.outer?.includes('conf') && CONF.map(([x, c, d], i) => <span key={i} className="nt-cf" style={{ left: x, background: c, animationDelay: `${d}s` }} />)}
          {L.outer?.includes('saca') && (
            <span className="nt-walk" style={{ position: 'absolute', right: -18, bottom: -16 }}>
              {pix(`${A}saca.png`, 64, 42, { transform: 'scaleX(-1)', filter: 'drop-shadow(2px 2px 0 #02050E)' })}
            </span>
          )}
        </span>
        {ny.stamp && (
          <span className="nt-stamp tt-arc nt-stampbox" aria-hidden="true" style={{ right: k === 'H' ? 30 : -6, ...(STC[k] ?? STC.F) }}>
            {ny.stamp}
          </span>
        )}
      </button>
    </div>
  );
}
