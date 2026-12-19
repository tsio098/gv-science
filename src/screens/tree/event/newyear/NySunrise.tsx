/**
 * 元日の初日の出（ボード ⑩ R05・12-18 先生 OK）: 1/1 0:00 のあと最初に開いたとき 1 回（Proxy の ny_sunrise:1・出したら既読 → 隠しトロフィー ny_sunrise）。約 11 秒。
 * 絵は public/tree/newyear/sunrise/（ボードの控え R05_ny_sunrise.dc.html の部品と同じ）・動きは nySunriseEngine.ts（ボードの sunrise.js のまま）・音は seq_sunrise.json（『春の海』の出だし）。
 * スマホは縦の絵（130×282 ドット）・横長（iPad 横）は横の絵（295×205）＝ボードと同じ大きさで描き、画面を覆うように拡大（はみ出しは中央で切る）。重ねる字（謹賀新年・2027・タップで盤面へ）はボードと同じ。
 * WebView でアニメが止まっても見えるよう、最後の絵（14 秒）を先に描いてから 1 コマ目へ（クリスマスの決まり）。
 * Claude の仮: 音は最初のタップのあとでないと鳴らせない → 鳴っていなければ 10.6 秒より前のタップで今の位置から鳴らす（そのタップでは閉じない）。
 * 10.6 秒（「タップで盤面へ」が出る）からのタップで閉じて盤面へ。動きを減らす設定では最後の絵だけ
 */
import { useEffect, useRef } from 'react';
import { Sunrise } from './nySunriseEngine';
import { nySfx, nySfxReady, type NyNote } from './nySfx';
import '../../../../styles/tree-ny-sunrise.css';
import { reducedMotion } from '../../trophy/sfx';
import SEQ from './seq_sunrise.json';

const A = '/tree/newyear/sunrise/';
const KEYS = ['plate_p', 'plate_l', 'wave_p', 'wave_l', 'ship', 'cr0', 'cr1', 'cr2', 'cr3', 'cl0', 'cl1', 'cl2', 'sun_s', 'sun_l', 'saca'];
const SRC = Object.fromEntries(KEYS.map((k) => [k, `${A}${k}.png`]));
const NOTES = SEQ as unknown as NyNote[];
/** 「タップで盤面へ」が出る時刻（ボードの data-t）・動かす長さ（ボードの play(24)）*/
const HINT_AT = 10.6;
const LEN = 24;
const FPS = 15;

let dataMemo: Promise<unknown> | null = null;

const chars = (s: string) =>
  [...s].map((c, i) => (
    <span key={i} data-t={(8 + i * 0.16).toFixed(2)} style={{ display: 'inline-block' }}>
      {c}
    </span>
  ));

