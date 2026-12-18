import type { ReactNode } from 'react';
import type { TreeMe, XmasState } from '../../../../lib/treeApi';
import type { ToastItem } from '../../trophy/toastQueue';

/**
 * クリスマスの各機能（謎・ボス・贈り物・誘う・点灯式・ふりかえり・ライブ）の画面が受け取るもの（XmasFlow が渡す）。
 * 各機能は自分のファイルだけで完結させ、XmasFlow には「パネルの入口」と「開いた画面」を返す
 */
export type XmasSub = 'box' | 'door' | 'boss' | 'gift' | 'invite' | 'recap' | 'ceremony' | 'live' | 'goldgift' | 'goldrecv' | 'feedback';

export interface XmasSubProps {
  state: XmasState;
  me: TreeMe;
  /** /tree/xmas を取り直す */
  reload: () => Promise<XmasState | null>;
  /** 画面を閉じてツリー（E01）へ */
  onClose: () => void;
  /** 別の画面へ */
  open: (sub: XmasSub) => void;
  /** 左上の通知（トロフィー・R02 の枠）*/
  pushToasts: (items: ToastItem[]) => void;
  /** キューを待たずにいま出す（既読も TreeRoot・ライブの時刻どおりのトースト）*/
  showToastNow?: (item: ToastItem, also?: string[]) => void;
  /** 問題を解いている間（通知を止める・TreeRoot の isSolvingView と同じ）*/
  setSolving: (on: boolean) => void;
  subjectName: (s: string) => string;
  onReport: (sessionId: string, qid: string, message: string, label: string, img: string | null) => Promise<'sent' | 'already' | 'error'>;
}

/** パネルの入口（E01 の下のボックスに足す行）を返す関数の形 */
export type XmasEntry = (p: { state: XmasState; open: (sub: XmasSub) => void }) => ReactNode;
