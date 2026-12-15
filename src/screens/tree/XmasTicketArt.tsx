/**
 * クリスマスの抽選チケットの絵 9 種（ボード L02・K01・実装手順_クリスマス §10）。
 * ①星 ②ベル ③ヒイラギ ④キャンドル ⑤靴下 ⑥トナカイ ⑦雪だるま ⑧プレゼントの箱 ⑨サンタの錨（金の二重の縁・ボスをクリアしたとき）。
 * variant = Proxy の event_tickets.variant（1〜9）。9 種は絵と差し色（BONUS TICKET・半券の矢印・右の切り欠き）だけが違う。
 * 10 = ライブのミニチケット（ボード K02・12-15 先生）: 絵は ② ベル・差し色は水色
 */
export const XMAS_MINI = 10;
type Art = { w: number; h: number; p: [string, string][] };

const ART: Record<number, Art> = {
  1: { w: 9, h: 9, p: [['#FFD86B', 'M4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM3 2h3v5H3zM2 3h5v3H2z'], ['#FFF0B0', 'M1 1h1v1H1zM7 1h1v1H7zM1 7h1v1H1zM7 7h1v1H7z'], ['#FFFFFF', 'M4 3h1v3H4zM3 4h3v1H3z']] },
  2: { w: 7, h: 8, p: [['#0A1634', 'M3 0h1v1H3zM2 1h1v1H2zM4 1h1v1H4zM1 2h1v1H1zM5 2h1v1H5zM1 3h1v1H1zM5 3h1v1H5zM1 4h1v1H1zM5 4h1v1H5zM0 5h1v1H0zM6 5h1v1H6zM0 6h1v1H0zM6 6h1v1H6zM2 7h1v1H2zM4 7h1v1H4z'], ['#F6E3A6', 'M2 2h1v1H2zM2 3h1v1H2zM2 4h1v1H2zM1 5h1v1H1z'], ['#C99A3E', 'M3 2h1v1H3zM4 2h1v1H4zM3 3h1v1H3zM3 4h1v1H3zM2 5h1v1H2zM3 5h1v1H3zM4 5h1v1H4z'], ['#7E5B1E', 'M4 3h1v1H4zM4 4h1v1H4zM5 5h1v1H5zM1 6h1v1H1zM2 6h1v1H2zM3 6h1v1H3zM4 6h1v1H4zM5 6h1v1H5z'], ['#E8C870', 'M3 7h1v1H3z'], ['#B7EFDF', 'M3 1h1v1H3z']] },
  3: { w: 11, h: 6, p: [['#3FD46A', 'M0 0h1v1H0zM2 0h1v1H2zM8 0h1v1H8zM10 0h1v1H10zM0 1h5v1H0zM6 1h5v1H6zM1 2h1v1H1zM3 2h2v1H3zM6 2h2v1H6zM9 2h1v1H9zM2 3h1v1H2zM4 3h1v1H4zM6 3h1v1H6zM8 3h1v1H8zM3 4h2v1H3zM7 4h2v1H7zM4 5h1v1H4z'], ['#1E7A3C', 'M2 2h1v1H2zM8 2h1v1H8zM3 3h1v1H3zM7 3h1v1H7z'], ['#FF3B53', 'M5 3h1v1H5zM5 4h2v1H5zM5 5h2v1H5z']] },
  4: { w: 7, h: 12, p: [['#FFD86B', 'M3 0h1v1H3zM2 1h1v1H2zM4 1h1v1H4zM2 2h1v1H2zM4 2h1v1H4z'], ['#FFFFFF', 'M3 1h1v1H3zM3 2h1v1H3z'], ['#3A2A1A', 'M3 3h1v1H3z'], ['#FF3B53', 'M1 4h5v1H1zM1 5h1v1H1zM3 5h3v1H3zM1 6h1v1H1zM3 6h3v1H3zM1 7h1v1H1zM3 7h3v1H3zM1 8h1v1H1zM3 8h3v1H3zM1 9h1v1H1zM3 9h3v1H3z'], ['#FF9AA6', 'M2 5h1v1H2zM2 6h1v1H2zM2 7h1v1H2zM2 8h1v1H2zM2 9h1v1H2z'], ['#E8C870', 'M0 10h7v1H0zM1 11h5v1H1z']] },
  5: { w: 8, h: 10, p: [['#FFFFFF', 'M0 0h6v1H0zM0 1h6v1H0z'], ['#FF3B53', 'M0 2h6v1H0zM0 3h6v1H0zM0 4h2v1H0zM3 4h3v1H3zM0 5h6v1H0zM0 6h7v1H0zM0 7h8v1H0zM1 8h7v1H1zM2 9h5v1H2z'], ['#3FD46A', 'M2 4h1v1H2z']] },
  6: { w: 11, h: 11, p: [['#E8C870', 'M0 0h1v1H0zM2 0h1v1H2zM8 0h1v1H8zM10 0h1v1H10zM1 1h2v1H1zM8 1h2v1H8zM2 2h1v1H2zM8 2h1v1H8z'], ['#A0643C', 'M3 3h5v1H3zM2 4h7v1H2zM2 5h1v1H2zM4 5h3v1H4zM8 5h1v1H8zM2 6h7v1H2zM3 7h5v1H3zM3 8h1v1H3zM7 8h1v1H7z'], ['#02101E', 'M3 5h1v1H3zM7 5h1v1H7z'], ['#E0B080', 'M4 8h3v1H4zM4 9h1v1H4zM6 9h1v1H6z'], ['#FF3B53', 'M5 9h1v1H5zM5 10h1v1H5z']] },
  7: { w: 9, h: 12, p: [['#2A3A5A', 'M3 0h3v1H3zM3 1h3v1H3zM2 2h5v1H2z'], ['#FFFFFF', 'M3 3h3v1H3zM2 4h1v1H2zM4 4h1v1H4zM6 4h1v1H6zM2 5h2v1H2zM5 5h2v1H5zM3 6h3v1H3zM1 8h7v1H1zM1 9h2v1H1zM4 9h4v1H4zM1 10h7v1H1zM2 11h5v1H2z'], ['#02101E', 'M3 4h1v1H3zM5 4h1v1H5zM3 9h1v1H3z'], ['#FF9A3C', 'M4 5h1v1H4z'], ['#FF3B53', 'M2 7h5v1H2z']] },
  8: { w: 10, h: 10, p: [['#FFD86B', 'M3 0h1v1H3zM6 0h1v1H6zM4 1h2v1H4zM4 2h2v1H4zM4 3h2v1H4zM0 4h10v1H0zM4 5h2v1H4zM4 6h2v1H4zM4 7h2v1H4zM4 8h2v1H4zM4 9h2v1H4z'], ['#FF3B53', 'M0 2h4v1H0zM6 2h4v1H6zM0 3h4v1H0zM6 3h4v1H6zM0 5h4v1H0zM6 5h4v1H6zM0 6h4v1H0zM6 6h4v1H6zM0 7h4v1H0zM6 7h4v1H6zM0 8h4v1H0zM6 8h4v1H6z'], ['#A0142C', 'M0 9h4v1H0zM6 9h4v1H6z']] },
};

