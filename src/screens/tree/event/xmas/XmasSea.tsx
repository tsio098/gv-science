/**
 * 節目に遊びに来る生き物（ボード E14・12-06 先生）の場面の層。中身はボードのまま（seaScenes.ts＝mk_sea_ts.py の自動生成・場面の px）。
 *   s10〜s100 = 届いたあと最初に開いたときの登場・a10〜a100 = ときどき横切る（音なし）・s10b = 塔の後ろを泳ぐ小魚（＋塔の手前の絵）
 * 動きは tree-xmas-sea.css（transform / opacity だけ）。止まり（xm-frozen）・reduced-motion では層ごと出さない
 */
import { useEffect, useRef, useState } from 'react';
import { SEA_END, SEA_HTML, SEA_IMGS } from './seaScenes';
import { seaArrive10, seaArrive100, seaArrive25, seaArrive50, seaArrive80 } from './seaMusic';
import { xmasSfx, type XmasNote } from './xmasSfx';
import { XMAS_ASSET } from './XmasParts';
import { PARTY_END, PARTY_HTML, PARTY_IMGS, PARTY_TOAST_AT, partyMusic } from './partyScene';
import '../../../../styles/tree-xmas-sea.css';
import '../../../../styles/tree-xmas-party.css';

const TOWER_FG = '/tree/brand/ev/xmas/sea/tower_fg@6x.png';
// 塔だけの切り抜き（scene の穴を埋めた形）: 後ろを泳ぐ小魚の上に重ね、今の見た目は変えない
// z-index＋will-change で塔も GPU の層にして小魚の層より上に固定（iPad の WebKit で動く小魚が塔の上に描かれ、後ろを通らなかった・12-06 先生）
const BACK_HTML = `${SEA_HTML.s10b}<img class="xm-pix" src="${TOWER_FG}" alt="" style="position:absolute;left:180px;top:432px;width:732px;height:1122px;z-index:1;will-change:transform">`;

/** チケットの節目の PARTY（海のみんなが総出で祝う＋サンタ帽のサカバンバスピス・12-06 先生）は kind = 'party'（partyScene.ts＝sea_party/mk_party.py の自動生成）*/
export const PARTY = 'party';
export const PARTY_MUSIC = partyMusic;
/** トーストを出すまでの秒（主役が跳ね上がる所・着地に札とファンファーレ）*/
export const PARTY_TOAST_MS = PARTY_TOAST_AT * 1000;
export const seaEnd = (kind: string): number | undefined => (kind === PARTY ? PARTY_END : SEA_END[kind]);

const imgsOf = (kind: string) => (kind === PARTY ? PARTY_IMGS : kind === 's10' ? [...SEA_IMGS.s10!, ...SEA_IMGS.s10b!, TOWER_FG] : SEA_IMGS[kind] ?? []);

/** 使う画像を読み終えたら true（1 枚でも読めなければ false＝出さない）*/
export function loadSea(kind: string): Promise<boolean> {
  return Promise.all(
    imgsOf(kind).map(
      (src) =>
        new Promise<boolean>((res) => {
          const i = new Image();
          i.onload = () => res(true);
          i.onerror = () => res(false);
          i.src = src;
        }),
    ),
  ).then((a) => a.every(Boolean));
}

/** 後ろの層（場面の画像のすぐ上・灯りより下）。小魚の登場のときだけ */
export function SeaBack({ kind }: { kind: string }) {
  // zIndex 0 = 塔の z-index:1 をこの層の中に閉じ込める（余白のないスマホ・虫めがねで前の層や灯りの上に出さない・12-06 Codex）
  // PARTY の後ろの層: クジラ・塔の後ろを通る小魚＋塔の手前の絵（s10 と同じ作り）
  const html = kind === 's10' ? BACK_HTML : kind === PARTY ? PARTY_HTML.back : null;
  return html ? <div className="xs-layer" aria-hidden="true" style={{ zIndex: 0 }} dangerouslySetInnerHTML={{ __html: html }} /> : null;
}

/** 前の層（場面のいちばん上）*/
export function SeaFront({ kind }: { kind: string }) {
  return <div className="xs-layer" aria-hidden="true" dangerouslySetInnerHTML={{ __html: kind === PARTY ? PARTY_HTML.front : SEA_HTML[kind] ?? '' }} />;
}

/** 登場の曲（トーストの曲と同時に鳴らす）*/
export const SEA_MUSIC: Record<number, XmasNote[]> = { 10: seaArrive10, 25: seaArrive25, 50: seaArrive50, 80: seaArrive80, 100: seaArrive100 };

/** 先生用「演出の確認」の見本: 場面ごと画面に合わせて登場を流す（記録しない・タップか終わりで閉じる）*/
/** onToast = 主役が跳ね上がる所（PARTY_TOAST_MS）で呼ぶ（PARTY の見本のトースト・閉じたら呼ばない）*/
export function SeaPreview({ n, onClose, onToast }: { n: number; onClose: () => void; onToast?: () => void }) {
  // n = 0 は PARTY（チケットの節目）
  const kind = n === 0 ? PARTY : `s${n}`;
  const [ok, setOk] = useState<boolean | null>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const toast = useRef(onToast);
  toast.current = onToast;
  useEffect(() => {
    let off = false;
    let stop: (() => void) | undefined;
    void loadSea(kind).then((r) => {
      if (off) return;
      setOk(r);
      if (r) stop = xmasSfx(n === 0 ? PARTY_MUSIC : SEA_MUSIC[n]!, 0);
    });
    return () => {
      off = true;
      stop?.(); // 閉じたら曲も止める（12-07 Codex）
    };
  }, [kind, n]);
  useEffect(() => {
    if (!ok) return;
    const t = window.setTimeout(() => close.current(), (seaEnd(kind) ?? 13) * 1000 + 600);
    // トーストは場面が出てから数える（読み込みが遅くても着地とそろう・閉じたら出さない・12-07 Codex）
    const tt = window.setTimeout(() => toast.current?.(), PARTY_TOAST_MS);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(tt);
    };
  }, [ok, kind]);
  const k = Math.min(window.innerWidth / 1074, window.innerHeight / 1704);
  return (
    <div role="dialog" aria-label="節目の生き物の見本（タップで閉じる）" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 250, background: '#040B1A', overflow: 'hidden' }}>
      {ok && (
        <div style={{ position: 'absolute', left: (window.innerWidth - 1074 * k) / 2, top: 0, width: 1074, height: 1704, transform: `scale(${k})`, transformOrigin: '0 0', overflow: 'hidden' }}>
          <img className="xm-pix" src={`${XMAS_ASSET}scene@6x.png`} alt="" style={{ position: 'absolute', left: 0, top: 0, width: 1074, height: 1704 }} />
          <SeaBack kind={kind} />
          <SeaFront kind={kind} />
        </div>
      )}
      {ok === false && <div style={{ color: '#fff', padding: 24 }}>画像を読み込めませんでした</div>}
    </div>
  );
}
