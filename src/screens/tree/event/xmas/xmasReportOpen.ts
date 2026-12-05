/**
 * 5 日ごとの AI レポートの「開く回」（ボード F05）: LINE の ?xr=<区切り>・REPORT のトースト（F01）から、ふりかえり（F02）のその回を開く。
 * TreeRoot（本体のチャンク）とふりかえり（xmas のチャンク）の間の受け渡しなので、ここは何も import しない小さなファイルに
 */
let want: number | null = null;
/** このセッションで開いた回（REPORT のトーストを出さない・NEW を消す）*/
export const reportRead = new Set<number>();
/** 次にふりかえりを開いたとき、この回を開いて開く動きと音 */
export function openReportNext(period: number) {
  want = period;
}
/** 開く回（1 回だけ）*/
export function takeReportOpen(): number | null {
  const n = want;
  want = null;
  return n;
}
/** 既読のキー（Proxy の XMAS_SEEN_RE）: 開いた回 + その回のトースト */
export const reportSeenKeys = (period: number) => [`xmas_xr_open:${period}`, `xmas_report:${period}`];
