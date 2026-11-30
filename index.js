/* ==========================================================
 * 宣言
 * ========================================================== */
// 1. 厳格チェックを行う
"use strict";

/* ==========================================================
 * グローバル変数定義
 * ========================================================== */
// 1. 学習データ
const Entries = LearningEntries;
// 2. 現在選択中の分類と検索キーワード
const State = { CategoryId: "all", Query: "" };
// 3. ノート一覧の表示領域
const Notes = document.getElementById("Notes");
// 4. 大項目名の検索欄
const SearchInput = document.getElementById("SearchInput");
// 5. フォルダーの表示領域
const CategoryNav = document.getElementById("CategoryNav");

/**
 * 分類ごとの件数付きフォルダーボタンを生成する処理
 */
function RenderCategories() {
  /* ==========================================================
   * 事前処理
   * ========================================================== */
  // 1. 既存のフォルダー表示を初期化
  CategoryNav.replaceChildren();

  /* ==========================================================
   * 全件表示と各分類のボタンを作成
   * ========================================================== */
  for (const Item of [{ Id: "all", Name: "すべて" }, ...Categories]) {
    /* ------------------------------
     * 1. フォルダーボタン
     * ------------------------------*/
    // 1. フォルダーボタンを作成
    const Button = CreateElement("button", "category-button");
    // 2. フォーム送信を行わないボタンに設定
    Button.type = "button";
    // 3. ボタンに分類の識別子を保持
    Button.dataset.category = Item.Id;
    // 4. 現在の分類に対応する選択状態を設定
    Button.setAttribute("aria-pressed", String(State.CategoryId === Item.Id));
    // 5. フォルダーの装飾アイコンを作成
    const Icon = CreateElement("span", "folder-icon");
    // 6. 装飾アイコンを読み上げ対象から除外
    Icon.setAttribute("aria-hidden", "true");
    // 7. 分類名の表示要素を作成
    const Name = CreateElement("span", "category-name", Item.Name);
    // 8. 件数の表示領域を作成
    const Count = CreateElement("span", "category-count");
    // 9. ボタンにアイコンと分類名と件数の表示領域を追加
    Button.append(Icon, Name, Count);

    /* ------------------------------
     * 2. フォルダーボタンクリックイベント
     * ------------------------------*/
    Button.addEventListener("click", () => {
      // 1. 選択された分類の識別子を保持
      State.CategoryId = Item.Id;
      // 2. 選択された分類でノート一覧を再表示
      RenderEntries();
    });

    /* ------------------------------
     * 3. DOM構築
     * ------------------------------*/
    // 1. フォルダーの表示領域にボタンを追加
    CategoryNav.append(Button);
  }
}

/**
 * 小見出しと本文は初回に開いたときだけDOMに展開する処理
 * @param {*} Details 大項目開閉領域
 * @param {*} Entry   学習データ
 * @returns
 */
function PopulateNote(Details, Entry) {
  /* ==========================================================
   * 大項目が開閉状態の場合
   * ========================================================== */
  if (Details.dataset.loaded) {
    // 1. 処理終了
    return;
  }

  /* ==========================================================
   * 事前処理
   * ========================================================== */
  // 1. 本文全体の表示領域を作成
  const Body = CreateElement("div", "note-body prose");
  // 2. 導入文の表示領域を作成
  const Intro = CreateElement("div", "note-intro");
  // 3. 学習データの導入文をHTMLとして設定
  Intro.innerHTML = Entry.IntroHtml;
  // 4. 本文全体の表示領域に導入文を追加
  Body.append(Intro);

  /* ==========================================================
   * 小見出しの生成処理
   * ========================================================== */
  for (const Section of Entry.Sections) {
    // 1. 小見出しの開閉領域を作成
    const Part = CreateElement("details", "subsection");
    // 2. 小見出しのタイトルを設定
    const Summary = CreateElement("summary", "", Section.Title);
    // 3. 小見出しの本文領域を作成
    const Content = CreateElement("div", "subsection-body");
    // 4. 学習データの本文をHTMLとして設定
    Content.innerHTML = Section.Html;
    // 5. 開閉領域に小見出しと本文を追加
    Part.append(Summary, Content);
    // 6. 本文全体の表示領域に小見出しの開閉領域を追加
    Body.append(Part);
  }

  /* ==========================================================
   * DOM構築
   * ========================================================== */
  // 1. 大項目の開閉領域に本文を追加
  Details.append(Body);
  // 2. 本文の生成済みフラグを設定
  Details.dataset.loaded = "true";
}

/**
 * 大項目を標準のdetails要素でアコーディオン表示する
 * @param {*} Entry 学習データ
 * @returns
 */
