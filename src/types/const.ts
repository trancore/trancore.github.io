/** 記事一覧の型 */
export type Articles = {
  /** 記事番号 */
  No: string;
  /** 記事のURL */
  url: string;
  /** 記事のタイトル */
  title: string;
  /** 記事の説明 */
  description: string;
  /**
   * 記事の画像URL
   *
   * 存在しない場合は""（空文字列）になる
   */
  image: string;
}[];

/** 書籍一覧の型 */
export type Books = {
  /** 書籍番号 */
  No: string;
  /** 書籍のURL */
  url: string;
  /** 書籍のタイトル */
  title: string;
  /** 書籍の説明 */
  description: string;
  /**
   * 書籍の画像URL
   *
   * 存在しない場合は""（空文字列）になる
   */
  image: string;
}[];