export function NySunrise({ onShown, onClose }: { onShown: () => void; onClose: () => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const ov = useRef<HTMLDivElement>(null);
  const t0 = useRef(0);
  const sound = useRef(false);
  const shown = useRef(false);
  /** 絵の読み込み: 読み込み中はタップで閉じない（音を出すだけ）・読めない／8 秒たっても来ない → すぐ閉じられる */
  const load = useRef<'wait' | 'ok' | 'still' | 'fail'>('wait');
  const sfxT = useRef(0);
  // 縦か横か・1 ドットの大きさ（開いたときの画面で決める）
  const vw = typeof window !== 'undefined' ? window.innerWidth : 390;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 844;
  const P = !(vw >= 600 && vw > vh);
  const cw = P ? 130 : 295, ch = P ? 282 : 205;
  // 縦横比が近ければ覆う（はみ出しは切る）・大きく違えば（スマホ横・PC）全部見せる（余りは夜空の色）
  const fit = vw / cw / (vh / ch);
  const z = fit > 0.85 && fit < 1.18 ? Math.max(vw / cw, vh / ch) : Math.min(vw / cw, vh / ch);

  useEffect(() => {
    let raf = 0, alive = true;
    if (!shown.current) {
      shown.current = true;
      onShown();   // 出したら既読（クリスマスのトーストと同じく表示の始めで）
    }
    // アニメが止まる WebView でも字と「タップで盤面へ」は時間で出す（動いていれば同じ値を描くだけ）
    const reveal = () =>
      ov.current?.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    let revealT = 0;
    const fail = () => {
      load.current = 'fail';   // 絵が読めない・描けない → 字だけ（すぐ閉じられる）
      reveal();
    };
    const slow = window.setTimeout(() => {
      if (load.current === 'wait') fail();
    }, 8000);
    dataMemo = dataMemo ?? (Sunrise as unknown as { load: (s: Record<string, string>) => Promise<unknown> }).load(SRC);
    dataMemo.then(
      (D) => {
        if (!alive || !cv.current || load.current !== 'wait') return;
        let s: { render: (t: number) => void };
        try {
          s = new (Sunrise as unknown as new (c: HTMLCanvasElement, k: string, d: unknown, o: HTMLElement | null) => { render: (t: number) => void })(cv.current, P ? 'p' : 'l', D, ov.current);
          s.render(14);   // 先に最後の絵
        } catch {
          return fail();   // canvas が使えない（WebView のメモリ不足など）
        }
        // 動きを減らす設定は始めに決める（途中で設定を変えても閉じられるように）
        if (reducedMotion()) {
          load.current = 'still';
          return reveal();
        }
        load.current = 'ok';
        t0.current = performance.now();
        revealT = window.setTimeout(reveal, (HINT_AT + 0.5) * 1000);
        if (nySfxReady()) nySfxFrom(0);
        let last = -1;
        const f = (n: number) => {
          if (!alive) return;
          const t = (n - t0.current) / 1000, q = Math.floor(t * FPS) / FPS;
          if (q !== last) {
            last = q;
            try {
              s.render(Math.max(0, q));
            } catch {
              return fail();
            }
          }
          if (t < LEN) raf = requestAnimationFrame(f);
        };
        raf = requestAnimationFrame(f);
      },
      () => {
        dataMemo = null;   // 次に開いたときは読み直す
        if (alive) fail();
      },
    );
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(slow);
      window.clearTimeout(revealT);
      window.clearTimeout(sfxT.current);
      nySfx([], 0);   // 鳴っている音を切る
    };
    // 開いたときの画面で 1 回だけ
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** 今の位置（秒）から音を鳴らす（鳴らせたら true にする）*/
  function nySfxFrom(at: number) {
    const rest = NOTES.filter((n) => n[1] >= at).map((n) => [n[0], n[1] - at, ...n.slice(2)] as NyNote);
    nySfx(rest, 0.05);
    sound.current = true;
  }
  const elapsed = () => (t0.current ? (performance.now() - t0.current) / 1000 : 0);

  const onTap = () => {
    // 動きを減らす設定・絵が読めない → すぐ閉じる／読み込み中 → 閉じない／動いている → 10.6 秒から
    if (load.current === 'fail' || load.current === 'still' || (load.current === 'ok' && elapsed() >= HINT_AT)) return onClose();
    if (load.current === 'wait') return;
    // 最初のタップで音が出せるようになる（document の pointerdown で unlock・resume は非同期）→ 少し待って今の位置から（1 回だけ）
    window.clearTimeout(sfxT.current);
    if (!sound.current) sfxT.current = window.setTimeout(() => { if (!sound.current && nySfxReady()) nySfxFrom(elapsed()); }, 80);
  };

  return (
    <div className="nysr" role="dialog" aria-label="謹賀新年 2027" style={{ position: 'fixed', inset: 0, zIndex: 80, overflow: 'hidden', background: '#02050E' }}>
      <canvas ref={cv} width={cw} height={ch} style={{ position: 'absolute', left: (vw - cw * z) / 2, top: (vh - ch * z) / 2, width: cw * z, height: ch * z, imageRendering: 'pixelated' }} />
      <div ref={ov} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: P ? 92 : 34, gap: P ? 15 : 19 }}>
        <span className="nysr-brush" style={{ fontSize: P ? 74 : 96, lineHeight: 1.1, letterSpacing: '.06em', paddingLeft: '.06em' }}>
          {chars('謹賀新年')}
        </span>
        <span className="tt-arc" data-t="8.9" style={{ fontSize: P ? 18 : 24, letterSpacing: '.3em', paddingLeft: '.3em', color: '#FFE9A0', textShadow: '3px 3px 0 #02050E' }}>
          2027
        </span>
        <span data-t={HINT_AT} style={{ position: 'absolute', right: 14, bottom: 'calc(14px + env(safe-area-inset-bottom, 0px))' }}>
          <span className="nysr-px2" style={{ display: 'inline-block', padding: '7px 14px', background: 'rgba(2,5,14,.82)', fontSize: 14, lineHeight: 1, color: '#FFFFFF' }}>
            タップで盤面へ
          </span>
        </span>
      </div>
      <button type="button" aria-label="閉じて盤面へ" onClick={onTap} style={{ position: 'absolute', inset: 0, border: 0, padding: 0, background: 'transparent', cursor: 'pointer' }} />
    </div>
  );
}
