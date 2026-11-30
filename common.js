/**
 * 全角・半角と大文字・小文字の差を吸収するヘルパー
 * @param {*} Value 対象値
 * @returns
 */
function NormalizeQuery(Value) {
  // 1. 全角・半角と大文字・小文字を統一し前後の空白を除去して返却
  return Value.normalize("NFKC").toLocaleLowerCase("ja").trim();
}

/**
 * 入力フィルタ処理
 * @param {*} Entries    対象リスト
 * @param {*} Query      検索キーワード
 * @param {*} CategoryId カテゴリID
 * @returns
 */
function FilterEntries(Entries, Query, CategoryId) {
  /* ==========================================================
   * 事前定義
   * ========================================================== */
  // 1. 検索キーワードを正規化して空白で分割
  const Words = NormalizeQuery(Query).split(/\s+/).filter(Boolean);

  /* ==========================================================
   * 戻り値返却
   * ========================================================== */
  return Entries.filter((Entry) => {
    // 1. 全件表示または選択された分類に該当するか判定
    const CategoryMatchedFlg =
      CategoryId === "all" || Entry.CategoryId === CategoryId;
    // 2. 大項目名に全検索キーワードが含まれるか判定
    const IsTitleMatched = Words.every((Word) =>
      NormalizeQuery(Entry.Title).includes(Word),
    );
    // 3. 分類と大項目名の両条件を満たすか返却
    return CategoryMatchedFlg && IsTitleMatched;
  });
}

/**
 * 画面要素を作成してテキストを設定する
 * @param {*} Tag       指定要素
 * @param {*} ClassName クラス名
 * @param {*} Text      テキスト
 * @returns
 */
function CreateElement(Tag, ClassName, Text) {
  /* ==========================================================
   * 事前定義
   * ========================================================== */
  // 1. 指定されたHTML要素を作成
  const Element = document.createElement(Tag);

  /* ==========================================================
   * クラス名の指定がある場合
   * ========================================================== */
  if (ClassName) {
    // 1. 作成した要素にクラス名を設定
    Element.className = ClassName;
  }

  /* ==========================================================
   * テキストの指定がある場合
   * ========================================================== */
  if (Text !== undefined) {
    // 1. テキストを設定
    Element.textContent = Text;
  }

  /* ==========================================================
   * 戻り値返却
   * ========================================================== */
  // 1. 作成した要素を返却
  return Element;
}