function CreateNote(Entry) {
  /* ==========================================================
   * 大項目アコーディオンの作成
   * ========================================================== */
  // 1. 大項目の開閉領域を作成
  const Details = CreateElement("details", "note");
  // 2. 大項目の識別子を設定
  Details.id = Entry.Id;
  // 3. 大項目の見出し領域を作成
  const Summary = CreateElement("summary", "note-summary");
  // 4. 開閉状態を表す装飾アイコンを作成
  const Toggle = CreateElement("span", "toggle-box");
  // 5. 装飾アイコンを読み上げ対象から除外
  Toggle.setAttribute("aria-hidden", "true");
  // 6. 大項目に対応する分類を取得
  const Category = Categories.find((Item) => Item.Id === Entry.CategoryId);
  // 7. 大項目名の表示要素を作成
  const Title = CreateElement("span", "note-title", Entry.Title);
  // 8. 分類名の表示要素を作成
  const CategoryName = CreateElement("span", "note-category", Category.Name);
  // 9. 見出し領域に開閉アイコンと大項目名と分類名を追加
  Summary.append(Toggle, Title, CategoryName);
  // 10. 大項目の開閉領域に見出しを追加
  Details.append(Summary);

  /* ==========================================================
   * 大項目の開閉イベント
   * ========================================================== */
  Details.addEventListener("toggle", () => {
    /* ------------------------------
     * 1. 大項目が開かれた場合
     * ------------------------------*/
    if (Details.open) {
      // 1. 開かれた大項目の本文を生成
      PopulateNote(Details, Entry);
    }
  });

  /* ==========================================================
   * 戻り値返却
   * ========================================================== */
  // 1. 作成した大項目の開閉領域を返却
  return Details;
}

/**
 * 入力と分類を組み合わせて表示内容を更新する
 */
function RenderEntries() {
  /* ==========================================================
   * 事前処理
   * ========================================================== */
  // 1. 選択中の分類とキーワードに該当するノートを取得
  const Visible = FilterEntries(Entries, State.Query, State.CategoryId);
  // 2. ノート一覧を更新
  Notes.replaceChildren(...Visible.map(CreateNote));
  // 3. 該当するノートがない場合だけ空表示を表示
  document.getElementById("EmptyState").hidden = Visible.length > 0;
  // 4. 検索キーワードがある場合だけクリアボタンを表示
  document.getElementById("ClearSearch").hidden = !State.Query;

  /* ==========================================================
   * 各フォルダーボタンを順番に処理
   * ========================================================== */
  for (const Button of CategoryNav.querySelectorAll("button")) {
    // 1. 現在の分類に対応する選択状態を設定
    Button.setAttribute(
      "aria-pressed",
      String(Button.dataset.category === State.CategoryId),
    );
  }
}

/**
 * 検索条件を初期状態に戻す
 */
function ResetView() {
  // 1. 分類を全件表示に戻す
  State.CategoryId = "all";
  // 2. 保持している検索キーワードをクリア
  State.Query = "";
  // 3. 検索欄の入力値をクリア
  SearchInput.value = "";
  // 4. 初期状態の条件でノート一覧を再表示
  RenderEntries();
}

/**
 * 検索処理
 */
function InitializeSearch() {
  /* ==========================================================
   * 検索欄の入力イベントを登録
   * ========================================================== */
  SearchInput.addEventListener("input", () => {
    // 1. 検索欄の入力値を検索条件として保持
    State.Query = SearchInput.value;
    // 2. 検索条件に合わせてノート一覧を再表示
    RenderEntries();
  });

  /* ==========================================================
   * 検索フォームの送信イベントを登録
   * ========================================================== */
  document.getElementById("SearchForm").addEventListener("submit", (Event) => {
    // 1. フォーム送信によるページ遷移を防止
    Event.preventDefault();
    // 2. 検索欄の入力値を検索条件として保持
    State.Query = SearchInput.value;
    // 3. 検索条件に合わせてノート一覧を再表示
    RenderEntries();
  });

  /* ==========================================================
   * 検索クリアボタンのクリックイベントを登録
   * ========================================================== */
  document.getElementById("ClearSearch").addEventListener("click", () => {
    // 1. 検索欄の入力値をクリア
    SearchInput.value = "";
    // 2. 保持している検索キーワードをクリア
    State.Query = "";
    // 3. 選択中の分類でノート一覧を再表示
    RenderEntries();
    // 4. 検索欄へフォーカスを戻す
    SearchInput.focus();
  });
}

/**
 * 画面の初期化処理
 */
function InitializePage() {
  // 1. 検索イベントを登録
  InitializeSearch();
  // 2. 検索結果が空の場合のリセットイベントを登録
  document.getElementById("ResetButton").addEventListener("click", ResetView);
  // 3. フォルダー一覧を表示
  RenderCategories();
  // 4. 初期状態のノート一覧を表示
  RenderEntries();
}

/**
 * DOM構築完了時
 */
// 1. DOM構築完了時に画面の初期化処理を呼び出す
document.addEventListener("DOMContentLoaded", InitializePage);
