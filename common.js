// 1. 全角・半角と大文字・小文字の差を吸収する
function NormalizeQuery(Value) {
  // 1. 全角・半角と大文字・小文字を統一し前後の空白を除去して返却
  return Value.normalize('NFKC').toLocaleLowerCase('ja').trim()
}

// 2. 大項目名と選択された分類だけで絞り込む
function FilterEntries(Entries, Query, CategoryId) {
  // 1. 検索キーワードを正規化して空白で分割
  const Words = NormalizeQuery(Query).split(/\s+/).filter(Boolean)
  // 2. 分類と全検索キーワードの条件を満たす項目を抽出して返却
  return Entries.filter(Entry => {
    // 1. 全件表示または選択された分類に該当するか判定
    const IsCategoryMatched = CategoryId === 'all' || Entry.CategoryId === CategoryId
    // 2. 大項目名に全検索キーワードが含まれるか判定
    const IsTitleMatched = Words.every(Word => NormalizeQuery(Entry.Title).includes(Word))
    // 3. 分類と大項目名の両条件を満たすか返却
    return IsCategoryMatched && IsTitleMatched
  })
}

// 3. 画面要素を作成してテキストを設定する
function CreateElement(Tag, ClassName, Text) {
  // 1. 指定されたHTML要素を作成
  const Element = document.createElement(Tag)
  // 2. クラス名の指定があるか判定
  if (ClassName) {
    // 1. 作成した要素にクラス名を設定
    Element.className = ClassName
  }
  // 3. 本文の指定があるか判定
  if (Text !== undefined) {
    // 1. 本文をHTMLとして解釈せず文字列として設定
    Element.textContent = Text
  }
  // 4. 作成した要素を返却
  return Element
}