/** 差し色（BONUS TICKET・半券の矢印・切り欠き）*/
export const XMAS_TICKET_AC: Record<number, string> = {
  1: '#FFD86B', 2: '#FFE9A0', 3: '#3FD46A', 4: '#FF8A98', 5: '#FF3B53', 6: '#E0B080', 7: '#CFF4FA', 8: '#FF5A6E', 9: '#FFD86B', 10: '#9FE6F2',
};
export const xmasVariant = (v: number | null | undefined) => (v != null && v >= 1 && v <= XMAS_MINI ? Math.floor(v) : 1);

export function XmasTicketArt({ variant, size = 72, className }: { variant: number; size?: number; className?: string }) {
  if (variant === 9) {
    return <img className={className} src="/tree/brand/ev/xmas/topper_anchor.png" alt="" width={size} height={size} style={{ display: 'block', objectFit: 'contain', imageRendering: 'pixelated' }} />;
  }
  const a = ART[variant === XMAS_MINI ? 2 : variant] ?? ART[1]!;
  const px = Math.floor(size / Math.max(a.w, a.h));
  return (
    <svg className={className} viewBox={`0 0 ${a.w} ${a.h}`} width={a.w * px} height={a.h * px} shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block' }}>
      {a.p.map(([c, d], i) => (
        <path key={i} fill={c} d={d} />
      ))}
    </svg>
  );
}

/** チケットの「LET THERE BE / LIGHT」（CSS の文字・画像にしない）*/
export function XmasTicketLogo() {
  return (
    <span className="xn-tlogo" role="img" aria-label="LET THERE BE LIGHT">
      <span className="xn-tlogo-s">LET THERE BE</span>
      <span className="xn-tlogo-b">LIGHT</span>
    </span>
  );
}
