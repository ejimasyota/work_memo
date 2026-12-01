// 1. フォルダーの識別子と表示名を定義
const Categories = [
  { Id: "language", Name: "言語" },
  { Id: "web", Name: "Web・認証" },
  { Id: "database", Name: "データベース" },
  { Id: "infra", Name: "ネットワーク・インフラ" },
  { Id: "development", Name: "開発・設計" },
  { Id: "computer", Name: "PC・OS" },
  { Id: "trivia", Name: "雑学・小ネタ" },
];

// 2. 学習ノートの表示データを定義
const LearningEntries = [
  {
    Id: "note-cobol-basics",
    Title: "COBOLの基本について",
    CategoryId: "language",
    IntroHtml: `<ul><li><p>COBOLのソースコードを読めるようになっておじいちゃんからの寵愛を受けよう</p></li></ul>`,
    Sections: [
      {
        Title: "そもそもCOBOLとは",
        Html: `<ul><li><p>COBOLとは</p><ul><li><p>1959年に開発が始まった、事務処理や業務システム向けのプログラミング言語</p></li><li><p>英語の文章に近い形式でプログラムを記述するという特徴がある</p></li><li><p>金融機関や行政機関、保険会社などの業務システムで長年使用されてきた</p></li><li><p>特に、大量のデータを処理するバッチ処理や金額の計算、帳票の作成などに適している</p></li></ul></li><li><p>COBOLが使用されてきたシステムの例</p><ul><li><p>銀行の勘定系システム</p></li><li><p>保険契約管理システム</p></li><li><p>給与計算システム</p></li><li><p>税金の計算・管理システム</p></li><li><p>住民情報管理システム</p></li><li><p>年金管理システム</p></li><li><p>在庫管理システム</p></li><li><p>会計システム</p></li></ul></li><li><p>新規開発においてCOBOLを使用する機会は少なくなっているが、既存システムの保守や改修、他の言語への移行などでCOBOLの知識が必要となる場合がある</p></li></ul>`,
      },
      {
        Title: "なぜ今でもCOBOLが使用されているのか",
        Html: `<ul><li><p>1. 長年にわたって使用されてきたシステムが存在する</p><ul><li><p>数十年にわたって改修を繰り返してきた業務システムも存在する</p></li><li><p>長年蓄積されてきた業務上のルールがプログラム内に実装されている</p></li><li><p>別のプログラミング言語へ移行するためには、それらの仕様を正確に把握する必要がある</p></li></ul></li><li><p>2. システムの移行に伴うリスクが大きい</p><ul><li><p>銀行や行政機関などのシステムでは、処理結果の誤りが大きな問題につながる</p></li><li><p>新しい言語で再実装したとしても、既存システムと同じ処理結果になるとは限らない</p></li><li><p>大規模なシステムでは、移行に必要となる費用や工数も大きくなる</p></li></ul></li><li><p>3. 金額などの計算に適している</p><ul><li><p>COBOLでは数値の桁数や小数点以下の桁数などを明示的に定義できる</p></li><li><p>10進数による計算を扱う仕組みが用意されている</p></li><li><p>金融や会計など、金額を正確に扱う必要がある処理と相性が良い</p></li><li><p>ただし、桁あふれや端数処理などについては実装内容に注意する必要がある</p></li></ul></li><li><p>4. 大量のデータを扱う業務処理に適している</p><ul><li><p>ファイルからデータを読み込む</p></li><li><p>データをチェックする</p></li><li><p>金額などを計算する</p></li><li><p>処理結果を別のファイルへ出力する</p></li><li><p>といった一連のバッチ処理を実装するための機能が用意されている</p></li></ul></li><li><p>要は、古いプログラミング言語だからといって、既存のシステムを簡単に置き換えられるわけではない</p></li></ul>`,
      },
      {
        Title: "汎用機（メインフレーム）とは",
        Html: `<ul><li><p>Mainframeと記述する</p></li><li><p>大量のデータ処理や高い信頼性が求められる業務システムなどで使用される大型コンピューター</p></li><li><p>金融機関や行政機関、大企業などの基幹システムで使用されてきた</p></li><li><p>COBOLで開発されたプログラムが稼働している環境として見かけることが多い</p></li><li><p>汎用機とCOBOLは別物</p><ul><li><p>汎用機</p><ul><li><p>コンピューターやシステムの実行基盤</p></li></ul></li><li><p>COBOL</p><ul><li><p>プログラミング言語</p></li></ul></li></ul></li><li><p>COBOLは汎用機上でしか動作しないというわけではない</p></li><li><p>WindowsやLinuxなどでも、対応するコンパイラや実行環境を使用することでCOBOLのプログラムを実行できる</p></li></ul>`,
      },
      {
        Title: "COBOLのソースコードの基本構造",
        Html: `<ul><li><p>COBOLのプログラムは、主に以下の4つのDIVISION（部）によって構成される</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">DIVISION</th><th scope="col">日本語名称</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>IDENTIFICATION DIVISION</td><td>見出し部</td><td>プログラム名などを定義する</td></tr><tr><td>ENVIRONMENT DIVISION</td><td>環境部</td><td>ファイルや実行環境などを定義する</td></tr><tr><td>DATA DIVISION</td><td>データ部</td><td>変数やレコードの構造などを定義する</td></tr><tr><td>PROCEDURE DIVISION</td><td>手続き部</td><td>実際に実行する処理を記述する</td></tr></tbody></table></div>
<ul><li><p>プログラムによっては、必要のないDIVISIONなどが省略されている場合もある</p></li></ul><h4>簡単なCOBOLプログラム</h4>
<div class="code-block"><div class="code-language">cobol</div><pre><code>IDENTIFICATION DIVISION.
PROGRAM-ID. SAMPLE.

ENVIRONMENT DIVISION.

DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-MESSAGE PIC X(20) VALUE &quot;HELLO WORLD&quot;.

PROCEDURE DIVISION.
    DISPLAY WS-MESSAGE.
    STOP RUN.</code></pre></div>
<ul><li><p>上記のプログラムを実行すると、HELLO WORLDという文字列が出力される</p></li></ul><h4>1. IDENTIFICATION DIVISION</h4>
<ul><li><p>プログラムの識別情報などを記述する部分</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IDENTIFICATION DIVISION.
PROGRAM-ID. CUSTOMER-MANAGEMENT.</code></pre></div>
<ul><li><p>PROGRAM-ID</p><ul><li><p>プログラムの名称を定義する</p></li></ul></li><li><p>古いCOBOLのプログラムでは、以下のような情報が記述されている場合もある</p><ul><li><p>AUTHOR</p><ul><li><p>作成者</p></li></ul></li><li><p>DATE-WRITTEN</p><ul><li><p>作成日</p></li></ul></li><li><p>DATE-COMPILED</p><ul><li><p>コンパイルに関する日付情報</p></li></ul></li><li><p>REMARKS</p><ul><li><p>備考</p></li></ul></li></ul></li><li><p>利用できる項目や扱いについてはコンパイラやCOBOLの規格によって異なる</p></li></ul><h4>2. ENVIRONMENT DIVISION</h4>
<ul><li><p>プログラムの実行環境や、使用するファイルなどについて定義する部分</p></li><li><p>ファイルを使用するバッチ処理などを解析する際に重要となる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>ENVIRONMENT DIVISION.
INPUT-OUTPUT SECTION.
FILE-CONTROL.
    SELECT CUSTOMER-FILE
        ASSIGN TO &quot;customer.dat&quot;
        ORGANIZATION IS SEQUENTIAL
        FILE STATUS IS WS-FILE-STATUS.</code></pre></div>
<ul><li><p>SELECT CUSTOMER-FILE</p><ul><li><p>プログラム内で使用するファイルの名称を定義する</p></li></ul></li><li><p>ASSIGN TO</p><ul><li><p>プログラム内のファイル名と、外部ファイルなどを関連付ける</p></li></ul></li><li><p>ORGANIZATION IS SEQUENTIAL</p><ul><li><p>順編成ファイルとして定義する</p></li></ul></li><li><p>FILE STATUS</p><ul><li><p>ファイル操作の実行結果を保持するデータ項目を指定する</p></li></ul></li><li><p>汎用機では、実際に使用するファイルがJCLなどの外部設定によって指定されている場合もある</p></li><li><p>COBOLのソースコードに物理的なファイルパスが記述されているとは限らない</p></li></ul><h4>3. DATA DIVISION</h4>
<ul><li><p>プログラムで使用するデータについて定義する部分</p></li><li><p>C#などでいう変数や構造体の定義に近いもの</p></li><li><p>COBOLのソースコードを解析する際に非常に重要となる</p></li><li><p>主なSECTION</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">SECTION</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>FILE SECTION</td><td>入出力ファイルのレコード構造などを定義する</td></tr><tr><td>WORKING-STORAGE SECTION</td><td>プログラム内で使用する変数などを定義する</td></tr><tr><td>LOCAL-STORAGE SECTION</td><td>プログラムの呼び出しごとに確保されるデータなどを定義する</td></tr><tr><td>LINKAGE SECTION</td><td>外部から受け取るデータなどを定義する</td></tr></tbody></table></div>
<ul><li><p>変数の定義例</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>DATA DIVISION.
WORKING-STORAGE SECTION.

01 WS-CUSTOMER-ID   PIC 9(6).
01 WS-CUSTOMER-NAME PIC X(30).
01 WS-PRICE         PIC 9(8).
01 WS-QUANTITY      PIC 9(3).
01 WS-TOTAL         PIC 9(11).</code></pre></div>
<ul><li><p>COBOLでは変数のデータ型だけでなく、桁数や文字数などについても定義することが多い</p></li></ul><h4>4. PROCEDURE DIVISION</h4>
<ul><li><p>実際に実行する処理を記述する部分</p></li><li><p>条件分岐や繰り返し処理、計算処理、ファイル操作などを記述する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>PROCEDURE DIVISION.

    MOVE 1000 TO WS-PRICE.
    MOVE 3 TO WS-QUANTITY.

    COMPUTE WS-TOTAL =
        WS-PRICE * WS-QUANTITY.

    DISPLAY WS-TOTAL.

    STOP RUN.</code></pre></div>
<ul><li><p>上記の処理内容</p><ul><li><p>WS-PRICEに1000を代入する</p></li><li><p>WS-QUANTITYに3を代入する</p></li><li><p>WS-PRICEとWS-QUANTITYを乗算する</p></li><li><p>計算結果をWS-TOTALへ格納する</p></li><li><p>WS-TOTALを出力する</p></li><li><p>プログラムを終了する</p></li></ul></li></ul>`,
      },
      {
        Title: "COBOLのソースコードの記述形式",
        Html: `<h4>固定形式と自由形式について</h4>
<ul><li><p>COBOLにはソースコードの記述形式として、固定形式と自由形式などが存在する</p></li><li><p>固定形式（Fixed Format）</p><ul><li><p>ソースコードを記述する位置などに決まりがある</p></li><li><p>古いCOBOLのプログラムで見かけることが多い</p></li></ul></li><li><p>自由形式（Free Format）</p><ul><li><p>固定形式と比較して記述位置の制約が少ない</p></li><li><p>C#やJavaなどに近い感覚でソースコードを記述できる</p></li></ul></li></ul><h4>固定形式のソースコード</h4>
<ul><li><p>例えば以下のようなソースコードが存在する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>000100 IDENTIFICATION DIVISION.
000200 PROGRAM-ID. SAMPLE.
000300 DATA DIVISION.
000400 WORKING-STORAGE SECTION.
000500 01 WS-COUNT PIC 9(3).
000600 PROCEDURE DIVISION.
000700     MOVE 1 TO WS-COUNT.
000800     DISPLAY WS-COUNT.
000900     STOP RUN.</code></pre></div>
<ul><li><p>ソースコードの左側に謎の数字が記述されていることがある</p></li><li><p>これは固定形式における行番号などを管理するための領域</p></li><li><p>一般的な固定形式では以下のように領域が分けられている</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">桁位置</th><th scope="col">名称</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>1～6</td><td>Sequence Number Area</td><td>行番号などを記述する</td></tr><tr><td>7</td><td>Indicator Area</td><td>コメントや継続行などを指定する</td></tr><tr><td>8～11</td><td>Area A</td><td>DIVISION、SECTION、段落名などを記述する</td></tr><tr><td>12～72</td><td>Area B</td><td>主な処理などを記述する</td></tr><tr><td>73～80</td><td>Identification Area</td><td>識別情報などを記述する</td></tr></tbody></table></div>
<ul><li><p>パンチカードを使用してプログラムを管理していた時代の名残でもある</p></li><li><p>固定形式では、プログラムの内容が正しくても記述位置に問題があるとコンパイルエラーになる場合がある</p></li><li><p>ソースコードをエディタで整形する際には注意すること</p></li><li><p>タブ文字によるインデントにも注意が必要</p></li></ul><h4>コメントの記述方法</h4>
<ul><li><p>固定形式では、7桁目にアスタリスクを記述することでコメント行にできる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>000100* CUSTOMER CHECK PROCESS
000200     MOVE 0 TO WS-COUNT.</code></pre></div>
<ul><li><p>対応するCOBOLでは以下のような形式も使用できる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>*&gt; 顧客情報のチェック処理
MOVE 0 TO WS-COUNT.</code></pre></div>
<ul><li><p>古いコンパイラでは使用できない記述形式も存在する</p></li></ul>`,
      },
      {
        Title: "COBOLにおける変数の定義",
        Html: `<h4>PICとは</h4>
<ul><li><p>PICとは</p><ul><li><p>PICTUREの略称</p></li><li><p>データ項目の種類や桁数、表現形式などを定義するために使用する</p></li><li><p>COBOLを読むうえで最初に覚えておきたいもの</p></li></ul></li><li><p>主なPICの指定方法</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">記述</th><th scope="col">意味</th></tr></thead><tbody><tr><td>PIC 9</td><td>数字1桁</td></tr><tr><td>PIC 9(5)</td><td>数字5桁</td></tr><tr><td>PIC X</td><td>英数字などを保持する1文字分の項目</td></tr><tr><td>PIC X(10)</td><td>英数字などを保持する10文字分の項目</td></tr><tr><td>PIC A(10)</td><td>英字・空白などを保持する10文字分の項目</td></tr><tr><td>PIC S9(5)</td><td>符号付きの数字5桁</td></tr><tr><td>PIC 9(5)V99</td><td>整数5桁、小数点以下2桁</td></tr><tr><td>PIC S9(5)V99</td><td>符号付き、整数5桁、小数点以下2桁</td></tr><tr><td>PIC Z(5)9</td><td>先頭の不要な0を空白にする数値編集項目</td></tr></tbody></table></div>
<ul><li><p>PIC Xの文字数やバイト数の扱いについては、文字コードや処理系などにも注意する必要がある</p></li></ul><h4>PICの記述例</h4>
<div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-CUSTOMER-ID PIC 9(6).
01 WS-NAME        PIC X(20).
01 WS-AMOUNT      PIC S9(7)V99.</code></pre></div>
<ul><li><p>WS-CUSTOMER-ID</p><ul><li><p>数字6桁</p></li></ul></li><li><p>WS-NAME</p><ul><li><p>英数字などを保持する20文字分の項目</p></li></ul></li><li><p>WS-AMOUNT</p><ul><li><p>符号付き</p></li><li><p>整数部分7桁</p></li><li><p>小数部分2桁</p></li></ul></li></ul><h4>9(5)と99999は何が違うの？</h4>
<ul><li><p>基本的に同じ定義を表している</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-NUMBER PIC 9(5).</code></pre></div>
<div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-NUMBER PIC 99999.</code></pre></div>
<ul><li><p>同じ文字を繰り返し記述する代わりに、括弧内に繰り返す回数を指定することができる</p></li></ul><h4>Vとは</h4>
<ul><li><p>仮想小数点を表すための記号</p></li><li><p>小数点の位置を定義するが、小数点そのものをデータとして保持するわけではない</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-PRICE PIC 9(5)V99.</code></pre></div>
<ul><li><p>整数部分が5桁、小数部分が2桁となる</p></li><li><p>例えば、符号なしDISPLAY形式で123.45を保持している場合、実際の数字部分は以下のようになる</p></li></ul><div class="code-block"><div class="code-language">text</div><pre><code>0012345</code></pre></div>
<ul><li><p>小数点の位置はPICの定義によって判断する</p></li><li><p>汎用機から取得したデータなどを解析する際に重要な知識となる</p></li></ul><h4>VALUEとは</h4>
<ul><li><p>データ項目の初期値などを指定するために使用する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-COUNT PIC 9(3) VALUE 0.
01 WS-NAME  PIC X(20) VALUE SPACES.
01 WS-FLAG  PIC X VALUE &quot;N&quot;.</code></pre></div>
<ul><li><p>WS-COUNTの初期値を0とする</p></li><li><p>WS-NAMEの初期値を空白とする</p></li><li><p>WS-FLAGの初期値をNとする</p></li><li><p>初期化が行われるタイミングについては、データ項目の定義場所やプログラムの呼び出し方法などによって異なる</p></li></ul><h4>よく使用される特殊な定数</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">定数</th><th scope="col">意味</th></tr></thead><tbody><tr><td>ZERO・ZEROS・ZEROES</td><td>数値の0など</td></tr><tr><td>SPACE・SPACES</td><td>空白</td></tr><tr><td>HIGH-VALUE・HIGH-VALUES</td><td>照合順序上の最も大きい値</td></tr><tr><td>LOW-VALUE・LOW-VALUES</td><td>照合順序上の最も小さい値</td></tr><tr><td>QUOTE・QUOTES</td><td>引用符</td></tr></tbody></table></div>
<ul><li><p>例えば以下のような処理</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>MOVE ZERO TO WS-COUNT.
MOVE SPACES TO WS-NAME.</code></pre></div>
<ul><li><p>WS-COUNTに0を設定する</p></li><li><p>WS-NAMEを空白で埋める</p></li><li><p>LOW-VALUEはDBにおけるNULLと同じものではない</p></li><li><p>SPACEについても、一般的なプログラミング言語の空文字やDBのNULLとは異なる</p></li></ul>`,
      },
      {
        Title: "レベル番号について",
        Html: `<ul><li><p>COBOLの変数定義には01や05などの数値が記述されていることがある</p></li><li><p>これらをレベル番号と呼ぶ</p></li><li><p>データ項目の階層構造などを定義するために使用する</p></li></ul><h4>レベル番号の記述例</h4>
<div class="code-block"><div class="code-language">cobol</div><pre><code>01 CUSTOMER-RECORD.
    05 CUSTOMER-ID   PIC 9(6).
    05 CUSTOMER-NAME PIC X(20).
    05 CUSTOMER-ADDRESS.
        10 POSTAL-CODE PIC X(7).
        10 CITY        PIC X(20).</code></pre></div>
<ul><li><p>CUSTOMER-RECORDというデータの中に以下の項目が存在する</p><ul><li><p>CUSTOMER-ID</p></li><li><p>CUSTOMER-NAME</p></li><li><p>CUSTOMER-ADDRESS</p></li></ul></li><li><p>CUSTOMER-ADDRESSの中にはさらに以下の項目が存在する</p><ul><li><p>POSTAL-CODE</p></li><li><p>CITY</p></li></ul></li><li><p>C#におけるクラスや構造体のようなものと考えると理解しやすい</p></li><li><p>ただし、COBOLではメモリ上の連続したレコード構造を表現するためにも使用される</p></li></ul><h4>主なレベル番号</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">レベル番号</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>01</td><td>最上位のデータ項目など</td></tr><tr><td>02～49</td><td>下位のデータ項目</td></tr><tr><td>66</td><td>RENAMESによるデータ項目の別名定義</td></tr><tr><td>77</td><td>独立した基本データ項目</td></tr><tr><td>78</td><td>対応する処理系における定数定義など</td></tr><tr><td>88</td><td>条件名の定義</td></tr></tbody></table></div>
<ul><li><p>05、10、15など、5ずつ番号を増やして記述されていることが多い</p></li><li><p>必ず5ずつ増やさなければならないというわけではない</p></li><li><p>後から途中にデータ項目を追加しやすくするためなどに使用される記述方法</p></li></ul><h4>集団項目と基本項目</h4>
<ul><li><p>集団項目（Group Item）</p><ul><li><p>下位のデータ項目を持つデータ項目</p></li></ul></li><li><p>基本項目（Elementary Item）</p><ul><li><p>下位のデータ項目を持たないデータ項目</p></li></ul></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 CUSTOMER-RECORD.
    05 CUSTOMER-ID   PIC 9(6).
    05 CUSTOMER-NAME PIC X(20).</code></pre></div>
<ul><li><p>CUSTOMER-RECORD</p><ul><li><p>集団項目</p></li></ul></li><li><p>CUSTOMER-ID</p><ul><li><p>基本項目</p></li></ul></li><li><p>CUSTOMER-NAME</p><ul><li><p>基本項目</p></li></ul></li><li><p>集団項目単位でデータを転送する処理なども存在する</p></li><li><p>集団項目のMOVEと、個々の基本項目に対するMOVEでは、型変換などの動作が異なる場合がある</p></li></ul><h4>レベル番号88とは</h4>
<ul><li><p>条件名を定義するための特殊なレベル番号</p></li><li><p>特定の値が設定されているかどうかを、分かりやすい名称で判定できる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-END-FLAG PIC X VALUE &quot;N&quot;.
    88 IS-END     VALUE &quot;Y&quot;.
    88 IS-NOT-END VALUE &quot;N&quot;.</code></pre></div>
<ul><li><p>以下のように条件判定を行うことができる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IF IS-END
    DISPLAY &quot;END&quot;
END-IF.</code></pre></div>
<ul><li><p>以下の処理によってWS-END-FLAGにYを設定できる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>SET IS-END TO TRUE.</code></pre></div>
<ul><li><p>88レベルの条件名自体が独立したBoolean型の変数として保存されているわけではない</p></li><li><p>親となるデータ項目の値を条件名によって判定している</p></li></ul>`,
      },
      {
        Title: "COBOLの基本的な命令について",
        Html: `<h4>MOVE</h4>
<ul><li><p>データを別のデータ項目へ転送するための命令</p></li><li><p>一般的なプログラミング言語における代入処理に近い</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>MOVE 100 TO WS-COUNT.</code></pre></div>
<ul><li><p>代入元が先、代入先が後に記述される</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>MOVE WS-BEFORE TO WS-AFTER.</code></pre></div>
<ul><li><p>MOVEという名称だが、通常は転送元の値が消えるわけではない</p></li><li><p>データ型や桁数の違いによって、空白の補完や桁の切り捨て、数値変換などが行われる場合がある</p></li></ul><h4>DISPLAY</h4>
<ul><li><p>データなどを出力するための命令</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>DISPLAY &quot;HELLO WORLD&quot;.
DISPLAY WS-CUSTOMER-ID.</code></pre></div>
<ul><li><p>複数の項目を出力することもできる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>DISPLAY &quot;COUNT : &quot; WS-COUNT.</code></pre></div>
<ul><li><p>実際の出力先については、実行環境や指定内容などによって異なる</p></li></ul><h4>ACCEPT</h4>
<ul><li><p>外部からデータを取得するための命令</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>ACCEPT WS-NAME.</code></pre></div>
<ul><li><p>対話的な実行環境では、ユーザーからの入力を受け取ることができる</p></li><li><p>日付などを取得することもできる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>ACCEPT WS-DATE FROM DATE YYYYMMDD.</code></pre></div>
<ul><li><p>WS-DATEをPIC 9(8)などで定義しておくことで、年月日を取得できる</p></li><li><p>利用可能な形式はCOBOLの処理系によって異なる</p></li></ul><h4>INITIALIZE</h4>
<ul><li><p>データ項目を初期化するための命令</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>INITIALIZE CUSTOMER-RECORD.</code></pre></div>
<ul><li><p>一般的には以下のような初期化が行われる</p><ul><li><p>数値項目には0を設定する</p></li><li><p>英数字項目には空白を設定する</p></li></ul></li><li><p>集団項目を指定することで、下位のデータ項目などをまとめて初期化できる</p></li><li><p>VALUE句に記述されている初期値がすべて再設定されるとは限らない</p></li><li><p>FILLERやREDEFINESなどを含む場合の動作についても注意する</p></li></ul>`,
      },
      {
        Title: "COBOLにおける計算処理",
        Html: `<h4>ADD</h4>
<ul><li><p>加算処理を行う</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>ADD 10 TO WS-TOTAL.</code></pre></div>
<ul><li><p>計算結果を別の項目に格納することもできる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>ADD WS-PRICE TO WS-TAX
    GIVING WS-TOTAL.</code></pre></div>
<h4>SUBTRACT</h4>
<ul><li><p>減算処理を行う</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>SUBTRACT 10 FROM WS-TOTAL.</code></pre></div>
<ul><li><p>SUBTRACT A FROM Bは、BからAを減算する処理</p></li></ul><h4>MULTIPLY</h4>
<ul><li><p>乗算処理を行う</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>MULTIPLY WS-PRICE BY WS-QUANTITY
    GIVING WS-TOTAL.</code></pre></div>
<h4>DIVIDE</h4>
<ul><li><p>除算処理を行う</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>DIVIDE WS-TOTAL BY WS-COUNT
    GIVING WS-AVERAGE.</code></pre></div>
<ul><li><p>BYとINTOでは除算の方向が異なるので注意する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>DIVIDE 10 INTO 100
    GIVING WS-RESULT.</code></pre></div>
<ul><li><p>上記の計算結果は10となる</p></li></ul><h4>COMPUTE</h4>
<ul><li><p>数式を使用して計算処理を行うための命令</p></li><li><p>複雑な計算処理を行う場合などに使用される</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>COMPUTE WS-TOTAL =
    WS-PRICE * WS-QUANTITY.</code></pre></div>
<ul><li><p>複数の演算を組み合わせることもできる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>COMPUTE WS-TOTAL =
    (WS-PRICE * WS-QUANTITY) + WS-TAX.</code></pre></div>
<ul><li><p>ADDやSUBTRACTなどを使用するよりも、COMPUTEの方が計算式を理解しやすい場合もある</p></li></ul><h4>ROUNDEDとは</h4>
<ul><li><p>計算結果を格納する際に、格納先の桁数に合わせた丸め処理などを行うための指定</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-RESULT PIC 9(5)V99.</code></pre></div>
<div class="code-block"><div class="code-language">cobol</div><pre><code>COMPUTE WS-RESULT ROUNDED =
    100 / 3.</code></pre></div>
<ul><li><p>上記では小数点以下2桁までの値を保持する</p></li><li><p>計算結果は33.33となる</p></li><li><p>別の例</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>COMPUTE WS-RESULT ROUNDED =
    10 / 6.</code></pre></div>
<ul><li><p>上記では1.67となる</p></li><li><p>通常のROUNDEDを指定していない場合、小数部分の余分な桁が切り捨てられることがある</p></li><li><p>COBOLから別の言語へ金額計算などの処理を移行する際には注意すること</p></li><li><p>計算式だけでなく、以下のような内容についても確認する必要がある</p><ul><li><p>計算結果を格納するデータ項目の桁数</p></li><li><p>小数点以下の桁数</p></li><li><p>丸め処理の有無</p></li><li><p>中間結果を格納する変数</p></li><li><p>コンパイラの設定</p></li></ul></li></ul><h4>ON SIZE ERRORとは</h4>
<ul><li><p>数値計算の結果が格納先の桁数に収まらない場合などの処理を指定する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>ADD 1 TO WS-COUNT
    ON SIZE ERROR
        DISPLAY &quot;SIZE ERROR&quot;
END-ADD.</code></pre></div>
<ul><li><p>数値の桁あふれや、演算によっては0による除算などを検出するためにも使用される</p></li><li><p>ON SIZE ERRORが記述されていない場合の動作については、命令や処理系の仕様を確認する必要がある</p></li></ul>`,
      },
      {
        Title: "COBOLにおける条件分岐",
        Html: `<h4>IF文</h4>
<div class="code-block"><div class="code-language">cobol</div><pre><code>IF WS-COUNT &gt; 10
    DISPLAY &quot;OVER&quot;
ELSE
    DISPLAY &quot;OK&quot;
END-IF.</code></pre></div>
<h4>比較演算子</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">COBOLの記述</th><th scope="col">C#などにおける記述</th><th scope="col">意味</th></tr></thead><tbody><tr><td>=</td><td>==</td><td>等しい</td></tr><tr><td>NOT =</td><td>!=</td><td>等しくない</td></tr><tr><td>&gt;</td><td>&gt;</td><td>より大きい</td></tr><tr><td>&lt;</td><td>&lt;</td><td>より小さい</td></tr><tr><td>&gt;=</td><td>&gt;=</td><td>以上</td></tr><tr><td>&lt;=</td><td>&lt;=</td><td>以下</td></tr><tr><td>AND</td><td>&amp;&amp;</td><td>両方の条件を満たす</td></tr><tr><td>OR</td><td>||</td><td>どちらかの条件を満たす</td></tr><tr><td>NOT</td><td>!</td><td>条件を否定する</td></tr></tbody></table></div>
<ul><li><p>COBOLでは英語の文章に近い形式で記述することもできる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IF WS-COUNT IS GREATER THAN 10
    DISPLAY &quot;OVER&quot;
END-IF.</code></pre></div>
<ul><li><p>以下と同等の条件</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IF WS-COUNT &gt; 10
    DISPLAY &quot;OVER&quot;
END-IF.</code></pre></div>
<ul><li><p>古いプログラムでは、英語による比較条件が使用されている場合もある</p></li></ul><h4>EVALUATE</h4>
<ul><li><p>複数の条件に応じて処理を分岐するための命令</p></li><li><p>C#などにおけるswitch文に近いもの</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>EVALUATE WS-STATUS
    WHEN &quot;1&quot;
        DISPLAY &quot;ACTIVE&quot;
    WHEN &quot;2&quot;
        DISPLAY &quot;INACTIVE&quot;
    WHEN OTHER
        DISPLAY &quot;UNKNOWN&quot;
END-EVALUATE.</code></pre></div>
<ul><li><p>EVALUATE TRUEを使用することで、複数の条件式による分岐を記述することもできる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>EVALUATE TRUE
    WHEN WS-SCORE &gt;= 80
        DISPLAY &quot;A&quot;
    WHEN WS-SCORE &gt;= 60
        DISPLAY &quot;B&quot;
    WHEN OTHER
        DISPLAY &quot;C&quot;
END-EVALUATE.</code></pre></div>
<ul><li><p>上から順番に条件が評価され、最初に一致した分岐などが実行される</p></li></ul><h4>IS NUMERICとは</h4>
<ul><li><p>対象となるデータ項目が数値として適切な内容を保持しているか判定するためのクラス条件</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IF WS-CUSTOMER-ID IS NUMERIC
    DISPLAY &quot;OK&quot;
ELSE
    DISPLAY &quot;ERROR&quot;
END-IF.</code></pre></div>
<ul><li><p>外部ファイルから取り込んだデータなどのチェックに使用されることがある</p></li><li><p>データ項目の型や符号、文字コードなどによって判定の仕様が異なる場合がある</p></li><li><p>C#のint.TryParseなどと完全に同じ判定を行うわけではない</p></li></ul>`,
      },
      {
        Title: "COBOLにおける繰り返し処理",
        Html: `<h4>PERFORM TIMES</h4>
<ul><li><p>指定した回数だけ処理を繰り返す</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>PERFORM 5 TIMES
    DISPLAY &quot;HELLO&quot;
END-PERFORM.</code></pre></div>
<h4>PERFORM UNTIL</h4>
<ul><li><p>指定した条件を満たすまで処理を繰り返す（要はwhile文）</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>MOVE 0 TO WS-COUNT.

PERFORM UNTIL WS-COUNT &gt;= 10
    ADD 1 TO WS-COUNT
    DISPLAY WS-COUNT
END-PERFORM.</code></pre></div>
<ul><li><p>UNTILには繰り返しを終了する条件を記述する</p></li><li><p>C#のwhileには繰り返しを継続する条件を記述するため、条件の向きに注意すること</p></li></ul><h4>PERFORM VARYING</h4>
<ul><li><p>変数の値を変化させながら処理を繰り返す</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>PERFORM VARYING WS-I FROM 1 BY 1
    UNTIL WS-I &gt; 10

    DISPLAY WS-I

END-PERFORM.</code></pre></div>
<ul><li><p>FROM</p><ul><li><p>初期値</p></li></ul></li><li><p>BY</p><ul><li><p>1回の繰り返しによって変化する値</p></li></ul></li><li><p>UNTIL</p><ul><li><p>終了条件</p></li></ul></li><li><p>COBOLのPERFORMは、通常、繰り返しを実行する前に終了条件を確認する</p></li><li><p>WITH TEST AFTERなどを指定することで、処理実行後に条件を確認する形式も使用できる</p></li></ul>`,
      },
      {
        Title: "SECTIONとPARAGRAPHについて",
        Html: `<ul><li><p>COBOLではPROCEDURE DIVISION内の処理を、SECTION（節）やPARAGRAPH（段落）などに分けて記述することができる</p></li><li><p>PERFORMによって、特定のSECTIONやPARAGRAPHなどの処理を実行できる</p></li></ul><h4>PARAGRAPHの記述例</h4>
<div class="code-block"><div class="code-language">cobol</div><pre><code>PROCEDURE DIVISION.

MAIN-PROCESS.
    PERFORM INITIAL-PROCESS
    PERFORM CALCULATE-PROCESS
    PERFORM END-PROCESS
    STOP RUN.

INITIAL-PROCESS.
    MOVE 1000 TO WS-PRICE
    MOVE 3 TO WS-QUANTITY.

CALCULATE-PROCESS.
    COMPUTE WS-TOTAL =
        WS-PRICE * WS-QUANTITY.

END-PROCESS.
    DISPLAY WS-TOTAL.</code></pre></div>
<ul><li><p>MAIN-PROCESS</p><ul><li><p>メイン処理</p></li></ul></li><li><p>INITIAL-PROCESS</p><ul><li><p>初期処理</p></li></ul></li><li><p>CALCULATE-PROCESS</p><ul><li><p>計算処理</p></li></ul></li><li><p>END-PROCESS</p><ul><li><p>終了処理</p></li></ul></li><li><p>通常、段落間ではWORKING-STORAGE SECTIONなどに定義された変数を共有している</p></li></ul><h4>SECTIONの記述例</h4>
<div class="code-block"><div class="code-language">cobol</div><pre><code>INITIAL-PROCESS SECTION.

INITIAL-START.
    MOVE 0 TO WS-COUNT.

INITIAL-END.
    EXIT.</code></pre></div>
<ul><li><p>SECTIONの中に複数のPARAGRAPHを定義することができる</p></li><li><p>SECTION名をPERFORMで指定することもできる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>PERFORM INITIAL-PROCESS.</code></pre></div>
<h4>PERFORM THRUとは</h4>
<ul><li><p>THRUはTHROUGHの省略形</p></li><li><p>指定した段落などから、別の段落までの処理範囲を実行するための命令</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>PERFORM CHECK-START THRU CHECK-END.</code></pre></div>
<ul><li><p>CHECK-STARTからCHECK-ENDまでの範囲が実行対象となる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>CHECK-START.
    DISPLAY &quot;START&quot;.

CHECK-CUSTOMER.
    DISPLAY &quot;CUSTOMER CHECK&quot;.

CHECK-ADDRESS.
    DISPLAY &quot;ADDRESS CHECK&quot;.

CHECK-END.
    EXIT.</code></pre></div>
<ul><li><p>古いCOBOLのプログラムなどで見かけることがある</p></li><li><p>ソースコード上の段落の配置順序によって実行対象が変わる可能性があるため、処理を追加する際には注意する</p></li></ul><h4>GO TOとは</h4>
<ul><li><p>指定した段落などへ処理を移動するための命令</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IF WS-ERROR-FLAG = &quot;Y&quot;
    GO TO ERROR-PROCESS
END-IF.</code></pre></div>
<ul><li><p>C#などにおけるgoto文に近いもの</p></li><li><p>古いCOBOLのソースコードではGO TOが多用されている場合がある</p></li><li><p>処理の実行順序が複雑になり、解析が難しくなる原因の1つ</p></li><li><p>COBOLを解析する際には、ソースコードを単純に上から順番に読むだけでは実際の処理を把握できない場合がある</p></li><li><p>PERFORM、PERFORM THRU、GO TOなどによる処理の移動先を確認すること</p></li><li><p>段落の末尾に到達しただけで、常にC#のreturnと同じ動作になるわけではない</p></li><li><p>通常の順次実行では、後続の段落へそのまま処理が進む場合がある</p></li><li><p>現在の段落がどのような方法で実行されたのかを確認する必要がある</p></li></ul><h4>ピリオドに注意</h4>
<ul><li><p>COBOLではピリオド（.）が文の終了などを表すために使用される</p></li><li><p>単なるC#のセミコロンと考えると危険</p></li><li><p>ピリオドによって、明示的に終了されていないIF文などの有効範囲が終了する場合がある</p></li><li><p>古いCOBOLではEND-IFなどを省略した記述も見かけることがある</p></li><li><p>例えば以下のような記述</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IF WS-COUNT = 0
    DISPLAY &quot;ZERO&quot;
    MOVE 1 TO WS-COUNT.
DISPLAY &quot;END&quot;.</code></pre></div>
<ul><li><p>最初のピリオドによってIF文の範囲が終了する</p></li><li><p>DISPLAY &quot;END&quot;はIF文の外側の処理となる</p></li><li><p>インデントだけでは処理範囲を判断できない場合がある</p></li><li><p>END-IF、END-PERFORM、END-EVALUATEやピリオドの位置を確認すること</p></li></ul>`,
      },
      {
        Title: "COBOLにおける配列",
        Html: `<h4>OCCURSとは</h4>
<ul><li><p>同じ構造を持つデータ項目を複数定義するための指定</p></li><li><p>C#などにおける配列に近いもの</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-CUSTOMER-TABLE.
    05 WS-CUSTOMER OCCURS 100 TIMES.
        10 WS-CUSTOMER-ID   PIC 9(6).
        10 WS-CUSTOMER-NAME PIC X(20).</code></pre></div>
<ul><li><p>CUSTOMER-IDとCUSTOMER-NAMEを持つデータ項目を100件分定義している</p></li><li><p>データの設定例</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>MOVE 100001 TO WS-CUSTOMER-ID(1).
MOVE &quot;YAMADA&quot; TO WS-CUSTOMER-NAME(1).</code></pre></div>
<ul><li><p>COBOLの添字は基本的に1から始まる</p></li><li><p>C#などの配列では0から始まるため注意すること</p></li><li><p>繰り返し処理と組み合わせる例</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>PERFORM VARYING WS-I FROM 1 BY 1
    UNTIL WS-I &gt; 100

    DISPLAY WS-CUSTOMER-ID(WS-I)

END-PERFORM.</code></pre></div>
<h4>OCCURS DEPENDING ONとは</h4>
<ul><li><p>別のデータ項目の値に応じて、有効な繰り返し数などを変更できる仕組み</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-COUNT PIC 9(3).

01 WS-TABLE.
    05 WS-ITEM OCCURS 1 TO 100 TIMES
        DEPENDING ON WS-COUNT.
        10 WS-ITEM-CODE PIC X(10).</code></pre></div>
<ul><li><p>WS-COUNTの値によって、有効な要素数などが変化する</p></li><li><p>C#のListなどと完全に同じ仕組みではない</p></li><li><p>レコード長やメモリ上の配置などへの影響については処理系の仕様を確認すること</p></li></ul>`,
      },
      {
        Title: "COBOLの数値データの格納形式",
        Html: `<ul><li><p>COBOLではPICだけでなく、USAGEなどによってデータの内部的な格納形式を指定することができる</p></li><li><p>汎用機から取得したデータを解析する際には、非常に重要な内容となる</p></li></ul><h4>主な格納形式</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">格納形式</th><th scope="col">主な内容</th></tr></thead><tbody><tr><td>DISPLAY</td><td>文字として数値などを保持する</td></tr><tr><td>COMP・BINARY</td><td>バイナリ形式で数値を保持する</td></tr><tr><td>COMP-1</td><td>単精度浮動小数点数など</td></tr><tr><td>COMP-2</td><td>倍精度浮動小数点数など</td></tr><tr><td>COMP-3</td><td>パック10進数形式</td></tr><tr><td>COMP-5</td><td>ネイティブなバイナリ形式など</td></tr></tbody></table></div>
<ul><li><p>上記はIBM系のCOBOLなどで見かける代表的な指定</p></li><li><p>同じ名称でも処理系やコンパイラ設定によって仕様が異なる可能性がある</p></li><li><p>実際のファイル解析では使用されているCOBOLの処理系を確認すること</p></li></ul><h4>DISPLAY形式</h4>
<ul><li><p>数字などを文字コードに従って格納する形式</p></li><li><p>USAGEを省略した場合などに使用される</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-NUMBER PIC 9(5) DISPLAY.</code></pre></div>
<ul><li><p>123という値を設定した場合、符号なしの数字部分は以下のように保持される</p></li></ul><div class="code-block"><div class="code-language">text</div><pre><code>00123</code></pre></div>
<ul><li><p>ASCII系の文字コードであれば、各数字は通常1バイトで表現される</p></li><li><p>EBCDICなどの文字コードを使用する環境では、同じ数字でも実際のバイト値が異なる</p></li></ul><h4>COMPとは</h4>
<ul><li><p>COMPUTATIONALの略称</p></li><li><p>IBM Enterprise COBOLなどでは、BINARYと同様のバイナリ数値形式を表す</p></li><li><p>数値を文字列として保持するのではなく、バイナリ数値として保持する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-NUMBER PIC S9(4) COMP.</code></pre></div>
<ul><li><p>IBM Enterprise COBOLの一般的なBINARY項目では、以下のような格納サイズが使用される</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">PICで指定した数字の桁数</th><th scope="col">格納サイズ</th></tr></thead><tbody><tr><td>1～4桁</td><td>2バイト</td></tr><tr><td>5～9桁</td><td>4バイト</td></tr><tr><td>10～18桁</td><td>8バイト</td></tr></tbody></table></div>
<ul><li><p>格納サイズや扱える値の範囲については、処理系やコンパイラオプションなどによって異なる</p></li><li><p>C#などでバイナリ形式のデータを読み込む場合は以下のような内容にも注意する</p><ul><li><p>符号の有無</p></li><li><p>バイト数</p></li><li><p>バイトオーダー（エンディアン）</p></li><li><p>PICで定義されている桁数</p></li><li><p>小数点の位置</p></li></ul></li></ul><h4>COMP-3とは</h4>
<ul><li><p>PACKED-DECIMAL（パック10進数）とも呼ばれる</p></li><li><p>数字を4bit単位で保持する数値の格納形式</p></li><li><p>汎用機などの業務システムで見かけることがある</p></li><li><p>金額などの10進数データを効率的に保持するために使用される</p></li><li><p>例えば以下のような定義</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-AMOUNT PIC S9(5) COMP-3.</code></pre></div>
<ul><li><p>5桁の符号付き数値を定義している</p></li><li><p>正の12345を保持する場合の代表的なバイト表現</p></li></ul><div class="code-block"><div class="code-language">text</div><pre><code>12 34 5C</code></pre></div>
<ul><li><p>負の12345の場合</p></li></ul><div class="code-block"><div class="code-language">text</div><pre><code>12 34 5D</code></pre></div>
<ul><li><p>上記は16進数で表現したバイト列</p></li><li><p>各数字を4bitずつ使用して格納する</p></li><li><p>最後の4bitには符号などを表す情報が格納される</p></li><li><p>代表的な符号の値</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">値</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>C</td><td>正の符号</td></tr><tr><td>D</td><td>負の符号</td></tr><tr><td>F</td><td>符号なしなど</td></tr></tbody></table></div>
<ul><li><p>実際には処理系などによって他の符号値が使用される場合もある</p></li><li><p>C・D・F以外を必ず異常データと判断できるわけではない</p></li></ul><h4>COMP-3の格納サイズ</h4>
<ul><li><p>数字の桁数に符号用の4bitを加えて、必要なバイト数を算出する</p></li><li><p>1バイトは8bitなので、2つの4bit値を格納できる</p></li><li><p>格納サイズの計算式</p></li></ul><p>floor((数字の桁数 + 2) / 2)</p>
<ul><li><p>例えば以下のようになる</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">定義</th><th scope="col">数字の桁数</th><th scope="col">格納サイズ</th></tr></thead><tbody><tr><td>PIC S9(3) COMP-3</td><td>3桁</td><td>2バイト</td></tr><tr><td>PIC S9(4) COMP-3</td><td>4桁</td><td>3バイト</td></tr><tr><td>PIC S9(5) COMP-3</td><td>5桁</td><td>3バイト</td></tr><tr><td>PIC S9(7) COMP-3</td><td>7桁</td><td>4バイト</td></tr><tr><td>PIC S9(7)V99 COMP-3</td><td>9桁</td><td>5バイト</td></tr><tr><td>PIC S9(10) COMP-3</td><td>10桁</td><td>6バイト</td></tr></tbody></table></div>
<ul><li><p>PICにVが存在する場合は、小数点以下の数字も桁数に含める</p></li><li><p>V自体はバイト数に含めない</p></li></ul><h4>なぜCOMP-3を理解する必要があるの？</h4>
<ul><li><p>汎用機からデータを取得した際に、COMP-3形式のデータが含まれている場合がある</p></li><li><p>COMP-3形式のデータを一般的なテキストファイルとして読み込んでも、正しい文字列として取得することはできない</p></li><li><p>CSVへの変換処理などを行う際には、COMP-3のデコード処理が必要となる場合がある</p></li><li><p>既にCSVなどへ変換されたデータであれば、変換元のシステム側でCOMP-3の変換が行われている可能性がある</p></li><li><p>元のバイナリファイルを直接解析するのか、変換済みのファイルを解析するのかを確認すること</p></li></ul>`,
      },
      {
        Title: "固定長ファイルについて",
        Html: `<h4>固定長ファイルとは</h4>
<ul><li><p>各データ項目の長さや位置があらかじめ決められている形式のファイル</p></li><li><p>COBOLを使用した業務システムなどで見かけることがある</p></li><li><p>CSVの場合</p></li></ul><div class="code-block"><div class="code-language">csv</div><pre><code>000001,YAMADA,000012345
000002,TANAKA,000023456</code></pre></div>
<ul><li><p>固定長ファイルの場合</p></li></ul><div class="code-block"><div class="code-language">text</div><pre><code>000001YAMADA    000012345
000002TANAKA    000023456</code></pre></div>
<ul><li><p>CSVではカンマなどによってデータ項目を区切る</p></li><li><p>固定長ファイルではデータ項目の位置や長さによって各項目を識別する</p></li></ul><h4>固定長ファイルのレコード定義</h4>
<div class="code-block"><div class="code-language">cobol</div><pre><code>01 CUSTOMER-RECORD.
    05 CUSTOMER-ID   PIC 9(6).
    05 CUSTOMER-NAME PIC X(10).
    05 CUSTOMER-FEE  PIC 9(9).</code></pre></div>
<ul><li><p>すべて1文字1バイトのDISPLAY形式とした場合、以下のようなレコード構造になる</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">項目名</th><th scope="col">開始位置</th><th scope="col">終了位置</th><th scope="col">バイト数</th></tr></thead><tbody><tr><td>CUSTOMER-ID</td><td>1</td><td>6</td><td>6</td></tr><tr><td>CUSTOMER-NAME</td><td>7</td><td>16</td><td>10</td></tr><tr><td>CUSTOMER-FEE</td><td>17</td><td>25</td><td>9</td></tr><tr><td>合計</td><td>-</td><td>-</td><td>25</td></tr></tbody></table></div>
<ul><li><p>1レコードは25バイトとなる</p></li><li><p>データの区切り文字が存在しなくても、各項目の位置が分かっていれば取得できる</p></li></ul><h4>文字数とバイト数の違いに注意</h4>
<ul><li><p>固定長ファイルにおいて、項目の長さがバイト単位で定義されている場合がある</p></li><li><p>日本語などのマルチバイト文字が含まれていると、文字数とバイト数が一致しない可能性がある</p></li><li><p>例えばUTF-8の場合</p><ul><li><p>半角英数字は通常1バイト</p></li><li><p>一般的な日本語の漢字などは3バイト</p></li></ul></li><li><p>Shift_JISなどの場合</p><ul><li><p>半角英数字は通常1バイト</p></li><li><p>多くの日本語の全角文字は2バイト</p></li></ul></li><li><p>C#のSubstringはバイト単位ではなく、UTF-16のコード単位で文字列を切り出す</p></li><li><p>そのため、固定長ファイルのレイアウトがバイト単位で定義されている場合は、バイト配列として解析する必要がある場合もある</p></li><li><p>さらに、COMPやCOMP-3などのバイナリデータが混在している場合は、ファイル全体を文字列へ変換してから処理するとデータが破損する可能性がある</p></li><li><p>各項目のバイト位置と格納形式を確認したうえで解析すること</p></li></ul><h4>EBCDICとは</h4>
<ul><li><p>Extended Binary Coded Decimal Interchange Codeの略称</p></li><li><p>エビシディックなどと読む</p></li><li><p>IBMのメインフレームなどで使用されてきた文字コード体系</p></li><li><p>ASCIIやUTF-8などとは、文字とバイト値の対応関係が異なる</p></li><li><p>例えば代表的なASCII・EBCDICの符号化方式では以下のような違いがある</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">文字</th><th scope="col">ASCII（16進数）</th><th scope="col">EBCDIC（16進数）</th></tr></thead><tbody><tr><td>A</td><td>41</td><td>C1</td></tr><tr><td>B</td><td>42</td><td>C2</td></tr><tr><td>0</td><td>30</td><td>F0</td></tr><tr><td>1</td><td>31</td><td>F1</td></tr><tr><td>空白</td><td>20</td><td>40</td></tr></tbody></table></div>
<ul><li><p>EBCDICのデータをASCIIなどとして読み込むと、文字化けが発生する</p></li><li><p>EBCDICにも複数のコードページが存在する</p></li><li><p>日本語を含むデータについては、使用されている文字コードを特定する必要がある</p></li><li><p>汎用機から取得したファイルだからといって、必ずEBCDICで保存されているわけではない</p></li><li><p>ファイルを出力する際にShift_JISやUTF-8などへ変換されている場合もある</p></li></ul><h4>固定長ファイルを解析する際の確認事項</h4>
<ul><li><p>ファイルの文字コード</p></li><li><p>1レコードあたりのバイト数</p></li><li><p>各項目の開始位置</p></li><li><p>各項目のバイト数</p></li><li><p>各項目のデータ型</p></li><li><p>DISPLAYやCOMP-3などの格納形式</p></li><li><p>符号の有無</p></li><li><p>小数点の位置</p></li><li><p>改行コードの有無</p></li><li><p>レコード長を管理する情報の有無</p></li><li><p>空白や0による埋め込みのルール</p></li><li><p>日付などの特殊な値の扱い</p></li><li><p>ヘッダーレコードやトレーラーレコードの有無</p></li><li><p>メインフレームでは固定長レコードや可変長レコードなど、複数のレコード形式が存在する</p></li><li><p>ファイル転送時にレコード管理情報が付加・除去される場合もある</p></li><li><p>元のCOBOLの定義だけでなく、実際のファイル出力・転送方法についても確認すること</p></li></ul>`,
      },
      {
        Title: "COPY句について",
        Html: `<ul><li><p>COBOLでは、別のファイルなどに定義されているソースコードを取り込むことができる</p></li><li><p>取り込まれる定義などをコピーブック（Copybook）と呼ぶことがある</p></li></ul><h4>COPY句の使用例</h4>
<div class="code-block"><div class="code-language">cobol</div><pre><code>DATA DIVISION.
WORKING-STORAGE SECTION.

    COPY CUSTOMER-RECORD.</code></pre></div>
<ul><li><p>CUSTOMER-RECORDという外部の定義などを取り込んでいる</p></li><li><p>コピーブックの内容例</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 CUSTOMER-RECORD.
    05 CUSTOMER-ID   PIC 9(6).
    05 CUSTOMER-NAME PIC X(20).
    05 CUSTOMER-FEE  PIC S9(9) COMP-3.</code></pre></div>
<ul><li><p>コンパイル時などにCOPY句によって定義が取り込まれる</p></li><li><p>実行時に外部ファイルを読み込んでいるわけではない</p></li><li><p>複数のプログラムで同じレコード構造を使用する場合などに便利</p></li><li><p>C#のusing文とは異なり、ソースコードの定義そのものを取り込む仕組みに近い</p></li></ul><h4>コピーブックが重要な理由</h4>
<ul><li><p>COBOLのソースコードだけを見ても、データ項目の定義が見つからない場合がある</p></li><li><p>COPYによって別のファイルから定義が取り込まれている可能性がある</p></li><li><p>特に以下のような処理を解析する際には重要</p><ul><li><p>固定長ファイルのデータ構造の調査</p></li><li><p>汎用機からのデータ移行</p></li><li><p>複数のCOBOLプログラム間のデータ受け渡し</p></li><li><p>外部システムとのデータ連携</p></li></ul></li><li><p>COPY句にはREPLACINGなどを使用して、取り込む内容の一部を置き換える機能も存在する</p></li><li><p>同じコピーブックを使用しているからといって、すべてのプログラムで完全に同じ定義になるとは限らない</p></li></ul>`,
      },
      {
        Title: "FILLERについて",
        Html: `<ul><li><p>名称を付けて直接参照する必要のない領域などを定義するために使用される</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 CUSTOMER-RECORD.
    05 CUSTOMER-ID   PIC 9(6).
    05 FILLER        PIC X(4).
    05 CUSTOMER-NAME PIC X(20).</code></pre></div>
<ul><li><p>CUSTOMER-IDとCUSTOMER-NAMEの間に4文字分の領域を設けている</p></li><li><p>主な用途</p><ul><li><p>使用していない項目の領域を保持する</p></li><li><p>レコード内の項目位置を調整する</p></li><li><p>将来的に使用するための予備領域を確保する</p></li><li><p>既存のファイルレイアウトとの互換性を維持する</p></li></ul></li><li><p>固定長ファイルを解析する際に、FILLERを読み飛ばしてはいけない</p></li><li><p>データとして使用しない項目であっても、バイト位置の計算には含める必要がある</p></li></ul>`,
      },
      {
        Title: "REDEFINESについて",
        Html: `<ul><li><p>同じ記憶領域を別のデータ構造として定義するための仕組み</p></li><li><p>データを別の領域へコピーするのではなく、同じ領域を異なる定義で参照する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-DATE PIC X(8).

01 WS-DATE-DETAIL REDEFINES WS-DATE.
    05 WS-YEAR  PIC 9(4).
    05 WS-MONTH PIC 9(2).
    05 WS-DAY   PIC 9(2).</code></pre></div>
<ul><li><p>WS-DATEに以下の値を設定する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>MOVE &quot;20261201&quot; TO WS-DATE.</code></pre></div>
<ul><li><p>WS-DATE-DETAILを通じて、同じ領域を年月日ごとに参照できる</p><ul><li><p>WS-YEAR : 2026</p></li><li><p>WS-MONTH : 12</p></li><li><p>WS-DAY : 01</p></li></ul></li><li><p>データの格納領域自体は共有されている</p></li><li><p>一方のデータを変更すると、もう一方の定義を通して見える内容も変化する</p></li><li><p>REDEFINESで定義されている項目については、通常の独立した項目としてバイト数を単純加算しないこと</p></li><li><p>固定長ファイルのレコード長を算出する際に特に注意する</p></li></ul>`,
      },
      {
        Title: "COBOLにおけるファイル操作",
        Html: `<ul><li><p>COBOLではファイルを読み込んで処理を行い、別のファイルへ出力するという構成を見かけることが多い</p></li></ul><h4>ファイル操作に関する主な命令</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">命令</th><th scope="col">意味</th></tr></thead><tbody><tr><td>OPEN INPUT</td><td>ファイルを読み取り用に開く</td></tr><tr><td>OPEN OUTPUT</td><td>ファイルを出力用に開く</td></tr><tr><td>OPEN I-O</td><td>ファイルを読み書き用に開く</td></tr><tr><td>OPEN EXTEND</td><td>ファイルを追記用に開く</td></tr><tr><td>READ</td><td>レコードを読み込む</td></tr><tr><td>WRITE</td><td>レコードを書き込む</td></tr><tr><td>REWRITE</td><td>既存のレコードを書き換える</td></tr><tr><td>DELETE</td><td>対応するファイル編成のレコードを削除する</td></tr><tr><td>START</td><td>読み取り開始位置などを設定する</td></tr><tr><td>CLOSE</td><td>ファイルを閉じる</td></tr></tbody></table></div>
<ul><li><p>使用できる命令はファイルの編成やアクセス方式などによって異なる</p></li><li><p>OPEN OUTPUTは既存のファイルを上書きする場合があるため注意すること</p></li></ul><h4>ファイル編成について</h4>
<ul><li><p>COBOLではファイルのデータをどのように管理するかによって、複数のファイル編成が存在する</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ファイル編成</th><th scope="col">主な特徴</th></tr></thead><tbody><tr><td>SEQUENTIAL</td><td>順番にレコードを処理する</td></tr><tr><td>LINE SEQUENTIAL</td><td>改行などで区切られたレコードを処理する</td></tr><tr><td>INDEXED</td><td>キーを使用してレコードを検索できる</td></tr><tr><td>RELATIVE</td><td>相対レコード番号によってデータを扱う</td></tr></tbody></table></div>
<ul><li><p>SEQUENTIALとLINE SEQUENTIALは同じものではない</p></li><li><p>ファイルの内部的な保存形式などは使用する処理系によっても異なる</p></li></ul><h4>ファイルの終端を判定する</h4>
<ul><li><p>COBOLではREAD文にAT ENDを指定することで、ファイルの終端に到達した場合の処理を記述することができる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>READ CUSTOMER-FILE
    AT END
        MOVE &quot;Y&quot; TO WS-END-FLAG
END-READ.</code></pre></div>
<ul><li><p>ファイルの終端に到達した場合、WS-END-FLAGにYを設定する</p></li><li><p>EOF（End Of File）を判定するために使用される</p></li></ul><h4>FILE STATUSとは</h4>
<ul><li><p>ファイル操作の実行結果などを保持するための仕組み</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-FILE-STATUS PIC XX.</code></pre></div>
<ul><li><p>FILE-CONTROLにて関連付けを行う</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>SELECT CUSTOMER-FILE
    ASSIGN TO &quot;customer.dat&quot;
    FILE STATUS IS WS-FILE-STATUS.</code></pre></div>
<ul><li><p>代表的なファイルステータス</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ステータス</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>00</td><td>正常終了</td></tr><tr><td>10</td><td>ファイル終端に到達した</td></tr><tr><td>22</td><td>キーの重複など</td></tr><tr><td>23</td><td>対象レコードが存在しない</td></tr><tr><td>35</td><td>必要なファイルが存在しない</td></tr><tr><td>39</td><td>ファイルの属性などが定義と一致しない</td></tr></tbody></table></div>
<ul><li><p>ファイル編成やCOBOLの処理系などによって詳細な意味が異なる場合がある</p></li><li><p>既存のプログラムでFILE STATUSを判定している箇所を見つけた場合は、どのような異常を想定しているのか確認する</p></li></ul>`,
      },
      {
        Title: "CALL文について",
        Html: `<ul><li><p>別のプログラムなどを呼び出すための命令</p></li><li><p>外部のCOBOLプログラムへデータを渡したり、処理結果を受け取ったりすることができる</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>CALL &quot;CALCULATE-TAX&quot;
    USING WS-PRICE WS-TAX.</code></pre></div>
<ul><li><p>CALCULATE-TAXというプログラムを呼び出している</p></li><li><p>USINGによってデータを渡している</p></li><li><p>主な引数の受け渡し方法</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">指定</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>BY REFERENCE</td><td>呼び出し元のデータ領域を参照する</td></tr><tr><td>BY CONTENT</td><td>コピーされた内容を渡す</td></tr><tr><td>BY VALUE</td><td>値を渡す</td></tr></tbody></table></div>
<ul><li><p>COBOLではBY REFERENCEがデフォルトとなる場合が多い</p></li><li><p>呼び出し先でデータを変更することで、呼び出し元の変数の内容も変更される場合がある</p></li><li><p>C#などへ移行する際には、戻り値だけでなく引数の変更についても確認する必要がある</p></li></ul><h4>PERFORMとCALLの違い</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">PERFORM</th><th scope="col">CALL</th></tr></thead><tbody><tr><td>主な呼び出し先</td><td>同一プログラム内の段落や節など</td><td>別のプログラムなど</td></tr><tr><td>主な用途</td><td>処理の分割・繰り返し</td><td>外部プログラムの呼び出し</td></tr><tr><td>データの受け渡し</td><td>主に共有データ項目などを使用する</td><td>USINGなどを使用する</td></tr><tr><td>C#でのイメージ</td><td>内部処理の実行</td><td>別の処理単位への呼び出し</td></tr></tbody></table></div>
<h4>STOP RUNとGOBACKの違い</h4>
<ul><li><p>STOP RUN</p><ul><li><p>COBOLの実行単位全体を終了する</p></li></ul></li><li><p>GOBACK</p><ul><li><p>呼び出し元が存在する場合、呼び出し元へ制御を戻す</p></li><li><p>メインプログラムの場合は実行を終了する</p></li></ul></li><li><p>EXIT PROGRAM</p><ul><li><p>主に呼び出されたプログラムから呼び出し元へ制御を戻すために使用される</p></li></ul></li><li><p>呼び出された側のプログラムにSTOP RUNが記述されている場合、呼び出し元を含めて実行が終了する可能性があるため注意すること</p></li></ul>`,
      },
      {
        Title: "COBOLからDBを操作する方法",
        Html: `<ul><li><p>COBOLを使用したプログラムでもDBへ接続し、データを操作することができる</p></li><li><p>システムによっては埋め込みSQL（Embedded SQL）などが使用されている</p></li></ul><h4>埋め込みSQLとは</h4>
<ul><li><p>プログラミング言語のソースコード内にSQL文を埋め込む仕組み</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>EXEC SQL
    SELECT CUSTOMER_NAME
    INTO :WS-CUSTOMER-NAME
    FROM CUSTOMERS
    WHERE CUSTOMER_ID = :WS-CUSTOMER-ID
END-EXEC.</code></pre></div>
<ul><li><p>EXEC SQLからEND-EXECまでの範囲にSQL文を記述する</p></li><li><p>コロンが付いた変数はホスト変数などと呼ばれる</p></li><li><p>COBOL側で定義したデータ項目とSQL文の間でデータを受け渡すために使用する</p></li><li><p>SQL Server、Db2、Oracle Databaseなど、接続先のDBMSや実行環境によって実装方法は異なる</p></li><li><p>埋め込みSQLを処理するためのプリコンパイラなどが必要となる場合がある</p></li></ul><h4>SQLCODEとは</h4>
<ul><li><p>SQL文の実行結果などを確認するために使用される項目</p></li><li><p>Db2などの埋め込みSQLを解析する際に見かけることがある</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IF SQLCODE = 0
    DISPLAY &quot;SQL SUCCESS&quot;
ELSE
    DISPLAY &quot;SQL ERROR&quot;
END-IF.</code></pre></div>
<ul><li><p>Db2などにおける代表的なSQLCODE</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">SQLCODE</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>0</td><td>正常終了</td></tr><tr><td>+100</td><td>対象データが存在しないなど</td></tr><tr><td>負の値</td><td>エラーが発生した</td></tr></tbody></table></div>
<ul><li><p>正のSQLCODEは警告などを表す場合もある</p></li><li><p>詳細な値や意味についてはDBMSの公式資料を確認すること</p></li></ul>`,
      },
      {
        Title: "JCLとは",
        Html: `<ul><li><p>Job Control Languageの略称</p></li><li><p>IBMのz/OSなどで、ジョブの実行方法を定義するために使用される言語</p></li><li><p>COBOLとは別の言語</p></li><li><p>主な役割</p><ul><li><p>実行するプログラムを指定する</p></li><li><p>入力ファイルを指定する</p></li><li><p>出力ファイルを指定する</p></li><li><p>ジョブの実行順序を定義する</p></li><li><p>実行に必要な設定などを指定する</p></li></ul></li><li><p>JCLの簡略化した例</p></li></ul><div class="code-block"><div class="code-language">jcl</div><pre><code>//SAMPLE   JOB
//STEP01   EXEC PGM=CALC001
//INFILE   DD DSN=SAMPLE.INPUT,DISP=SHR
//OUTFILE  DD DSN=SAMPLE.OUTPUT,DISP=OLD
//SYSOUT   DD SYSOUT=*</code></pre></div>
<ul><li><p>JOB</p><ul><li><p>ジョブに関する情報を定義する</p></li></ul></li><li><p>EXEC</p><ul><li><p>実行するプログラムなどを指定する</p></li></ul></li><li><p>DD</p><ul><li><p>Data Definitionの略称</p></li><li><p>プログラムが使用するデータセットなどを定義する</p></li></ul></li><li><p>上記はJCLの構造を理解するために簡略化した例</p></li><li><p>実際の実行には対象の環境に応じた設定が必要となる</p></li></ul><h4>なぜCOBOLの解析時にJCLを確認する必要があるの？</h4>
<ul><li><p>COBOLのプログラム内では、論理的なファイル名だけが定義されている場合がある</p></li><li><p>実際にどのファイルを読み込み、どのファイルへ出力するのかはJCL側で定義されていることがある</p></li><li><p>COBOLのプログラムだけでは以下のような内容を把握できない場合がある</p><ul><li><p>どのプログラムが最初に実行されるのか</p></li><li><p>前の処理からどのようなデータを受け取っているのか</p></li><li><p>出力されたデータが次にどの処理で使用されるのか</p></li><li><p>どのデータセットが使用されるのか</p></li><li><p>バッチ処理全体の実行順序</p></li></ul></li><li><p>COBOLのプログラム単体の仕様だけでなく、ジョブ全体の処理の流れを把握することも重要</p></li></ul>`,
      },
      {
        Title: "COBOLのサンプルプログラムを読んでみよう",
        Html: `<ul><li><p>商品の単価と数量から金額を算出し、消費税を加えた請求金額を出力するプログラム</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IDENTIFICATION DIVISION.
PROGRAM-ID. BILLING-SAMPLE.

DATA DIVISION.
WORKING-STORAGE SECTION.

01 WS-PRICE       PIC 9(6) VALUE 1200.
01 WS-QUANTITY    PIC 9(3) VALUE 3.
01 WS-SUBTOTAL    PIC 9(9) VALUE 0.
01 WS-TAX-RATE    PIC 9V99 VALUE 0.10.
01 WS-TAX         PIC 9(9) VALUE 0.
01 WS-TOTAL       PIC 9(10) VALUE 0.

PROCEDURE DIVISION.

MAIN-PROCESS.

    PERFORM CALCULATE-SUBTOTAL
    PERFORM CALCULATE-TAX
    PERFORM CALCULATE-TOTAL
    PERFORM DISPLAY-RESULT

    STOP RUN.

CALCULATE-SUBTOTAL.

    COMPUTE WS-SUBTOTAL =
        WS-PRICE * WS-QUANTITY.

CALCULATE-TAX.

    COMPUTE WS-TAX =
        WS-SUBTOTAL * WS-TAX-RATE.

CALCULATE-TOTAL.

    ADD WS-SUBTOTAL TO WS-TAX
        GIVING WS-TOTAL.

DISPLAY-RESULT.

    DISPLAY &quot;SUBTOTAL : &quot; WS-SUBTOTAL
    DISPLAY &quot;TAX      : &quot; WS-TAX
    DISPLAY &quot;TOTAL    : &quot; WS-TOTAL.</code></pre></div>
<h4>プログラムの解析</h4>
<ul><li><p>1. DATA DIVISIONを確認する</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">変数名</th><th scope="col">データの定義</th><th scope="col">初期値</th></tr></thead><tbody><tr><td>WS-PRICE</td><td>数字6桁</td><td>1200</td></tr><tr><td>WS-QUANTITY</td><td>数字3桁</td><td>3</td></tr><tr><td>WS-SUBTOTAL</td><td>数字9桁</td><td>0</td></tr><tr><td>WS-TAX-RATE</td><td>整数1桁・小数2桁</td><td>0.10</td></tr><tr><td>WS-TAX</td><td>数字9桁</td><td>0</td></tr><tr><td>WS-TOTAL</td><td>数字10桁</td><td>0</td></tr></tbody></table></div>
<ul><li><p>2. PROCEDURE DIVISIONのメイン処理を確認する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>PERFORM CALCULATE-SUBTOTAL
PERFORM CALCULATE-TAX
PERFORM CALCULATE-TOTAL
PERFORM DISPLAY-RESULT</code></pre></div>
<ul><li><p>小計算出</p><ul><li><p>消費税算出</p></li><li><p>合計金額算出</p></li><li><p>計算結果の出力</p></li><li><p>という順番で処理が実行される</p></li></ul></li><li><p>3. CALCULATE-SUBTOTALを確認する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>COMPUTE WS-SUBTOTAL =
    WS-PRICE * WS-QUANTITY.</code></pre></div>
<ul><li><p>1200 × 3</p><ul><li><p>小計は3600円となる</p></li></ul></li><li><p>4. CALCULATE-TAXを確認する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>COMPUTE WS-TAX =
    WS-SUBTOTAL * WS-TAX-RATE.</code></pre></div>
<ul><li><p>3600 × 0.10</p><ul><li><p>消費税は360円となる</p></li></ul></li><li><p>5. CALCULATE-TOTALを確認する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>ADD WS-SUBTOTAL TO WS-TAX
    GIVING WS-TOTAL.</code></pre></div>
<ul><li><p>3600 + 360</p><ul><li><p>合計金額は3960円となる</p></li></ul></li><li><p>6. DISPLAY-RESULTを確認する</p></li></ul><div class="code-block"><div class="code-language">text</div><pre><code>SUBTOTAL : 000003600
TAX      : 000000360
TOTAL    : 0000003960</code></pre></div>
<ul><li><p>PICで定義されている桁数に従って、先頭に0が補完されて出力される</p></li></ul>`,
      },
      {
        Title: "COBOLのソースコードを解析する際の手順",
        Html: `<h4>1. PROGRAM-IDを確認する</h4>
<ul><li><p>まずはどのプログラムを解析しているのか確認する</p></li><li><p>設計書やJCLなどに記述されているプログラム名と照合する</p></li></ul><h4>2. ENVIRONMENT DIVISIONを確認する</h4>
<ul><li><p>どのファイルを使用しているのか確認する</p></li><li><p>入出力ファイルの定義を確認する</p></li><li><p>FILE STATUSの定義を確認する</p></li></ul><h4>3. DATA DIVISIONを確認する</h4>
<ul><li><p>どのような変数が定義されているのか確認する</p></li><li><p>PICやUSAGE、桁数を確認する</p></li><li><p>レコード構造を確認する</p></li><li><p>COPYによって取り込まれている定義を確認する</p></li><li><p>すべての変数の内容を最初に覚える必要はない</p></li><li><p>実際の処理を読みながら、使用されている変数の定義を確認していくと良い</p></li></ul><h4>4. PROCEDURE DIVISIONの開始部分を確認する</h4>
<ul><li><p>どのような順番で処理が行われているのか確認する</p></li><li><p>PERFORMなどによる呼び出し先を整理する</p></li><li><p>例えば以下のような処理が存在するとする</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>PERFORM INITIAL-PROCESS
PERFORM MAIN-PROCESS
PERFORM FINAL-PROCESS</code></pre></div>
<ul><li><p>大まかには以下のような構成となっている可能性がある</p><ul><li><p>初期処理</p></li><li><p>メイン処理</p></li><li><p>終了処理</p></li></ul></li><li><p>実際の処理内容については各段落などを確認すること</p></li></ul><h4>5. 入力データと出力データを確認する</h4>
<ul><li><p>OPEN、READ、WRITEなどを検索する</p></li><li><p>どのファイルからデータを取得しているのか確認する</p></li><li><p>どのファイルへデータを出力しているのか確認する</p></li><li><p>入力と出力のレコード構造を確認する</p></li></ul><h4>6. 条件分岐を確認する</h4>
<ul><li><p>IFやEVALUATEなどを確認する</p></li><li><p>どのような条件によって処理が分岐するのか整理する</p></li><li><p>異常データや特殊な値に対する処理なども確認する</p></li><li><p>例えば以下のような処理が存在する場合</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IF WS-END-DATE = 99999999
    MOVE SPACES TO OUT-END-DATE
ELSE
    MOVE WS-END-DATE TO OUT-END-DATE
END-IF.</code></pre></div>
<ul><li><p>99999999という特殊な値の場合に、出力項目へ空白を設定している</p></li><li><p>特殊な値が何を意味しているのかは、業務仕様などを確認する必要がある</p></li><li><p>コードだけを見て99999999が無期限を表しているなどと断定しないこと</p></li></ul><h4>7. 計算処理を確認する</h4>
<ul><li><p>COMPUTE、ADD、SUBTRACT、MULTIPLY、DIVIDEなどを検索する</p></li><li><p>計算式を整理する</p></li><li><p>各変数の桁数を確認する</p></li><li><p>小数点以下の桁数を確認する</p></li><li><p>ROUNDEDの有無を確認する</p></li><li><p>ON SIZE ERRORの有無を確認する</p></li><li><p>金額計算などでは、最終的な計算式だけでなく中間処理の桁数についても確認する</p></li></ul><h4>8. 外部プログラムの呼び出しを確認する</h4>
<ul><li><p>CALL文を検索する</p></li><li><p>呼び出しているプログラムを特定する</p></li><li><p>USINGによって渡しているデータ項目を確認する</p></li><li><p>呼び出し先によってデータが変更される可能性も考慮する</p></li></ul><h4>9. JCLや外部設定を確認する</h4>
<ul><li><p>COBOL単体で処理が完結しているとは限らない</p></li><li><p>実行順序や入出力ファイルなどを確認する</p></li><li><p>前後に実行されるプログラムについても確認する</p></li></ul><h4>10. 解析結果をドキュメント化する</h4>
<ul><li><p>プログラム名</p></li><li><p>処理概要</p></li><li><p>入力ファイル</p></li><li><p>出力ファイル</p></li><li><p>使用しているDB</p></li><li><p>呼び出しているプログラム</p></li><li><p>主な条件分岐</p></li><li><p>計算式</p></li><li><p>端数処理</p></li><li><p>エラー処理</p></li><li><p>特殊値の扱い</p></li><li><p>不明点</p></li><li><p>COBOLをC#やJavaなどへ移行する際には、単純にソースコードを変換することよりも、元の業務仕様を正確に把握することが重要となる</p></li></ul>`,
      },
      {
        Title: "古いCOBOLのソースコードを読む際に注意すること",
        Html: `<h4>1. 変数名だけでは意味が分からない場合がある</h4>
<ul><li><p>例えば以下のような変数名</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WK-CD01 PIC X(6).
01 WK-CD02 PIC X(6).
01 WK-SU01 PIC 9(8).
01 WK-FLG1 PIC X.</code></pre></div>
<ul><li><p>変数名だけでは何を表しているのか判断できない場合がある</p></li><li><p>MOVEによる代入元や代入先、条件分岐などを確認して用途を調査する</p></li><li><p>コピーブックや設計書、ファイルレイアウトなども確認する</p></li></ul><h4>2. 特殊な値を使用している場合がある</h4>
<ul><li><p>例えば以下のような値</p><ul><li><p>00000000</p></li><li><p>99999999</p></li><li><p>9999999</p></li><li><p>空白</p></li><li><p>LOW-VALUES</p></li><li><p>HIGH-VALUES</p></li></ul></li><li><p>日付が存在しないことや、未設定状態などを表現している場合がある</p></li><li><p>ただし、これらの値の意味はシステムによって異なる</p></li><li><p>業務仕様を確認せずに、すべてNULLなどへ変換しないこと</p></li></ul><h4>3. 変数の桁数によって処理結果が変化する</h4>
<ul><li><p>例えば以下のような定義</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>01 WS-AMOUNT PIC 9(5).</code></pre></div>
<ul><li><p>5桁の数字を保持するための定義</p></li><li><p>これを超える値を設定した場合、命令や設定によっては桁あふれや切り捨てなどが発生する</p></li><li><p>C#のdecimalなどに単純に置き換えると、元のCOBOLと異なる計算結果になる可能性がある</p></li></ul><h4>4. ソースコードの実行順序が分かりづらい場合がある</h4>
<ul><li><p>PERFORM THRU</p></li><li><p>GO TO</p></li><li><p>段落間の順次実行</p></li><li><p>外部プログラムの呼び出し</p></li><li><p>これらの処理が複雑に組み合わされている場合、単純に上から読むだけでは実際の処理を把握できない</p></li></ul><h4>5. 設計書と実際の処理が一致しているとは限らない</h4>
<ul><li><p>長年改修され続けているシステムでは、設計書が最新の状態になっていない場合がある</p></li><li><p>設計書には記載されていない特殊な処理が実装されている可能性もある</p></li><li><p>ソースコード、設計書、実際の処理結果などを照合すること</p></li><li><p>ソースコードに実装されている処理が、必ず正しい業務仕様であるとも限らない</p></li><li><p>既存の不具合や不要になった処理が残されている場合もある</p></li><li><p>移行する際には、既存の動作をそのまま再現するべきなのか、修正するべきなのかを関係者と確認する必要がある</p></li></ul><h4>6. COBOLから別の言語へ移行する際には結果を比較する</h4>
<ul><li><p>同じ入力データを使用して、既存のCOBOLプログラムと移行先のプログラムを実行する</p></li><li><p>出力されたデータを比較する</p></li><li><p>主な確認事項</p><ul><li><p>出力件数</p></li><li><p>計算結果</p></li><li><p>金額の端数処理</p></li><li><p>日付の扱い</p></li><li><p>空白とNULLの扱い</p></li><li><p>先頭の0</p></li><li><p>文字コード</p></li><li><p>出力データの桁数</p></li><li><p>異常データに対する処理</p></li><li><p>処理結果の並び順</p></li><li><p>エラー時の終了コード</p></li></ul></li><li><p>プログラムが正常終了したからといって、既存システムと同じ処理結果になっているとは限らない</p></li></ul>`,
      },
      {
        Title: "Linux上でCOBOLを実行してみよう",
        Html: `<h4>GnuCOBOLとは</h4>
<ul><li><p>LinuxやWindowsなどでCOBOLのプログラムをコンパイル・実行するためのオープンソースのソフトウェア</p></li><li><p>COBOLの学習などにも使用できる</p></li><li><p>以前はOpenCOBOLという名称で開発されていた</p></li><li><p>UbuntuやWSLなどに導入することで、自分のPC上でCOBOLのプログラムを実行できる</p></li></ul><h4>インストール方法</h4>
<div class="code-block"><div class="code-language">bash</div><pre><code>sudo apt update
sudo apt install gnucobol</code></pre></div>
<ul><li><p>バージョンを確認する</p></li></ul><div class="code-block"><div class="code-language">bash</div><pre><code>cobc -V</code></pre></div>
<ul><li><p>Ubuntuのバージョンやパッケージの提供状況によって、インストールされるGnuCOBOLのバージョンは異なる</p></li></ul><h4>ソースコードの作成</h4>
<ul><li><p>sample.cobというファイルを作成する</p></li></ul><div class="code-block"><div class="code-language">cobol</div><pre><code>IDENTIFICATION DIVISION.
PROGRAM-ID. SAMPLE.

PROCEDURE DIVISION.
    DISPLAY &quot;HELLO COBOL!&quot;
    STOP RUN.</code></pre></div>
<h4>コンパイルする</h4>
<div class="code-block"><div class="code-language">bash</div><pre><code>cobc -x -free sample.cob -o sample</code></pre></div>
<ul><li><p>各オプションの意味</p></li></ul><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">オプション</th><th scope="col">意味</th></tr></thead><tbody><tr><td>-x</td><td>実行可能ファイルを作成する</td></tr><tr><td>-free</td><td>自由形式のソースコードとして処理する</td></tr><tr><td>-o</td><td>出力ファイル名を指定する</td></tr></tbody></table></div>
<ul><li><p>上記の例ではsampleという実行可能ファイルが作成される</p></li></ul><h4>実行する</h4>
<div class="code-block"><div class="code-language">bash</div><pre><code>./sample</code></pre></div>
<ul><li><p>実行結果</p></li></ul><div class="code-block"><div class="code-language">text</div><pre><code>HELLO COBOL!</code></pre></div>
<ul><li><p>固定形式のCOBOLをコンパイルする場合</p></li></ul><div class="code-block"><div class="code-language">bash</div><pre><code>cobc -x -fixed sample.cob -o sample</code></pre></div>
<ul><li><p>使用するソースコードの形式に合わせて指定すること</p></li><li><p>注意点</p><ul><li><p>GnuCOBOLで動作することと、IBM Enterprise COBOLなどで同じ動作をすることは別の話</p></li><li><p>COBOLにも処理系ごとの拡張機能や仕様の違いが存在する</p></li><li><p>実際の業務システムの解析や移行時には、対象となるコンパイラの仕様を確認すること</p></li></ul></li></ul>`,
      },
      {
        Title: "COBOLの基本命令早見表",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">COBOL</th><th scope="col">主な意味</th><th scope="col">C#などでのイメージ</th></tr></thead><tbody><tr><td>MOVE</td><td>データの代入・転送</td><td>=</td></tr><tr><td>DISPLAY</td><td>データの出力</td><td>Console.WriteLine</td></tr><tr><td>ACCEPT</td><td>データの入力・取得</td><td>Console.ReadLineなど</td></tr><tr><td>INITIALIZE</td><td>データの初期化</td><td>初期化処理</td></tr><tr><td>ADD</td><td>加算</td><td>+</td></tr><tr><td>SUBTRACT</td><td>減算</td><td>-</td></tr><tr><td>MULTIPLY</td><td>乗算</td><td>*</td></tr><tr><td>DIVIDE</td><td>除算</td><td>/</td></tr><tr><td>COMPUTE</td><td>数式による計算</td><td>計算式</td></tr><tr><td>IF</td><td>条件分岐</td><td>if</td></tr><tr><td>ELSE</td><td>条件分岐</td><td>else</td></tr><tr><td>END-IF</td><td>IF文の終了</td><td>}</td></tr><tr><td>EVALUATE</td><td>複数条件による分岐</td><td>switchなど</td></tr><tr><td>WHEN</td><td>分岐条件</td><td>caseなど</td></tr><tr><td>WHEN OTHER</td><td>その他の条件</td><td>defaultなど</td></tr><tr><td>PERFORM</td><td>処理の実行・繰り返し</td><td>メソッド呼び出し・ループなど</td></tr><tr><td>PERFORM TIMES</td><td>指定回数の繰り返し</td><td>for</td></tr><tr><td>PERFORM UNTIL</td><td>条件による繰り返し</td><td>whileなど</td></tr><tr><td>PERFORM VARYING</td><td>変数を変化させながら繰り返す</td><td>for</td></tr><tr><td>GO TO</td><td>指定した処理への移動</td><td>goto</td></tr><tr><td>CALL</td><td>別のプログラムの呼び出し</td><td>外部処理の呼び出し</td></tr><tr><td>COPY</td><td>外部のソース定義を取り込む</td><td>ソースコードの展開</td></tr><tr><td>PIC</td><td>データの種類・桁数などの定義</td><td>型定義など</td></tr><tr><td>VALUE</td><td>初期値などの指定</td><td>初期値の代入</td></tr><tr><td>OCCURS</td><td>繰り返しデータの定義</td><td>配列</td></tr><tr><td>REDEFINES</td><td>同じ記憶領域の別定義</td><td>メモリ領域の共有</td></tr><tr><td>FILLER</td><td>直接参照しないデータ領域など</td><td>パディングなど</td></tr><tr><td>OPEN</td><td>ファイルを開く</td><td>Streamなどの生成</td></tr><tr><td>READ</td><td>レコードの読み取り</td><td>Read</td></tr><tr><td>WRITE</td><td>レコードの書き込み</td><td>Write</td></tr><tr><td>CLOSE</td><td>ファイルを閉じる</td><td>Close・Dispose</td></tr><tr><td>STOP RUN</td><td>実行単位全体の終了</td><td>プログラム終了</td></tr><tr><td>GOBACK</td><td>呼び出し元への復帰など</td><td>returnに近い動作</td></tr></tbody></table></div>
<ul><li><p>C#との対応関係は理解するための大まかなイメージ</p></li><li><p>内部的な動作やデータの管理方法まで一致しているわけではない</p></li></ul>`,
      },
      {
        Title: "結局のところ、COBOLは難しいのか",
        Html: `<ul><li><p>基本的な命令自体はそれほど難しくない（恵島は書けないが）</p></li><li><p>英語の文章に近い形式で記述されているため、処理の意味を理解しやすい部分もある</p></li><li><p>保守でしか触る機会はないと思うが、知っていて損は無いかと思う</p></li></ul>`,
      },
      {
        Title: "参考サイト",
        Html: `<ul><li><p><a href="https://qiita.com/FPC_COMMUNITY/items/4e4fbbdb70e6b79b5729" target="_blank" rel="noopener noreferrer">https://qiita.com/FPC_COMMUNITY/items/4e4fbbdb70e6b79b5729</a></p></li><li><p><a href="https://qiita.com/Horiiii/items/402c399020827544c235" target="_blank" rel="noopener noreferrer">https://qiita.com/Horiiii/items/402c399020827544c235</a></p></li><li><p><a href="https://www.choge-blog.com/programming/cobol-basic/" target="_blank" rel="noopener noreferrer">https://www.choge-blog.com/programming/cobol-basic/</a></p></li><li><p><a href="https://zenn.dev/charlesshiro/articles/7ed1f8e17b36c5" target="_blank" rel="noopener noreferrer">https://zenn.dev/charlesshiro/articles/7ed1f8e17b36c5</a></p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-csharp-basics",
    Title: "C#の基本について",
    CategoryId: "language",
    IntroHtml: ``,
    Sections: [
      {
        Title: "C#とは",
        Html: `<ul><li><p>C#とは</p><ul><li><p>シーシャープと読む</p></li><li><p>Microsoftによって開発されたプログラミング言語</p></li><li><p>2000年に発表され、2002年に.NET Frameworkとともに最初の正式版が公開された</p></li><li><p>JavaやC++などと似た文法を持つ</p></li><li><p>オブジェクト指向プログラミングに対応している</p></li><li><p>静的型付け言語であり、コンパイル時にデータ型の不一致などを検出できる</p></li><li><p>現在の.NETを使用することで、WindowsだけでなくLinuxやmacOSでも動作するアプリケーションを開発できる</p></li></ul>
</li><li><p>主な用途</p><ul><li><p>業務システムの開発</p></li><li><p>Webアプリケーションの開発</p></li><li><p>Web APIの開発</p></li><li><p>Windows向けデスクトップアプリケーションの開発</p></li><li><p>バッチ処理</p></li><li><p>ゲーム開発（Unityなど）</p></li><li><p>スマートフォン向けアプリケーションの開発</p></li></ul>
</li></ul>`,
      },
      {
        Title: "C#と.NETの違い",
        Html: `<ul><li><p>C#</p><ul><li><p>プログラミング言語</p></li></ul>
</li><li><p>.NET</p><ul><li><p>C#などを使用してアプリケーションを開発・実行するためのプラットフォーム</p></li></ul>
</li><li><p>CLR（Common Language Runtime）</p><ul><li><p>.NETにおけるプログラムの実行環境</p></li><li><p>メモリ管理や例外処理、ガベージコレクションなどの機能を提供する</p></li></ul>
</li><li><p>ASP.NET Core</p><ul><li><p>.NETを使用したWebアプリケーションやWeb APIの開発用フレームワーク</p></li></ul>
</li><li><p>NuGet</p><ul><li><p>.NET開発で使用されるパッケージ管理の仕組み</p></li></ul>
</li><li><p>C#と.NETは同じものではない</p></li><li><p>VB.NETやF#なども.NET上で動作する</p></li></ul>`,
      },
      {
        Title: ".NET Frameworkと.NET Core、現在の.NETについて",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">名称</th><th scope="col">主な特徴</th></tr></thead><tbody><tr><td>.NET Framework</td><td>従来のWindows向け.NET実行環境</td></tr><tr><td>.NET Core</td><td>クロスプラットフォームに対応するために開発された.NET</td></tr><tr><td>.NET</td><td>.NET Coreの後継となる現在の.NET</td></tr><tr><td>Mono</td><td>.NET互換の実行環境として開発された実装</td></tr></tbody></table></div>
<ul><li><p>.NET Core 3.1の後継として.NET 5が公開された</p></li><li><p>.NET 5以降では、基本的に.NET Coreではなく.NETという名称が使用されている</p></li><li><p>古い業務システムでは.NET Frameworkを使用している場合も多い</p></li><li><p>.NET Framework向けに開発されたアプリケーションを、そのまま現在の.NETへ移行できるとは限らない</p></li><li><p>使用しているライブラリやWindows固有の機能なども確認する必要がある</p></li></ul>`,
      },
      {
        Title: "C#のプログラムはどのように実行されるの？",
        Html: `<ul><li><p>一般的な.NETアプリケーションでは、以下のような流れで処理が行われる</p><ul><li><p>1. C#でソースコードを記述する</p></li><li><p>2. コンパイラによってCILという中間言語などへ変換される</p></li><li><p>3. DLLや実行可能ファイルなどが生成される</p></li><li><p>4. .NETの実行環境によってプログラムが読み込まれる</p></li><li><p>5. JITコンパイラなどによってCPUが実行できる機械語へ変換される</p></li><li><p>6. プログラムが実行される</p></li></ul>
</li><li><p>CILとは</p><ul><li><p>Common Intermediate Languageの略称</p></li><li><p>ILやMSILと呼ばれることもある</p></li></ul>
</li><li><p>JITコンパイルとは</p><ul><li><p>Just-In-Time Compilationの略称</p></li><li><p>プログラムの実行時に中間言語を機械語へ変換する仕組み</p></li></ul>
</li><li><p>AOTコンパイルとは</p><ul><li><p>Ahead-Of-Time Compilationの略称</p></li><li><p>プログラムの実行前に機械語への変換を行う方式</p></li><li><p>.NETにもNative AOTなどの仕組みが存在する</p></li></ul>
</li></ul>`,
      },
      {
        Title: "C#の基本的な文法",
        Html: `<h4>Ejima The World</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>using System;

namespace Sample
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine(&quot;Ejima The World!&quot;);
        }
    }
}</code></pre></div>
<ul><li><p>using</p><ul><li><p>名前空間内の型などを簡潔に参照するために使用する</p></li></ul>
</li><li><p>namespace</p><ul><li><p>クラスなどの名前を分類・管理するための仕組み</p></li></ul>
</li><li><p>class</p><ul><li><p>クラスを定義する</p></li></ul>
</li><li><p>Main</p><ul><li><p>プログラムの実行開始地点となるメソッド</p></li></ul>
</li><li><p>Console.WriteLine</p><ul><li><p>コンソールに文字列などを出力する</p></li></ul>
</li><li><p>C# 9以降ではトップレベルステートメントという仕組みを使用できる</p><div class="code-block"><div class="code-language">csharp</div><pre><code>Console.WriteLine(&quot;Ejima The World!&quot;);</code></pre></div>
</li><li><p>古いC#のプログラムではMainメソッドなどが明示的に記述されていることが多い</p></li></ul>
<h4>変数の定義</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>int age = 23;
string name = &quot;Ejima&quot;;
bool isActive = true;
decimal price = 1000.50m;</code></pre></div>
<ul><li><p>基本的にはデータ型、変数名、初期値などを指定する</p></li></ul>
<h4>主なデータ型</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">データ型</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>byte</td><td>8bitの符号なし整数</td></tr><tr><td>short</td><td>16bitの符号付き整数</td></tr><tr><td>int</td><td>32bitの符号付き整数</td></tr><tr><td>long</td><td>64bitの符号付き整数</td></tr><tr><td>float</td><td>単精度浮動小数点数</td></tr><tr><td>double</td><td>倍精度浮動小数点数</td></tr><tr><td>decimal</td><td>10進数を扱う数値型</td></tr><tr><td>bool</td><td>true・false</td></tr><tr><td>char</td><td>UTF-16のコード単位1つ</td></tr><tr><td>string</td><td>文字列</td></tr><tr><td>object</td><td>あらゆる型の基底となる型</td></tr><tr><td>DateTime</td><td>日付・時刻</td></tr><tr><td>Guid</td><td>GUIDによる識別子</td></tr></tbody></table></div>
<ul><li><p>金額などの計算ではdecimalを使用することが多い</p></li><li><p>floatやdoubleでは、10進数の小数を正確に表現できない場合がある</p></li><li><p>decimalであっても桁数や精度には上限があるため、端数処理などは別途考慮する必要がある</p></li></ul>
<h4>varとは</h4>
<ul><li><p>コンパイラによって変数のデータ型を推論するためのキーワード</p><div class="code-block"><div class="code-language">csharp</div><pre><code>var name = &quot;Ejima&quot;;
var age = 42;</code></pre></div>
</li><li><p>上記ではnameはstring型、ageはint型となる</p></li><li><p>varを使用したからといって、後から異なる型の値を自由に代入できるわけではない</p><div class="code-block"><div class="code-language">csharp</div><pre><code>var age = 42;

// コンパイルエラー
age = &quot;42&quot;;</code></pre></div>
</li><li><p>JavaScriptなどの動的型付けとは異なる</p></li></ul>
<h4>constとreadonlyの違い</h4>
<ul><li><p>const</p><ul><li><p>コンパイル時に値が確定する定数を定義する</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>const decimal TaxRate = 0.10m;</code></pre></div>
</li><li><p>readonly</p><ul><li><p>宣言時やコンストラクタなどで値を設定できるフィールド</p></li><li><p>それ以降の再代入を制限する</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>private readonly string _connectionString;

public Sample(string connectionString)
{
    _connectionString = connectionString;
}</code></pre></div>
</li><li><p>readonlyの参照型フィールドについては、参照先のオブジェクトの内容まで変更不可能になるとは限らない</p></li></ul>`,
      },
      {
        Title: "値型と参照型について",
        Html: `<ul><li><p>C#の型は大きく値型と参照型に分類される</p></li><li><p>値型</p><ul><li><p>変数の代入などによって値がコピーされる</p></li><li><p>int</p></li><li><p>decimal</p></li><li><p>bool</p></li><li><p>struct</p></li><li><p>enum</p></li><li><p>など</p></li></ul>
</li><li><p>参照型</p><ul><li><p>変数はオブジェクトへの参照を保持する</p></li><li><p>class</p></li><li><p>string</p></li><li><p>配列</p></li><li><p>List</p></li><li><p>など</p></li></ul>
</li></ul>
<h4>値型の例</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>int a = 10;
int b = a;

b = 20;

Console.WriteLine(a); // 10</code></pre></div>
<ul><li><p>bの値を変更してもaの値は変化しない</p></li></ul>
<h4>参照型の例</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var a = new List&lt;int&gt; { 1, 2, 3 };
var b = a;

b.Add(4);

Console.WriteLine(a.Count); // 4</code></pre></div>
<ul><li><p>aとbは同じListオブジェクトを参照している</p></li><li><p>bを通じてオブジェクトを変更すると、aから参照した場合にも変更が確認できる</p></li><li><p>値型は必ずスタック、参照型は必ずヒープに存在するという説明は正確ではない</p></li><li><p>実際の格納場所は変数の使用方法や実行環境などによって異なる</p></li></ul>`,
      },
      {
        Title: "nullについて",
        Html: `<ul><li><p>nullとは</p><ul><li><p>参照先となるオブジェクトなどが存在しない状態を表す</p></li><li><p>0や空文字とは異なる</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string? name = null;</code></pre></div>
</li><li><p>値型でもNullable型を使用することでnullを保持できる</p><div class="code-block"><div class="code-language">csharp</div><pre><code>int? age = null;
DateTime? endDate = null;</code></pre></div>
</li></ul>
<h4>null条件演算子</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string? name = customer?.Name;</code></pre></div>
<ul><li><p>customerがnullの場合はnullを返す</p></li><li><p>customerがnullではない場合はNameを取得する</p></li></ul>
<h4>null合体演算子</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string name = customerName ?? &quot;未設定&quot;;</code></pre></div>
<ul><li><p>customerNameがnullである場合は「未設定」を使用する</p></li></ul>
<h4>null許容参照型について</h4>
<ul><li><p>C#ではnull許容参照型という仕組みが存在する</p></li><li><p>nullとなる可能性のある参照型などについて、コンパイラによる警告を受けることができる</p><div class="code-block"><div class="code-language">csharp</div><pre><code>string name = &quot;Ejima&quot;;
string? optionalName = null;</code></pre></div>
</li><li><p>CS8602</p><ul><li><p>null参照の可能性があるオブジェクトを参照している場合などに発生する警告</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var column = dt.Columns[&quot;開始年月日判定&quot;];

if (column is not null)
{
    column.ReadOnly = true;
}</code></pre></div>
</li><li><p>nullチェックを行ってからアクセスする</p></li><li><p>注意点</p><ul><li><p>null許容参照型は主にコンパイル時の解析を行う仕組み</p></li><li><p>実行時にnullが絶対に発生しなくなるわけではない</p></li><li><p>!を使用して警告を抑制しても、実際のnullチェックが行われるわけではない</p></li></ul>
</li></ul>`,
      },
      {
        Title: "条件分岐",
        Html: `<h4>if文</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if (score &gt;= 80)
{
    Console.WriteLine(&quot;A&quot;);
}
else if (score &gt;= 60)
{
    Console.WriteLine(&quot;B&quot;);
}
else
{
    Console.WriteLine(&quot;C&quot;);
}</code></pre></div>
<h4>switch文</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>switch (status)
{
    case 1:
        Console.WriteLine(&quot;有効&quot;);
        break;

    case 2:
        Console.WriteLine(&quot;無効&quot;);
        break;

    default:
        Console.WriteLine(&quot;不明&quot;);
        break;
}</code></pre></div>
<h4>switch式</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string statusName = status switch
{
    1 =&gt; &quot;有効&quot;,
    2 =&gt; &quot;無効&quot;,
    _ =&gt; &quot;不明&quot;
};</code></pre></div>
<ul><li><p>古いC#では使用できない構文も存在する</p></li><li><p>既存プロジェクトの言語バージョンを確認すること</p></li></ul>
<h4>三項演算子</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string result = isActive ? &quot;有効&quot; : &quot;無効&quot;;</code></pre></div>
<ul><li><p>条件式がtrueの場合は左側、falseの場合は右側の値を使用する</p></li></ul>`,
      },
      {
        Title: "繰り返し処理",
        Html: `<h4>for文</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>for (int i = 0; i &lt; 10; i++)
{
    Console.WriteLine(i);
}</code></pre></div>
<h4>foreach文</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>foreach (var customer in customers)
{
    Console.WriteLine(customer.Name);
}</code></pre></div>
<ul><li><p>配列やListなどの要素を順番に処理する場合に使用する</p></li></ul>
<h4>while文</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>int count = 0;

while (count &lt; 10)
{
    count++;
}</code></pre></div>
<h4>do-while文</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>do
{
    count++;
}
while (count &lt; 10);</code></pre></div>
<ul><li><p>while文とは異なり、最初の処理が最低1回は実行される</p></li></ul>
<h4>breakとcontinue</h4>
<ul><li><p>break</p><ul><li><p>繰り返し処理などを終了する</p></li></ul>
</li><li><p>continue</p><ul><li><p>現在の繰り返し処理の残りをスキップし、次の処理へ進む</p></li></ul>
</li></ul>`,
      },
      {
        Title: "配列・コレクションについて",
        Html: `<h4>配列</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>int[] numbers = { 10, 20, 30 };

Console.WriteLine(numbers[0]);</code></pre></div>
<ul><li><p>配列の添字は0から始まる</p></li><li><p>配列を作成した後に要素数を直接変更することはできない</p></li></ul>
<h4>List</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var names = new List&lt;string&gt;();

names.Add(&quot;Ejima&quot;);
names.Add(&quot;Ejiko&quot;);
names.Remove(&quot;Ejima&quot;);</code></pre></div>
<ul><li><p>要素を動的に追加・削除できるコレクション</p></li></ul>
<h4>Dictionary</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var departments = new Dictionary&lt;int, string&gt;
{
    { 1, &quot;営業部&quot; },
    { 2, &quot;開発部&quot; }
};

Console.WriteLine(departments[2]);</code></pre></div>
<ul><li><p>キーと値の組み合わせでデータを管理する</p></li><li><p>同一のキーを重複して登録することはできない</p></li></ul>
<h4>主なコレクション</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">コレクション</th><th scope="col">主な特徴</th></tr></thead><tbody><tr><td>Array</td><td>要素数が固定された配列</td></tr><tr><td>List&lt;T&gt;</td><td>要素を追加・削除できる</td></tr><tr><td>Dictionary&lt;TKey, TValue&gt;</td><td>キーと値でデータを管理する</td></tr><tr><td>HashSet&lt;T&gt;</td><td>重複しない要素を管理する</td></tr><tr><td>Queue&lt;T&gt;</td><td>先入れ先出し（FIFO）</td></tr><tr><td>Stack&lt;T&gt;</td><td>後入れ先出し（LIFO）</td></tr></tbody></table></div>`,
      },
      {
        Title: "メソッドについて",
        Html: `<ul><li><p>特定の処理をまとめ、呼び出せるようにしたもの</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public decimal CalculateTotal(
    decimal price,
    int quantity
)
{
    return price * quantity;
}</code></pre></div>
</li><li><p>public</p><ul><li><p>アクセス修飾子</p></li></ul>
</li><li><p>decimal</p><ul><li><p>戻り値の型</p></li></ul>
</li><li><p>CalculateTotal</p><ul><li><p>メソッド名</p></li></ul>
</li><li><p>price・quantity</p><ul><li><p>引数</p></li></ul>
</li><li><p>return</p><ul><li><p>処理結果を呼び出し元へ返す</p></li></ul>
</li><li><p>戻り値が存在しない場合はvoidを使用する</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public void WriteLog(string message)
{
    Console.WriteLine(message);
}</code></pre></div>
</li></ul>
<h4>ref・out・inについて</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">キーワード</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>ref</td><td>引数を参照渡しし、呼び出し元の変数を変更できる</td></tr><tr><td>out</td><td>呼び出し先で値を設定し、呼び出し元へ渡す</td></tr><tr><td>in</td><td>読み取り専用の参照渡しを行う</td></tr></tbody></table></div>
<ul><li><p>outの使用例</p><div class="code-block"><div class="code-language">csharp</div><pre><code>if (int.TryParse(&quot;100&quot;, out int number))
{
    Console.WriteLine(number);
}</code></pre></div>
</li><li><p>文字列からint型への変換に成功した場合はtrueを返す</p></li><li><p>変換結果はnumberに格納される</p></li></ul>`,
      },
      {
        Title: "クラスについて",
        Html: `<ul><li><p>データと、そのデータに対する処理などをまとめて定義する仕組み</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public class Customer
{
    public int CustomerId { get; set; }

    public string Name { get; set; } = &quot;&quot;;

    public void Display()
    {
        Console.WriteLine(Name);
    }
}</code></pre></div>
</li><li><p>クラスからオブジェクトを生成する</p><div class="code-block"><div class="code-language">csharp</div><pre><code>var customer = new Customer
{
    CustomerId = 1,
    Name = &quot;Ejiko&quot;
};

customer.Display();</code></pre></div>
</li><li><p>クラスから生成されたオブジェクトをインスタンスと呼ぶことがある</p></li></ul>
<h4>フィールドとプロパティの違い</h4>
<ul><li><p>フィールド</p><ul><li><p>クラスなどが保持する変数</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>private string _name = &quot;&quot;;</code></pre></div>
</li><li><p>プロパティ</p><ul><li><p>値の取得や設定を行うためのメンバー</p></li><li><p>getやsetによって処理を定義できる</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public string Name
{
    get
    {
        return _name;
    }
    set
    {
        _name = value;
    }
}</code></pre></div>
</li><li><p>自動実装プロパティ</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public string Name { get; set; } = &quot;&quot;;</code></pre></div>
</li><li><p>コンパイラによって値を保持するためのフィールドなどが生成される</p></li></ul>
<h4>コンストラクタとは</h4>
<ul><li><p>インスタンスを生成する際に実行される処理</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public class Customer
{
    public string Name { get; }

    public Customer(string name)
    {
        Name = name;
    }
}</code></pre></div>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var customer = new Customer(&quot;Ejiko&quot;);</code></pre></div>
</li></ul>
<h4>アクセス修飾子</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">修飾子</th><th scope="col">主なアクセス範囲</th></tr></thead><tbody><tr><td>public</td><td>外部からアクセスできる</td></tr><tr><td>private</td><td>宣言した型の内部</td></tr><tr><td>protected</td><td>宣言した型と派生型</td></tr><tr><td>internal</td><td>同一アセンブリ内</td></tr><tr><td>protected internal</td><td>同一アセンブリ内、または派生型</td></tr><tr><td>private protected</td><td>同一アセンブリ内の派生型など</td></tr></tbody></table></div>
<ul><li><p>必要のないメンバーまでpublicにしないこと</p></li><li><p>外部からのアクセスを適切に制限することで、意図しない変更などを防ぎやすくなる</p></li></ul>
<h4>staticとは</h4>
<ul><li><p>インスタンスではなく型そのものに所属するメンバーなどを定義するためのキーワード</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public static decimal CalculateTax(decimal price)
{
    return price * 0.10m;
}</code></pre></div>
</li><li><p>staticメソッドはインスタンスを生成せずに呼び出せる</p></li><li><p>注意点</p><ul><li><p>staticフィールドにユーザーごとの情報を保持すると、複数のリクエストなどで情報が共有される可能性がある</p></li><li><p>Webアプリケーションでは特に注意すること</p></li></ul>
</li></ul>`,
      },
      {
        Title: "オブジェクト指向について",
        Html: `<h4>継承</h4>
<ul><li><p>既存のクラスの機能などを引き継いだクラスを定義する仕組み</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public class Animal
{
    public virtual void Speak()
    {
        Console.WriteLine(&quot;...&quot;);
    }
}

public class Dog : Animal
{
    public override void Speak()
    {
        Console.WriteLine(&quot;ワン&quot;);
    }
}</code></pre></div>
</li><li><p>virtual</p><ul><li><p>派生クラスで処理を上書きできるようにする</p></li></ul>
</li><li><p>override</p><ul><li><p>基底クラスの処理を上書きする</p></li></ul>
</li></ul>
<h4>インターフェース</h4>
<ul><li><p>クラスなどが提供するべき機能を定義する仕組み</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public interface ICustomerService
{
    Customer GetCustomer(int customerId);
}</code></pre></div>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public class CustomerService : ICustomerService
{
    public Customer GetCustomer(int customerId)
    {
        return new Customer
        {
            CustomerId = customerId
        };
    }
}</code></pre></div>
</li><li><p>実装の切り替えやテストなどに利用される</p></li><li><p>ASP.NET Coreの依存性注入などでも頻繁に使用される</p></li></ul>
<h4>abstractとは</h4>
<ul><li><p>直接インスタンス化できないクラスや、派生クラスに実装を要求するメンバーなどを定義する</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public abstract class Animal
{
    public abstract void Speak();
}</code></pre></div>
</li></ul>
<h4>オーバーロードとオーバーライド</h4>
<ul><li><p>オーバーロード</p><ul><li><p>同じ名前で引数などが異なるメソッドを定義すること</p></li></ul>
</li><li><p>オーバーライド</p><ul><li><p>継承元の仮想メソッドなどの処理を派生クラスで上書きすること</p></li></ul>
</li><li><p>名前を決めるときに何も思わなかったのかという感じだが、全く別の仕組み</p></li></ul>`,
      },
      {
        Title: "LINQとは",
        Html: `<ul><li><p>Language Integrated Queryの略称</p></li><li><p>配列やList、データベースなどに対する検索・抽出・集計処理などを記述するための仕組み</p><div class="code-block"><div class="code-language">csharp</div><pre><code>var activeCustomers = customers
    .Where(x =&gt; x.IsActive)
    .OrderBy(x =&gt; x.CustomerId)
    .ToList();</code></pre></div>
</li><li><p>有効な顧客のみを抽出する</p></li><li><p>CustomerId順に並び替える</p></li><li><p>Listとして取得する</p></li></ul>
<h4>主なLINQのメソッド</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">メソッド</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>Where</td><td>条件に一致するデータを抽出する</td></tr><tr><td>Select</td><td>データを別の形式などへ変換する</td></tr><tr><td>OrderBy</td><td>昇順に並び替える</td></tr><tr><td>OrderByDescending</td><td>降順に並び替える</td></tr><tr><td>First</td><td>最初の要素を取得する</td></tr><tr><td>FirstOrDefault</td><td>最初の要素、または既定値を取得する</td></tr><tr><td>Single</td><td>条件に合う要素が1件であることを要求する</td></tr><tr><td>Any</td><td>条件に一致する要素などが存在するか確認する</td></tr><tr><td>All</td><td>すべての要素が条件を満たすか確認する</td></tr><tr><td>Count</td><td>件数を取得する</td></tr><tr><td>Sum</td><td>合計値を取得する</td></tr><tr><td>GroupBy</td><td>データをグループ化する</td></tr><tr><td>Distinct</td><td>重複を除外する</td></tr><tr><td>ToList</td><td>Listへ変換する</td></tr></tbody></table></div>
<ul><li><p>FirstOrDefaultの戻り値は、必ずnullになるというわけではない</p></li><li><p>int型の場合などは、要素が存在しない際に0が返ることもある</p></li></ul>
<h4>ラムダ式とは</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>x =&gt; x.IsActive</code></pre></div>
<ul><li><p>引数xを受け取り、x.IsActiveを返す処理を表している</p></li></ul>
<h4>遅延実行について</h4>
<ul><li><p>LINQのWhereなどは、定義した時点では実際の検索が行われない場合がある</p><div class="code-block"><div class="code-language">csharp</div><pre><code>var query = customers.Where(x =&gt; x.IsActive);

var result = query.ToList();</code></pre></div>
</li><li><p>ToListなどによって列挙が行われる際に処理が実行される</p></li><li><p>Entity Framework Coreなどを使用している場合、列挙時にSQLが実行されることもある</p></li><li><p>同じクエリを複数回列挙することで、処理やDBアクセスが繰り返される場合があるので注意</p></li></ul>`,
      },
      {
        Title: "例外処理",
        Html: `<div class="code-block"><div class="code-language">csharp</div><pre><code>try
{
    int number = int.Parse(&quot;ABC&quot;);
}
catch (FormatException ex)
{
    Console.WriteLine(ex.Message);
}
finally
{
    Console.WriteLine(&quot;終了&quot;);
}</code></pre></div>
<ul><li><p>try</p><ul><li><p>例外が発生する可能性のある処理</p></li></ul>
</li><li><p>catch</p><ul><li><p>例外が発生した際の処理</p></li></ul>
</li><li><p>finally</p><ul><li><p>通常の終了や例外による終了時などに行う後処理</p></li></ul>
</li></ul>
<h4>例外を再送出する場合</h4>
<div class="code-block"><div class="code-language">csharp</div><pre><code>catch (Exception ex)
{
    logger.LogError(ex, &quot;エラーが発生しました。&quot;);

    throw;
}</code></pre></div>
<ul><li><p>throw;を使用すると、元の例外のスタックトレースを維持して再送出できる</p></li><li><p>throw ex;では元のスタックトレースが失われる場合があるため注意</p></li></ul>`,
      },
      {
        Title: "usingとIDisposableについて",
        Html: `<ul><li><p>DB接続やファイルなどのリソースを適切に解放するために使用される仕組み</p><div class="code-block"><div class="code-language">csharp</div><pre><code>using var connection =
    new SqlConnection(connectionString);

connection.Open();</code></pre></div>
</li><li><p>usingによって、スコープを抜ける際などにDisposeが呼び出される</p></li><li><p>例外が発生した場合でもリソースを解放しやすくなる</p></li><li><p>古い記述形式</p><div class="code-block"><div class="code-language">csharp</div><pre><code>using (var connection =
    new SqlConnection(connectionString))
{
    connection.Open();
}</code></pre></div>
</li><li><p>名前空間を指定するusingと、リソース管理に使用するusingは用途が異なる</p></li></ul>`,
      },
      {
        Title: "async・awaitについて",
        Html: `<ul><li><p>非同期処理を記述するためのキーワード</p></li><li><p>DBアクセスや外部API通信など、処理の完了を待つ必要がある場合に使用される</p><div class="code-block"><div class="code-language">csharp</div><pre><code>public async Task&lt;string&gt; GetDataAsync()
{
    string result =
        await httpClient.GetStringAsync(apiUrl);

    return result;
}</code></pre></div>
</li><li><p>async</p><ul><li><p>awaitなどを使用する非同期メソッドを定義する</p></li></ul>
</li><li><p>await</p><ul><li><p>非同期処理の完了を待つ</p></li></ul>
</li><li><p>Task</p><ul><li><p>非同期処理などの完了を表す型</p></li></ul>
</li><li><p>Task&lt;T&gt;</p><ul><li><p>処理結果を持つTask</p></li></ul>
</li><li><p>asyncを付けただけで、処理が別スレッドで実行されるわけではない</p></li><li><p>非同期処理と並列処理は異なる概念</p></li><li><p>.Resultや.Wait()を使用して同期的に完了を待つと、実行環境によってはデッドロックやスレッド不足などの原因となる場合がある</p></li></ul>`,
      },
      {
        Title: "ファイル操作",
        Html: `<div class="code-block"><div class="code-language">csharp</div><pre><code>File.WriteAllText(
    &quot;sample.txt&quot;,
    &quot;Hello C#&quot;
);

string content =
    File.ReadAllText(&quot;sample.txt&quot;);</code></pre></div>
<ul><li><p>Fileクラスなどを使用してファイルを操作できる</p></li><li><p>大量のデータを扱う場合は、ファイル全体を一度に読み込まずにStreamReaderなどを使用することも検討する</p><div class="code-block"><div class="code-language">csharp</div><pre><code>using var reader = new StreamReader(&quot;sample.txt&quot;);

while (reader.ReadLine() is string line)
{
    Console.WriteLine(line);
}</code></pre></div>
</li></ul>`,
      },
      {
        Title: "C#からDBへ接続する",
        Html: `<ul><li><p>C#ではADO.NETやEntity Framework Core、Dapperなどを使用してDBを操作できる</p></li></ul>
<h4>ADO.NETとは</h4>
<ul><li><p>.NETでデータベースなどを操作するためのデータアクセス技術</p></li><li><p>SQL Serverでよく見かけるクラス</p><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">クラス</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>SqlConnection</td><td>DBへの接続を管理する</td></tr><tr><td>SqlCommand</td><td>SQL文などを実行する</td></tr><tr><td>SqlParameter</td><td>SQL文のパラメータを管理する</td></tr><tr><td>SqlDataReader</td><td>データを順次取得する</td></tr><tr><td>SqlDataAdapter</td><td>DataTableなどへのデータ取得・更新を行う</td></tr><tr><td>DataTable</td><td>メモリ上で表形式のデータを管理する</td></tr><tr><td>DataSet</td><td>複数のDataTableなどを管理する</td></tr><tr><td>SqlTransaction</td><td>トランザクションを管理する</td></tr><tr><td>SqlCommandBuilder</td><td>DataAdapterの更新用SQLなどを生成する</td></tr></tbody></table></div>
</li><li><p>SQL Serverへ接続する例</p><div class="code-block"><div class="code-language">csharp</div><pre><code>using Microsoft.Data.SqlClient;
using System.Data;

using var connection =
    new SqlConnection(connectionString);

connection.Open();

string sql = @&quot;
    SELECT
        CustomerId
        ,CustomerName
    FROM
        Customers
    WHERE
        CustomerId = @CustomerId;
&quot;;

using var command =
    new SqlCommand(sql, connection);

command.Parameters
    .Add(&quot;@CustomerId&quot;, SqlDbType.Int)
    .Value = 1001;

using var reader = command.ExecuteReader();

while (reader.Read())
{
    Console.WriteLine(reader[&quot;CustomerName&quot;]);
}</code></pre></div>
</li><li><p>文字列結合によってSQL文を生成するのではなく、パラメータを使用すること</p></li><li><p>SQLインジェクション対策などにつながる</p></li></ul>
<h4>Execute系メソッドの違い</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">メソッド</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>ExecuteReader</td><td>SELECT結果などを取得する</td></tr><tr><td>ExecuteScalar</td><td>最初の行の最初の列の値を取得する</td></tr><tr><td>ExecuteNonQuery</td><td>INSERT・UPDATE・DELETEなどを実行する</td></tr></tbody></table></div>
<ul><li><p>古いプロジェクトではSystem.Data.SqlClientを使用している場合もある</p></li><li><p>新規開発ではMicrosoft.Data.SqlClientが使用されることが多い</p></li><li><p>使用するDBプロバイダーやパッケージについてはプロジェクトの構成を確認すること</p></li></ul>`,
      },
      {
        Title: "ガベージコレクションについて",
        Html: `<ul><li><p>Garbage Collection（GC）と呼ばれる</p></li><li><p>使用されなくなった管理対象オブジェクトのメモリを自動的に回収する仕組み</p></li><li><p>開発者がすべてのメモリを手動で解放する必要がなくなる</p></li><li><p>ただし、以下のようなリソースについては適切な管理が必要</p><ul><li><p>DB接続</p></li><li><p>ファイル</p></li><li><p>ネットワーク接続</p></li><li><p>アンマネージドリソース</p></li></ul>
</li><li><p>不要なオブジェクトへの参照を保持し続けると、GCによって回収されない場合がある</p></li><li><p>C#にもメモリリークが発生する可能性はある</p></li></ul>`,
      },
      {
        Title: "C#のプロジェクト構成について",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ファイル・ディレクトリ</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>.sln・.slnx</td><td>複数のプロジェクトなどを管理するソリューション</td></tr><tr><td>.csproj</td><td>プロジェクトの構成や依存関係などを定義する</td></tr><tr><td>.cs</td><td>C#のソースコード</td></tr><tr><td>Program.cs</td><td>アプリケーションの開始処理など</td></tr><tr><td>appsettings.json</td><td>アプリケーションの設定</td></tr><tr><td>App.config</td><td>従来の.NETアプリケーションなどで使用される設定</td></tr><tr><td>Web.config</td><td>IISや従来のASP.NETなどで使用される設定</td></tr><tr><td>bin</td><td>ビルド成果物など</td></tr><tr><td>obj</td><td>ビルド時の中間ファイルなど</td></tr><tr><td>packages.config</td><td>古いNuGetのパッケージ管理形式</td></tr></tbody></table></div>
<h4>csprojの例</h4>
<div class="code-block"><div class="code-language">xml</div><pre><code>&lt;Project Sdk=&quot;Microsoft.NET.Sdk&quot;&gt;
  &lt;PropertyGroup&gt;
    &lt;OutputType&gt;Exe&lt;/OutputType&gt;
    &lt;TargetFramework&gt;net8.0&lt;/TargetFramework&gt;
    &lt;Nullable&gt;enable&lt;/Nullable&gt;
    &lt;ImplicitUsings&gt;enable&lt;/ImplicitUsings&gt;
  &lt;/PropertyGroup&gt;
&lt;/Project&gt;</code></pre></div>
<ul><li><p>TargetFramework</p><ul><li><p>対象とする.NETのバージョンなどを指定する</p></li></ul>
</li><li><p>Nullable</p><ul><li><p>null許容参照型に関する設定</p></li></ul>
</li><li><p>ImplicitUsings</p><ul><li><p>一部のusingを自動的に追加する設定</p></li></ul>
</li><li><p>上記は構造を理解するための.NET 8の例</p></li><li><p>最新バージョンを示しているわけではない</p></li></ul>`,
      },
      {
        Title: "C#の基本的なコマンド",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">コマンド</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>dotnet --info</td><td>.NET環境の情報を確認する</td></tr><tr><td>dotnet --list-sdks</td><td>インストール済みSDKを確認する</td></tr><tr><td>dotnet --list-runtimes</td><td>インストール済みランタイムを確認する</td></tr><tr><td>dotnet new console</td><td>コンソールアプリケーションを作成する</td></tr><tr><td>dotnet restore</td><td>依存パッケージを復元する</td></tr><tr><td>dotnet build</td><td>プロジェクトをビルドする</td></tr><tr><td>dotnet run</td><td>プログラムを実行する</td></tr><tr><td>dotnet test</td><td>テストを実行する</td></tr><tr><td>dotnet publish</td><td>配置用の成果物を生成する</td></tr></tbody></table></div>
<ul><li><p>古い.NET Frameworkのプロジェクトでは、Visual StudioやMSBuildなどを使用したビルドが必要となる場合もあるらしい</p></li></ul>`,
      },
      {
        Title: "参考サイト",
        Html: `<ul><li><p><a href="https://qiita.com/automation2025/items/d3a36637aa66d37b7bd7" target="_blank" rel="noopener noreferrer">https://qiita.com/automation2025/items/d3a36637aa66d37b7bd7</a></p></li><li><p><a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/</a></p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-vb-basics",
    Title: "VBの基本について",
    CategoryId: "language",
    IntroHtml: `<ul><li><p>保守や現行解析でソースコードを見る機会が多いので、この機会におさらい</p></li><li><p>構文はC#と似ているので、C#の経験があれば比較的読みやすい</p></li></ul>`,
    Sections: [
      {
        Title: "VBとは",
        Html: `<ul><li><p>Visual Basicの略称</p></li><li><p>Microsoftによって開発されたプログラミング言語</p></li><li><p>BASICというプログラミング言語の系統に属する</p></li><li><p>英語の文章に近い形式で処理を記述できるという特徴がある</p></li><li><p>Windows向けの業務システムやデスクトップアプリケーションなどで長年使用されてきた</p></li><li><p>GUIを使用したアプリケーションの開発を比較的容易に行えることも特徴の1つ</p></li></ul>`,
      },
      {
        Title: "VB・VB.NET・VB6・VBAの違い",
        Html: `<ul><li><p>VBという名称だけでは、どのプログラミング言語や開発環境を指しているのか判断できない場合がある</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">名称</th><th scope="col">主な特徴</th></tr></thead><tbody><tr><td>VB6</td><td>1998年に公開された従来のVisual Basic</td></tr><tr><td>VB.NET</td><td>.NET上で動作するVisual Basic</td></tr><tr><td>VBA</td><td>Microsoft Officeなどの自動化に使用される言語</td></tr><tr><td>VBScript</td><td>Windows環境などで使用されてきたスクリプト言語</td></tr></tbody></table></div>
<ul><li><p>VB6とVB.NETは文法が似ている部分もあるが、実行環境やデータ型、オブジェクトの管理方法などが異なる</p></li><li><p>VBAはExcelマクロなどで使用されている</p></li><li><p>VBScriptはVB.NETとは別の言語であり、Windowsで段階的な廃止が進められている</p></li><li><p>今回はVB.NETを中心に説明する</p></li><li><p>VB6やVBAとの違いについても、一部補足する</p></li></ul>`,
      },
      {
        Title: "VB.NETとC#の関係",
        Html: `<ul><li><p>どちらも.NET上で動作するプログラミング言語</p></li><li><p>一般的なコンパイルでは、どちらもCILなどへ変換される</p></li><li><p>.NETのクラスライブラリなどを共通して使用できる</p></li><li><p>C#で作成したクラスライブラリをVB.NETから使用することもできる</p></li><li><p>VB.NETで作成したクラスライブラリをC#から使用することもできる</p></li><li><p>主な違いはソースコードの記述方法や、一部の言語仕様などにある</p></li></ul>`,
      },
      {
        Title: "VB.NETの基本文法",
        Html: `<h4>Ejima The World</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Imports System

Module Program

    Sub Main(args As String())
        Console.WriteLine(&quot;Ejima The World!&quot;)
    End Sub

End Module</code></pre></div>
<ul><li><p>Imports</p><ul><li><p>C#のusingに近いもの</p></li></ul>
</li><li><p>Module</p><ul><li><p>インスタンスを生成せずにメンバーを使用できる型などを定義する</p></li></ul>
</li><li><p>Sub Main</p><ul><li><p>プログラムの開始地点となる処理</p></li></ul>
</li><li><p>End Sub</p><ul><li><p>Subの終了を表す</p></li></ul>
</li><li><p>C#では波括弧によって処理の範囲を表すことが多いが、VB.NETではEnd IfやEnd Subなどを使用する</p></li></ul>
<h4>C#とVB.NETの基本的な違い</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">C#</th><th scope="col">VB.NET</th></tr></thead><tbody><tr><td>名前空間の参照</td><td>using</td><td>Imports</td></tr><tr><td>コメント</td><td>//</td><td>'</td></tr><tr><td>変数定義</td><td>int age</td><td>Dim age As Integer</td></tr><tr><td>処理の終了</td><td>}</td><td>End Ifなど</td></tr><tr><td>戻り値なしのメソッド</td><td>void</td><td>Sub</td></tr><tr><td>戻り値ありのメソッド</td><td>戻り値の型を指定</td><td>Function</td></tr><tr><td>クラス継承</td><td>:</td><td>Inherits</td></tr><tr><td>インターフェース実装</td><td>:</td><td>Implements</td></tr><tr><td>null</td><td>null</td><td>Nothing</td></tr><tr><td>真偽値</td><td>true・false</td><td>True・False</td></tr><tr><td>インスタンス生成</td><td>new</td><td>New</td></tr><tr><td>大文字・小文字</td><td>区別する</td><td>識別子では原則区別しない</td></tr></tbody></table></div>
<ul><li><p>VB.NETの識別子では大文字と小文字を区別しない</p></li><li><p>文字列の比較についてはOption Compareなどの設定に影響を受ける</p></li><li><p>識別子の大文字・小文字を区別しないからといって、文字列の比較も必ず区別しないわけではない</p></li></ul>
<h4>コメントの記述方法</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>' 顧客情報を取得する
Dim customerId As Integer = 1001</code></pre></div>
<ul><li><p>アポストロフィ（'）を使用する</p></li><li><p>古いVBなどではRemを使用したコメントも見かけることがある</p><div class="code-block"><div class="code-language">vb</div><pre><code>Rem 顧客情報を取得する</code></pre></div>
</li></ul>`,
      },
      {
        Title: "変数の定義",
        Html: `<div class="code-block"><div class="code-language">vb</div><pre><code>Dim age As Integer = 25
Dim name As String = &quot;Ejima&quot;
Dim isActive As Boolean = True
Dim price As Decimal = 1000.50D</code></pre></div>
<ul><li><p>Dimを使用して変数を定義する</p></li><li><p>Asの後にデータ型を指定する</p></li></ul>
<h4>主なデータ型</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">VB.NET</th><th scope="col">C#</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>Byte</td><td>byte</td><td>8bitの符号なし整数</td></tr><tr><td>Short</td><td>short</td><td>16bitの符号付き整数</td></tr><tr><td>Integer</td><td>int</td><td>32bitの符号付き整数</td></tr><tr><td>Long</td><td>long</td><td>64bitの符号付き整数</td></tr><tr><td>Single</td><td>float</td><td>単精度浮動小数点数</td></tr><tr><td>Double</td><td>double</td><td>倍精度浮動小数点数</td></tr><tr><td>Decimal</td><td>decimal</td><td>10進数</td></tr><tr><td>Boolean</td><td>bool</td><td>真偽値</td></tr><tr><td>Char</td><td>char</td><td>UTF-16のコード単位1つ</td></tr><tr><td>String</td><td>string</td><td>文字列</td></tr><tr><td>Object</td><td>object</td><td>あらゆる型の基底となる型</td></tr><tr><td>Date</td><td>DateTime</td><td>日付・時刻</td></tr></tbody></table></div>
<h4>VB6とVB.NETにおけるデータ型の違い</h4>
<ul><li><p>特にInteger型とLong型について注意すること</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">データ型</th><th scope="col">VB6</th><th scope="col">VB.NET</th></tr></thead><tbody><tr><td>Integer</td><td>16bit整数</td><td>32bit整数</td></tr><tr><td>Long</td><td>32bit整数</td><td>64bit整数</td></tr></tbody></table></div>
<ul><li><p>VB6のLong型を、そのままVB.NETのLong型に置き換えるとデータサイズが異なる</p></li><li><p>外部ファイルの読み書きや外部DLLとの連携などを行っている場合は特に注意する</p></li><li><p>VBAのIntegerやLongも、基本的に従来のVBと同様のサイズとなる</p></li><li><p>VBAには64bit環境向けのLongLongやLongPtrなども存在する</p></li></ul>
<h4>型推論について</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Dim name = &quot;Ejima&quot;
Dim age = 25</code></pre></div>
<ul><li><p>Option Inferが有効な場合などは、初期値から変数の型を推論できる</p></li><li><p>C#のvarに近い仕組み</p></li></ul>
<h4>定数の定義</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Const TaxRate As Decimal = 0.10D</code></pre></div>
<ul><li><p>C#のconstに相当する</p></li></ul>`,
      },
      {
        Title: "Option Explicit・Option Strict・Option Inferについて",
        Html: `<ul><li><p>VB.NETのソースコードを解析する際には、ファイルの先頭やプロジェクト設定などを確認すること</p><div class="code-block"><div class="code-language">vb</div><pre><code>Option Explicit On
Option Strict On
Option Infer On
Option Compare Binary</code></pre></div>
</li></ul>
<h4>Option Explicit</h4>
<ul><li><p>変数を明示的に宣言する必要があるかを設定する</p><div class="code-block"><div class="code-language">vb</div><pre><code>Option Explicit On</code></pre></div>
</li><li><p>変数名の入力ミスなどを検出しやすくなる</p></li></ul>
<h4>Option Strict</h4>
<ul><li><p>暗黙的な縮小型変換や遅延バインディングなどを制限する</p><div class="code-block"><div class="code-language">vb</div><pre><code>Option Strict On</code></pre></div>
</li><li><p>例えば以下のようなコード</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim number As Integer = &quot;100&quot;</code></pre></div>
</li><li><p>Option StrictがOffの場合などは、暗黙的に数値へ変換されることがある</p></li><li><p>Onの場合は明示的な型変換などが必要になる</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim number As Integer = Integer.Parse(&quot;100&quot;)</code></pre></div>
</li><li><p>古いVB.NETのプログラムではOption StrictがOffとなっている場合もある</p></li><li><p>コードを見ただけでは分かりづらい暗黙的な型変換が行われている可能性がある</p></li></ul>
<h4>Option Infer</h4>
<ul><li><p>ローカル変数などについて型推論を使用するか設定する</p><div class="code-block"><div class="code-language">vb</div><pre><code>Option Infer On

Dim name = &quot;Ejima&quot;</code></pre></div>
</li></ul>
<h4>Option Compare</h4>
<ul><li><p>文字列を比較する際の方法などを設定する</p></li><li><p>Option Compare Binary</p><ul><li><p>文字の内部表現などに基づいた比較</p></li></ul>
</li><li><p>Option Compare Text</p><ul><li><p>ロケールに基づいた、大文字・小文字を区別しない比較など</p></li></ul>
</li><li><p>既存システムの文字列比較をC#へ移行する際には、比較方法についても確認する必要がある</p></li></ul>`,
      },
      {
        Title: "条件分岐",
        Html: `<h4>If文</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>If score &gt;= 80 Then
    Console.WriteLine(&quot;A&quot;)

ElseIf score &gt;= 60 Then
    Console.WriteLine(&quot;B&quot;)

Else
    Console.WriteLine(&quot;C&quot;)
End If</code></pre></div>
<h4>比較演算子</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">VB.NET</th><th scope="col">C#</th><th scope="col">意味</th></tr></thead><tbody><tr><td>=</td><td>==</td><td>等しい</td></tr><tr><td>&lt;&gt;</td><td>!=</td><td>等しくない</td></tr><tr><td>&gt;</td><td>&gt;</td><td>より大きい</td></tr><tr><td>&lt;</td><td>&lt;</td><td>より小さい</td></tr><tr><td>&gt;=</td><td>&gt;=</td><td>以上</td></tr><tr><td>&lt;=</td><td>&lt;=</td><td>以下</td></tr><tr><td>AndAlso</td><td>&amp;&amp;</td><td>短絡評価を行うAND</td></tr><tr><td>OrElse</td><td>||</td><td>短絡評価を行うOR</td></tr><tr><td>Not</td><td>!</td><td>否定</td></tr></tbody></table></div>
<ul><li><p>VB.NETでは代入にも比較にも=が使用される</p></li><li><p>C#では代入に=、比較に==を使用する</p></li></ul>
<h4>AndとAndAlsoの違い</h4>
<ul><li><p>And</p><ul><li><p>Boolean型の条件では、基本的に左右両方の条件式を評価する</p></li></ul>
</li><li><p>AndAlso</p><ul><li><p>左側の条件がFalseの場合、右側の条件式を評価しない</p></li></ul>
</li><li><p>注意が必要な例</p><div class="code-block"><div class="code-language">vb</div><pre><code>If customer IsNot Nothing And customer.IsActive Then
    Console.WriteLine(&quot;有効&quot;)
End If</code></pre></div>
</li><li><p>customerがNothingであっても、右側のcustomer.IsActiveが評価される</p></li><li><p>NullReferenceExceptionが発生する可能性がある</p></li><li><p>改善例</p><div class="code-block"><div class="code-language">vb</div><pre><code>If customer IsNot Nothing AndAlso customer.IsActive Then
    Console.WriteLine(&quot;有効&quot;)
End If</code></pre></div>
</li><li><p>OrとOrElseについても同様に、短絡評価を行うかどうかという違いがある</p></li><li><p>AndやOrは整数型などに対するビット演算にも使用される</p></li></ul>
<h4>Select Case文</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Select Case status

    Case 1
        Console.WriteLine(&quot;有効&quot;)

    Case 2
        Console.WriteLine(&quot;無効&quot;)

    Case Else
        Console.WriteLine(&quot;不明&quot;)

End Select</code></pre></div>
<ul><li><p>C#のswitch文に近いもの</p></li><li><p>範囲を指定することもできる</p><div class="code-block"><div class="code-language">vb</div><pre><code>Select Case score

    Case 80 To 100
        Console.WriteLine(&quot;A&quot;)

    Case 60 To 79
        Console.WriteLine(&quot;B&quot;)

    Case Else
        Console.WriteLine(&quot;C&quot;)

End Select</code></pre></div>
</li><li><p>C#のように各Caseの末尾にbreakを記述する必要はない</p></li></ul>
<h4>If演算子とIIf関数</h4>
<ul><li><p>If演算子</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim result As String =
    If(isActive, &quot;有効&quot;, &quot;無効&quot;)</code></pre></div>
</li><li><p>C#の三項演算子に近い</p></li><li><p>古いVBのプログラムなどではIIf関数を見かけることがある</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim result = IIf(isActive, &quot;有効&quot;, &quot;無効&quot;)</code></pre></div>
</li><li><p>IIfは関数であり、真の場合と偽の場合の引数が両方評価される</p></li><li><p>If演算子は必要な側のみ評価する</p></li><li><p>例えば以下のようなコードは、IIfを使用すると問題が発生する可能性がある</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim result = IIf(count = 0, 0, total / count)</code></pre></div>
</li><li><p>countが0の場合でも除算処理が評価される</p></li><li><p>数値型によっては例外や意図しない計算結果につながる</p></li><li><p>改善例</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim result = If(count = 0, 0, total / count)</code></pre></div>
</li></ul>`,
      },
      {
        Title: "繰り返し処理",
        Html: `<h4>For文</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>For i As Integer = 1 To 10

    Console.WriteLine(i)

Next</code></pre></div>
<ul><li><p>1から10まで処理を行う</p></li><li><p>Toで指定した最後の値も処理対象となる</p></li></ul>
<h4>Step</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>For i As Integer = 0 To 10 Step 2

    Console.WriteLine(i)

Next</code></pre></div>
<ul><li><p>2ずつ値を増加させる</p></li><li><p>逆順に処理する場合</p><div class="code-block"><div class="code-language">vb</div><pre><code>For i As Integer = 10 To 1 Step -1

    Console.WriteLine(i)

Next</code></pre></div>
</li></ul>
<h4>For Each文</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>For Each customer In customers

    Console.WriteLine(customer.Name)

Next</code></pre></div>
<h4>While文</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>While count &lt; 10

    count += 1

End While</code></pre></div>
<h4>Do While・Do Until</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Do While count &lt; 10

    count += 1

Loop</code></pre></div>
<div class="code-block"><div class="code-language">vb</div><pre><code>Do Until count &gt;= 10

    count += 1

Loop</code></pre></div>
<ul><li><p>Whileは処理を継続する条件</p></li><li><p>Untilは処理を終了する条件</p></li></ul>
<h4>繰り返し処理の終了・スキップ</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">VB.NET</th><th scope="col">C#でのイメージ</th></tr></thead><tbody><tr><td>Exit For</td><td>break</td></tr><tr><td>Exit While</td><td>break</td></tr><tr><td>Exit Do</td><td>break</td></tr><tr><td>Continue For</td><td>continue</td></tr><tr><td>Continue While</td><td>continue</td></tr><tr><td>Continue Do</td><td>continue</td></tr></tbody></table></div>`,
      },
      {
        Title: "配列について",
        Html: `<ul><li><p>VB.NETの配列定義には特に注意すること</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim numbers(4) As Integer</code></pre></div>
</li><li><p>上記では要素数5の配列が生成される</p></li><li><p>使用できる添字は0～4</p></li><li><p>括弧内の数値は要素数ではなく、配列の上限を表している</p></li><li><p>以下はVB.NETの配列の初期化例</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim numbers As Integer() = {10, 20, 30}</code></pre></div>
</li><li><p>配列の要素数を確認する</p><div class="code-block"><div class="code-language">vb</div><pre><code>Console.WriteLine(numbers.Length)</code></pre></div>
</li><li><p>配列の最大添字を確認する</p><div class="code-block"><div class="code-language">vb</div><pre><code>Console.WriteLine(numbers.GetUpperBound(0))</code></pre></div>
</li></ul>
<h4>ReDimとは</h4>
<ul><li><p>配列を新しいサイズで確保し直すための命令</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim numbers(4) As Integer

ReDim numbers(9)</code></pre></div>
</li><li><p>元の配列の内容を維持したい場合</p><div class="code-block"><div class="code-language">vb</div><pre><code>ReDim Preserve numbers(9)</code></pre></div>
</li><li><p>Preserveを指定することで既存のデータを保持できる</p></li><li><p>多次元配列などでは変更できる次元に制約がある</p></li><li><p>頻繁に要素数を変更するのであればListなどの利用も検討する</p></li></ul>
<h4>VB6の配列について</h4>
<ul><li><p>VB6やVBAではOption Baseなどによって配列の下限が変わる場合がある</p></li><li><p>1から始まる配列も存在する</p></li><li><p>VB.NETでは通常の配列の添字は0から始まる</p></li><li><p>移行時にはLBound・UBoundなどを使用している箇所についても確認すること</p></li></ul>`,
      },
      {
        Title: "SubとFunctionについて",
        Html: `<h4>Sub</h4>
<ul><li><p>戻り値を持たない処理を定義する</p><div class="code-block"><div class="code-language">vb</div><pre><code>Public Sub WriteLog(message As String)

    Console.WriteLine(message)

End Sub</code></pre></div>
</li><li><p>C#のvoidメソッドに近い</p></li></ul>
<h4>Function</h4>
<ul><li><p>戻り値を持つ処理を定義する</p><div class="code-block"><div class="code-language">vb</div><pre><code>Public Function CalculateTotal(
    price As Decimal,
    quantity As Integer
) As Decimal

    Return price * quantity

End Function</code></pre></div>
</li><li><p>古いVBのコードでは、関数名に値を代入することで戻り値を設定している場合がある</p><div class="code-block"><div class="code-language">vb</div><pre><code>Public Function CalculateTotal(
    price As Decimal,
    quantity As Integer
) As Decimal

    CalculateTotal = price * quantity

End Function</code></pre></div>
</li><li><p>VB.NETでもこのような記述が可能</p></li><li><p>関数名への代入を見かけた際は、戻り値を設定している可能性がある</p></li></ul>
<h4>Exit SubとExit Function</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Public Sub ExecuteProcess()

    If Not isActive Then
        Exit Sub
    End If

    Console.WriteLine(&quot;実行&quot;)

End Sub</code></pre></div>
<ul><li><p>処理の途中でSubやFunctionを終了する</p></li><li><p>FunctionでExit Functionを使用した場合は、それまでに設定された戻り値などが返される</p></li><li><p>単純にC#のreturn文と置き換えられない場合もある</p></li></ul>`,
      },
      {
        Title: "ByValとByRefについて",
        Html: `<ul><li><p>ByVal</p><ul><li><p>値渡し</p></li></ul>
</li><li><p>ByRef</p><ul><li><p>参照渡し</p></li></ul>
<div class="code-block"><div class="code-language">vb</div><pre><code>Public Sub AddCount(ByRef count As Integer)

    count += 1

End Sub</code></pre></div>
<div class="code-block"><div class="code-language">vb</div><pre><code>Dim count As Integer = 10

AddCount(count)

Console.WriteLine(count) ' 11</code></pre></div>
</li><li><p>VB.NETでは引数の受け渡し方法の既定値はByVal</p></li><li><p>VB6やVBAでは、指定を省略した場合にByRefとなることがある</p></li><li><p>既存プログラムの移行時に注意すること</p></li><li><p>参照型をByValで渡した場合でも、参照先のオブジェクトの内容は変更できる場合がある</p></li><li><p>ByValだからといって、オブジェクト自体が完全にコピーされるわけではない</p></li></ul>`,
      },
      {
        Title: "Nothingについて",
        Html: `<ul><li><p>VB.NETではNothingを使用して、型の既定値などを表すことができる</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim name As String = Nothing</code></pre></div>
</li><li><p>Stringなどの参照型の場合はnull参照となる</p></li><li><p>値型の場合は動作が異なる</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim count As Integer = Nothing

Console.WriteLine(count) ' 0</code></pre></div>
</li><li><p>Integer型の既定値である0が設定される</p></li><li><p>Nullable型の場合</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim count As Integer? = Nothing</code></pre></div>
</li><li><p>値が存在しない状態となる</p></li><li><p>VB.NETのNothingは、すべての場合においてC#のnullと同じ意味になるわけではない</p></li></ul>
<h4>Nothingの判定</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>If customer Is Nothing Then

    Console.WriteLine(&quot;未設定&quot;)

End If</code></pre></div>
<div class="code-block"><div class="code-language">vb</div><pre><code>If customer IsNot Nothing Then

    Console.WriteLine(customer.Name)

End If</code></pre></div>
<ul><li><p>参照の有無を判定する場合はIs NothingやIsNot Nothingを使用する</p></li></ul>
<h4>DBNullについて</h4>
<ul><li><p>データベース上のNULLを表すための型</p></li><li><p>Nothingとは別のもの</p><div class="code-block"><div class="code-language">vb</div><pre><code>If row.IsNull(&quot;CustomerName&quot;) Then

    Console.WriteLine(&quot;DB上でNULL&quot;)

End If</code></pre></div>
</li><li><p>DataTableやDataRowなどを使用する古い業務システムで頻繁に見かける</p></li></ul>`,
      },
      {
        Title: "文字列操作について",
        Html: `<h4>文字列の結合</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Dim message As String =
    &quot;氏名：&quot; &amp; customerName</code></pre></div>
<ul><li><p>VB.NETでは&amp;を使用して文字列を結合できる</p></li><li><p>+でも文字列の結合を行える場合があるが、数値演算や型変換との混同を避けるため&amp;を使用することが多い</p></li></ul>
<h4>主な文字列操作</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">VBの関数</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>Len</td><td>文字列の長さを取得する</td></tr><tr><td>Left</td><td>左側から指定文字数を取得する</td></tr><tr><td>Right</td><td>右側から指定文字数を取得する</td></tr><tr><td>Mid</td><td>指定位置から文字列を取得する</td></tr><tr><td>Trim</td><td>前後の空白などを除去する</td></tr><tr><td>LTrim</td><td>左側の空白などを除去する</td></tr><tr><td>RTrim</td><td>右側の空白などを除去する</td></tr><tr><td>Replace</td><td>文字列を置き換える</td></tr><tr><td>InStr</td><td>文字列内の指定文字列の位置を検索する</td></tr><tr><td>Split</td><td>文字列を分割する</td></tr><tr><td>UCase</td><td>大文字へ変換する</td></tr><tr><td>LCase</td><td>小文字へ変換する</td></tr></tbody></table></div>
<h4>Mid関数の注意点</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Dim result = Mid(&quot;ABCDE&quot;, 2, 3)</code></pre></div>
<ul><li><p>BCDが取得される</p></li><li><p>Mid関数では開始位置が1から始まる</p></li><li><p>Substringでは開始位置が0から始まる</p></li><li><p>固定長データの切り出しなどを移行する際には特に注意する</p></li></ul>`,
      },
      {
        Title: "型変換について",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">VB.NET</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>CInt</td><td>Integer型への変換</td></tr><tr><td>CLng</td><td>Long型への変換</td></tr><tr><td>CDec</td><td>Decimal型への変換</td></tr><tr><td>CDbl</td><td>Double型への変換</td></tr><tr><td>CStr</td><td>String型への変換</td></tr><tr><td>CBool</td><td>Boolean型への変換</td></tr><tr><td>CDate</td><td>Date型への変換</td></tr><tr><td>CType</td><td>指定した型への変換</td></tr><tr><td>DirectCast</td><td>対応する型の参照変換など</td></tr><tr><td>TryCast</td><td>参照型の変換に失敗した場合にNothingを返す</td></tr></tbody></table></div>
<h4>CIntの注意点</h4>
<ul><li><p>CIntは小数部分を単純に切り捨てる関数ではない</p></li><li><p>最も近い整数に丸め、ちょうど中間の場合は偶数側へ丸める</p><div class="code-block"><div class="code-language">vb</div><pre><code>Console.WriteLine(CInt(2.5)) ' 2
Console.WriteLine(CInt(3.5)) ' 4</code></pre></div>
</li></ul>
<h4>IntとFixの違い</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Console.WriteLine(Int(-1.5)) ' -2
Console.WriteLine(Fix(-1.5)) ' -1</code></pre></div>
<ul><li><p>Int</p><ul><li><p>負の無限大方向に丸める</p></li></ul>
</li><li><p>Fix</p><ul><li><p>0方向に小数部分を切り捨てる</p></li></ul>
</li><li><p>負の金額などを取り扱う計算処理の移行時には注意する</p></li></ul>
<h4>TryParse</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Dim number As Integer

If Integer.TryParse(&quot;100&quot;, number) Then

    Console.WriteLine(number)

End If</code></pre></div>
<ul><li><p>変換可能か判定しながら数値を取得できる</p></li></ul>`,
      },
      {
        Title: "VBにおける除算について",
        Html: `<ul><li><p>/と\\では処理内容が異なる</p><div class="code-block"><div class="code-language">vb</div><pre><code>Console.WriteLine(10 / 3)
Console.WriteLine(10 \\ 3)</code></pre></div>
</li><li><p>/</p><ul><li><p>通常の除算</p></li><li><p>上記では約3.333となる</p></li></ul>
</li><li><p>\\</p><ul><li><p>整数除算</p></li><li><p>上記では3となる</p></li></ul>
</li><li><p>Mod</p><ul><li><p>除算の余りを取得する</p></li></ul>
<div class="code-block"><div class="code-language">vb</div><pre><code>Dim result = 10 Mod 3</code></pre></div>
</li></ul>`,
      },
      {
        Title: "クラスについて",
        Html: `<div class="code-block"><div class="code-language">vb</div><pre><code>Public Class Customer

    Public Property CustomerId As Integer

    Public Property Name As String = &quot;&quot;

    Public Sub Display()

        Console.WriteLine(Name)

    End Sub

End Class</code></pre></div>
<ul><li><p>インスタンスを生成する</p><div class="code-block"><div class="code-language">vb</div><pre><code>Dim customer As New Customer With {
    .CustomerId = 1,
    .Name = &quot;Ejima&quot;
}

customer.Display()</code></pre></div>
</li></ul>
<h4>コンストラクタ</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Public Class Customer

    Public Property Name As String

    Public Sub New(name As String)

        Me.Name = name

    End Sub

End Class</code></pre></div>
<ul><li><p>Newという名前のSubを定義する</p></li></ul>
<h4>MeとMyBase</h4>
<ul><li><p>Me</p><ul><li><p>現在のインスタンスを参照する</p></li><li><p>C#のthisに近い</p></li></ul>
</li><li><p>MyBase</p><ul><li><p>継承元のクラスのメンバーなどを参照する</p></li><li><p>C#のbaseに近い</p></li></ul>
</li></ul>
<h4>継承</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Public Class Animal

    Public Overridable Sub Speak()

        Console.WriteLine(&quot;...&quot;)

    End Sub

End Class

Public Class Dog
    Inherits Animal

    Public Overrides Sub Speak()

        Console.WriteLine(&quot;ワン&quot;)

    End Sub

End Class</code></pre></div>
<h4>主な修飾子の対応関係</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">VB.NET</th><th scope="col">C#</th></tr></thead><tbody><tr><td>Public</td><td>public</td></tr><tr><td>Private</td><td>private</td></tr><tr><td>Protected</td><td>protected</td></tr><tr><td>Friend</td><td>internal</td></tr><tr><td>Shared</td><td>static</td></tr><tr><td>ReadOnly</td><td>readonly</td></tr><tr><td>Overridable</td><td>virtual</td></tr><tr><td>Overrides</td><td>override</td></tr><tr><td>MustOverride</td><td>abstractメンバー</td></tr><tr><td>MustInherit</td><td>abstractクラス</td></tr><tr><td>NotInheritable</td><td>sealedクラス</td></tr><tr><td>NotOverridable</td><td>sealed overrideなど</td></tr></tbody></table></div>
<ul><li><p>ShadowsとOverloadsなど、単純にC#のキーワードと1対1で対応しないものも存在する</p></li></ul>`,
      },
      {
        Title: "With文について",
        Html: `<ul><li><p>同じオブジェクトのメンバーへ繰り返しアクセスする場合に使用される</p><div class="code-block"><div class="code-language">vb</div><pre><code>With customer

    .CustomerId = 1001
    .Name = &quot;Ejima&quot;
    .IsActive = True

End With</code></pre></div>
</li><li><p>customerというオブジェクトに対して複数の処理を行っている</p></li><li><p>古いVBのソースコードを読む際には、先頭にピリオドが付いている変数やメソッドが、どのWith文の対象となっているのか確認すること</p></li></ul>`,
      },
      {
        Title: "イベント駆動型のプログラミングについて",
        Html: `<ul><li><p>VBを使用したWindows向けの業務システムでは、ボタンのクリックなどをきっかけとして処理が実行される構成を見かけることが多い</p></li></ul>
<h4>ボタンクリック時の処理</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>Private Sub btnSearch_Click(
    sender As Object,
    e As EventArgs
) Handles btnSearch.Click

    MessageBox.Show(&quot;検索処理を実行します。&quot;)

End Sub</code></pre></div>
<ul><li><p>btnSearch.Clickというイベントが発生した際に処理が実行される</p></li><li><p>Handles句によって、どのイベントに対応する処理なのかを指定している</p></li></ul>
<h4>よく見かけるイベント</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">イベント</th><th scope="col">主な発生タイミング</th></tr></thead><tbody><tr><td>Load</td><td>画面の読み込み時</td></tr><tr><td>Shown</td><td>フォームの初回表示時など</td></tr><tr><td>Click</td><td>ボタンなどのクリック時</td></tr><tr><td>TextChanged</td><td>テキストの変更時</td></tr><tr><td>SelectedIndexChanged</td><td>選択項目の変更時</td></tr><tr><td>Validating</td><td>入力値の検証時など</td></tr><tr><td>FormClosing</td><td>画面が閉じられる前</td></tr></tbody></table></div>
<ul><li><p>イベントの発生順序はコントロールや状況などによって異なる</p></li></ul>
<h4>WithEvents・Handles・AddHandler</h4>
<ul><li><p>WithEvents</p><ul><li><p>イベントを扱うための変数などを宣言する</p></li></ul>
</li><li><p>Handles</p><ul><li><p>メソッドとイベントを関連付ける</p></li></ul>
</li><li><p>AddHandler</p><ul><li><p>実行時にイベントハンドラーを登録する</p></li></ul>
</li><li><p>RemoveHandler</p><ul><li><p>登録されたイベントハンドラーを解除する</p></li></ul>
<div class="code-block"><div class="code-language">vb</div><pre><code>AddHandler btnSearch.Click, AddressOf ExecuteSearch</code></pre></div>
</li><li><p>AddressOfを使用して、呼び出すメソッドなどを指定している</p></li></ul>`,
      },
      {
        Title: "Windows Formsのソースコードを解析する際のポイント",
        Html: `<ul><li><p>画面表示用のコードと、画面の初期化用コードが分かれている場合がある</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ファイル</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>Form1.vb</td><td>画面のイベント処理など</td></tr><tr><td>Form1.Designer.vb</td><td>画面のコントロール定義・初期化など</td></tr><tr><td>Form1.resx</td><td>画面で使用するリソースなど</td></tr></tbody></table></div>
<ul><li><p>Designer.vbはVisual Studioによって自動生成・更新される場合が多い</p></li><li><p>手動で修正すると、デザイナーによる更新時に変更内容が失われる可能性がある</p></li><li><p>現行解析では、まず画面の操作と対応するイベントハンドラーを特定すると良い</p></li><li><p>その後、呼び出される共通処理やSQL文などを追っていく</p></li></ul>`,
      },
      {
        Title: "例外処理",
        Html: `<div class="code-block"><div class="code-language">vb</div><pre><code>Try

    Dim number As Integer =
        Integer.Parse(&quot;ABC&quot;)

Catch ex As FormatException

    Console.WriteLine(ex.Message)

Finally

    Console.WriteLine(&quot;終了&quot;)

End Try</code></pre></div>
<ul><li><p>C#のtry-catch-finallyに近い</p></li></ul>
<h4>On Error Resume Nextについて</h4>
<ul><li><p>VB6やVBA、古い形式のVB.NETのコードなどで見かけることがある</p><div class="code-block"><div class="code-language">vb</div><pre><code>On Error Resume Next

' エラーが発生する可能性のある処理</code></pre></div>
</li><li><p>実行時エラーが発生した場合に、次の処理などへ実行を継続する</p></li><li><p>エラーが発生しなかったことになるわけではない</p></li><li><p>Err.NumberやErr.Descriptionなどでエラー情報を確認する処理が存在する場合もある</p></li><li><p>注意点</p><ul><li><p>エラーが発生しても処理が継続されるため、異常に気付きにくくなる場合がある</p></li><li><p>データ更新処理などで多用すると、処理の一部だけが失敗した状態で実行が継続される可能性がある</p></li><li><p>VB.NETの新規実装ではTry-Catchなどによる構造化された例外処理を使用することが望ましい</p></li></ul>
</li></ul>
<h4>On Error GoToについて</h4>
<div class="code-block"><div class="code-language">vb</div><pre><code>On Error GoTo ErrorHandler

' メイン処理

Exit Sub

ErrorHandler:

    MsgBox(Err.Description)</code></pre></div>
<ul><li><p>エラーが発生した際に指定されたラベルなどへ処理を移動する</p></li><li><p>既存プログラムを解析する際には、通常の処理経路だけでなくエラー発生時の経路も確認すること</p></li></ul>`,
      },
      {
        Title: "ファイル操作",
        Html: `<div class="code-block"><div class="code-language">vb</div><pre><code>System.IO.File.WriteAllText(
    &quot;sample.txt&quot;,
    &quot;Hello VB&quot;
)

Dim content As String =
    System.IO.File.ReadAllText(&quot;sample.txt&quot;)</code></pre></div>
<ul><li><p>.NETのFileクラスなどを使用できる</p></li><li><p>古いVBではOpen、Print、Line Input、Closeなどを使用したファイル操作も見かけることがある</p></li><li><p>ファイルの文字コードや改行コード、レコード長なども確認すること</p></li></ul>`,
      },
      {
        Title: "VB.NETからDBを操作する",
        Html: `<ul><li><p>VB.NETでもADO.NETなどを使用できる</p></li><li><p>基本的な仕組みはC#と同じ</p><div class="code-block"><div class="code-language">vb</div><pre><code>Imports Microsoft.Data.SqlClient
Imports System.Data</code></pre></div>
<div class="code-block"><div class="code-language">vb</div><pre><code>Using connection As New SqlConnection(connectionString)

    connection.Open()

    Dim sql As String =
        &quot;SELECT CustomerName &quot; &amp;
        &quot;FROM Customers &quot; &amp;
        &quot;WHERE CustomerId = @CustomerId&quot;

    Using command As New SqlCommand(sql, connection)

        command.Parameters.Add(
            &quot;@CustomerId&quot;,
            SqlDbType.Int
        ).Value = 1001

        Using reader = command.ExecuteReader()

            While reader.Read()

                Console.WriteLine(
                    reader(&quot;CustomerName&quot;)
                )

            End While

        End Using

    End Using

End Using</code></pre></div>
</li><li><p>UsingによってDB接続などを適切に解放できる</p></li><li><p>C#と同じクラスライブラリを使用しているため、文法が異なるだけで処理内容はほぼ同じ</p></li><li><p>VB6などではADODB.ConnectionやADODB.RecordsetといったADOのクラスを使用している場合もある</p></li><li><p>ADOとADO.NETは別のデータアクセス技術</p></li></ul>`,
      },
      {
        Title: "VB.NETのLINQについて",
        Html: `<div class="code-block"><div class="code-language">vb</div><pre><code>Dim result = customers _
    .Where(Function(x) x.IsActive) _
    .OrderBy(Function(x) x.CustomerId) _
    .ToList()</code></pre></div>
<ul><li><p>VB.NETではFunctionなどを使用してラムダ式を記述する</p></li></ul>`,
      },
      {
        Title: "VBのプロジェクト関連ファイル",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">拡張子</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>.vb</td><td>VB.NETのソースコード</td></tr><tr><td>.vbproj</td><td>VB.NETのプロジェクト定義</td></tr><tr><td>.Designer.vb</td><td>デザイナーによる生成コードなど</td></tr><tr><td>.resx</td><td>リソースファイル</td></tr><tr><td>.vbp</td><td>VB6などのプロジェクトファイル</td></tr><tr><td>.frm</td><td>VB6のフォーム</td></tr><tr><td>.frx</td><td>VB6のフォームに関連するバイナリ情報</td></tr><tr><td>.bas</td><td>VB6・VBAなどの標準モジュール</td></tr><tr><td>.cls</td><td>VB6・VBAなどのクラスモジュール</td></tr><tr><td>.ocx</td><td>ActiveXコントロールなど</td></tr></tbody></table></div>
<ul><li><p>ファイルの拡張子を見ることで、どの世代のVBを使用しているのか判断する手掛かりとなる</p></li></ul>`,
      },
      {
        Title: "VBのソースコードを解析する際の注意点",
        Html: `<ul><li><p>1. VB.NETなのかVB6なのかVBAなのか確認する</p></li><li><p>2. Option Strictなどの設定を確認する</p></li><li><p>3. 変数のデータ型を確認する</p></li><li><p>4. 暗黙的な型変換が行われていないか確認する</p></li><li><p>5. ByValとByRefを確認する</p></li><li><p>6. NothingとDBNullの扱いを確認する</p></li><li><p>7. AndとAndAlsoの違いを確認する</p></li><li><p>8. IIfによる両側の評価に注意する</p></li><li><p>9. 配列の添字や上限に注意する</p></li><li><p>10. CIntなどによる丸め処理を確認する</p></li><li><p>11. On Errorによる例外処理を確認する</p></li><li><p>12. Handlesなどから画面イベントとの関連性を確認する</p></li><li><p>13. DB接続やSQL文を確認する</p></li><li><p>14. ActiveXやCOMなどの外部依存関係を確認する</p></li><li><p>VB.NETをC#へ移行する際は、単純に文法を置き換えるだけで同じ処理になるとは限らない</p></li><li><p>データ型や計算結果、例外処理などの違いについても考慮すること</p></li></ul>`,
      },
      {
        Title: "VB.NETを実際に動かしてみる",
        Html: `<ul><li><p>.NET SDKがインストールされている環境で以下のコマンドを実行する</p><div class="code-block"><div class="code-language">bash</div><pre><code>dotnet new console --language VB -o VbSample
cd VbSample
dotnet run</code></pre></div>
</li><li><p>VB.NETのコンソールアプリケーションを作成・実行できる</p></li><li><p>Windows Formsなどを使用する場合は、対応するWindows環境や開発ツールが必要となる</p></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul><li><p>VBはMicrosoftによって開発されたプログラミング言語</p></li><li><p>VB.NETとC#は同じ.NET上で動作する</p></li><li><p>VB.NETとVB6は別の実行環境・言語仕様を持つ</p></li><li><p>基本文法はC#と比較すると理解しやすい</p></li><li><p>既存システムの解析では暗黙的な型変換や配列、丸め処理などに注意する</p></li><li><p>C#を理解していればVB.NETの基本的な処理についても比較的読みやすい（恵島は書けないが）</p></li></ul>`,
      },
      {
        Title: "参考サイト",
        Html: `<ul><li><p><a href="https://qiita.com/tags/vb.net" target="_blank" rel="noopener noreferrer">https://qiita.com/tags/vb.net</a></p></li><li><p><a href="https://qiita.com/nakachan1994/items/e5ca46852287e70f1c75" target="_blank" rel="noopener noreferrer">https://qiita.com/nakachan1994/items/e5ca46852287e70f1c75</a></p></li><li><p><a href="https://www.choge-blog.com/programming/visual-basic/" target="_blank" rel="noopener noreferrer">https://www.choge-blog.com/programming/visual-basic/</a></p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-java-basics",
    Title: "Javaの基本について",
    CategoryId: "language",
    IntroHtml: ``,
    Sections: [
      {
        Title: "Javaとは",
        Html: `<ul><li><p>Javaとは</p><ul><li><p>Sun Microsystemsによって開発されたプログラミング言語</p></li><li><p>1995年に公開された</p></li><li><p>現在はOracleやOpenJDKコミュニティなどによって開発・維持されている</p></li><li><p>オブジェクト指向プログラミングに対応している</p></li><li><p>静的型付け言語であり、コンパイル時にデータ型の不一致などを検出できる</p></li><li><p>JVMという実行環境を使用することで、様々なOS上でプログラムを動作させることができる</p></li></ul>
</li><li><p>主な用途</p><ul><li><p>大規模な業務システム</p></li><li><p>金融機関などの基幹システム</p></li><li><p>Webアプリケーション</p></li><li><p>Web API</p></li><li><p>バッチ処理</p></li><li><p>Android向けアプリケーション</p></li><li><p>サーバーサイドアプリケーション</p></li></ul>
</li><li><p>AndroidではJavaのほかにKotlinなども使用されている</p></li></ul>`,
      },
      {
        Title: "JavaとJavaScriptは同じものなのか",
        Html: `<ul><li><p>別物</p></li><li><p>JavaScriptという名称にJavaが含まれているが、異なるプログラミング言語</p></li><li><p>「JavaScriptはJavaの強化版」だと考えていた時期がありました。</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">Java</th><th scope="col">JavaScript</th></tr></thead><tbody><tr><td>型付け</td><td>静的型付け</td><td>動的型付け</td></tr><tr><td>主な実行環境</td><td>JVM</td><td>ブラウザ・Node.jsなど</td></tr><tr><td>主なソースファイル</td><td>.java</td><td>.js</td></tr><tr><td>主な用途</td><td>業務システム・サーバー処理など</td><td>Web画面・サーバー処理など</td></tr><tr><td>代表的なフレームワーク</td><td>Spring Bootなど</td><td>Nuxt・Expressなど</td></tr></tbody></table></div>
<ul><li><p>Javaを理解しているからといってJavaScriptも理解しているとは限らない</p></li></ul>`,
      },
      {
        Title: "Javaの実行環境について",
        Html: `<h4>JVMとは</h4>
<ul><li><p>Java Virtual Machineの略称</p></li><li><p>Javaのバイトコードなどを実行するための仮想マシン</p></li><li><p>Javaプログラムの実行やメモリ管理、ガベージコレクションなどを行う</p></li><li><p>JVMはJava専用というわけではない</p></li><li><p>KotlinやScalaなど、JVM上で動作する他のプログラミング言語も存在する</p></li></ul>
<h4>JREとは</h4>
<ul><li><p>Java Runtime Environmentの略称</p></li><li><p>Javaプログラムを実行するための環境</p></li><li><p>JVMや標準クラスライブラリなどによって構成される</p></li></ul>
<h4>JDKとは</h4>
<ul><li><p>Java Development Kitの略称</p></li><li><p>Javaプログラムを開発するためのツールなどをまとめたもの</p></li><li><p>コンパイラや実行環境、デバッグ用ツールなどが含まれる</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">名称</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>JVM</td><td>バイトコードの実行</td></tr><tr><td>JRE</td><td>Javaプログラムの実行環境</td></tr><tr><td>JDK</td><td>Javaプログラムの開発環境</td></tr></tbody></table></div>
<ul><li><p>従来はJREを単独でインストールする構成も多かった</p></li><li><p>現在はJDKや独自に構成したランタイムなどを使用する場合もある</p></li><li><p>JREの提供方法はJavaのバージョンやディストリビューションによって異なる</p></li></ul>
<h4>OpenJDKとは</h4>
<ul><li><p>Javaプラットフォームのオープンソース実装</p></li><li><p>様々な企業やコミュニティからOpenJDKをベースとしたJDKが提供されている</p></li><li><p>代表例</p><ul><li><p>Eclipse Temurin</p></li><li><p>Amazon Corretto</p></li><li><p>Microsoft Build of OpenJDK</p></li><li><p>Azul Zulu</p></li></ul>
</li><li><p>Oracle JDKなども存在する</p></li><li><p>商用利用やサポートの条件は配布元やバージョンによって異なるため、業務で使用する際には確認すること</p></li></ul>
<h4>Javaプログラムが実行されるまでの流れ</h4>
<ul><li><p>1. Javaのソースコードを記述する</p></li><li><p>2. javacなどのコンパイラでコンパイルする</p></li><li><p>3. バイトコードを含む.classファイルなどが生成される</p></li><li><p>4. JVMによってバイトコードが読み込まれる</p></li><li><p>5. インタプリタやJITコンパイラなどによって処理が実行される</p></li><li><p>対応するJVMが存在すれば、同じバイトコードを異なるOS上で実行できる場合がある</p></li><li><p>Write Once, Run Anywhereという考え方で知られている</p></li><li><p>ただし、OS固有の機能や外部ライブラリなどに依存している場合は、完全に同じ動作が保証されるわけではない</p></li></ul>`,
      },
      {
        Title: "Javaの基本文法",
        Html: `<h4>Ejima The World</h4>
<ul><li><p>Main.javaというファイルを作成する</p><div class="code-block"><div class="code-language">java</div><pre><code>public class Main {

    public static void main(String[] args) {

        System.out.println(&quot;Ejima The World!&quot;);

    }

}</code></pre></div>
</li><li><p>コンパイルする</p><div class="code-block"><div class="code-language">bash</div><pre><code>javac Main.java</code></pre></div>
</li><li><p>Main.classが生成される</p></li><li><p>実行する</p><div class="code-block"><div class="code-language">bash</div><pre><code>java Main</code></pre></div>
</li><li><p>Javaのpublicなトップレベルクラスについては、原則としてクラス名とソースファイル名を一致させる必要がある</p></li><li><p>上記の場合はMain.javaとなる</p></li><li><p>新しいJavaでは、ソースファイルを直接実行する方法なども存在する</p></li></ul>`,
      },
      {
        Title: "データ型について",
        Html: `<ul><li><p>Javaのデータ型は大きく以下の2種類に分類できる</p><ul><li><p>プリミティブ型</p></li><li><p>参照型</p></li></ul>
</li></ul>
<h4>プリミティブ型</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">データ型</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>byte</td><td>8bitの符号付き整数</td></tr><tr><td>short</td><td>16bitの符号付き整数</td></tr><tr><td>int</td><td>32bitの符号付き整数</td></tr><tr><td>long</td><td>64bitの符号付き整数</td></tr><tr><td>float</td><td>単精度浮動小数点数</td></tr><tr><td>double</td><td>倍精度浮動小数点数</td></tr><tr><td>boolean</td><td>true・false</td></tr><tr><td>char</td><td>UTF-16のコード単位1つ</td></tr></tbody></table></div>
<ul><li><p>バイナリファイルなどを処理する場合には注意すること</p></li></ul>
<h4>変数の定義</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>int age = 25;

String name = &quot;Ejima&quot;;

boolean isActive = true;

double price = 1000.50;</code></pre></div>
<h4>ラッパークラスとは</h4>
<ul><li><p>プリミティブ型に対応するクラスのこと</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">プリミティブ型</th><th scope="col">ラッパークラス</th></tr></thead><tbody><tr><td>byte</td><td>Byte</td></tr><tr><td>short</td><td>Short</td></tr><tr><td>int</td><td>Integer</td></tr><tr><td>long</td><td>Long</td></tr><tr><td>float</td><td>Float</td></tr><tr><td>double</td><td>Double</td></tr><tr><td>boolean</td><td>Boolean</td></tr><tr><td>char</td><td>Character</td></tr></tbody></table></div>
<ul><li><p>int型はnullを保持できない</p></li><li><p>Integer型であればnullを保持できる</p><div class="code-block"><div class="code-language">java</div><pre><code>Integer age = null;</code></pre></div>
</li><li><p>Listなどのジェネリクスではラッパークラスを使用する</p><div class="code-block"><div class="code-language">java</div><pre><code>List&lt;Integer&gt; numbers =
    new ArrayList&lt;&gt;();</code></pre></div>
</li><li><p>プリミティブ型とラッパークラスの間で自動的に変換が行われる仕組みを、オートボクシング・アンボクシングと呼ぶ</p></li><li><p>注意点</p><div class="code-block"><div class="code-language">java</div><pre><code>Integer number = null;

int value = number;</code></pre></div>
</li><li><p>nullをプリミティブ型へアンボクシングしようとするため、NullPointerExceptionが発生する</p></li></ul>
<h4>BigDecimalとは</h4>
<ul><li><p>Javaで任意精度の10進数などを扱うためのクラス</p></li><li><p>金額の計算などで使用される</p></li><li><p>C#のdecimalに近い用途で利用できる</p><div class="code-block"><div class="code-language">java</div><pre><code>BigDecimal price =
    new BigDecimal(&quot;1000.50&quot;);

BigDecimal taxRate =
    new BigDecimal(&quot;0.10&quot;);

BigDecimal tax =
    price.multiply(taxRate);</code></pre></div>
</li><li><p>BigDecimalは通常の+や*などではなく、メソッドを使用して計算する</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">メソッド</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>add</td><td>加算</td></tr><tr><td>subtract</td><td>減算</td></tr><tr><td>multiply</td><td>乗算</td></tr><tr><td>divide</td><td>除算</td></tr><tr><td>setScale</td><td>小数点以下の桁数などを指定する</td></tr><tr><td>compareTo</td><td>数値として比較する</td></tr></tbody></table></div>
<ul><li><p>端数処理の指定例</p><div class="code-block"><div class="code-language">java</div><pre><code>BigDecimal result = tax.setScale(
    0,
    RoundingMode.DOWN
);</code></pre></div>
</li><li><p>RoundingMode.DOWNは0方向への切り捨て</p></li><li><p>double型から直接BigDecimalを生成すると、浮動小数点数の誤差を引き継ぐ場合がある</p></li><li><p>金額や税率などは文字列を使用して生成することも検討する</p></li></ul>`,
      },
      {
        Title: "文字列の比較について",
        Html: `<ul><li><p>Javaのソースコードを読む際に特に注意するべき内容</p></li></ul>
<h4>==による比較</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>String a = new String(&quot;ABC&quot;);
String b = new String(&quot;ABC&quot;);

System.out.println(a == b); // false</code></pre></div>
<ul><li><p>参照型に対する==は、同じオブジェクトを参照しているかなどを比較する</p></li><li><p>文字列の内容を比較しているわけではない</p></li></ul>
<h4>equalsによる比較</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>System.out.println(a.equals(b)); // true</code></pre></div>
<ul><li><p>Stringクラスのequalsを使用すると文字列の内容を比較できる</p></li><li><p>nullの可能性がある場合</p><div class="code-block"><div class="code-language">java</div><pre><code>if (Objects.equals(a, b)) {

    System.out.println(&quot;一致&quot;);

}</code></pre></div>
</li><li><p>Objects.equalsを使用することでnullを含む比較も行える</p></li></ul>
<h4>BigDecimalの比較にも注意する</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>BigDecimal a = new BigDecimal(&quot;1.0&quot;);
BigDecimal b = new BigDecimal(&quot;1.00&quot;);

System.out.println(a.equals(b));     // false
System.out.println(a.compareTo(b));  // 0</code></pre></div>
<ul><li><p>equalsは数値だけでなくスケールなども考慮する</p></li><li><p>数値として等しいか判定したい場合はcompareToを使用することがある</p></li></ul>`,
      },
      {
        Title: "条件分岐",
        Html: `<h4>if文</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>if (score &gt;= 80) {

    System.out.println(&quot;A&quot;);

} else if (score &gt;= 60) {

    System.out.println(&quot;B&quot;);

} else {

    System.out.println(&quot;C&quot;);

}</code></pre></div>
<h4>switch文</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>switch (status) {

    case 1:
        System.out.println(&quot;有効&quot;);
        break;

    case 2:
        System.out.println(&quot;無効&quot;);
        break;

    default:
        System.out.println(&quot;不明&quot;);
        break;

}</code></pre></div>
<ul><li><p>従来のswitch文では、breakを記述しないと後続のcaseへ処理が進む場合がある</p></li><li><p>このような動作をフォールスルーと呼ぶ</p></li><li><p>新しいJavaではswitch式なども使用できる</p><div class="code-block"><div class="code-language">java</div><pre><code>String statusName = switch (status) {
    case 1 -&gt; &quot;有効&quot;;
    case 2 -&gt; &quot;無効&quot;;
    default -&gt; &quot;不明&quot;;
};</code></pre></div>
</li><li><p>使用可能な構文はJavaのバージョンによって異なる</p></li></ul>`,
      },
      {
        Title: "繰り返し処理",
        Html: `<h4>for文</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>for (int i = 0; i &lt; 10; i++) {

    System.out.println(i);

}</code></pre></div>
<h4>拡張for文</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>for (Customer customer : customers) {

    System.out.println(customer.getName());

}</code></pre></div>
<h4>while文</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>while (count &lt; 10) {

    count++;

}</code></pre></div>`,
      },
      {
        Title: "配列・コレクションについて",
        Html: `<h4>配列</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>int[] numbers = {10, 20, 30};

System.out.println(numbers[0]);</code></pre></div>
<ul><li><p>添字は0から始まる</p></li><li><p>要素数を変更することはできない</p></li><li><p>配列の長さを取得する</p><div class="code-block"><div class="code-language">java</div><pre><code>numbers.length</code></pre></div>
</li></ul>
<h4>List</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>List&lt;String&gt; names = new ArrayList&lt;&gt;();

names.add(&quot;Ejima&quot;);
names.add(&quot;Ejimaru&quot;);

System.out.println(names.get(0));</code></pre></div>
<ul><li><p>JavaのListはインターフェース</p></li><li><p>ArrayListなどが実装クラスとなる</p></li></ul>
<h4>Map</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>Map&lt;Integer, String&gt; departments =
    new HashMap&lt;&gt;();

departments.put(1, &quot;営業部&quot;);
departments.put(2, &quot;開発部&quot;);

System.out.println(departments.get(2));</code></pre></div>
<ul><li><p>同じキーにputを行うと値が上書きされる場合がある</p></li></ul>
<h4>主なコレクション</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">インターフェース・クラス</th><th scope="col">主な特徴</th></tr></thead><tbody><tr><td>List</td><td>順序を持つ要素の集合</td></tr><tr><td>ArrayList</td><td>可変長配列を使用したListの実装</td></tr><tr><td>LinkedList</td><td>連結リストを使用した実装</td></tr><tr><td>Map</td><td>キーと値を管理する</td></tr><tr><td>HashMap</td><td>ハッシュテーブルを使用したMapの実装</td></tr><tr><td>Set</td><td>重複しない要素を管理する</td></tr><tr><td>HashSet</td><td>ハッシュテーブルを利用したSetの実装</td></tr><tr><td>Queue</td><td>処理待ちの要素などを管理する</td></tr><tr><td>Deque</td><td>両端から要素を追加・削除できる</td></tr></tbody></table></div>
<ul><li><p>HashMapやHashSetでは、登録した順番でデータが取得できるとは限らない</p></li></ul>`,
      },
      {
        Title: "メソッドについて",
        Html: `<div class="code-block"><div class="code-language">java</div><pre><code>public int calculateTotal(
    int price,
    int quantity
) {

    return price * quantity;

}</code></pre></div>
<ul><li><p>Javaではメソッド名をcamelCaseで記述することが一般的</p></li><li><p>Javaの命名例</p><ul><li><p>calculateTotal</p></li><li><p>getCustomer</p></li></ul>
</li><li><p>言語による強制ではなく、一般的な命名規則</p></li></ul>
<h4>Javaの引数は値渡し</h4>
<ul><li><p>Javaでは引数は値渡しとなる</p></li><li><p>参照型の場合は、オブジェクトへの参照値がコピーされる</p></li><li><p>メソッド内でオブジェクトの内容を変更することはできる場合がある</p></li><li><p>ただし、引数そのものを別のオブジェクトに再代入しても、呼び出し元の変数が差し替わるわけではない</p></li></ul>`,
      },
      {
        Title: "クラスについて",
        Html: `<div class="code-block"><div class="code-language">java</div><pre><code>public class Customer {

    private int customerId;

    private String name;

    public Customer(
        int customerId,
        String name
    ) {
        this.customerId = customerId;
        this.name = name;
    }

    public int getCustomerId() {
        return customerId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

}</code></pre></div>
<ul><li><p>インスタンスを生成する</p><div class="code-block"><div class="code-language">java</div><pre><code>Customer customer =
    new Customer(1, &quot;Ejima&quot;);

System.out.println(customer.getName());</code></pre></div>
</li></ul>
<h4>GetterとSetterについて</h4>
<ul><li><p>Javaでは、フィールドの値を取得・変更するためのメソッドを定義することが多い</p></li><li><p>Getter</p><ul><li><p>getNameなど</p></li><li><p>値を取得する</p></li></ul>
</li><li><p>Setter</p><ul><li><p>setNameなど</p></li><li><p>値を設定する</p></li></ul>
</li></ul>
<h4>Lombokとは</h4>
<ul><li><p>Javaのコード生成などを補助するライブラリ</p></li><li><p>GetterやSetter、コンストラクタなどの記述を省略できる場合がある</p><div class="code-block"><div class="code-language">java</div><pre><code>@Getter
@Setter
public class Customer {

    private int customerId;

    private String name;

}</code></pre></div>
</li><li><p>上記ではGetterやSetterがソースコード内に直接記述されていない</p></li><li><p>Lombokによる生成処理などによって使用できるようになる</p></li><li><p>現行解析時にgetNameなどのメソッド定義が見つからない場合は、Lombokなどが使用されていないか確認すること</p></li></ul>`,
      },
      {
        Title: "継承・インターフェース",
        Html: `<h4>継承</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>public class Animal {

    public void speak() {

        System.out.println(&quot;...&quot;);

    }

}</code></pre></div>
<div class="code-block"><div class="code-language">java</div><pre><code>public class Dog extends Animal {

    @Override
    public void speak() {

        System.out.println(&quot;ワン&quot;);

    }

}</code></pre></div>
<ul><li><p>extendsを使用してクラスを継承する</p></li></ul>
<h4>インターフェース</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>public interface CustomerService {

    Customer getCustomer(int customerId);

}</code></pre></div>
<div class="code-block"><div class="code-language">java</div><pre><code>public class CustomerServiceImpl
    implements CustomerService {

    @Override
    public Customer getCustomer(int customerId) {

        return new Customer(
            customerId,
            &quot;Ejima&quot;
        );

    }

}</code></pre></div>
<ul><li><p>implementsを使用してインターフェースを実装する</p></li></ul>
<h4>アクセス修飾子</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">修飾子</th><th scope="col">主なアクセス範囲</th></tr></thead><tbody><tr><td>public</td><td>外部からアクセスできる</td></tr><tr><td>private</td><td>宣言したクラスなどの内部</td></tr><tr><td>protected</td><td>同一パッケージや派生クラスなど</td></tr><tr><td>指定なし</td><td>原則として同一パッケージ内</td></tr></tbody></table></div>
<ul><li><p>JavaのprotectedとC#のprotectedは完全に同じ意味ではない</p></li><li><p>Javaでは修飾子を指定しない場合、package-privateと呼ばれるアクセス範囲となることがある</p></li></ul>
<h4>finalとは</h4>
<ul><li><p>使用する対象によって意味が異なる</p></li><li><p>変数</p><ul><li><p>値の再代入を制限する</p></li></ul>
</li><li><p>メソッド</p><ul><li><p>オーバーライドを禁止する</p></li></ul>
</li><li><p>クラス</p><ul><li><p>継承を禁止する</p></li></ul>
<div class="code-block"><div class="code-language">java</div><pre><code>public static final int MAX_COUNT = 100;</code></pre></div>
</li><li><p>定数などの定義にも使用される</p></li><li><p>finalな参照型変数であっても、参照先のオブジェクトの内容まで変更不可能になるとは限らない</p></li></ul>`,
      },
      {
        Title: "アノテーションとは",
        Html: `<ul><li><p>Annotationと記述する</p></li><li><p>クラスやメソッド、フィールドなどに追加情報を付与するための仕組み</p></li><li><p>@から始まる記述として見かけることが多い</p><div class="code-block"><div class="code-language">java</div><pre><code>@Override
public String toString() {
    return &quot;Customer&quot;;
}</code></pre></div>
</li><li><p>@Override</p><ul><li><p>オーバーライドするメソッドであることを示す</p></li></ul>
</li><li><p>@Deprecated</p><ul><li><p>非推奨となっている機能などを示す</p></li></ul>
</li><li><p>Springなどのフレームワークでは、アノテーションを使用して様々な機能を設定する</p></li></ul>`,
      },
      {
        Title: "Stream APIとは",
        Html: `<ul><li><p>コレクションなどのデータに対して抽出・変換・集計などを行うための仕組み</p></li><li><p>C#のLINQのようなもの</p><div class="code-block"><div class="code-language">java</div><pre><code>List&lt;Customer&gt; activeCustomers =
    customers.stream()
        .filter(x -&gt; x.isActive())
        .sorted(
            Comparator.comparingInt(
                Customer::getCustomerId
            )
        )
        .collect(Collectors.toList());</code></pre></div>
</li><li><p>主なメソッド</p><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">JavaのStream API</th><th scope="col">C#のLINQでのイメージ</th></tr></thead><tbody><tr><td>filter</td><td>Where</td></tr><tr><td>map</td><td>Select</td></tr><tr><td>sorted</td><td>OrderBy</td></tr><tr><td>distinct</td><td>Distinct</td></tr><tr><td>anyMatch</td><td>Any</td></tr><tr><td>allMatch</td><td>All</td></tr><tr><td>count</td><td>Count</td></tr><tr><td>findFirst</td><td>FirstOrDefaultなど</td></tr><tr><td>collect</td><td>ToListなど</td></tr></tbody></table></div>
</li><li><p>Streamの中間操作は遅延評価される</p></li><li><p>終端操作が行われた際に、実際の処理が実行される</p></li><li><p>Streamは原則として一度使用したものを再利用できない</p></li></ul>
<h4>Optionalとは</h4>
<ul><li><p>値が存在する場合と存在しない場合を表現するためのクラス</p><div class="code-block"><div class="code-language">java</div><pre><code>Optional&lt;Customer&gt; result =
    customers.stream()
        .filter(x -&gt; x.getCustomerId() == 1)
        .findFirst();</code></pre></div>
<div class="code-block"><div class="code-language">java</div><pre><code>result.ifPresent(customer -&gt;
    System.out.println(customer.getName())
);</code></pre></div>
</li><li><p>値が存在しない可能性を明示的に扱うことができる</p></li><li><p>Optionalを使用すればnullに関する問題がすべて解決するわけではない</p></li></ul>`,
      },
      {
        Title: "例外処理について",
        Html: `<div class="code-block"><div class="code-language">java</div><pre><code>try {

    int number =
        Integer.parseInt(&quot;ABC&quot;);

} catch (NumberFormatException ex) {

    System.out.println(ex.getMessage());

} finally {

    System.out.println(&quot;終了&quot;);

}</code></pre></div>
<h4>チェック例外と非チェック例外</h4>
<ul><li><p>Javaでは例外の扱いについて、C#と異なる特徴が存在する</p></li><li><p>チェック例外（Checked Exception）</p><ul><li><p>コンパイラによってcatchやthrowsによる対応が要求される例外</p></li><li><p>IOExceptionなど</p></li></ul>
</li><li><p>非チェック例外（Unchecked Exception）</p><ul><li><p>コンパイラによってcatchやthrowsによる対応が必須とはされない例外</p></li><li><p>NullPointerException</p></li><li><p>IllegalArgumentException</p></li><li><p>ArithmeticException</p></li><li><p>など</p></li></ul>
</li></ul>
<h4>throwsとは</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>public String readFile() throws IOException {

    return Files.readString(
        Path.of(&quot;sample.txt&quot;)
    );

}</code></pre></div>
<ul><li><p>メソッドがIOExceptionを呼び出し元へ送出する可能性があることを宣言している</p></li><li><p>呼び出し元では例外を処理するか、さらにthrowsなどで宣言する必要がある</p></li></ul>
<h4>try-with-resources</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>try (
    BufferedReader reader =
        Files.newBufferedReader(
            Path.of(&quot;sample.txt&quot;)
        )
) {

    String line;

    while ((line = reader.readLine()) != null) {

        System.out.println(line);

    }

}</code></pre></div>
<ul><li><p>処理終了時に対象のリソースなどを自動的に解放する</p></li></ul>`,
      },
      {
        Title: "ファイル操作",
        Html: `<div class="code-block"><div class="code-language">java</div><pre><code>Path path = Path.of(&quot;sample.txt&quot;);

Files.writeString(path, &quot;Hello Java&quot;);

String content = Files.readString(path);</code></pre></div>
<ul><li><p>java.nio.file.Filesなどを使用してファイルを操作できる</p></li><li><p>上記のメソッドはJava 11以降で使用できる</p></li><li><p>古いJavaではFileReaderやFileWriter、BufferedReaderなどを使用している場合もある</p></li></ul>`,
      },
      {
        Title: "Javaの日付・時刻について",
        Html: `<ul><li><p>古いJavaではjava.util.DateやCalendarなどが使用されていた</p></li><li><p>Java 8以降ではjava.timeパッケージが利用できる</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">クラス</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>LocalDate</td><td>日付のみ</td></tr><tr><td>LocalTime</td><td>時刻のみ</td></tr><tr><td>LocalDateTime</td><td>タイムゾーンを持たない日付・時刻</td></tr><tr><td>ZonedDateTime</td><td>タイムゾーンを含む日付・時刻</td></tr><tr><td>OffsetDateTime</td><td>UTCからのオフセットを含む日付・時刻</td></tr><tr><td>Instant</td><td>時系列上の特定の瞬間</td></tr><tr><td>DateTimeFormatter</td><td>日付・時刻の書式設定</td></tr></tbody></table></div>
<ul><li><p>現在の日付を取得する</p><div class="code-block"><div class="code-language">java</div><pre><code>LocalDate today = LocalDate.now();</code></pre></div>
</li><li><p>文字列から日付に変換する</p><div class="code-block"><div class="code-language">java</div><pre><code>LocalDate date =
    LocalDate.parse(&quot;2026-12-01&quot;);</code></pre></div>
</li><li><p>DateTimeFormatterなどを使用して日付の形式を指定できる</p></li><li><p>古いSimpleDateFormatはスレッドセーフではないため、複数スレッドから共有して使用する場合などに注意する</p></li></ul>`,
      },
      {
        Title: "JDBCとは",
        Html: `<ul><li><p>Javaからデータベースへ接続・操作するための標準API</p></li><li><p>Java Database Connectivityと呼ばれる</p></li></ul>
<h4>主なJDBCの型</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">型</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>Connection</td><td>DB接続を管理する</td></tr><tr><td>Statement</td><td>SQL文を実行する</td></tr><tr><td>PreparedStatement</td><td>パラメータ付きSQL文などを実行する</td></tr><tr><td>ResultSet</td><td>SQL文の取得結果などを保持する</td></tr><tr><td>CallableStatement</td><td>ストアドプロシージャなどを呼び出す</td></tr></tbody></table></div>
<h4>DBへの接続例</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>String sql = &quot;&quot;&quot;
    SELECT
        CustomerName
    FROM
        Customers
    WHERE
        CustomerId = ?
    &quot;&quot;&quot;;

try (
    Connection connection =
        DriverManager.getConnection(
            url,
            user,
            password
        );

    PreparedStatement statement =
        connection.prepareStatement(sql)
) {

    statement.setInt(1, 1001);

    try (ResultSet result =
        statement.executeQuery()) {

        while (result.next()) {

            System.out.println(
                result.getString(&quot;CustomerName&quot;)
            );

        }

    }

}</code></pre></div>
<ul><li><p>PreparedStatementを使用することでSQLパラメータを設定できる</p></li><li><p>JDBCではパラメータの位置は通常1から始まる</p></li><li><p>上記のテキストブロックによるSQLの記述はJava 15以降を想定している</p></li><li><p>実行には対象DBに対応したJDBCドライバなどが必要となる</p></li></ul>
<h4>トランザクションについて</h4>
<div class="code-block"><div class="code-language">java</div><pre><code>connection.setAutoCommit(false);

try {

    // データ更新処理

    connection.commit();

} catch (SQLException ex) {

    connection.rollback();

    throw ex;

}</code></pre></div>
<ul><li><p>JDBCでは通常、自動コミットが有効となっている</p></li><li><p>複数の処理を1つのトランザクションとして扱う際には、設定やフレームワークによる管理方法を確認すること</p></li></ul>`,
      },
      {
        Title: "JavaにおけるDB関連の技術",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">技術</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>JDBC</td><td>DBへ接続するための標準API</td></tr><tr><td>JPA・Jakarta Persistence</td><td>ORMなどに関する仕様</td></tr><tr><td>Hibernate</td><td>ORMの実装など</td></tr><tr><td>MyBatis</td><td>SQLマッピングフレームワーク</td></tr><tr><td>Spring Data JPA</td><td>JPAなどを利用したデータアクセスの補助</td></tr></tbody></table></div>
<ul><li><p>JPAは特定のORM製品の名称ではなく仕様</p></li><li><p>Hibernateなどがその仕様の実装を提供する</p></li><li><p>古いJavaの業務システムではMyBatisや、その前身であるiBATISなどを使用している場合もある</p></li><li><p>SQL文がJavaのソースコードではなくXMLファイルに記述されていることもある</p></li></ul>`,
      },
      {
        Title: "Javaのパッケージについて",
        Html: `<div class="code-block"><div class="code-language">java</div><pre><code>package com.example.customer;</code></pre></div>
<ul><li><p>クラスなどの名前を分類・管理するための仕組み</p></li><li><p>別のパッケージ内の型などを参照する</p><div class="code-block"><div class="code-language">java</div><pre><code>import java.util.List;
import java.util.ArrayList;</code></pre></div>
</li><li><p>com.exampleなど、ドメイン名を逆順にした形式が使用されることが多い</p></li><li><p>これは一般的な命名規則であり、必ず実在するドメインを用意する必要があるわけではない</p></li></ul>`,
      },
      {
        Title: "JAR・WAR・EARとは",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ファイル形式</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>.class</td><td>Javaのバイトコードなどを保持する</td></tr><tr><td>.jar</td><td>クラスファイルやリソースなどをまとめたアーカイブ</td></tr><tr><td>.war</td><td>Webアプリケーション用のアーカイブ</td></tr><tr><td>.ear</td><td>エンタープライズアプリケーション用のアーカイブ</td></tr></tbody></table></div>
<ul><li><p>JARはJava Archiveの略称</p></li><li><p>実行可能なJARであれば、以下のように起動できる</p><div class="code-block"><div class="code-language">bash</div><pre><code>java -jar sample.jar</code></pre></div>
</li><li><p>WARはTomcatなどの対応するサーバー環境へ配置して使用されることがある</p></li><li><p>Spring Bootなどでは、Webサーバーを組み込んだ実行可能JARとして配布する構成も多い</p></li></ul>`,
      },
      {
        Title: "Mavenとは",
        Html: `<ul><li><p>Javaなどのプロジェクトにおける依存関係の管理やビルドなどを行うためのツール</p></li><li><p>pom.xmlというファイルによってプロジェクトの設定などを管理する</p></li><li><p>主な用途</p><ul><li><p>外部ライブラリの取得</p></li><li><p>コンパイル</p></li><li><p>テスト</p></li><li><p>JARやWARの生成</p></li><li><p>ビルド処理の管理</p></li></ul>
</li><li><p>pom.xmlに記述される主な情報</p><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">項目</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>groupId</td><td>プロジェクトやライブラリの所属など</td></tr><tr><td>artifactId</td><td>プロジェクトやライブラリの名称</td></tr><tr><td>version</td><td>バージョン</td></tr><tr><td>dependencies</td><td>使用するライブラリなど</td></tr><tr><td>build</td><td>ビルドに関する設定</td></tr></tbody></table></div>
</li><li><p>主なコマンド</p><div class="code-block"><div class="code-language">bash</div><pre><code>mvn clean
mvn compile
mvn test
mvn package
mvn install</code></pre></div>
</li><li><p>mvn installは、ビルドした成果物をローカルMavenリポジトリへ登録する処理などを行う</p></li><li><p>npm installとまったく同じ意味ではない</p></li></ul>`,
      },
      {
        Title: "Gradleとは",
        Html: `<ul><li><p>Mavenと同様に依存関係の管理やビルドなどに使用されるツール</p></li><li><p>GroovyやKotlinによるDSLなどを使用してビルド設定を記述する</p></li><li><p>主な設定ファイル</p><ul><li><p>build.gradle</p></li><li><p>build.gradle.kts</p></li><li><p>settings.gradle</p></li><li><p>settings.gradle.kts</p></li></ul>
</li><li><p>Gradle Wrapperを使用したビルド例</p><div class="code-block"><div class="code-language">bash</div><pre><code>./gradlew build</code></pre></div>
</li><li><p>Windowsの場合</p><div class="code-block"><div class="code-language">bat</div><pre><code>gradlew.bat build</code></pre></div>
</li><li><p>Wrapperを使用することで、プロジェクトに指定されたGradleのバージョンを利用しやすくなる</p></li><li><p>MavenにもMaven Wrapperが存在する</p></li></ul>`,
      },
      {
        Title: "SpringとSpring Bootについて",
        Html: `<h4>Spring Frameworkとは</h4>
<ul><li><p>Javaを使用した業務システムなどの開発用フレームワーク</p></li><li><p>依存性注入やトランザクション管理などの機能を提供する</p></li></ul>
<h4>Spring Bootとは</h4>
<ul><li><p>Springを使用したアプリケーションを構築しやすくするための仕組み</p></li><li><p>自動設定や組み込みWebサーバーなどを利用できる</p></li><li><p>Spring BootのWeb APIの例</p><div class="code-block"><div class="code-language">java</div><pre><code>@RestController
@RequestMapping(&quot;/api/customers&quot;)
public class CustomerController {

    @GetMapping
    public String getCustomers() {

        return &quot;Customer List&quot;;

    }

}</code></pre></div>
</li><li><p>/api/customersに対するGETリクエストを処理する</p></li></ul>
<h4>Springでよく見かけるアノテーション</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">アノテーション</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>@SpringBootApplication</td><td>Spring Bootの主要な設定をまとめて指定する</td></tr><tr><td>@Controller</td><td>Controllerとして登録する</td></tr><tr><td>@RestController</td><td>REST API向けのControllerとして扱う</td></tr><tr><td>@RequestMapping</td><td>リクエストの対応関係などを定義する</td></tr><tr><td>@GetMapping</td><td>GETリクエストの処理を定義する</td></tr><tr><td>@PostMapping</td><td>POSTリクエストの処理を定義する</td></tr><tr><td>@Service</td><td>Serviceとして登録する</td></tr><tr><td>@Repository</td><td>データアクセス層のコンポーネントなどを登録する</td></tr><tr><td>@Component</td><td>Springの管理対象となるコンポーネントを定義する</td></tr><tr><td>@Autowired</td><td>依存関係の注入などを指定する</td></tr><tr><td>@Transactional</td><td>トランザクション管理などを指定する</td></tr><tr><td>@Configuration</td><td>設定用クラスを定義する</td></tr><tr><td>@Bean</td><td>Springによる管理対象オブジェクトを定義する</td></tr></tbody></table></div>
<ul><li><p>@Transactionalを付ければ、どのような呼び出し方でも必ずトランザクションが有効になるわけではない</p></li><li><p>プロキシによる処理や呼び出し方法、例外の種類などに注意する</p></li></ul>`,
      },
      {
        Title: "Servlet・JSP・Tomcatについて",
        Html: `<ul><li><p>古いJavaのWebシステムを解析する際に見かけることがある</p></li></ul>
<h4>Servlet</h4>
<ul><li><p>Javaを使用してHTTPリクエストやレスポンスなどを処理するための技術</p></li><li><p>代表的な処理</p><ul><li><p>doGet</p></li><li><p>doPost</p></li><li><p>init</p></li><li><p>destroy</p></li></ul>
</li></ul>
<h4>JSP</h4>
<ul><li><p>JavaServer Pagesの略称として知られる</p></li><li><p>現在の仕様名称はJakarta Pages</p></li><li><p>HTMLなどを動的に生成するための技術</p></li><li><p>.jspファイルとして記述される</p></li><li><p>古いシステムではJSP内にJavaコードが直接記述されている場合もある</p></li></ul>
<h4>Tomcat</h4>
<ul><li><p>Apache Tomcatと呼ばれる</p></li><li><p>ServletやJSPなどを実行するためのサーバーソフトウェア</p></li><li><p>Servletコンテナと呼ばれる</p></li><li><p>TomcatとApache HTTP Serverは別のソフトウェア</p></li></ul>
<h4>javaxとjakartaについて</h4>
<ul><li><p>古いJavaのソースコードでは以下のような記述を見かけることがある</p><div class="code-block"><div class="code-language">java</div><pre><code>import javax.servlet.http.HttpServlet;</code></pre></div>
</li><li><p>新しいJakarta EE系の環境では以下のような記述が使用される場合がある</p><div class="code-block"><div class="code-language">java</div><pre><code>import jakarta.servlet.http.HttpServlet;</code></pre></div>
</li><li><p>Java EEからJakarta EEへの移行に伴う名前空間の変更などが関係している</p></li><li><p>すべてのjavaxパッケージがjakartaに変更されたわけではない</p></li><li><p>ライブラリやアプリケーションサーバーの対応バージョンを確認すること</p></li></ul>`,
      },
      {
        Title: "Javaの一般的なプロジェクト構成",
        Html: `<div class="code-block"><div class="code-language">text</div><pre><code>sample-project/
    pom.xml
    src/
        main/
            java/
                com/example/
                    Application.java
                    controller/
                    service/
                    repository/
            resources/
                application.properties
        test/
            java/
    target/</code></pre></div>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ディレクトリ・ファイル</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>src/main/java</td><td>Javaのソースコード</td></tr><tr><td>src/main/resources</td><td>設定ファイルやSQLなど</td></tr><tr><td>src/test/java</td><td>テストコード</td></tr><tr><td>pom.xml</td><td>Mavenの設定ファイル</td></tr><tr><td>build.gradle</td><td>Gradleの設定ファイル</td></tr><tr><td>target</td><td>Mavenのビルド成果物など</td></tr><tr><td>build</td><td>Gradleのビルド成果物など</td></tr><tr><td>application.properties</td><td>Spring Bootなどの設定</td></tr><tr><td>application.yml</td><td>YAML形式の設定</td></tr><tr><td>web.xml</td><td>従来のJava Webアプリケーションなどの設定</td></tr></tbody></table></div>
<ul><li><p>プロジェクトによって構成は異なる</p></li></ul>`,
      },
      {
        Title: "JAVA_HOMEとは",
        Html: `<ul><li><p>Javaのインストール先などを指定するために使用される環境変数</p><div class="code-block"><div class="code-language">bash</div><pre><code>export JAVA_HOME=/path/to/jdk

export PATH=&quot;$JAVA_HOME/bin:$PATH&quot;</code></pre></div>
</li><li><p>MavenやGradleなどが使用するJavaの実行環境に関係する場合がある</p></li><li><p>使用中のJavaのバージョンを確認する</p><div class="code-block"><div class="code-language">bash</div><pre><code>java -version
javac -version</code></pre></div>
</li><li><p>複数のJavaがインストールされている場合、JAVA_HOMEとPATHが異なるJDKを参照している可能性もある</p></li></ul>`,
      },
      {
        Title: "Javaを実際に動かしてみる",
        Html: `<ul><li><p>Ubuntuなどでは、学習用にJDKを導入できる</p><div class="code-block"><div class="code-language">bash</div><pre><code>sudo apt update
sudo apt install default-jdk</code></pre></div>
</li><li><p>バージョンを確認する</p><div class="code-block"><div class="code-language">bash</div><pre><code>java -version
javac -version</code></pre></div>
</li><li><p>default-jdkによってインストールされるJDKのバージョンはOSによって異なる</p></li><li><p>業務プロジェクトでは指定されたバージョンのJDKを使用すること</p></li></ul>`,
      },
      {
        Title: "Javaのソースコードを解析する際のポイント",
        Html: `<ul><li><p>1. 使用しているJavaのバージョンを確認する</p></li><li><p>2. pom.xmlやbuild.gradleを確認する</p></li><li><p>3. 使用しているフレームワークを確認する</p></li><li><p>4. ServletやControllerなど、処理の開始地点を特定する</p></li><li><p>5. ServiceやRepositoryなどを追っていく</p></li><li><p>6. SQL文やMyBatisのXMLファイルなどを確認する</p></li><li><p>7. application.propertiesやweb.xmlなどを確認する</p></li><li><p>8. equalsと==による比較の違いに注意する</p></li><li><p>9. 金額計算のBigDecimalや丸め処理を確認する</p></li><li><p>10. 例外処理やトランザクションの範囲を確認する</p></li><li><p>11. アノテーションによって追加される処理を確認する</p></li><li><p>12. 使用しているAPサーバーなどを確認する</p></li><li><p>古いJavaのシステムではXMLによる設定が多い場合もある</p></li><li><p>ソースコードだけでは処理の関連性が分からない場合は、設定ファイルやフレームワークの機能についても調査すること</p></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul><li><p>Javaは業務システムなどで広く使用されてきたプログラミング言語</p></li><li><p>JVMを使用してプログラムを実行する</p></li><li><p>JDKはJavaの開発環境</p></li><li><p>C#とは基本文法が似ている</p></li><li><p>文字列比較やプリミティブ型、例外処理などに違いが存在する</p></li><li><p>MavenやGradleを使用して依存関係の管理やビルドなどを行う</p></li><li><p>Web開発ではSpring BootやServlet、JSPなどを見かけることがある</p></li><li><p>現行解析ではJavaのソースコード以外に、XMLや設定ファイルなども確認することが重要</p></li><li><p>新規で書く機会はあまりないと思う</p></li></ul>`,
      },
      {
        Title: "参考サイト",
        Html: `<ul><li><p><a href="https://qiita.com/tags/java" target="_blank" rel="noopener noreferrer">https://qiita.com/tags/java</a></p></li><li><p><a href="https://qiita.com/automation2025/items/bac9c319b8c98d91d9ea" target="_blank" rel="noopener noreferrer">https://qiita.com/automation2025/items/bac9c319b8c98d91d9ea</a></p></li><li><p><a href="https://qiita.com/kitune_programer/items/b9d0d19dcfb9d201008c" target="_blank" rel="noopener noreferrer">https://qiita.com/kitune_programer/items/b9d0d19dcfb9d201008c</a></p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-perl-basics",
    Title: "Perlの基本について",
    CategoryId: "language",
    IntroHtml: `<ul><li><p>2ちゃんねるはPerlで作られていたらしい</p></li><li><p>今後書く機会はマジでないと思う</p></li></ul>`,
    Sections: [
      {
        Title: "Perlとは",
        Html: `<ul><li><p>Perlとは</p><ul><li><p>1987年に最初のバージョンが公開された</p></li><li><p>文字列の加工やテキスト処理などを得意とする</p></li><li><p>正規表現を使用した処理を比較的簡潔に記述できる</p></li><li><p>動的型付け言語であり、変数の型などを柔軟に扱うことができる</p></li><li><p>LinuxやWindows、macOSなどで動作する</p></li></ul>
</li><li><p>主な用途</p><ul><li><p>テキストファイルの加工</p></li><li><p>ログファイルの解析</p></li><li><p>データ変換処理</p></li><li><p>バッチ処理</p></li><li><p>サーバーの運用管理</p></li><li><p>Webアプリケーション</p></li><li><p>CGIを使用した掲示板や問い合わせフォーム</p></li><li><p>システム管理用のスクリプト</p></li></ul>
</li></ul>`,
      },
      {
        Title: "Perlの特徴",
        Html: `<ul><li><p>文字列処理を簡潔に記述できる</p></li><li><p>正規表現が言語の機能として組み込まれている</p></li><li><p>ファイル操作やOS関連の処理などを行いやすい</p></li><li><p>UNIX系OSとの相性が良い</p></li><li><p>同じ処理を様々な方法で記述できる</p></li><li><p>Perlには以下のような思想が存在する</p><p>There's more than one way to do it.</p>
</li><li><p>TMTOWTDIと略されることもある</p></li><li><p>要は、同じ目的を達成するための方法は1つではないという考え方</p></li><li><p>柔軟な記述ができる反面、開発者によってコードの書き方が大きく異なる場合がある</p></li><li><p>極端に短く記述されたコードなどは、現行解析時に理解しづらい場合もある</p></li></ul>`,
      },
      {
        Title: "PerlとRakuについて",
        Html: `<ul><li><p>Perl 6という名称の言語が開発されていた</p></li><li><p>Perl 6は後にRakuという名称へ変更された</p></li><li><p>RakuとPerl 5は異なる言語として開発されている</p></li><li><p>単純にPerl 5のコードをRakuで実行できるわけではない</p></li><li><p>今回の資料では一般的なPerl 5を対象とする</p></li></ul>`,
      },
      {
        Title: "Perlの実行方法",
        Html: `<h4>Ejima The World</h4>
<ul><li><p>sample.plというファイルを作成する</p><div class="code-block"><div class="code-language">perl</div><pre><code>use strict;
use warnings;

print &quot;Ejima The World!\\n&quot;;</code></pre></div>
</li><li><p>ターミナル上で以下のコマンドを実行する</p><div class="code-block"><div class="code-language">bash</div><pre><code>perl sample.pl</code></pre></div>
</li><li><p>Perlは一般的にソースコードをPerlの実行環境へ渡して実行する</p></li><li><p>C#やJavaのように、開発者が事前に実行ファイルなどを生成する操作は通常必要ない</p></li><li><p>ただし、Perlの内部では実行前にソースコードの解析・コンパイルなどが行われている</p></li></ul>
<h4>シバンとは（VIVANT）</h4>
<ul><li><p>Shebangと記述する</p></li><li><p>Linuxなどのスクリプトファイルの先頭に記述される#!から始まる行</p><div class="code-block"><div class="code-language">perl</div><pre><code>#!/usr/bin/env perl

use strict;
use warnings;

print &quot;Hello Ejima!\\n&quot;;</code></pre></div>
</li><li><p>どのプログラムを使用してスクリプトを実行するのか指定している</p></li><li><p>実行権限を付与する</p><div class="code-block"><div class="code-language">bash</div><pre><code>chmod +x sample.pl</code></pre></div>
</li><li><p>スクリプトを実行する</p><div class="code-block"><div class="code-language">bash</div><pre><code>./sample.pl</code></pre></div>
</li><li><p>古いCGIでは以下のような記述を見かけることもある</p><div class="code-block"><div class="code-language">perl</div><pre><code>#!/usr/local/bin/perl</code></pre></div>
</li><li><p>Perlのインストール先を固定して指定している</p></li><li><p>サーバーを移行する際は、指定されたパスにPerlが存在するか確認すること</p></li></ul>`,
      },
      {
        Title: "use strictとuse warningsについて",
        Html: `<div class="code-block"><div class="code-language">perl</div><pre><code>use strict;
use warnings;</code></pre></div>
<ul><li><p>Perlのプログラムを記述する際には、基本的に指定しておくことが望ましい</p></li></ul>
<h4>use strict</h4>
<ul><li><p>曖昧な記述などに対して制約を設ける</p></li><li><p>未宣言の変数などを使用してしまう問題を検出しやすくなる</p></li></ul>
<h4>use warnings</h4>
<ul><li><p>問題が発生する可能性のある記述などについて警告を表示する</p></li><li><p>未初期化の値の使用などを検出できる場合がある</p></li><li><p>古いPerlのソースコードでは、これらが指定されていない場合もある</p></li><li><p>変数がどこで定義されているのか分かりづらい場合などがあるため注意する</p></li></ul>`,
      },
      {
        Title: "Perlの変数について",
        Html: `<ul><li><p>Perlでは変数名の先頭に特殊な記号を付けて記述する</p></li><li><p>このような記号をシジル（Sigil）と呼ぶことがある</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">記号</th><th scope="col">主な種類</th></tr></thead><tbody><tr><td>$</td><td>スカラー</td></tr><tr><td>@</td><td>配列</td></tr><tr><td>%</td><td>ハッシュ</td></tr><tr><td>&amp;</td><td>サブルーチンなど</td></tr><tr><td>*</td><td>型グロブなど</td></tr></tbody></table></div>
<ul><li><p>最初は$・@・%の3種類を理解しておけば良い</p></li></ul>
<h4>スカラー変数</h4>
<ul><li><p>1つの値を保持する変数</p><div class="code-block"><div class="code-language">perl</div><pre><code>my $name = &quot;Ejima&quot;;

my $age = 25;

my $price = 1000.50;</code></pre></div>
</li><li><p>C#などとは異なり、intやstringといった型を明示的に指定していない</p></li><li><p>使用される演算子や処理内容によって数値や文字列として扱われる場合がある</p></li></ul>
<h4>my・our・localの違い</h4>
<ul><li><p>my</p><ul><li><p>レキシカルスコープを持つ変数を定義する</p></li></ul>
</li><li><p>our</p><ul><li><p>パッケージ変数を指定したスコープ内から参照できるようにする</p></li></ul>
</li><li><p>local</p><ul><li><p>パッケージ変数などの値を動的なスコープ内で一時的に変更する</p></li></ul>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $name = &quot;Ejima&quot;;</code></pre></div>
</li><li><p>通常のローカル変数を定義する場合はmyを使用することが多い</p></li><li><p>localという名前だが、C#における一般的なローカル変数の宣言と同じではない</p></li></ul>`,
      },
      {
        Title: "配列について",
        Html: `<div class="code-block"><div class="code-language">perl</div><pre><code>my @names = (
    &quot;Ejima&quot;,
    &quot;Ejimaru&quot;,
    &quot;Ejiko&quot;
);</code></pre></div>
<ul><li><p>@から始まる変数は配列</p></li><li><p>配列の要素を取得する</p><div class="code-block"><div class="code-language">perl</div><pre><code>print $names[0];</code></pre></div>
</li><li><p>配列そのものを表す際には@</p></li><li><p>配列内の1つの要素を取得する際には$</p></li><li><p>要素単体はスカラーとして扱われるため</p></li><li><p>配列の添字は0から始まる</p></li></ul>
<h4>配列の追加・削除</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my @numbers = (1, 2, 3);

push @numbers, 4;

my $last = pop @numbers;</code></pre></div>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">関数</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>push</td><td>配列の末尾へ要素を追加する</td></tr><tr><td>pop</td><td>配列の末尾から要素を取り出す</td></tr><tr><td>unshift</td><td>配列の先頭へ要素を追加する</td></tr><tr><td>shift</td><td>配列の先頭から要素を取り出す</td></tr><tr><td>splice</td><td>配列の一部を取り出す・置き換える</td></tr></tbody></table></div>
<h4>配列の件数を取得する</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my @numbers = (10, 20, 30);

my $count = scalar @numbers;

print $count; # 3</code></pre></div>
<ul><li><p>最後の添字を取得する</p><div class="code-block"><div class="code-language">perl</div><pre><code>print $#numbers; # 2</code></pre></div>
</li><li><p>配列の件数と最後の添字は異なる</p></li></ul>`,
      },
      {
        Title: "ハッシュについて",
        Html: `<ul><li><p>キーと値の組み合わせでデータを管理する仕組み</p></li><li><p>C#のDictionaryやJavaのMapなどに近いもの</p><div class="code-block"><div class="code-language">perl</div><pre><code>my %departments = (
    1 =&gt; &quot;営業部&quot;,
    2 =&gt; &quot;開発部&quot;,
    3 =&gt; &quot;総務部&quot;
);</code></pre></div>
</li><li><p>値を取得する</p><div class="code-block"><div class="code-language">perl</div><pre><code>print $departments{2};</code></pre></div>
</li><li><p>新しい値を登録する</p><div class="code-block"><div class="code-language">perl</div><pre><code>$departments{4} = &quot;人事部&quot;;</code></pre></div>
</li><li><p>キーが存在するか判定する</p><div class="code-block"><div class="code-language">perl</div><pre><code>if (exists $departments{2}) {
    print &quot;存在します\\n&quot;;
}</code></pre></div>
</li><li><p>キーを削除する</p><div class="code-block"><div class="code-language">perl</div><pre><code>delete $departments{2};</code></pre></div>
</li></ul>
<h4>ハッシュの繰り返し処理</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>foreach my $key (keys %departments) {

    print &quot;$key : $departments{$key}\\n&quot;;

}</code></pre></div>
<ul><li><p>ハッシュのキーが登録した順番で取得されるとは限らない</p></li><li><p>順番が必要な場合はsortなどを使用する</p><div class="code-block"><div class="code-language">perl</div><pre><code>foreach my $key (
    sort { $a &lt;=&gt; $b } keys %departments
) {

    print &quot;$key : $departments{$key}\\n&quot;;

}</code></pre></div>
</li></ul>`,
      },
      {
        Title: "リファレンスについて",
        Html: `<ul><li><p>配列やハッシュなどを参照するための仕組み</p></li><li><p>複雑なデータ構造を作成する際などに使用される</p></li></ul>
<h4>配列リファレンス</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $numbers = [10, 20, 30];

print $numbers-&gt;[0];</code></pre></div>
<ul><li><p>[]を使用して無名配列のリファレンスを作成している</p></li></ul>
<h4>ハッシュリファレンス</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $customer = {
    id   =&gt; 1001,
    name =&gt; &quot;Ejima&quot;
};

print $customer-&gt;{name};</code></pre></div>
<ul><li><p>{}を使用して無名ハッシュのリファレンスを作成している</p></li><li><p>-&gt;を使用して参照先の要素などにアクセスする</p></li></ul>
<h4>複数のデータ構造を組み合わせる</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $customers = [
    {
        id   =&gt; 1,
        name =&gt; &quot;Ejima&quot;
    },
    {
        id   =&gt; 2,
        name =&gt; &quot;Ejimaru&quot;
    }
];

print $customers-&gt;[0]-&gt;{name};</code></pre></div>
<ul><li><p>ハッシュリファレンスを要素として持つ配列リファレンスを定義している</p></li><li><p>JSONなどのデータ構造に近い感覚で読むことができる</p></li></ul>`,
      },
      {
        Title: "スカラーコンテキストとリストコンテキスト",
        Html: `<ul><li><p>Perlのソースコードを読む際に重要となる概念</p></li><li><p>Perlでは同じ変数や関数であっても、使用される文脈によって戻り値などが異なる場合がある</p><div class="code-block"><div class="code-language">perl</div><pre><code>my @numbers = (10, 20, 30);

my $count = @numbers;

my @copied = @numbers;</code></pre></div>
</li><li><p>$count</p><ul><li><p>スカラーコンテキスト</p></li><li><p>配列の要素数である3が設定される</p></li></ul>
</li><li><p>@copied</p><ul><li><p>リストコンテキスト</p></li><li><p>配列の要素が代入される</p></li></ul>
</li><li><p>C#やJavaなどではあまり見かけない考え方</p></li><li><p>Perlの短いコードを解析する際に注意すること</p></li></ul>`,
      },
      {
        Title: "文字列について",
        Html: `<h4>ダブルクォーテーション</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $name = &quot;Ejima&quot;;

print &quot;Hello $name\\n&quot;;</code></pre></div>
<ul><li><p>文字列内の変数が展開される</p></li></ul>
<h4>シングルクォーテーション</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $name = &quot;Ejima&quot;;

print 'Hello $name';</code></pre></div>
<ul><li><p>基本的に変数の展開は行われない</p></li><li><p>$nameという文字列がそのまま出力される</p></li><li><p>ダブルクォーテーションとシングルクォーテーションでは、エスケープシーケンスの扱いなども異なる</p></li></ul>
<h4>文字列の結合</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $message = &quot;氏名：&quot; . $name;</code></pre></div>
<ul><li><p>Perlではピリオド（.）を使用して文字列を結合する</p></li><li><p>PHPの文字列結合と似ている</p></li></ul>
<h4>文字列の繰り返し</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $line = &quot;-&quot; x 30;

print &quot;$line\\n&quot;;</code></pre></div>
<ul><li><p>x演算子を使用することで文字列などを繰り返すことができる</p></li><li><p>上記ではハイフンが30個生成される</p></li></ul>`,
      },
      {
        Title: "Perlの比較演算子について",
        Html: `<ul><li><p>Perlでは数値を比較する演算子と、文字列を比較する演算子が異なる</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">数値比較</th><th scope="col">文字列比較</th><th scope="col">意味</th></tr></thead><tbody><tr><td>==</td><td>eq</td><td>等しい</td></tr><tr><td>!=</td><td>ne</td><td>等しくない</td></tr><tr><td>&gt;</td><td>gt</td><td>より大きい</td></tr><tr><td>&lt;</td><td>lt</td><td>より小さい</td></tr><tr><td>&gt;=</td><td>ge</td><td>以上</td></tr><tr><td>&lt;=</td><td>le</td><td>以下</td></tr><tr><td>&lt;=&gt;</td><td>cmp</td><td>大小関係を比較する</td></tr></tbody></table></div>
<h4>数値として比較する</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>if ($age == 25) {

    print &quot;一致\\n&quot;;

}</code></pre></div>
<h4>文字列として比較する</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>if ($name eq &quot;Ejima&quot;) {

    print &quot;一致\\n&quot;;

}</code></pre></div>
<ul><li><p>文字列の比較に==を使用すると、数値へ変換して比較される場合がある</p></li><li><p>意図しない結果になる可能性があるため注意すること</p></li><li><p>例えば以下のような比較</p><div class="code-block"><div class="code-language">perl</div><pre><code>&quot;001&quot; == &quot;1&quot;</code></pre></div>
</li><li><p>数値として比較しているため等しいと判定される</p><div class="code-block"><div class="code-language">perl</div><pre><code>&quot;001&quot; eq &quot;1&quot;</code></pre></div>
</li><li><p>文字列として比較しているため等しくないと判定される</p></li><li><p>先頭に0を持つコードなどを使用する業務システムでは特に注意すること</p></li></ul>`,
      },
      {
        Title: "undefと真偽値について",
        Html: `<ul><li><p>undef</p><ul><li><p>値が定義されていない状態を表す</p></li></ul>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $name;

if (!defined $name) {

    print &quot;未設定\\n&quot;;

}</code></pre></div>
</li><li><p>definedを使用することで値が定義されているか確認できる</p></li><li><p>Perlでは以下のような値が偽として扱われる</p><ul><li><p>undef</p></li><li><p>数値の0</p></li><li><p>空文字</p></li><li><p>文字列の&quot;0&quot;</p></li></ul>
</li><li><p>例えば以下のような処理</p><div class="code-block"><div class="code-language">perl</div><pre><code>if (!$value) {

    print &quot;値が存在しない可能性があります\\n&quot;;

}</code></pre></div>
</li><li><p>$valueが0であっても条件が成立する</p></li><li><p>未設定と0を区別したい場合はdefinedなどを使用する</p></li></ul>
<h4>//演算子について</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $name = $customer_name // &quot;未設定&quot;;</code></pre></div>
<ul><li><p>左側の値がundefの場合に右側の値を使用する</p></li><li><p>C#の??に近い仕組み</p></li><li><p>||との違い</p><div class="code-block"><div class="code-language">perl</div><pre><code>my $count = 0;

my $a = $count || 100;
my $b = $count // 100;</code></pre></div>
</li><li><p>$aは100</p></li><li><p>$bは0</p></li><li><p>||では真偽値として評価する</p></li><li><p>//では定義済みであるかを評価する</p></li></ul>`,
      },
      {
        Title: "条件分岐",
        Html: `<h4>if文</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>if ($score &gt;= 80) {

    print &quot;A\\n&quot;;

} elsif ($score &gt;= 60) {

    print &quot;B\\n&quot;;

} else {

    print &quot;C\\n&quot;;

}</code></pre></div>
<ul><li><p>else ifではなくelsifと記述する</p></li></ul>
<h4>unless文</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>unless ($is_active) {

    print &quot;無効\\n&quot;;

}</code></pre></div>
<ul><li><p>条件が偽である場合に処理を実行する</p></li></ul>
<h4>後置if</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>print &quot;有効\\n&quot; if $is_active;</code></pre></div>
<ul><li><p>処理の後ろに条件式を記述することができる</p></li><li><p>後置unlessも使用できる</p><div class="code-block"><div class="code-language">perl</div><pre><code>print &quot;無効\\n&quot; unless $is_active;</code></pre></div>
</li><li><p>古いPerlのコードではこのような簡潔な書き方を見かける場合がある</p></li></ul>`,
      },
      {
        Title: "繰り返し処理",
        Html: `<h4>for文</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>for (my $i = 0; $i &lt; 10; $i++) {

    print &quot;$i\\n&quot;;

}</code></pre></div>
<h4>foreach文</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my @names = (&quot;Ejima&quot;, &quot;Ejimaru&quot;);

foreach my $name (@names) {

    print &quot;$name\\n&quot;;

}</code></pre></div>
<ul><li><p>Perlのforとforeachは基本的に同じキーワードとして使用できる</p></li></ul>
<h4>範囲演算子</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>foreach my $i (1 .. 10) {

    print &quot;$i\\n&quot;;

}</code></pre></div>
<ul><li><p>..を使用して1から10までの範囲などを表現できる</p></li></ul>
<h4>while文</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>while ($count &lt; 10) {

    $count++;

}</code></pre></div>
<h4>until文</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>until ($count &gt;= 10) {

    $count++;

}</code></pre></div>
<ul><li><p>条件が成立するまで処理を繰り返す</p></li></ul>
<h4>繰り返し処理の制御</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">Perl</th><th scope="col">C#などでのイメージ</th></tr></thead><tbody><tr><td>last</td><td>break</td></tr><tr><td>next</td><td>continue</td></tr><tr><td>redo</td><td>条件判定などを行わず現在の繰り返しをやり直す</td></tr></tbody></table></div>`,
      },
      {
        Title: "サブルーチンについて",
        Html: `<ul><li><p>Perlではsubを使用して処理を定義する</p></li><li><p>関数やメソッドに近いもの</p><div class="code-block"><div class="code-language">perl</div><pre><code>sub calculate_total {

    my ($price, $quantity) = @_;

    return $price * $quantity;

}</code></pre></div>
</li><li><p>呼び出す</p><div class="code-block"><div class="code-language">perl</div><pre><code>my $total = calculate_total(1000, 3);

print &quot;$total\\n&quot;;</code></pre></div>
</li><li><p>@_には呼び出し時に渡された引数が格納される</p></li><li><p>古いコードでは以下のような記述も見かける</p><div class="code-block"><div class="code-language">perl</div><pre><code>sub calculate_total {

    my $price = shift;
    my $quantity = shift;

    return $price * $quantity;

}</code></pre></div>
</li><li><p>サブルーチン内でshiftの対象を省略した場合、通常は引数の配列である@_から値を取得する</p></li><li><p>@_の要素は呼び出し元の引数への別名として扱われる場合がある</p></li><li><p>@_の要素を直接変更しているコードでは、呼び出し元への影響についても確認すること</p></li></ul>`,
      },
      {
        Title: "Perlの特殊変数について",
        Html: `<ul><li><p>Perlには特殊な意味を持つ変数が多数存在する</p></li><li><p>古いPerlのソースコードを読む際に困惑しやすい部分</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">特殊変数</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>$_</td><td>デフォルトの変数</td></tr><tr><td>@_</td><td>サブルーチンの引数</td></tr><tr><td>@ARGV</td><td>コマンドライン引数など</td></tr><tr><td>$0</td><td>実行中のプログラム名など</td></tr><tr><td>$1・$2</td><td>正規表現で取得した文字列など</td></tr><tr><td>$!</td><td>OS関連のエラー情報など</td></tr><tr><td>$@</td><td>evalなどで捕捉したエラー情報</td></tr><tr><td>$?</td><td>外部プロセスなどの終了状態</td></tr><tr><td>$.</td><td>最後に読み取ったファイルハンドルの行番号など</td></tr><tr><td>$$</td><td>現在のプロセスID</td></tr><tr><td>$a・$b</td><td>sortの比較処理などで使用される変数</td></tr></tbody></table></div>
<h4>$_とは</h4>
<ul><li><p>Perlで頻繁に使用されるデフォルトの変数</p><div class="code-block"><div class="code-language">perl</div><pre><code>my @names = (&quot;Ejima&quot;, &quot;Ejimaru&quot;);

foreach (@names) {

    print &quot;$_\\n&quot;;

}</code></pre></div>
</li><li><p>foreachで変数名を省略している</p></li><li><p>それぞれの要素は$_を使用して参照できる</p></li><li><p>正規表現やchompなどでも対象の変数を省略すると$_が使用される場合がある</p><div class="code-block"><div class="code-language">perl</div><pre><code>chomp;</code></pre></div>
</li><li><p>上記では$_の末尾にある入力レコード区切り文字などを除去する</p></li><li><p>Perlのソースコードを読む際に変数が指定されていない処理を見かけた場合は、$_に対する操作ではないか確認すること</p></li></ul>`,
      },
      {
        Title: "正規表現について",
        Html: `<ul><li><p>Regular Expressionと記述する</p></li><li><p>特定の文字列のパターンなどを表現するための仕組み</p></li><li><p>Perlは正規表現による処理を得意としている</p></li></ul>
<h4>正規表現による検索</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $text = &quot;ERROR: Connection failed&quot;;

if ($text =~ /ERROR/) {

    print &quot;エラーが存在します\\n&quot;;

}</code></pre></div>
<ul><li><p>=~は正規表現などによる処理を対象の変数へ関連付ける演算子</p></li><li><p>一致しないことを判定する場合</p><div class="code-block"><div class="code-language">perl</div><pre><code>if ($text !~ /ERROR/) {

    print &quot;エラーなし\\n&quot;;

}</code></pre></div>
</li></ul>
<h4>主な正規表現</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">記号</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>.</td><td>通常、改行以外の任意の1文字</td></tr><tr><td>^</td><td>文字列や行の先頭など</td></tr><tr><td>$</td><td>文字列や行の末尾など</td></tr><tr><td>\\d</td><td>数字</td></tr><tr><td>\\w</td><td>単語を構成する文字</td></tr><tr><td>\\s</td><td>空白文字</td></tr><tr><td>*</td><td>直前の要素の0回以上の繰り返し</td></tr><tr><td>+</td><td>直前の要素の1回以上の繰り返し</td></tr><tr><td>?</td><td>直前の要素の0回または1回</td></tr><tr><td>{n}</td><td>指定回数の繰り返し</td></tr><tr><td>[]</td><td>指定した文字の集合など</td></tr><tr><td>()</td><td>グループ化・キャプチャ</td></tr><tr><td>|</td><td>OR条件</td></tr><tr><td>\\A</td><td>文字列の先頭</td></tr><tr><td>\\z</td><td>文字列の厳密な末尾</td></tr></tbody></table></div>
<ul><li><p>\\dや\\wなどが対象とする文字は、Unicodeや文字コード関連の設定などによって異なる場合がある</p></li></ul>
<h4>数値のみで構成されているか確認する</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>if ($value =~ /\\A[0-9]+\\z/) {

    print &quot;半角数字のみ\\n&quot;;

}</code></pre></div>
<ul><li><p>先頭から末尾まで半角数字のみで構成されているか確認している</p></li><li><p>業務システムにおいて半角数字を要求する場合は、\\dよりも[0-9]の方が意図を明確にできる場合がある</p></li></ul>
<h4>文字列を置き換える</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $text = &quot;Ejima The World&quot;;

$text =~ s/World/Perl/;

print &quot;$text\\n&quot;;</code></pre></div>
<ul><li><p>Hello Perlとなる</p></li><li><p>sは置換処理</p></li><li><p>すべての一致箇所を置き換える場合はgを指定する</p><div class="code-block"><div class="code-language">perl</div><pre><code>$text =~ s/ /_/g;</code></pre></div>
</li></ul>
<h4>正規表現の主なオプション</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">オプション</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>i</td><td>大文字・小文字を区別しない</td></tr><tr><td>g</td><td>繰り返し検索や全置換など</td></tr><tr><td>m</td><td>^と$を行単位などで扱う</td></tr><tr><td>s</td><td>.が改行にも一致する</td></tr><tr><td>x</td><td>正規表現内の空白やコメントなどを利用しやすくする</td></tr></tbody></table></div>
<h4>キャプチャについて</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $date = &quot;2026-12-01&quot;;

if ($date =~ /\\A([0-9]{4})-([0-9]{2})-([0-9]{2})\\z/) {

    my $year = $1;
    my $month = $2;
    my $day = $3;

    print &quot;$year $month $day\\n&quot;;

}</code></pre></div>
<ul><li><p>()で囲んだ部分に一致する文字列を取得できる</p></li><li><p>$1、$2、$3などを使用して参照する</p></li><li><p>上記では年月日らしい形式であることを確認している</p></li><li><p>実在する日付であることまでは保証されない</p></li><li><p>2026-99-99などにも一致するため、日付の妥当性は別途確認する必要がある</p></li></ul>`,
      },
      {
        Title: "ファイル操作について",
        Html: `<h4>ファイルの読み込み</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>open my $fh, &quot;&lt;&quot;, &quot;sample.txt&quot;
    or die &quot;ファイルを開けません: $!&quot;;

while (my $line = &lt;$fh&gt;) {

    print $line;

}

close $fh;</code></pre></div>
<ul><li><p>open</p><ul><li><p>ファイルを開く</p></li></ul>
</li><li><p>&lt;</p><ul><li><p>読み取り用</p></li></ul>
</li><li><p>$fh</p><ul><li><p>ファイルハンドル</p></li></ul>
</li><li><p>&lt;$fh&gt;</p><ul><li><p>ファイルからデータを取得するための記述</p></li></ul>
</li><li><p>close</p><ul><li><p>ファイルを閉じる</p></li></ul>
</li></ul>
<h4>ファイルへの書き込み</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>open my $fh, &quot;&gt;&quot;, &quot;sample.txt&quot;
    or die &quot;ファイルを開けません: $!&quot;;

print {$fh} &quot;Hello Perl!\\n&quot;;

close $fh
    or die &quot;ファイルの書き込みに失敗しました: $!&quot;;</code></pre></div>
<ul><li><p>&gt;を指定するとファイルを上書きする</p></li><li><p>既存の内容を消してしまう可能性があるので注意</p></li></ul>
<h4>ファイルへの追記</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>open my $fh, &quot;&gt;&gt;&quot;, &quot;sample.txt&quot;
    or die &quot;ファイルを開けません: $!&quot;;

print {$fh} &quot;追加データ\\n&quot;;

close $fh;</code></pre></div>
<ul><li><p>&gt;&gt;を指定するとファイルの末尾へ追記する</p></li></ul>
<h4>主なファイル操作モード</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">指定</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>&lt;</td><td>読み取り</td></tr><tr><td>&gt;</td><td>書き込み・既存内容の切り詰め</td></tr><tr><td>&gt;&gt;</td><td>追記</td></tr><tr><td>+&lt;</td><td>読み書き</td></tr></tbody></table></div>
<h4>古いopenの記述方法について</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>open(FH, &quot;&lt;sample.txt&quot;);</code></pre></div>
<ul><li><p>古いPerlのプログラムでは、このような2引数形式やグローバルなファイルハンドルを見かける場合がある</p></li><li><p>現在の新規実装では、ファイル名と操作モードを分離した3引数形式などを使用することが望ましい</p></li><li><p>外部入力をファイル名として取り扱う際の意図しない動作などを防ぎやすくなる</p></li></ul>`,
      },
      {
        Title: "chompとchopについて",
        Html: `<ul><li><p>chomp</p><ul><li><p>文字列末尾の入力レコード区切り文字などを除去する</p></li></ul>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $text = &quot;Hello\\n&quot;;

chomp $text;</code></pre></div>
</li><li><p>chop</p><ul><li><p>文字列末尾の1文字を除去する</p></li></ul>
<div class="code-block"><div class="code-language">perl</div><pre><code>my $text = &quot;Hello&quot;;

chop $text;</code></pre></div>
</li><li><p>上記ではHellとなる</p></li><li><p>chompとchopは別の処理</p></li></ul>`,
      },
      {
        Title: "splitとjoinについて",
        Html: `<h4>split</h4>
<ul><li><p>文字列を分割する</p><div class="code-block"><div class="code-language">perl</div><pre><code>my $text = &quot;1001,Ejima,25&quot;;

my @values = split /,/, $text;

print $values[1];</code></pre></div>
</li><li><p>Ejimaが出力される</p></li><li><p>注意点</p><ul><li><p>実際のCSVファイルには、引用符で囲まれたカンマや改行などが含まれる場合がある</p></li><li><p>CSVを単純にカンマでsplitすると、正常に解析できない場合がある</p></li><li><p>Text::CSVなどのCSV処理用モジュールを使用することも検討する</p></li></ul>
</li></ul>
<h4>join</h4>
<ul><li><p>複数の文字列などを指定した区切り文字で連結する</p><div class="code-block"><div class="code-language">perl</div><pre><code>my @values = (1001, &quot;Ejima&quot;, 25);

my $text = join &quot;,&quot;, @values;

print &quot;$text\\n&quot;;</code></pre></div>
</li><li><p>1001,Ejima,25という文字列が生成される</p></li><li><p>こちらについても正式なCSVファイルを生成する場合は、引用符などの処理に注意すること</p></li></ul>`,
      },
      {
        Title: "map・grep・sortについて",
        Html: `<h4>grep</h4>
<ul><li><p>条件に一致する要素を抽出する</p><div class="code-block"><div class="code-language">perl</div><pre><code>my @numbers = (1, 2, 3, 4, 5);

my @result = grep { $_ &gt;= 3 } @numbers;</code></pre></div>
</li><li><p>C#のLINQにおけるWhereに近い</p></li></ul>
<h4>map</h4>
<ul><li><p>各要素に処理を行い、変換されたデータなどを取得する</p><div class="code-block"><div class="code-language">perl</div><pre><code>my @numbers = (1, 2, 3);

my @result = map { $_ * 10 } @numbers;</code></pre></div>
</li><li><p>10、20、30が取得される</p></li><li><p>C#のLINQにおけるSelectに近い</p></li></ul>
<h4>sort</h4>
<ul><li><p>データを並び替える</p><div class="code-block"><div class="code-language">perl</div><pre><code>my @numbers = (100, 2, 30);

my @result = sort @numbers;</code></pre></div>
</li><li><p>デフォルトでは文字列としての比較が行われる</p></li><li><p>上記の場合は100、2、30の順番となる</p></li><li><p>数値として昇順に並び替える場合</p><div class="code-block"><div class="code-language">perl</div><pre><code>my @result = sort { $a &lt;=&gt; $b } @numbers;</code></pre></div>
</li><li><p>数値として降順に並び替える場合</p><div class="code-block"><div class="code-language">perl</div><pre><code>my @result = sort { $b &lt;=&gt; $a } @numbers;</code></pre></div>
</li><li><p>Perlでsortを見かけた際には、文字列として比較しているのか、数値として比較しているのか確認すること</p></li></ul>`,
      },
      {
        Title: "エラー処理について",
        Html: `<h4>die</h4>
<ul><li><p>エラーメッセージなどを出力し、処理を中断するために使用される</p><div class="code-block"><div class="code-language">perl</div><pre><code>open my $fh, &quot;&lt;&quot;, &quot;sample.txt&quot;
    or die &quot;ファイルを開けません: $!&quot;;</code></pre></div>
</li><li><p>openに失敗した場合にdieが実行される</p></li><li><p>evalなどによって捕捉されていない場合は、通常プログラムが異常終了する</p></li></ul>
<h4>warn</h4>
<ul><li><p>警告などを出力するために使用される</p><div class="code-block"><div class="code-language">perl</div><pre><code>warn &quot;データが存在しません\\n&quot;;</code></pre></div>
</li><li><p>通常は処理を終了しない</p></li></ul>
<h4>eval</h4>
<ul><li><p>例外などを捕捉するためにも使用できる</p><div class="code-block"><div class="code-language">perl</div><pre><code>eval {

    die &quot;エラーが発生しました&quot;;

};

if ($@) {

    print &quot;エラー: $@\\n&quot;;

}</code></pre></div>
</li><li><p>$@にエラー情報などが格納される</p></li><li><p>evalには文字列をPerlコードとして実行する形式も存在する</p></li><li><p>外部から受け取った文字列を安易にevalで実行しないこと</p></li></ul>`,
      },
      {
        Title: "モジュールについて",
        Html: `<ul><li><p>Perlでは外部の機能などをモジュールとして利用できる</p><div class="code-block"><div class="code-language">perl</div><pre><code>use JSON::PP;

my $customer = {
    id   =&gt; 1,
    name =&gt; &quot;Ejima&quot;
};

my $json = encode_json($customer);

print &quot;$json\\n&quot;;</code></pre></div>
</li><li><p>JSON::PPというモジュールを使用してJSON形式への変換を行っている</p></li><li><p>Perlでは.pmという拡張子のファイルとしてモジュールが提供されることが多い</p></li></ul>
<h4>CPANとは</h4>
<ul><li><p>Comprehensive Perl Archive Networkの略称</p></li><li><p>Perlのモジュールなどを公開・配布するための仕組み</p></li><li><p>JavaScriptにおけるnpmのレジストリや、.NETにおけるNuGetのパッケージ配布サイトに近い役割を持つ</p></li><li><p>モジュールを取得するための代表的なツール</p><ul><li><p>cpan</p></li><li><p>cpanm</p></li></ul>
</li><li><p>モジュールのインストール例</p><div class="code-block"><div class="code-language">bash</div><pre><code>cpan JSON::MaybeXS</code></pre></div>
</li><li><p>cpanmを使用する場合</p><div class="code-block"><div class="code-language">bash</div><pre><code>cpanm JSON::MaybeXS</code></pre></div>
</li><li><p>業務環境ではOSのパッケージ管理やプロジェクトの依存関係管理方法などを確認すること</p></li><li><p>システム全体へ無条件にモジュールをインストールしないこと</p></li></ul>
<h4>よく見かけるモジュール</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">モジュール</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>DBI</td><td>DBアクセス</td></tr><tr><td>DBD::mysql</td><td>MySQL向けのDBドライバ</td></tr><tr><td>DBD::Pg</td><td>PostgreSQL向けのDBドライバ</td></tr><tr><td>JSON::PP</td><td>JSONの変換</td></tr><tr><td>Text::CSV</td><td>CSVの解析・生成</td></tr><tr><td>Encode</td><td>文字コードの変換</td></tr><tr><td>File::Path</td><td>ディレクトリの操作など</td></tr><tr><td>File::Copy</td><td>ファイルのコピー・移動</td></tr><tr><td>Getopt::Long</td><td>コマンドライン引数の解析</td></tr><tr><td>CGI</td><td>CGIの処理を補助するモジュール</td></tr></tbody></table></div>
<ul><li><p>CGIモジュールは古いPerlでは標準で提供されていた</p></li><li><p>利用する場合は環境によって別途インストールが必要となる</p></li></ul>`,
      },
      {
        Title: "Perlのオブジェクト指向について",
        Html: `<ul><li><p>Perlでもオブジェクト指向プログラミングを行うことができる</p></li><li><p>従来のPerlではpackageやblessなどを使用した記述を見かけることが多い</p></li></ul>
<h4>クラスの定義例</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>package Customer;

use strict;
use warnings;

sub new {

    my ($class, $id, $name) = @_;

    my $self = {
        id   =&gt; $id,
        name =&gt; $name
    };

    return bless $self, $class;

}

sub get_name {

    my ($self) = @_;

    return $self-&gt;{name};

}

1;</code></pre></div>
<ul><li><p>Customer.pmというファイルとして保存する</p></li><li><p>呼び出し側</p><div class="code-block"><div class="code-language">perl</div><pre><code>use strict;
use warnings;
use lib &quot;.&quot;;
use Customer;

my $customer =
    Customer-&gt;new(1, &quot;Ejima&quot;);

print $customer-&gt;get_name();</code></pre></div>
</li><li><p>package</p><ul><li><p>名前空間などを定義する</p></li></ul>
</li><li><p>bless</p><ul><li><p>リファレンスをクラスなどに関連付ける</p></li></ul>
</li><li><p>$self</p><ul><li><p>現在のオブジェクトを参照するために慣習的に使用される変数名</p></li><li><p>C#のthisに近い役割</p></li></ul>
</li><li><p>モジュールの末尾に1;が記述されていることがある</p><ul><li><p>モジュールの読み込みが成功したことを示す真の値を返すため</p></li></ul>
</li><li><p>新しいPerlにはクラス構文なども存在するが、既存システムではpackageやblessを使用したコードを読む機会も多い</p></li></ul>`,
      },
      {
        Title: "PerlからDBへ接続する方法",
        Html: `<ul><li><p>PerlではDBIというモジュールを使用してDBを操作することができる</p></li><li><p>DBMSに対応するDBDモジュールなども必要となる</p><div class="code-block"><div class="code-language">perl</div><pre><code>use strict;
use warnings;
use DBI;

my $dbh = DBI-&gt;connect(
    &quot;DBI:mysql:database=sample_db;host=localhost&quot;,
    $username,
    $password,
    {
        RaiseError =&gt; 1,
        PrintError =&gt; 0
    }
);

my $sql = &quot;
    SELECT
        CustomerName
    FROM
        Customers
    WHERE
        CustomerId = ?
&quot;;

my $sth = $dbh-&gt;prepare($sql);

$sth-&gt;execute(1001);

while (my $row = $sth-&gt;fetchrow_hashref()) {

    print &quot;$row-&gt;{CustomerName}\\n&quot;;

}

$sth-&gt;finish();

$dbh-&gt;disconnect();</code></pre></div>
</li><li><p>DBI</p><ul><li><p>データベースへの共通インターフェースなどを提供する</p></li></ul>
</li><li><p>$dbh</p><ul><li><p>Database Handle</p></li><li><p>DB接続などを管理する変数名として使用されることが多い</p></li></ul>
</li><li><p>$sth</p><ul><li><p>Statement Handle</p></li><li><p>SQL文の実行や取得結果などを管理する変数名として使用されることが多い</p></li></ul>
</li><li><p>prepare</p><ul><li><p>SQL文を準備する</p></li></ul>
</li><li><p>execute</p><ul><li><p>SQL文を実行する</p></li></ul>
</li><li><p>fetchrow_hashref</p><ul><li><p>取得結果をハッシュリファレンスとして1件ずつ取得する</p></li></ul>
</li><li><p>パラメータを使用してSQL文を実行すること</p></li><li><p>外部入力を文字列結合によってSQL文へ組み込まないこと</p></li><li><p>上記は接続情報の定義などを省略した説明用のコード</p></li><li><p>実際に使用する場合は対応するDBドライバなどが必要となる</p></li></ul>`,
      },
      {
        Title: "CGIとは",
        Html: `<ul><li><p>Common Gateway Interfaceの略称</p></li><li><p>Webサーバーと外部プログラムの間でリクエストやレスポンスなどを受け渡すための仕組み</p></li><li><p>昔のWebサイトでは、CGIを使用して動的な処理を実装することが多かった</p></li><li><p>CGIを使用した機能の例</p><ul><li><p>電子掲示板</p></li><li><p>アクセスカウンター</p></li><li><p>問い合わせフォーム</p></li><li><p>ゲストブック</p></li><li><p>チャット</p></li><li><p>簡単な検索機能</p></li></ul>
</li><li><p>PerlはCGIを実装するための言語として使用されることが多かった</p></li><li><p>CGIとPerlは別物</p><ul><li><p>CGIはWebサーバーと外部プログラムの間の仕組み</p></li><li><p>Perlはプログラミング言語</p></li></ul>
</li><li><p>CGIはPerl以外の言語でも実装できる</p></li><li><p>.cgiという拡張子のファイルだからといって、必ずPerlで記述されているとは限らない</p></li></ul>
<h4>CGIの処理の流れ</h4>
<ul><li><p>1. ブラウザからWebサーバーへリクエストが送信される</p></li><li><p>2. Webサーバーが対応するCGIプログラムを実行する</p></li><li><p>3. CGIプログラムがリクエスト情報を取得する</p></li><li><p>4. 必要に応じてファイルやDBなどを操作する</p></li><li><p>5. CGIプログラムがレスポンスとなる内容などを標準出力へ書き込む</p></li><li><p>6. Webサーバーがその内容をブラウザへ返却する</p></li></ul>
<h4>CGIのサンプル</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>#!/usr/bin/env perl

use strict;
use warnings;

print &quot;Content-Type: text/html; charset=UTF-8\\r\\n&quot;;
print &quot;\\r\\n&quot;;

print &quot;&lt;html&gt;&quot;;
print &quot;&lt;body&gt;&quot;;
print &quot;&lt;h1&gt;Hello CGI!&lt;/h1&gt;&quot;;
print &quot;&lt;/body&gt;&quot;;
print &quot;&lt;/html&gt;&quot;;</code></pre></div>
<ul><li><p>Content-Typeを標準出力へ書き込んでいる</p></li><li><p>空行によってヘッダー部分と本文部分を区切っている</p></li><li><p>その後、HTMLを出力している</p></li><li><p>CGIプログラムを実行するには、Webサーバー側でCGIを実行できるように設定する必要がある</p></li><li><p>.cgiファイルをWebサーバーへ配置しただけで必ず実行されるわけではない</p></li></ul>
<h4>CGIにおける環境変数</h4>
<ul><li><p>CGIではHTTPリクエストに関する情報などが環境変数を通じて渡される場合がある</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">環境変数</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>REQUEST_METHOD</td><td>HTTPメソッド</td></tr><tr><td>QUERY_STRING</td><td>URLのクエリ文字列</td></tr><tr><td>CONTENT_TYPE</td><td>リクエスト本文の形式</td></tr><tr><td>CONTENT_LENGTH</td><td>リクエスト本文の長さ</td></tr><tr><td>REMOTE_ADDR</td><td>接続元のIPアドレスなど</td></tr><tr><td>HTTP_USER_AGENT</td><td>User-Agentヘッダー</td></tr><tr><td>HTTP_COOKIE</td><td>Cookieヘッダー</td></tr><tr><td>SCRIPT_NAME</td><td>CGIスクリプトのパスなど</td></tr></tbody></table></div>
<ul><li><p>Perlでは%ENVという特殊なハッシュなどを使用して環境変数を参照できる</p><div class="code-block"><div class="code-language">perl</div><pre><code>my $method = $ENV{&quot;REQUEST_METHOD&quot;};

my $query = $ENV{&quot;QUERY_STRING&quot;};</code></pre></div>
</li><li><p>ASP.NET CoreのHttpContext.Requestなどに近い用途の情報を取得している</p></li><li><p>ただし、フレームワークによって整理されたオブジェクトとして渡されるわけではない</p></li><li><p>POSTされた本文については標準入力などを使用して取得する場合がある</p></li></ul>
<h4>CGIと現在のWebアプリケーションの違い</h4>
<ul><li><p>従来のCGIでは、リクエストごとに外部プログラムを起動する構成が一般的</p></li><li><p>リクエストのたびにプログラムの起動などが必要となるため、大量のアクセスが発生した場合に負荷が高くなる可能性がある</p></li><li><p>これに対して、以下のような仕組みも存在する</p><ul><li><p>FastCGI</p></li><li><p>mod_perl</p></li><li><p>PSGI・Plack</p></li><li><p>常駐型のアプリケーションサーバー</p></li></ul>
</li><li><p>FastCGIなどでは、プログラムを継続的に稼働させながら複数のリクエストを処理できる</p></li><li><p>毎回プログラムを起動するための負荷を削減できる場合がある</p></li><li><p>現在のWebフレームワークなどでは、アプリケーションを継続的に稼働させ、複数のリクエストを処理する方式が多く利用されている</p></li></ul>
<h4>当時のWeb掲示板について</h4>
<ul><li><p>当時の掲示板などでは、投稿内容をテキストファイルに保存する構成も広く使用されていた</p></li><li><p>例えば以下のような構成を取ることができる</p><ul><li><p>投稿フォームからデータを受け取る</p></li><li><p>CGIプログラムで入力内容を確認する</p></li><li><p>投稿内容をファイルなどへ保存する</p></li><li><p>保存されたデータを読み込む</p></li><li><p>HTMLとして表示する</p></li></ul>
</li><li><p>必ずしも大規模なDBMSを使用しなければ掲示板を作れないというわけではない</p></li><li><p>ただし、ファイルを使用したデータ管理には以下のような問題も存在する</p><ul><li><p>複数人による同時書き込み</p></li><li><p>ファイルロック</p></li><li><p>データの検索効率</p></li><li><p>障害時の復旧</p></li><li><p>データ量の増加</p></li><li><p>バックアップや整合性の管理</p></li></ul>
</li><li><p>現在のWebアプリケーションでも、用途によってはファイルを使用したデータ管理が行われることがある</p></li></ul>
<h4>ファイルロックについて</h4>
<ul><li><p>複数のプロセスから同じファイルに書き込みを行うと、データが破損する場合がある</p></li><li><p>Perlではflockなどを使用してファイルに対する排他制御を行うことができる</p><div class="code-block"><div class="code-language">perl</div><pre><code>use Fcntl qw(:flock);

open my $fh, &quot;&gt;&gt;&quot;, &quot;sample.log&quot;
    or die $!;

flock($fh, LOCK_EX)
    or die $!;

print {$fh} &quot;sample\\n&quot;;

close $fh
    or die $!;</code></pre></div>
</li><li><p>LOCK_EXによって排他的なロックを要求している</p></li><li><p>closeによってファイルが閉じられる際などにロックが解放される</p></li><li><p>flockによる排他制御は、他のプログラムも対応するロックの仕組みを利用していることなどが前提となる</p></li><li><p>ファイルシステムやOSによって動作に違いが存在する場合もある</p></li><li><p>上記は一般的なファイル排他制御の例</p></li></ul>`,
      },
      {
        Title: "Perlにおける文字コードについて",
        Html: `<ul><li><p>古いPerlのWebアプリケーションなどでは、文字コードの変換処理を見かけることが多い</p></li><li><p>主な文字コード</p><ul><li><p>Shift_JIS</p></li><li><p>CP932</p></li><li><p>EUC-JP</p></li><li><p>ISO-2022-JP</p></li><li><p>UTF-8</p></li></ul>
</li><li><p>昔の日本語Webサイトでは、異なる文字コードの環境が混在していた</p></li><li><p>文字コードを正しく変換できなければ文字化けが発生する可能性がある</p></li></ul>
<h4>use utf8について</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>use utf8;

print &quot;日本語&quot;;</code></pre></div>
<ul><li><p>use utf8は、ソースコード内にUTF-8で記述された文字などを扱うための指定</p></li><li><p>ファイルや標準出力の文字コードまで自動的にUTF-8へ統一するわけではない</p></li><li><p>標準出力もUTF-8に設定する例</p><div class="code-block"><div class="code-language">perl</div><pre><code>use strict;
use warnings;
use utf8;

binmode STDOUT, &quot;:encoding(UTF-8)&quot;;

print &quot;日本語\\n&quot;;</code></pre></div>
</li></ul>
<h4>Encodeモジュール</h4>
<div class="code-block"><div class="code-language">perl</div><pre><code>use Encode;

my $text = decode(&quot;cp932&quot;, $raw_data);

my $output = encode(&quot;UTF-8&quot;, $text);</code></pre></div>
<ul><li><p>decode</p><ul><li><p>指定された文字コードのバイト列を文字列へ変換する</p></li></ul>
</li><li><p>encode</p><ul><li><p>文字列を指定した文字コードのバイト列へ変換する</p></li></ul>
</li><li><p>ファイルを読み込む際に文字コードを指定することもできる</p><div class="code-block"><div class="code-language">perl</div><pre><code>open my $fh, &quot;&lt;:encoding(UTF-8)&quot;, &quot;sample.txt&quot;
    or die $!;</code></pre></div>
</li><li><p>古いシステムを移行する際は、ソースコードの文字コードだけでなく、入出力ファイルやHTTPレスポンスなどの文字コードも確認すること</p></li></ul>`,
      },
      {
        Title: "PerlのWebフレームワークについて",
        Html: `<ul><li><p>PerlはCGI以外にも、Webアプリケーション開発用のフレームワークなどを使用できる</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">技術</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>Mojolicious</td><td>Webアプリケーション開発用フレームワーク</td></tr><tr><td>Catalyst</td><td>Webアプリケーション開発用フレームワーク</td></tr><tr><td>Dancer2</td><td>Webアプリケーション開発用フレームワーク</td></tr><tr><td>PSGI</td><td>WebサーバーとPerlアプリケーション間のインターフェース仕様</td></tr><tr><td>Plack</td><td>PSGIに対応したツール群など</td></tr></tbody></table></div>
<ul><li><p>Perlだから必ず従来のCGI形式で開発するというわけではない</p></li></ul>`,
      },
      {
        Title: "Perlのコマンドライン操作について",
        Html: `<ul><li><p>Perlは短い処理をコマンドライン上で直接実行することもできる</p></li></ul>
<h4>文字列を出力する</h4>
<div class="code-block"><div class="code-language">bash</div><pre><code>perl -e 'print &quot;Hello Perl\\n&quot;;'</code></pre></div>
<h4>ファイルの内容を検索する</h4>
<div class="code-block"><div class="code-language">bash</div><pre><code>perl -ne 'print if /ERROR/' sample.log</code></pre></div>
<ul><li><p>ERRORを含む行を出力する</p></li><li><p>ログファイルの解析などにも使用できる</p></li></ul>
<h4>文字列を置き換えて出力する</h4>
<div class="code-block"><div class="code-language">bash</div><pre><code>perl -pe 's/localhost/example.com/g' config.txt</code></pre></div>
<ul><li><p>config.txt内のlocalhostをexample.comへ置き換えた内容を標準出力へ表示する</p></li><li><p>このコマンドだけでは元のファイルは変更されない</p></li></ul>
<h4>主なコマンドラインオプション</h4>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">オプション</th><th scope="col">主な意味</th></tr></thead><tbody><tr><td>-e</td><td>コードを直接指定して実行する</td></tr><tr><td>-n</td><td>入力を繰り返し読み込んで処理する</td></tr><tr><td>-p</td><td>入力を繰り返し読み込み、処理結果を出力する</td></tr><tr><td>-c</td><td>構文チェックを行う</td></tr><tr><td>-w</td><td>警告を有効にする</td></tr><tr><td>-i</td><td>入力ファイルを直接編集する</td></tr></tbody></table></div>
<ul><li><p>-iを使用する場合は元のファイルが変更されるため注意</p></li><li><p>本番環境などで使用する場合は必ず事前にバックアップを取得すること</p></li><li><p>なお、perl -cによる構文チェックでもBEGINブロックなどのコンパイル時処理が実行される場合がある</p></li><li><p>出所の分からないスクリプトを安全に確認するための機能ではない</p></li></ul>`,
      },
      {
        Title: "Perlのファイル・ディレクトリ構成",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">拡張子・名称</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>.pl</td><td>Perlのスクリプト</td></tr><tr><td>.pm</td><td>Perlのモジュール</td></tr><tr><td>.cgi</td><td>CGIプログラムなど</td></tr><tr><td>.t</td><td>テストコードなど</td></tr><tr><td>Makefile.PL</td><td>ビルドやインストールに関する設定など</td></tr><tr><td>Build.PL</td><td>モジュールのビルドに関する設定など</td></tr><tr><td>cpanfile</td><td>依存モジュールの定義など</td></tr><tr><td>lib/</td><td>モジュールの配置先など</td></tr><tr><td>t/</td><td>テストコードの配置先など</td></tr></tbody></table></div>
<ul><li><p>プロジェクトによって構成は異なる</p></li></ul>`,
      },
      {
        Title: "Perlを実際に動かしてみる",
        Html: `<ul><li><p>LinuxやWSLなどで以下のコマンドを実行する</p><div class="code-block"><div class="code-language">bash</div><pre><code>perl -v</code></pre></div>
</li><li><p>既にPerlがインストールされている場合はバージョン情報が表示される</p></li><li><p>Ubuntuなどでインストールする場合</p><div class="code-block"><div class="code-language">bash</div><pre><code>sudo apt update
sudo apt install perl</code></pre></div>
</li><li><p>簡単なプログラムを作成する</p><div class="code-block"><div class="code-language">perl</div><pre><code>use strict;
use warnings;

my $price = 1200;
my $quantity = 3;

my $subtotal = $price * $quantity;

print &quot;小計: $subtotal\\n&quot;;</code></pre></div>
</li><li><p>日本語を使用する場合は、前述したuse utf8や標準出力の文字コード設定なども必要に応じて行うこと</p></li><li><p>実行する</p><div class="code-block"><div class="code-language">bash</div><pre><code>perl sample.pl</code></pre></div>
</li></ul>`,
      },
      {
        Title: "Perlのソースコードを解析する際のポイント",
        Html: `<ul><li><p>1. シバンを確認する</p><ul><li><p>どのPerlの実行環境を使用しているのか確認する</p></li></ul>
</li><li><p>2. useやrequireを確認する</p><ul><li><p>外部モジュールや他のソースコードへの依存関係を確認する</p></li></ul>
</li><li><p>3. my・our・localを確認する</p><ul><li><p>変数のスコープなどを把握する</p></li></ul>
</li><li><p>4. $・@・%を確認する</p><ul><li><p>データの構造を理解する</p></li></ul>
</li><li><p>5. $_や@_などの特殊変数を確認する</p><ul><li><p>明示的に指定されていない処理対象などを把握する</p></li></ul>
</li><li><p>6. 正規表現を確認する</p><ul><li><p>=~やs///などによって、どのような検索・置換が行われているのか確認する</p></li></ul>
</li><li><p>7. 比較演算子を確認する</p><ul><li><p>eqと==などの違いに注意する</p></li></ul>
</li><li><p>8. ファイル操作を確認する</p><ul><li><p>openやprintなどを検索する</p></li><li><p>どのファイルを読み込み、どのファイルへ書き込んでいるのか確認する</p></li></ul>
</li><li><p>9. 文字コードの変換処理を確認する</p><ul><li><p>Encodeなどによる変換処理を確認する</p></li></ul>
</li><li><p>10. CGIの場合はHTTPリクエストの取得方法を確認する</p><ul><li><p>%ENV</p></li><li><p>標準入力</p></li><li><p>CGIモジュール</p></li><li><p>などを確認する</p></li></ul>
</li><li><p>11. エラー処理を確認する</p><ul><li><p>die</p></li><li><p>warn</p></li><li><p>eval</p></li><li><p>などを確認する</p></li></ul>
</li><li><p>12. 外部コマンドの実行箇所を確認する</p><ul><li><p>system</p></li><li><p>exec</p></li><li><p>バッククォート</p></li><li><p>などを使用している箇所を確認する</p></li></ul>
</li><li><p>外部入力をそのまま外部コマンドやevalなどに渡している場合は、セキュリティ上の問題が存在する可能性がある</p></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul><li><p>Perlはテキスト処理や正規表現などを得意とするプログラミング言語</p></li><li><p>スカラー・配列・ハッシュなどの変数を使用する</p></li><li><p>$・@・%などの記号によって変数などの種類を識別する</p></li><li><p>数値比較と文字列比較で異なる演算子を使用する</p></li><li><p>スカラーコンテキストとリストコンテキストという考え方が存在する</p></li><li><p>$_や@_などの特殊変数を理解することが重要</p></li><li><p>CGIによるWebアプリケーションの開発などでも広く使用されてきた</p></li><li><p>初期の2ちゃんねるにもPerlが使用されていたらしい</p></li><li><p>遅いし古いしで、使い道はよくわからない</p></li></ul>`,
      },
      {
        Title: "参考サイト",
        Html: `<ul><li><p><a href="https://www.tohoho-web.com/perl5/index.html" target="_blank" rel="noopener noreferrer">https://www.tohoho-web.com/perl5/index.html</a></p></li><li><p><a href="https://qiita.com/arashida/items/f28035d81f98985fcf2b" target="_blank" rel="noopener noreferrer">https://qiita.com/arashida/items/f28035d81f98985fcf2b</a></p></li><li><p><a href="https://perldoc.perl.org/" target="_blank" rel="noopener noreferrer">https://perldoc.perl.org/</a></p></li><li><p><a href="https://perldoc.perl.org/perlre" target="_blank" rel="noopener noreferrer">https://perldoc.perl.org/perlre</a></p></li><li><p><a href="https://logmi.jp/main/technology/331422" target="_blank" rel="noopener noreferrer">https://logmi.jp/main/technology/331422</a></p></li><li><p><a href="https://logmi.jp/main/technology/328633" target="_blank" rel="noopener noreferrer">https://logmi.jp/main/technology/328633</a></p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-c-drive-performance",
    Title: "「PCの動作が遅いのはCドライブの容量が少なくなったからでしょ？」➝ わかりません！",
    CategoryId: "computer",
    IntroHtml: `<ul><li><p>理解したふりをしてやり過ごすことが多かったのでおさらい</p></li></ul>`,
    Sections: [
      {
        Title: "実際のところCドライブの空き容量が少なくなるとPCの動作は遅くなるのか",
        Html: `<ul><li><p>遅くなる場合はあるが、Cドライブの空き容量が少なくなったからといって必ずPCの動作速度が低下するというわけではないらしい</p></li><li><p>PCの動作速度には主に以下のような要素が関係している</p><ul><li><p>CPUの性能・使用率</p></li><li><p>メモリの容量・使用率</p></li><li><p>ストレージの読み書き速度</p></li><li><p>ストレージの空き容量</p></li><li><p>GPUの性能・使用率</p></li><li><p>ネットワークの通信速度</p></li><li><p>バックグラウンドで動作しているプログラム</p></li><li><p>PC内部の温度</p></li><li><p>OSやアプリケーションの不具合</p></li><li><p>ハードウェアの劣化・故障</p></li></ul>
</li><li><p>まずはどのリソースが不足しているのか確認することが重要</p></li></ul>`,
      },
      {
        Title: "そもそもCドライブとは",
        Html: `<ul><li><p>Windowsにおいて、一般的にOSなどがインストールされているドライブ</p></li><li><p>以下のようなデータが保存されていることが多い</p><ul><li><p>Windowsのシステムファイル</p></li><li><p>インストールしたアプリケーション</p></li><li><p>ユーザーのファイル</p></li><li><p>一時ファイル</p></li><li><p>キャッシュファイル</p></li><li><p>Windows Update関連のファイル</p></li><li><p>ページファイル</p></li><li><p>アプリケーションの設定ファイル</p></li><li><p>ログファイル</p></li></ul>
</li><li><p>Cドライブという物理的な部品が存在するわけではない</p></li><li><p>Windowsがストレージ上のボリュームなどに対してC:というドライブ文字を割り当てている</p></li><li><p>例えば、1台のSSDを複数の領域に分割し、以下のように使用することもできる</p><ul><li><p>Cドライブ：OS・アプリケーション</p></li><li><p>Dドライブ：ユーザーのデータ</p></li></ul>
</li><li><p>CドライブとDドライブが存在するからといって、必ず2台のストレージが搭載されているわけではない</p></li></ul>`,
      },
      {
        Title: "CPU・メモリ・ストレージの違い",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ハードウェア</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>CPU</td><td>プログラムの命令を実行する</td></tr><tr><td>メモリ（RAM）</td><td>実行中のプログラムやデータなどを一時的に保持する</td></tr><tr><td>ストレージ（SSD・HDD）</td><td>ファイルやプログラムなどを長期的に保存する</td></tr><tr><td>GPU</td><td>画像処理や並列計算などを行う</td></tr></tbody></table></div>
<ul><li><p>よく使用される例え</p><ul><li><p>CPU：作業を行う人</p></li><li><p>メモリ：作業机</p></li><li><p>ストレージ：資料を保管する棚</p></li></ul>
</li><li><p>ハードには詳しくないが、要はストレージ容量を増やすこととPCの処理能力を向上させることは別の話になるらしい</p></li></ul>`,
      },
      {
        Title: "Cドライブの空き容量不足によって動作が遅くなる理由",
        Html: `<h4>1. ページファイルの拡張などに影響する</h4>
<ul><li><p>Windowsには仮想メモリという仕組みが存在する</p></li><li><p>仮想メモリとは</p><ul><li><p>プログラムに対して仮想的なメモリアドレス空間を提供する仕組み</p></li><li><p>OSによって仮想アドレスと物理メモリなどの対応関係が管理されている</p></li><li><p>必要に応じてストレージ上のページファイルなども利用する</p></li></ul>
</li><li><p>ページファイルとは</p><ul><li><p>Windowsがメモリ管理などに使用するストレージ上のファイル</p></li><li><p>一般的にはpagefile.sysという名称で管理されている</p></li><li><p>メモリ上の一部のデータをストレージへ退避するためなどに使用される</p></li><li><p>システムが確保できるコミット済みメモリの上限を拡張する役割も持つ</p></li></ul>
</li><li><p>メモリが不足している場合、メモリ上のデータをストレージへ退避したり、ストレージから読み戻したりする処理が頻繁に発生することがある</p></li><li><p>一般的にストレージへのアクセスはRAMへのアクセスよりも遅い</p></li><li><p>そのため、頻繁にページングが発生するとPCの動作速度が低下する可能性がある</p></li><li><p>ページファイルが自動管理されている場合、必要に応じてファイルサイズが拡張されることがある</p></li><li><p>Cドライブの空き容量が不足していると、必要な拡張が行えなくなる場合がある</p></li><li><p>その結果、以下のような問題が発生する可能性がある</p><ul><li><p>アプリケーションが正常に動作しない</p></li><li><p>メモリ不足のエラーが発生する</p></li><li><p>アプリケーションが異常終了する</p></li><li><p>システムが不安定になる</p></li></ul>
</li><li><p>ただし、ページファイルは必ずCドライブに存在するというわけではない</p></li><li><p>また、メモリが完全に不足した場合にのみ使用されるものでもない</p></li><li><p>Windowsの設定やメモリ管理の状況によって動作が異なる</p></li></ul>
<h4>仮想メモリとページファイルは同じものなのか</h4>
<ul><li><p>厳密には別物</p></li><li><p>仮想メモリ</p><ul><li><p>OSが提供するメモリ管理の仕組み</p></li></ul>
</li><li><p>ページファイル</p><ul><li><p>仮想メモリの管理などに使用されるストレージ上のファイル</p></li></ul>
</li><li><p>「ストレージの一部をメモリの代わりとして使用する」という説明は、ページファイルの役割を理解するための簡略化された説明</p></li><li><p>ページファイルの容量を増やしたからといって、物理メモリを増設した場合と同等の性能が得られるわけではない</p></li></ul>
<h4>2. 一時ファイルを作成できなくなる</h4>
<ul><li><p>Windowsやアプリケーションは、処理の途中で一時的なファイルを作成することがある</p></li><li><p>例えば以下のような処理</p><ul><li><p>ZIPファイルの展開</p></li><li><p>ソフトウェアのインストール</p></li><li><p>Excelファイルの編集</p></li><li><p>画像や動画の編集</p></li><li><p>Webブラウザのキャッシュ</p></li><li><p>プログラムのコンパイル</p></li><li><p>Windows Update</p></li></ul>
</li><li><p>これらの処理では、最終的に保存するファイルの容量とは別に、一時的な作業領域が必要となる場合がある</p></li><li><p>例えば、10GBの圧縮ファイルを展開する際に、10GBの空き容量があれば必ず展開できるというわけではない</p></li><li><p>展開後のファイルサイズや、一時ファイルの作成なども考慮する必要がある</p></li><li><p>空き容量が不足していると、一時ファイルの作成などに失敗する可能性がある</p></li><li><p>結果として処理が中断されたり、アプリケーションが正常に動作しなくなったりする場合がある</p></li></ul>
<h4>3. Windows Updateなどが正常に行えなくなる</h4>
<ul><li><p>Windows Updateでは更新ファイルのダウンロードや展開、インストールなどを行う</p></li><li><p>更新処理には一定の空き容量が必要となる</p></li><li><p>空き容量が不足していると、以下のような問題が発生する可能性がある</p><ul><li><p>更新プログラムのダウンロードに失敗する</p></li><li><p>更新プログラムのインストールに失敗する</p></li><li><p>OSのアップグレードが行えない</p></li></ul>
</li><li><p>更新処理の失敗や再試行などが繰り返される場合には、バックグラウンド処理によってCPUやストレージに負荷がかかる可能性もある</p></li><li><p>セキュリティ更新を正常に適用できなくなるという点でも問題となる</p></li></ul>
<h4>4. SSDの書き込み性能が低下する場合がある</h4>
<ul><li><p>SSDとは</p><ul><li><p>Solid State Driveの略称</p></li><li><p>NAND型フラッシュメモリなどを使用してデータを保存するストレージ</p></li><li><p>HDDのような機械的に回転するディスクを使用しない</p></li><li><p>一般的にHDDよりも高速なデータアクセスが可能</p></li></ul>
</li><li><p>SSDでは、既にデータが書き込まれている領域へ新しいデータを保存する際に、内部的なデータの移動や消去などが必要になる場合がある</p></li><li><p>SSDに十分な空き領域が存在する場合</p><ul><li><p>新しいデータを書き込むための領域を確保しやすい</p></li></ul>
</li><li><p>SSDの使用容量が増加している場合</p><ul><li><p>内部的なデータの整理や消去処理などが増加する可能性がある</p></li><li><p>特に連続した書き込み処理などで性能が低下する場合がある</p></li></ul>
</li><li><p>SSDの種類やコントローラー、キャッシュ方式、使用状況などによって影響の程度は異なる</p></li><li><p>空き容量が少なくなったからといって、すべての読み込み処理まで同じように遅くなるわけではない</p></li></ul>
<h4>ガベージコレクションとは</h4>
<ul><li><p>SSD内部で不要となったデータ領域などを整理する仕組み</p></li><li><p>有効なデータを別の領域へ移動し、不要な領域を消去して再利用できる状態にするなどの処理が行われる</p></li><li><p>C#やJavaなどにおけるガベージコレクションとは別の仕組み</p></li><li><p>名称は同じだが、管理する対象が異なる</p></li></ul>
<h4>TRIMとは</h4>
<ul><li><p>OSからSSDに対して、使用されなくなったデータ領域などを通知するための仕組み</p></li><li><p>SSDが不要となった領域を把握できるようになる</p></li><li><p>SSD内部の領域管理を効率化することにつながる</p></li><li><p>ファイルを削除した瞬間に、必ずSSD内部のデータが物理的に消去されるというわけではない</p></li></ul>
<h4>オーバープロビジョニングとは</h4>
<ul><li><p>SSDが内部管理などに使用するための予備領域を確保する仕組み</p></li><li><p>データの書き込みやガベージコレクション、書き込み寿命の管理などに利用される</p></li><li><p>SSDの性能や耐久性の維持に関係する</p></li><li><p>OS上から確認できるCドライブの空き容量と、SSD内部の予備領域は同じものではない</p></li></ul>
<h4>5. HDDではファイルの断片化などが影響する場合がある</h4>
<ul><li><p>HDDとは</p><ul><li><p>Hard Disk Driveの略称</p></li><li><p>磁気ディスクを回転させ、ヘッドを使用してデータを読み書きするストレージ</p></li></ul>
</li><li><p>HDDではファイルが連続した領域に保存されず、複数の領域に分散して保存される場合がある</p></li><li><p>これをファイルの断片化（フラグメンテーション）と呼ぶ</p></li><li><p>断片化が発生すると、ファイルを読み込む際に物理的なヘッドの移動などが増え、処理速度が低下する場合がある</p></li><li><p>空き容量が少なくなると、連続した空き領域を確保しづらくなる場合もある</p></li><li><p>デフラグとは</p><ul><li><p>分散して保存されているファイルの配置などを整理する処理</p></li><li><p>HDDにおけるアクセス効率の改善などを目的として行われる</p></li></ul>
</li><li><p>SSDはHDDと異なり、物理的にヘッドを移動させる必要がない</p></li><li><p>HDDと同じ感覚でSSDに対して手動でデフラグを繰り返す必要はない</p></li><li><p>基本的にはWindowsが提供するドライブの最適化機能などを使用すること</p></li></ul>`,
      },
      {
        Title: "PCの動作速度が低下する主な原因",
        Html: `<h4>1. CPUの使用率が高い</h4>
<ul><li><p>CPUが処理を行うための能力を使い切っている状態</p></li><li><p>新しい処理を実行するために、既存の処理の完了などを待つ必要が生じる場合がある</p></li><li><p>CPUへの負荷が高くなる処理の例</p><ul><li><p>プログラムのコンパイル</p></li><li><p>動画のエンコード</p></li><li><p>大量のデータの集計</p></li><li><p>ファイルの圧縮・展開</p></li><li><p>ウイルススキャン</p></li><li><p>複雑な計算処理</p></li></ul>
</li><li><p>CPU全体の使用率が低くても、特定のCPUコアだけが高負荷になっている場合がある</p></li><li><p>シングルスレッドで実行される処理などでは、CPU全体の使用率だけではボトルネックを判断できない場合がある</p></li><li><p>Cドライブの不要なファイルを削除しても、CPUの処理能力そのものが向上するわけではない</p></li></ul>
<h4>2. メモリが不足している</h4>
<ul><li><p>同時に多数のアプリケーションを起動している場合などは、メモリの使用量が増加する</p></li><li><p>開発者の場合、以下のようなソフトウェアを同時に使用することも多い</p><ul><li><p>Visual Studio</p></li><li><p>VS Code</p></li><li><p>Webブラウザ</p></li><li><p>SQL Server</p></li><li><p>WSL2</p></li><li><p>Docker</p></li><li><p>Teams</p></li><li><p>Excel</p></li><li><p>Node.jsの開発サーバー</p></li></ul>
</li><li><p>メモリが不足すると、OSによるメモリ管理の負荷が増加したり、ストレージへのアクセスが頻繁に発生したりする場合がある</p></li><li><p>対策</p><ul><li><p>使用していないアプリケーションを終了する</p></li><li><p>不要な仮想マシンやコンテナを停止する</p></li><li><p>アプリケーションのメモリ使用量を確認する</p></li><li><p>必要に応じて物理メモリを増設する</p></li></ul>
</li><li><p>メモリの使用率が高いこと自体が必ず問題というわけではない</p></li><li><p>OSは余っているメモリをキャッシュなどとして有効活用する場合がある</p></li><li><p>利用可能なメモリ容量やページングの状況なども確認すること</p></li></ul>
<h4>3. ストレージの読み書きがボトルネックになっている</h4>
<ul><li><p>ストレージに対する読み書きが集中していると、他の処理が完了するまで待つ必要が生じる場合がある</p></li><li><p>ストレージへの負荷が高くなる処理の例</p><ul><li><p>Windows Update</p></li><li><p>ウイルススキャン</p></li><li><p>大量のファイルのコピー</p></li><li><p>データベースの操作</p></li><li><p>npm install</p></li><li><p>composer install</p></li><li><p>Gitの操作</p></li><li><p>プログラムのビルド</p></li><li><p>クラウドストレージとの同期</p></li></ul>
</li><li><p>空き容量が十分に存在していたとしても、読み書きの処理が集中すれば動作が遅くなる場合がある</p></li></ul>
<h4>ストレージの使用容量とディスク使用率は別物</h4>
<ul><li><p>ストレージの使用容量</p><ul><li><p>ファイルなどによって、どの程度の保存領域が使用されているかを表す</p></li></ul>
</li><li><p>タスクマネージャーに表示されるディスク使用率（アクティブな時間）</p><ul><li><p>ストレージが読み書きなどの処理を行っている時間の割合を表す</p></li></ul>
</li><li><p>例えば以下のような状態もあり得る</p><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">項目</th><th scope="col">状態</th></tr></thead><tbody><tr><td>SSDの全容量</td><td>500GB</td></tr><tr><td>SSDの使用容量</td><td>100GB</td></tr><tr><td>SSDの空き容量</td><td>400GB</td></tr><tr><td>ディスクのアクティブな時間</td><td>100%</td></tr></tbody></table></div>
</li><li><p>空き容量は十分に存在しているが、ストレージの読み書きが集中している状態</p></li><li><p>逆に、SSDの容量をほとんど使用していたとしても、読み書きの処理が発生していなければディスクのアクティブな時間は低くなる場合がある</p></li><li><p>ディスク使用率100%という表示は、ストレージの空き容量が0になったという意味ではない</p></li></ul>
<h4>4. バックグラウンドで多数の処理が動作している</h4>
<ul><li><p>ユーザーが直接操作していなくても、PC上では様々な処理が実行されている</p></li><li><p>例えば以下のような処理</p><ul><li><p>Windows Update</p></li><li><p>ウイルス対策ソフトによるスキャン</p></li><li><p>OneDriveなどによるファイル同期</p></li><li><p>Windows Searchによる検索インデックスの作成</p></li><li><p>アプリケーションの自動更新</p></li><li><p>バックアップ処理</p></li><li><p>常駐アプリケーション</p></li></ul>
</li><li><p>これらの処理によってCPUやメモリ、ストレージなどが使用される</p></li><li><p>PCを起動した直後だけ動作が遅い場合などは、スタートアップアプリやバックグラウンド処理が関係している可能性がある</p></li></ul>
<h4>5. PC内部の温度が高くなっている</h4>
<ul><li><p>CPUやGPUは処理を行う際に発熱する</p></li><li><p>温度が高くなりすぎると、ハードウェアを保護するために動作周波数などを抑えることがある</p></li><li><p>これをサーマルスロットリングと呼ぶ</p></li><li><p>主な原因</p><ul><li><p>冷却ファンに埃が溜まっている</p></li><li><p>排熱口が塞がれている</p></li><li><p>冷却性能が不足している</p></li><li><p>室温が高い</p></li><li><p>長時間にわたって高負荷の処理を行っている</p></li></ul>
</li><li><p>Cドライブのファイルを削除しても、冷却性能が改善するわけではない</p></li></ul>
<h4>6. 電源設定によって性能が制限されている</h4>
<ul><li><p>Windowsには消費電力と処理性能のバランスを調整する設定が存在する</p></li><li><p>ノートPCでは、バッテリー駆動時などに性能が制限される場合がある</p></li><li><p>電源設定の例</p><ul><li><p>電力効率を優先する設定</p></li><li><p>バランスを重視する設定</p></li><li><p>パフォーマンスを優先する設定</p></li></ul>
</li><li><p>電源設定を変更することで性能が改善する場合もある</p></li><li><p>ただし、消費電力や発熱量が増加する可能性もある</p></li></ul>
<h4>7. ネットワークの通信速度が遅い</h4>
<ul><li><p>Webシステムなどの動作が遅い場合、PCそのものの処理能力が原因ではない可能性もある</p></li><li><p>例えば以下のような原因</p><ul><li><p>Wi-Fiの通信状態が悪い</p></li><li><p>VPNを経由した通信が遅い</p></li><li><p>プロキシサーバーに負荷がかかっている</p></li><li><p>DNSの名前解決に時間がかかっている</p></li><li><p>接続先のWebサーバーに負荷がかかっている</p></li><li><p>DBサーバーの処理が遅い</p></li><li><p>外部APIの応答が遅い</p></li></ul>
</li><li><p>Webブラウザ上の特定のシステムだけ動作が遅い場合は、クライアント側だけでなくサーバー側についても確認する必要がある</p></li></ul>
<h4>8. ハードウェアの故障・劣化</h4>
<ul><li><p>SSDやHDDなどに問題が発生している場合、読み書き処理が遅くなることがある</p></li><li><p>データの読み込みエラーや、処理の再試行などが発生している可能性がある</p></li><li><p>特に以下のような症状が発生している場合は注意する</p><ul><li><p>ファイルの読み込みに頻繁に失敗する</p></li><li><p>ストレージが突然認識されなくなる</p></li><li><p>PCが頻繁にフリーズする</p></li><li><p>ディスク関連のエラーが記録されている</p></li><li><p>HDDから異常な音が発生する</p></li></ul>
</li><li><p>ストレージの故障が疑われる場合は、無理に負荷をかけ続けず、重要なデータのバックアップを優先すること</p></li></ul>`,
      },
      {
        Title: "実際にPCの動作が遅い場合、何を確認すれば良いのか",
        Html: `<h4>1. タスクマネージャーを起動する</h4>
<ul><li><p>以下のショートカットキーを使用する</p><p>Ctrl + Shift + Esc</p>
</li><li><p>タスクマネージャーでは以下のような情報を確認できる</p><ul><li><p>CPU使用率</p></li><li><p>メモリ使用量</p></li><li><p>ディスクのアクティブな時間</p></li><li><p>ネットワーク使用状況</p></li><li><p>GPU使用率</p></li><li><p>実行中のプロセス</p></li><li><p>スタートアップアプリ</p></li></ul>
</li><li><p>PCの動作が遅くなっているタイミングで確認することが重要</p></li><li><p>動作が正常なタイミングで確認しても、原因を特定できない場合がある</p></li></ul>
<h4>2. CPU使用率を確認する</h4>
<ul><li><p>プロセスをCPU使用率の高い順に並び替える</p></li><li><p>どのプログラムがCPUを多く使用しているのか確認する</p></li><li><p>CPU使用率が継続的に高い場合</p><ul><li><p>CPUへの負荷が原因となっている可能性がある</p></li></ul>
</li><li><p>一時的にCPU使用率が100%になること自体は異常とは限らない</p></li><li><p>コンパイルなどの重い処理を実行している場合は正常な動作である可能性もある</p></li></ul>
<h4>3. メモリの使用状況を確認する</h4>
<ul><li><p>メモリ使用量の多いプロセスを確認する</p></li><li><p>パフォーマンスタブなどから以下の情報も確認する</p><ul><li><p>使用中のメモリ</p></li><li><p>利用可能なメモリ</p></li><li><p>コミット済みメモリ</p></li><li><p>キャッシュ済みメモリ</p></li></ul>
</li><li><p>コミット済みメモリが上限に近づいている場合などは、メモリの確保に問題が発生する可能性がある</p></li><li><p>WSL2やDockerなどを使用している場合は、VmmemWSLなどのプロセスが多くのメモリを使用していることもある</p></li></ul>
<h4>4. ディスクの使用状況を確認する</h4>
<ul><li><p>ディスクのアクティブな時間を確認する</p></li><li><p>読み込み・書き込み速度を確認する</p></li><li><p>応答時間を確認する</p></li><li><p>どのプロセスがディスクへアクセスしているのか確認する</p></li><li><p>ディスクのアクティブな時間が継続的に100%となっている場合、ストレージが処理のボトルネックとなっている可能性がある</p></li><li><p>読み書き速度が低いにもかかわらず、アクティブな時間が100%となることもある</p></li><li><p>細かいファイルへの大量のアクセスや、ストレージの応答時間などが影響している可能性がある</p></li></ul>
<h4>5. Cドライブの空き容量を確認する</h4>
<ul><li><p>エクスプローラーから「PC」を表示する</p></li><li><p>Cドライブの空き容量を確認する</p></li><li><p>PowerShellを使用して確認することもできる</p><div class="code-block"><div class="code-language">powershell</div><pre><code>Get-PSDrive -Name C</code></pre></div>
</li><li><p>各ボリュームの情報を確認する場合</p><div class="code-block"><div class="code-language">powershell</div><pre><code>Get-Volume</code></pre></div>
</li><li><p>空き容量が著しく少ない場合は、一時ファイルなどの削除を検討する</p></li></ul>
<h4>6. リソースモニターを使用する</h4>
<ul><li><p>タスクマネージャーよりも詳細なリソースの使用状況を確認できる</p></li><li><p>Windowsの検索欄などからリソースモニターを起動する</p></li><li><p>または以下のコマンドを実行する</p><div class="code-block"><div class="code-language">powershell</div><pre><code>resmon</code></pre></div>
</li><li><p>主な確認項目</p><ul><li><p>CPUを使用しているプロセス</p></li><li><p>メモリの使用状況</p></li><li><p>ハードフォールトの発生状況</p></li><li><p>アクセスしているファイル</p></li><li><p>ディスクの応答時間</p></li><li><p>ネットワーク通信を行っているプロセス</p></li></ul>
</li><li><p>ハードフォールトとは</p><ul><li><p>必要なメモリページが物理メモリ上に存在せず、ストレージなどから取得する必要が生じた状態</p></li><li><p>ハードウェアの故障を意味するものではない</p></li><li><p>ページファイルだけでなく、実行ファイルやメモリマップトファイルなどからの読み込みによっても発生する</p></li></ul>
</li><li><p>ハードフォールトが発生しているという事実だけで、メモリ不足と断定することはできない</p></li></ul>`,
      },
      {
        Title: "ボトルネックとは",
        Html: `<ul><li><p>システム全体の処理性能を制限している箇所のこと</p></li><li><p>例えば以下のようなPC</p><div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ハードウェア</th><th scope="col">状態</th></tr></thead><tbody><tr><td>CPU</td><td>高性能</td></tr><tr><td>メモリ</td><td>十分な容量</td></tr><tr><td>SSD</td><td>処理能力の限界に達している</td></tr></tbody></table></div>
</li><li><p>CPUやメモリに余裕があっても、SSDからデータを読み込む処理に時間がかかっていれば、システム全体の処理速度が制限される</p></li><li><p>この場合、CPUをより高性能なものへ交換しても、大きな改善が得られない可能性がある</p></li><li><p>要は、どの部分が処理の足を引っ張っているのかを特定することが重要</p></li></ul>`,
      },
      {
        Title: "症状ごとに考えられる原因",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">症状</th><th scope="col">原因として考えられるもの</th></tr></thead><tbody><tr><td>PC全体の動作が遅い</td><td>CPU・メモリ・ストレージなどの高負荷</td></tr><tr><td>アプリケーションの起動が遅い</td><td>ストレージの性能・バックグラウンド処理</td></tr><tr><td>複数のアプリを起動すると遅くなる</td><td>メモリ不足</td></tr><tr><td>PC起動直後だけ遅い</td><td>スタートアップ・自動更新・同期処理</td></tr><tr><td>ビルド処理が遅い</td><td>CPU・ストレージ・メモリ・ビルド構成</td></tr><tr><td>npm installが遅い</td><td>ネットワーク・ストレージ・依存関係</td></tr><tr><td>SQL文の実行が遅い</td><td>DBサーバー・実行計画・ロック・インデックス</td></tr><tr><td>Webサイトの表示だけ遅い</td><td>ネットワーク・ブラウザ・サーバー</td></tr><tr><td>長時間使用すると遅くなる</td><td>発熱・メモリリークなど</td></tr><tr><td>ファイルのコピーが遅い</td><td>ストレージ・USB規格・ネットワーク</td></tr><tr><td>Windows Updateが失敗する</td><td>空き容量不足・通信障害・更新処理の不具合</td></tr><tr><td>ファイルを保存できない</td><td>空き容量不足・権限・ストレージの故障</td></tr></tbody></table></div>
<ul><li><p>上記はあくまで原因として考えられるもの</p></li><li><p>実際の原因については、リソースの使用状況やログなどから判断すること</p></li></ul>`,
      },
      {
        Title: "Cドライブにはどの程度の空き容量を残しておけば良いの？",
        Html: `<ul><li><p>一概に何GB、何%残しておけば良いとは言えない</p></li><li><p>必要となる空き容量は以下のような条件によって異なる</p><ul><li><p>ストレージの全容量</p></li><li><p>SSDやHDDの種類</p></li><li><p>Windows Updateの内容</p></li><li><p>使用しているアプリケーション</p></li><li><p>ページファイルの設定</p></li><li><p>一時ファイルの使用量</p></li><li><p>PCの用途</p></li></ul>
</li><li><p>一般的な運用上の目安として、ストレージの10～20%程度を空き容量として確保しておくという考え方もある</p></li><li><p>ただし、これはすべてのPCに適用される公式な性能保証基準ではない</p></li><li><p>例えば、容量が大きいストレージでは10%でも十分に大きな空き容量となる</p></li><li><p>逆に、容量が小さいストレージでは10%の空き容量があっても、大規模な更新処理などには不足する場合がある</p></li><li><p>割合だけでなく、実際に残っている容量と今後必要となる作業領域を考慮すること</p></li></ul>`,
      },
      {
        Title: "Cドライブの空き容量を増やす方法",
        Html: `<h4>1. Windowsのストレージ設定を使用する</h4>
<ul><li><p>Windowsの設定から以下の項目を開く</p><p>設定 → システム → ストレージ</p>
</li><li><p>主な確認内容</p><ul><li><p>インストールされているアプリケーション</p></li><li><p>一時ファイル</p></li><li><p>ドキュメント</p></li><li><p>その他のファイル</p></li><li><p>ストレージの使用状況</p></li></ul>
</li><li><p>不要な一時ファイルなどを削除できる場合がある</p></li><li><p>ダウンロードフォルダなど、必要なファイルまで削除対象となっていないか確認すること</p></li></ul>
<h4>2. ストレージセンサーを使用する</h4>
<ul><li><p>Windowsに用意されているストレージ管理機能</p></li><li><p>不要な一時ファイルや、ごみ箱内のファイルなどを設定に応じて自動的に削除することができる</p></li><li><p>削除される対象や保存期間などについては設定内容を確認すること</p></li></ul>
<h4>3. 不要なアプリケーションをアンインストールする</h4>
<ul><li><p>使用していないアプリケーションを削除することで空き容量を増やすことができる</p></li><li><p>Program Files配下のフォルダを直接削除するのではなく、Windowsのアンインストール機能などを使用すること</p></li></ul>
<h4>4. 不要な開発用データを整理する</h4>
<ul><li><p>開発者のPCでは以下のようなデータが大量に保存されている場合がある</p><ul><li><p>古いプロジェクト</p></li><li><p>ビルド成果物</p></li><li><p>使用していない依存パッケージ</p></li><li><p>古いDBバックアップ</p></li><li><p>WSLのバックアップファイル</p></li><li><p>Dockerイメージ</p></li><li><p>ログファイル</p></li><li><p>一時的に作成したCSVファイル</p></li><li><p>仮想マシンのディスクファイル</p></li></ul>
</li><li><p>復元可能であることや、業務上不要であることを確認したうえで削除すること</p></li><li><p>DBバックアップや顧客データなどは、社内の管理ルールに従って取り扱う</p></li></ul>
<h4>5. データを別のストレージへ移動する</h4>
<ul><li><p>動画や画像、バックアップファイルなどの大容量データを別のストレージへ移動することで、Cドライブの空き容量を確保できる場合がある</p></li><li><p>注意点</p><ul><li><p>アプリケーションのインストール先を無理に移動しない</p></li><li><p>Windowsのシステムファイルを移動しない</p></li><li><p>プロジェクト内のファイルパスなどに影響しないか確認する</p></li><li><p>移動先のデータについてもバックアップを考慮する</p></li></ul>
</li></ul>`,
      },
      {
        Title: "Cドライブの容量を増やすためにやってはいけないこと",
        Html: `<ul><li><p>Windowsフォルダ内のファイルを適当に削除する</p></li><li><p>System32配下のファイルを削除する</p></li><li><p>WinSxS配下のファイルを手動で削除する</p></li><li><p>pagefile.sysを直接削除する</p></li><li><p>用途の分からないシステムファイルを削除する</p></li><li><p>AppData配下のファイルを無条件に削除する</p></li><li><p>WSLの仮想ディスクファイルを直接削除する</p></li><li><p>Dockerのデータディレクトリを直接削除する</p></li><li><p>稼働中のDBのデータファイルやログファイルを削除する</p></li><li><p>必要なバックアップファイルを削除する</p></li><li><p>出所の分からないPC高速化ソフトを導入する</p></li><li><p>特にシステムファイルやDBのログファイルなどには、OSやアプリケーションの動作に必要なものが含まれている</p></li><li><p>ファイルサイズが大きいという理由だけで削除しないこと</p></li></ul>`,
      },
      {
        Title: "よくあるPCの動作速度に関する誤解",
        Html: `<h4>1. デスクトップにファイルを大量に置くとPCが遅くなる</h4>
<ul><li><p>デスクトップにファイルが存在するだけで、必ずPC全体の動作速度が低下するというわけではない</p></li><li><p>ただし、以下のような影響が発生する場合はある</p><ul><li><p>Cドライブの空き容量を消費する</p></li><li><p>大量のアイコンやサムネイルの表示処理が発生する</p></li><li><p>OneDriveなどの同期処理が発生する</p></li></ul>
</li><li><p>デスクトップ上にファイルを置くこと自体よりも、それによってどのような処理が発生しているのかが重要</p></li></ul>
<h4>2. ファイルを削除すればCPUの処理速度が上がる</h4>
<ul><li><p>基本的に別の話</p></li><li><p>ファイルを削除して空き容量を増やしても、CPUの性能そのものが向上するわけではない</p></li><li><p>空き容量不足が原因となっていた問題が解消されることはある</p></li></ul>
<h4>3. メモリの使用率が高いのは必ず異常</h4>
<ul><li><p>必ずしも異常ではない</p></li><li><p>OSは余っているメモリをキャッシュなどとして利用する</p></li><li><p>必要に応じて再利用できるメモリも存在する</p></li><li><p>メモリの使用率だけでなく、利用可能なメモリやページング、アプリケーションの動作状況なども確認すること</p></li></ul>
<h4>4. ページファイルを無効にすればPCが速くなる</h4>
<ul><li><p>必ずしも速くなるわけではない</p></li><li><p>ページファイルを無効にすると、システムが確保できるコミット済みメモリの上限などに影響する</p></li><li><p>アプリケーションの異常終了やメモリ不足などにつながる可能性がある</p></li><li><p>特別な理由がない限り、Windowsによる自動管理を使用する方が適切な場合が多い</p></li></ul>
<h4>5. SSDの容量を増やせば必ずPCが速くなる</h4>
<ul><li><p>SSDの容量と性能は別の要素</p></li><li><p>容量が大きいSSDの方が書き込み性能などに優れている製品も存在する</p></li><li><p>ただし、容量が大きいという理由だけで必ず高速になるわけではない</p></li><li><p>SSDの性能には以下のような内容も関係する</p><ul><li><p>接続インターフェース</p></li><li><p>コントローラー</p></li><li><p>NANDフラッシュメモリの種類</p></li><li><p>キャッシュ</p></li><li><p>内部の並列処理</p></li><li><p>ファームウェア</p></li><li><p>温度</p></li></ul>
</li></ul>
<h4>6. 再起動すればPCが速くなる</h4>
<ul><li><p>再起動によって一時的に改善する場合はある</p></li><li><p>例えば以下のような問題</p><ul><li><p>メモリリーク</p></li><li><p>不要なプロセスの残存</p></li><li><p>アプリケーションの一時的な不具合</p></li><li><p>ドライバの一時的な不具合</p></li><li><p>リソースが適切に解放されていない</p></li></ul>
</li><li><p>再起動によってこれらの状態がリセットされる場合がある</p></li><li><p>ただし、ストレージの容量不足やハードウェアの故障、アプリケーションの根本的な不具合などが解消されるとは限らない</p></li><li><p>詳細については「再起動すれば直るぞオジサン」の項目を参照</p></li></ul>`,
      },
      {
        Title: "PCの動作が遅い場合の調査手順",
        Html: `<ul><li><p>1. 何の動作が遅いのか確認する</p><ul><li><p>PC全体なのか</p></li><li><p>特定のアプリケーションなのか</p></li><li><p>特定のWebシステムなのか</p></li></ul>
</li><li><p>2. いつから動作が遅くなったのか確認する</p><ul><li><p>PC起動直後からなのか</p></li><li><p>特定のアプリケーションを起動した後なのか</p></li><li><p>ソフトウェアの更新後なのか</p></li><li><p>長時間使用した後なのか</p></li></ul>
</li><li><p>3. タスクマネージャーを確認する</p><ul><li><p>CPU</p></li><li><p>メモリ</p></li><li><p>ディスク</p></li><li><p>GPU</p></li><li><p>ネットワーク</p></li></ul>
</li><li><p>4. 負荷の高いプロセスを特定する</p></li><li><p>5. Cドライブの空き容量を確認する</p></li><li><p>6. 必要に応じてリソースモニターなどで詳細を確認する</p></li><li><p>7. アプリケーションやOSのログなどを確認する</p></li><li><p>8. 原因として考えられる内容を整理する</p></li><li><p>9. 原因に応じた対策を行う</p></li><li><p>10. 対策前後の動作速度を比較する</p></li><li><p>何となく不要なファイルを削除したり、ソフトウェアを終了したりするのではなく、原因を特定してから対策を行うことが望ましい</p></li></ul>`,
      },
      {
        Title: "状況に応じた対策",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">確認された問題</th><th scope="col">対策の例</th></tr></thead><tbody><tr><td>CPUの処理能力が不足している</td><td>高負荷な処理の削減・CPUの性能向上</td></tr><tr><td>メモリが不足している</td><td>不要なプロセスの停止・メモリの増設</td></tr><tr><td>ストレージの空き容量が不足している</td><td>不要なファイルの整理・ストレージの増設</td></tr><tr><td>ストレージの読み書きが遅い</td><td>I/O処理の見直し・SSDへの交換など</td></tr><tr><td>ネットワークが遅い</td><td>通信経路・回線・Wi-Fiなどの確認</td></tr><tr><td>CPUやGPUの温度が高い</td><td>冷却環境の改善</td></tr><tr><td>バックグラウンド処理が多い</td><td>不要な常駐ソフトなどの見直し</td></tr><tr><td>アプリケーションに不具合がある</td><td>不具合の調査・修正・更新</td></tr><tr><td>ハードウェアが故障している</td><td>データのバックアップ・修理・交換</td></tr></tbody></table></div>
<ul><li><p>問題に対して適切な対策を行うこと</p></li><li><p>CPUが原因となっているにもかかわらずストレージを増設しても、期待する改善が得られない可能性がある</p></li></ul>`,
      },
      {
        Title: "結局のところ、Cドライブの容量不足が原因なのか",
        Html: `<ul><li><p>原因となる場合はあるが、Cドライブの空き容量を確認しただけでは原因を特定できない</p></li><li><p>Cドライブの容量不足によって処理速度の低下が発生しているケースが多いので、大抵は「Cドライブの容量不足」として片づけられるだけで、確定的な原因とは限らない</p></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul><li><p>Cドライブの空き容量不足によってPCの動作が遅くなる場合はある</p></li><li><p>ページファイルの拡張や一時ファイルの作成などに影響する場合がある</p></li><li><p>SSDでは空き領域の減少によって書き込み性能が低下する場合がある</p></li><li><p>HDDではファイルの断片化などが影響する場合がある</p></li><li><p>ストレージの使用容量とディスクのアクティブな時間は別のもの</p></li><li><p>CPU・メモリ・ストレージ・ネットワークなど、様々な要素がPCの動作速度に関係する</p></li><li><p>タスクマネージャーなどを使用して、ボトルネックを特定することが重要</p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-1",
    Title: "再起動すれば直るぞオジサン「再起動すれば直るぞ」",
    CategoryId: "computer",
    IntroHtml: ``,
    Sections: [
      {
        Title: "なぜPCの不具合は再起動すれば直る場合が多いのか",
        Html: `<ul><li><p>PCの動作がおかしくなった際に、再起動を行うことで正常に動作するようになる場合がある</p></li><li><p>例えば以下のような不具合</p>
<ul><li><p>PCの動作が異常に重い</p></li><li><p>アプリケーションが正常に起動しない</p></li><li><p>インターネットに接続できない</p></li><li><p>USB機器が認識されない</p></li><li><p>ファイルを削除できない</p></li><li><p>音が出なくなった</p></li><li><p>画面の表示がおかしい</p></li></ul></li><li><p>なぜ再起動によって解決する場合があるのか</p>
<ul><li><p>PCの再起動によって、実行中のプログラムやOSの内部状態などが終了・初期化されるため</p></li><li><p>一時的に発生していた異常な状態が解消され、正常な初期状態から処理を開始できる場合がある</p></li><li><p>要は、PCが動作している間に発生した一時的な問題を一度リセットすることができる</p></li></ul></li></ul>`,
      },
      {
        Title: "そもそもPCが動作している間に何が起きているのか",
        Html: `<ul><li><p>PCでは、ユーザーが起動しているアプリケーション以外にも様々なプログラムが動作している</p>
<ul><li><p>OSのカーネル</p></li><li><p>デバイスドライバ</p></li><li><p>バックグラウンドサービス</p></li><li><p>セキュリティソフト</p></li><li><p>ネットワーク関連のプログラム</p></li><li><p>Webブラウザ</p></li><li><p>その他のアプリケーション</p></li></ul></li><li><p>これらのプログラムは、CPUやメモリ、ストレージなどのリソースを使用して動作している</p></li><li><p>また、プログラム同士で通信を行ったり、ファイルやネットワーク接続などを共有したりすることもある</p></li><li><p>PCを使用している間に、一部のプログラムが異常な状態になることがある</p></li><li><p>再起動を行うことで、そのような状態が解消される場合がある</p></li></ul>`,
      },
      {
        Title: "再起動によってメモリリークが解消される場合がある",
        Html: `<ul><li><p>メモリリークとは</p>
<ul><li><p>プログラムが確保したメモリのうち、不要となったメモリなどが適切に解放されず、使用可能なメモリが減少していく問題</p></li><li><p>Leakは漏れるという意味</p></li></ul></li><li><p>例えば、あるアプリケーションが処理を行うたびにメモリを確保しているとする</p>
<ul><li><p>本来であれば、処理が終了した際などに不要なメモリを解放する必要がある</p></li><li><p>しかし、プログラムの不具合などによって不要なメモリが解放されない場合がある</p></li><li><p>同じ処理が繰り返されることで、メモリ使用量が増加していく</p></li></ul></li><li><p>メモリが不足すると、OSはストレージなどを使用してメモリ不足に対応しようとする場合がある</p></li><li><p>ストレージへのアクセスが増加することで、PCの動作が重くなる可能性がある</p></li><li><p>アプリケーションが正常に動作できなくなる場合もある</p></li><li><p>PCを再起動すると、実行中のプロセスなどが終了する</p></li><li><p>それに伴って、各プロセスが確保していたメモリなどが解放される</p></li><li><p>再起動後にメモリ使用量が正常な状態に戻る場合がある</p></li><li><p>ただし、再起動によってメモリリークの原因となっているプログラムの不具合が修正されるわけではない</p></li><li><p>同じアプリケーションを使用し続けることで、再度問題が発生する可能性がある</p></li><li><p>ちなみに、メモリ使用量が多いからといって必ずメモリリークが発生しているわけではない</p>
<ul><li><p>OSやアプリケーションがキャッシュなどの目的でメモリを使用している場合もある</p></li></ul></li></ul>`,
      },
      {
        Title: "再起動によって異常な状態になったプロセスが終了する",
        Html: `<ul><li><p>プロセスとは</p>
<ul><li><p>実行中のプログラムのこと</p></li><li><p>Webブラウザやエディタなどのアプリケーションを起動すると、そのアプリケーションに関連するプロセスが生成される</p></li></ul></li><li><p>スレッドとは</p>
<ul><li><p>プロセス内で処理を実行するための単位</p></li><li><p>1つのプロセス内で複数のスレッドが動作する場合もある</p></li></ul></li><li><p>プログラムの不具合などによって、以下のような状態が発生する場合がある</p>
<ul><li><p>無限ループによって処理が終了しない</p></li><li><p>他の処理の終了を待ち続けている</p></li><li><p>CPUを異常に消費している</p></li><li><p>アプリケーションが応答しなくなっている</p></li><li><p>バックグラウンドで不要な処理が動作し続けている</p></li></ul></li><li><p>アプリケーションが正常に終了できない場合でも、プロセスを終了させることで問題が解消される場合がある</p></li><li><p>PCを再起動すると、通常は実行中のプロセスが終了する</p></li><li><p>再起動後にアプリケーションを起動すると、新しいプロセスとして正常な初期状態から処理を開始できる</p></li></ul>`,
      },
      {
        Title: "再起動によってファイルやリソースに対するロックが解放される",
        Html: `<ul><li><p>プログラムはファイルなどを操作する際に、他のプログラムによる操作を制限する場合がある</p></li><li><p>例えば、あるアプリケーションがファイルを開いている状態では、別のアプリケーションから削除や更新が行えない場合がある</p></li><li><p>Windowsでは、ファイルを削除しようとした際に以下のようなエラーが表示されることがある</p>
<ul><li><p>別のプログラムがこのファイルを開いているため、操作を完了できません</p></li></ul></li><li><p>ファイルを使用しているアプリケーションが正常に終了していない場合などには、ファイルの使用状態が継続する可能性がある</p></li><li><p>再起動によってプロセスが終了すると、そのプロセスが保持していたファイルハンドルなどが解放される</p></li><li><p>これによって、削除できなかったファイルを削除できるようになる場合がある</p></li><li><p>ファイルハンドルとは</p>
<ul><li><p>OSが管理しているファイルなどのリソースにアクセスするための識別情報</p></li><li><p>プログラムがファイルを開く際などに使用される</p></li></ul></li><li><p>ファイルだけでなく、以下のようなリソースについても同様の問題が発生する場合がある</p>
<ul><li><p>ネットワーク接続</p></li><li><p>共有メモリ</p></li><li><p>排他制御用のオブジェクト</p></li><li><p>デバイスへのアクセス</p></li></ul></li><li><p>ただし、アプリケーションがストレージ上に独自のロックファイルなどを作成している場合は、再起動後も残っている可能性がある</p></li></ul>`,
      },
      {
        Title:
          "再起動によってデッドロックや処理の待機状態が解消される場合がある",
        Html: `<ul><li><p>デッドロックとは</p>
<ul><li><p>複数の処理がお互いの処理が終了するのを待ち続け、どちらの処理も完了できなくなる状態</p></li></ul></li><li><p>デッドロックはDBだけでなく、一般的なプログラム内でも発生することがある</p></li><li><p>例えば以下のような状況</p>
<ul><li><p>処理Aがリソース1を使用している</p></li><li><p>処理Bがリソース2を使用している</p></li><li><p>処理Aはリソース2が解放されるのを待っている</p></li><li><p>処理Bはリソース1が解放されるのを待っている</p></li></ul></li><li><p>どちらの処理もリソースを解放できないため、処理が進まなくなってしまう</p></li><li><p>アプリケーションが応答しなくなる原因の1つとなる</p></li><li><p>再起動によって関連するプロセスなどが終了すると、保持していたリソースが解放され、待機状態も解消される</p></li><li><p>ただし、デッドロックの原因となっているコードや設計が修正されるわけではない</p></li></ul>`,
      },
      {
        Title: "再起動によってOSやアプリケーションの内部状態が初期化される",
        Html: `<ul><li><p>プログラムは動作中に様々な情報を内部で管理している</p>
<ul><li><p>現在の処理状況</p></li><li><p>ユーザーの操作状態</p></li><li><p>通信の状態</p></li><li><p>一時的なデータ</p></li><li><p>処理の途中経過</p></li><li><p>他のプログラムとの接続情報</p></li></ul></li><li><p>プログラムの不具合や想定外の操作などによって、これらの情報が矛盾した状態になる場合がある</p></li><li><p>例えば以下のような状況</p>
<ul><li><p>実際には通信が切断されているのに、プログラム側では接続中として管理している</p></li><li><p>処理が異常終了しているのに、プログラム側では実行中として管理している</p></li><li><p>本来であれば解除されるべきフラグが解除されていない</p></li></ul></li><li><p>このような状態になると、正常な処理を継続できなくなる可能性がある</p></li><li><p>再起動を行うことで、一時的な内部状態などが初期化される</p></li><li><p>これによって正常に動作できるようになる場合がある</p></li><li><p>プログラミングにおいても、変数やオブジェクトが想定外の状態になることがある</p></li><li><p>PC全体の再起動も、大まかには異常な内部状態を持つ処理を終了させ、初期状態から実行し直すという考え方</p></li></ul>`,
      },
      {
        Title: "再起動によってデバイスドライバが再初期化される",
        Html: `<ul><li><p>デバイスドライバとは</p>
<ul><li><p>OSがハードウェアなどを操作するために使用するソフトウェア</p></li><li><p>例えば以下のような機器を制御する</p>
<ul><li><p>グラフィックボード</p></li><li><p>サウンドデバイス</p></li><li><p>ネットワークアダプター</p></li><li><p>USB機器</p></li><li><p>プリンター</p></li></ul></li></ul></li><li><p>デバイスドライバやハードウェアとの通信に問題が発生すると、機器が正常に動作しなくなる場合がある</p></li><li><p>例えば以下のような不具合</p>
<ul><li><p>音が出ない</p></li><li><p>Wi-Fiに接続できない</p></li><li><p>USB機器が認識されない</p></li><li><p>外部ディスプレイが正常に表示されない</p></li></ul></li><li><p>PCを再起動することで、デバイスドライバが再度読み込まれたり、ハードウェアとの通信が再初期化されたりする</p></li><li><p>これによって正常に動作するようになる場合がある</p></li><li><p>ただし、デバイスドライバ自体に不具合が存在している場合は、再度同じ問題が発生する可能性がある</p></li><li><p>ハードウェアが物理的に故障している場合などは、再起動によって根本的に解決することはできない</p></li></ul>`,
      },
      {
        Title: "再起動によってバックグラウンドサービスが再起動される",
        Html: `<ul><li><p>OSでは様々なサービスやデーモンなどがバックグラウンドで動作している</p></li><li><p>例えば以下のようなもの</p>
<ul><li><p>ネットワーク関連サービス</p></li><li><p>印刷関連サービス</p></li><li><p>Windows Update関連サービス</p></li><li><p>データベースサービス</p></li><li><p>Webサーバー</p></li><li><p>セキュリティ関連サービス</p></li></ul></li><li><p>これらのサービスが正常に動作していない場合、そのサービスに依存しているアプリケーションなども正常に動作できなくなる可能性がある</p></li><li><p>PCを再起動すると、起動時に実行するよう設定されているサービスなどが再度起動される</p></li><li><p>これによって、正常に動作していなかったサービスが復旧する場合がある</p></li><li><p>ただし、問題となっているサービスを特定できているのであれば、PC全体を再起動する必要がない場合もある</p></li><li><p>Linuxにおけるサービスの再起動例</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>sudo systemctl restart nginx</code></pre></div></li><li><p>Nginxに問題が発生している場合などに、Nginxのサービスだけを再起動することができる</p></li><li><p>サービスの状態を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>systemctl status nginx</code></pre></div></li><li><p>サービスのログを確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>journalctl -u nginx</code></pre></div></li><li><p>上記はsystemdを使用している環境を想定したコマンド</p></li><li><p>本番環境ではサービスを再起動することによって利用者に影響が発生する場合があるため、安易に実行しないこと</p></li></ul>`,
      },
      {
        Title: "再起動によってネットワーク接続などが再初期化される",
        Html: `<ul><li><p>PCがネットワーク通信を行う際には、様々な情報を管理している</p>
<ul><li><p>IPアドレス</p></li><li><p>DNSのキャッシュ</p></li><li><p>TCP接続の状態</p></li><li><p>ネットワークアダプターの状態</p></li><li><p>ルーティング情報</p></li></ul></li><li><p>一時的な通信障害などによって、これらの情報や接続状態に問題が発生する場合がある</p></li><li><p>PCの再起動によってネットワーク関連の処理が再初期化される</p></li><li><p>DHCPによるIPアドレスの取得や確認、ネットワーク接続の確立などが再度行われる場合がある</p></li><li><p>これによって通信障害が解消されることがある</p></li><li><p>ただし、通信障害の原因がPC側に存在するとは限らない</p>
<ul><li><p>Wi-Fiルーターの不具合</p></li><li><p>インターネット回線の障害</p></li><li><p>DNSサーバーの障害</p></li><li><p>接続先のWebサーバーの障害</p></li></ul></li><li><p>このような場合は、PCを再起動しても解決しない可能性がある</p></li><li><p>WindowsでDNSキャッシュを削除するコマンド</p>
<div class="code-block"><div class="code-language">bat</div><pre><code>ipconfig /flushdns</code></pre></div></li><li><p>DNSのキャッシュに問題がある場合などには、PC全体を再起動せずに解決できることもある</p></li><li><p>ただし、インターネットに接続できない原因が必ずDNSにあるというわけではない</p></li></ul>`,
      },
      {
        Title: "再起動によって一時的なキャッシュなどが初期化される",
        Html: `<ul><li><p>OSやアプリケーションは、処理速度を向上させるためにキャッシュを使用している</p></li><li><p>キャッシュされた情報が古かったり、正常ではない状態になっていたりすると、意図しない動作が発生する場合がある</p></li><li><p>再起動によってメモリ上の一時的なキャッシュなどが失われ、必要な情報が再取得されることがある</p></li><li><p>これによって正常に動作するようになる場合がある</p></li><li><p>ただし、ストレージなどに保存されているキャッシュは、再起動後も残る場合がある</p></li><li><p>ブラウザキャッシュやアプリケーションのキャッシュファイルなどは、再起動しただけですべて削除されるわけではない</p></li><li><p>問題の原因に応じて、個別にキャッシュを削除する必要がある場合もある</p></li></ul>`,
      },
      {
        Title: "再起動によってOSやアプリケーションの更新内容が反映される",
        Html: `<ul><li><p>Windows UpdateなどによってOSの更新が行われた場合、再起動が必要となることがある</p></li><li><p>OSやドライバなどの一部のファイルは、現在動作しているプログラムによって使用されている</p></li><li><p>そのため、使用中のファイルを即座に置き換えることが難しい場合がある</p></li><li><p>再起動を行うことで、更新されたファイルなどを使用して処理を開始できる</p></li><li><p>更新内容に不具合の修正が含まれている場合は、再起動によって問題が解消されることがある</p></li><li><p>アプリケーションの設定変更についても同様</p>
<ul><li><p>環境変数の変更</p></li><li><p>設定ファイルの変更</p></li><li><p>ライブラリの更新</p></li><li><p>Webサーバーの設定変更</p></li></ul></li><li><p>プログラムの起動時にのみ設定値を読み込んでいる場合は、再起動することで設定内容が反映される</p></li></ul>`,
      },
      {
        Title: "Windowsのシャットダウンと再起動は同じなのか",
        Html: `<ul><li><p>実は必ずしも同じではない</p></li><li><p>Windowsには高速スタートアップ（Fast Startup）という機能が存在する</p></li><li><p>高速スタートアップが有効な環境では、通常のシャットダウン時にOSのカーネルやデバイスドライバなどの状態をストレージに保存する</p></li><li><p>次回PCを起動した際に、保存しておいた状態を利用することで起動時間を短縮している</p></li><li><p>高速スタートアップを使用したシャットダウン</p>
<ul><li><p>ユーザーのセッションなどを終了する</p></li><li><p>カーネルやデバイスドライバなどの状態を保存する</p></li><li><p>次回起動時に保存していた状態を利用する</p></li></ul></li><li><p>再起動</p>
<ul><li><p>高速スタートアップによる状態の復元を使用せず、OSのカーネルなどを起動し直す</p></li></ul></li><li><p>そのため、Windowsの動作に問題が発生している場合は、通常のシャットダウンと起動を行うよりも、再起動を行った方が適切な場合がある</p></li><li><p>高速スタートアップが無効となっている場合などは、動作が異なる</p></li></ul>`,
      },
      {
        Title: "スリープ・休止状態・シャットダウン・再起動の違い",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">操作</th><th scope="col">主な動作</th></tr></thead><tbody><tr><td>スリープ</td><td>実行中の状態を維持したまま低消費電力状態にする</td></tr><tr><td>休止状態</td><td>実行中の状態をストレージに保存して電源を切る</td></tr><tr><td>シャットダウン</td><td>アプリケーションやOSなどを終了して電源を切る</td></tr><tr><td>再起動</td><td>OSなどを終了し、再度起動する</td></tr></tbody></table></div>
<ul><li><p>スリープや休止状態では、PCを使用していた際の状態が維持・復元される</p></li><li><p>そのため、一時的な不具合が発生している場合には、その状態まで維持されてしまう可能性がある</p></li><li><p>シャットダウンについても、高速スタートアップが有効な場合は一部の状態が保存される</p></li><li><p>PCの内部状態を初期化したい場合には、再起動が適切となる場合がある</p></li></ul>`,
      },
      {
        Title: "PC全体を再起動する必要があるのか",
        Html: `<ul><li><p>問題の原因によっては、PC全体を再起動しなくても解決できる場合がある</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">不具合</th><th scope="col">対応例</th></tr></thead><tbody><tr><td>特定のアプリケーションが応答しない</td><td>アプリケーションを再起動する</td></tr><tr><td>Webサイトの表示がおかしい</td><td>ページを再読み込みする</td></tr><tr><td>ブラウザの動作がおかしい</td><td>ブラウザを再起動する</td></tr><tr><td>Nginxの動作がおかしい</td><td>Nginxの状態やログを確認し、必要に応じて再起動する</td></tr><tr><td>DB接続に問題がある</td><td>接続情報や接続先の状態を確認する</td></tr><tr><td>USB機器が認識されない</td><td>USB機器を接続し直す</td></tr><tr><td>Wi-Fiに接続できない</td><td>ネットワーク接続を確立し直す</td></tr><tr><td>環境変数の変更が反映されない</td><td>ターミナルや対象のアプリケーションを起動し直す</td></tr><tr><td>OS全体の動作がおかしい</td><td>PCを再起動する</td></tr></tbody></table></div>
<ul><li><p>問題が発生している範囲を特定できているのであれば、その部分だけを再起動した方が効率的な場合もある</p></li></ul>`,
      },
      {
        Title: "WSLも再起動することができる",
        Html: `<ul><li><p>Windows上でLinux環境を動作させるための仕組みであるWSLでも、Windows全体を再起動せずにWSLの環境を停止することができる</p></li><li><p>起動中のWSLディストリビューションを確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code>wsl --list --verbose</code></pre></div></li><li><p>特定のディストリビューションを停止する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code>wsl --terminate Ubuntu</code></pre></div></li><li><p>起動中のWSLディストリビューションやWSL 2の仮想マシンなどを停止する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code>wsl --shutdown</code></pre></div></li><li><p>その後、WSLを再度起動することで環境が再初期化される</p></li><li><p>ネットワークやリソース管理などに関する一時的な問題が解消される場合がある</p></li><li><p>ただし、WSL上で動作しているアプリケーションやサービスも停止されるため注意</p></li></ul>`,
      },
      {
        Title: "再起動しても解決しない問題",
        Html: `<ul><li><p>再起動は万能というわけではない</p></li><li><p>以下のような問題については、再起動を行っても根本的には解決しない</p>
<ul><li><p>ハードウェアの物理的な故障</p></li><li><p>SSDやHDDの劣化</p></li><li><p>ストレージの空き容量不足</p></li><li><p>プログラム自体の不具合</p></li><li><p>データベースに保存されているデータの不整合</p></li><li><p>設定ファイルの記述誤り</p></li><li><p>ファイルのアクセス権限に関する問題</p></li><li><p>ウイルスやマルウェアへの感染</p></li><li><p>外部サービスの障害</p></li><li><p>インターネット回線の障害</p></li></ul></li><li><p>ストレージ上に保存されている設定値やデータなどは、通常、再起動しただけでは初期化されない</p></li><li><p>問題の原因が永続的なデータや設定などに存在する場合は、原因に対して直接対応する必要がある</p></li></ul>`,
      },
      {
        Title: "再起動したら直った ➝ 原因が解決したというわけではない",
        Html: `<ul><li><p>例えば、メモリリークが発生しているアプリケーションが存在するとする</p></li><li><p>再起動によってメモリ使用量が正常な状態に戻ったとしても、メモリリークの原因となっているコードは修正されていない</p></li><li><p>同じアプリケーションを長時間使用すれば、再びメモリ使用量が増加する可能性がある</p></li><li><p>再起動によって解消されたのは、発生していた症状であって、問題の原因とは限らない</p></li><li><p>このように一時的に正常な状態へ戻すための対応を暫定対応と呼ぶことがある</p></li><li><p>暫定対応</p>
<ul><li><p>現在発生している問題を一時的に解消するための対応</p></li><li><p>例えば、メモリ不足によって動作しなくなったアプリケーションを再起動するなど</p></li></ul></li><li><p>恒久対応</p>
<ul><li><p>問題が再発しないように根本的な原因を解消するための対応</p></li><li><p>例えば、メモリリークが発生しているコードを修正するなど</p></li></ul></li><li><p>業務システムの運用・保守では、暫定対応と恒久対応を区別して考えることが重要</p></li></ul>`,
      },
      {
        Title: "再起動する前に確認しておいた方が良いこと",
        Html: `<ul><li><p>再起動によって一時的な問題が解消される一方で、障害調査に必要な情報が失われる可能性もある</p></li><li><p>特に業務システムや本番サーバーなどでは、問題の発生状況を記録しておくことが重要</p></li><li><p>主な確認事項</p>
<ul><li><p>不具合が発生した日時</p></li><li><p>不具合が発生する直前に行った操作</p></li><li><p>表示されたエラーメッセージ</p></li><li><p>CPU使用率</p></li><li><p>メモリ使用量</p></li><li><p>ストレージの空き容量</p></li><li><p>ネットワークの通信状況</p></li><li><p>実行中のプロセス</p></li><li><p>アプリケーションログ</p></li><li><p>OSのイベントログ</p></li><li><p>サービスの稼働状況</p></li></ul></li><li><p>Windowsで確認する際に使用できる主なツール</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ツール</th><th scope="col">用途</th></tr></thead><tbody><tr><td>タスクマネージャー</td><td>CPU・メモリ・プロセスなどの確認</td></tr><tr><td>リソースモニター</td><td>リソースの詳細な使用状況の確認</td></tr><tr><td>イベントビューアー</td><td>OSやアプリケーションのログの確認</td></tr><tr><td>信頼性モニター</td><td>アプリケーションの異常終了や障害履歴の確認</td></tr></tbody></table></div></li><li><p>Linuxで確認する際に使用できる主なコマンド</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">コマンド</th><th scope="col">用途</th></tr></thead><tbody><tr><td>top</td><td>CPU・メモリ・プロセスなどの確認</td></tr><tr><td>ps</td><td>プロセス情報の確認</td></tr><tr><td>free -h</td><td>メモリの使用状況の確認</td></tr><tr><td>df -h</td><td>ストレージの使用状況の確認</td></tr><tr><td>uptime</td><td>稼働時間やロードアベレージの確認</td></tr><tr><td>ss -tulpn</td><td>ネットワークの待受ポートなどの確認</td></tr><tr><td>journalctl</td><td>systemdのジャーナルログの確認</td></tr><tr><td>dmesg</td><td>カーネルのメッセージの確認</td></tr></tbody></table></div></li><li><p>PCを再起動しても、ストレージに保存されているログなどは残る場合が多い</p></li><li><p>ただし、メモリ上の状態や実行中のプロセス、現在の通信状態などは失われる可能性がある</p></li><li><p>不具合が頻繁に発生する場合は、再起動する前に可能な範囲で原因調査を行うこと</p></li></ul>`,
      },
      {
        Title: "本番環境で安易に再起動してはいけない理由",
        Html: `<ul><li><p>本番環境のサーバーを再起動すると、システムの利用者に影響を与える可能性がある</p></li><li><p>例えば以下のような影響</p>
<ul><li><p>Webシステムにアクセスできなくなる</p></li><li><p>実行中のバッチ処理が中断される</p></li><li><p>処理途中のデータが失われる</p></li><li><p>メモリ上に保存されているセッション情報が失われる</p></li><li><p>外部システムとの連携処理が中断される</p></li><li><p>サーバーが正常に起動しなくなる</p></li></ul></li><li><p>再起動を行う前に、以下のような内容を確認することが望ましい</p>
<ul><li><p>現在システムを利用しているユーザーが存在するか</p></li><li><p>バッチ処理などが動作していないか</p></li><li><p>再起動による影響範囲</p></li><li><p>再起動後にサービスが自動的に起動するか</p></li><li><p>障害調査に必要な情報が保存されているか</p></li><li><p>再起動について関係者の承認が得られているか</p></li></ul></li><li><p>再起動後は、システムが正常に復旧していることを確認する必要がある</p></li><li><p>サーバーが起動したからといって、すべてのアプリケーションやサービスが正常に動作しているとは限らない</p></li></ul>`,
      },
      {
        Title: "まとめ：あのオジサン達は正しいのか",
        Html: `<ul><li><p>一時的な不具合に対する対処方法としては正しい</p></li><li><p>再起動によって以下のような効果が得られる場合がある</p>
<ul><li><p>メモリやリソースが解放される</p></li><li><p>異常な状態になったプロセスが終了する</p></li><li><p>ファイルなどに対するロックが解放される</p></li><li><p>プログラムの内部状態が初期化される</p></li><li><p>デバイスドライバが再初期化される</p></li><li><p>バックグラウンドサービスが再起動される</p></li><li><p>ネットワーク接続が再初期化される</p></li><li><p>更新されたOSや設定などが反映される</p></li></ul></li><li><p>ただし、問題の原因そのものが解決されたとは限らない</p></li><li><p>同じ不具合が繰り返し発生するのであれば、再起動だけで対応するのではなく原因を調査する必要がある</p></li><li><p>要は、再起動は有効な暫定対応の1つであり、万能な対応ではないということ</p></li><li><p>参考サイト</p>
<ul><li><p><a href="https://learn.microsoft.com/ja-jp/windows/wsl/basic-commands" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/windows/wsl/basic-commands</a></p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-42",
    Title:
      "「バックアップを作る前にデータ入れ替えをしちゃった！」➝ 退職代行で辞める前にやっておくこと",
    CategoryId: "database",
    IntroHtml: `<ul>
<li><p>システムの運用・保守では、誤ってデータを削除したり、更新したりしてしまうことがある</p>
</li>
<li><p>自分も、本番ではないが検証環境・開発環境のデータを数千件消し飛ばしたことがある</p>
</li>
<li><p>バックアップを取得せずにデータを更新してしまったとしても、復旧できる可能性は残されている</p>
<ul>
<li><p>残っていない場合が多いが</p>
</li></ul>
</li>
<li><p>焦って別のSQL文を実行したり、サーバーを再起動したりすると状況が悪化する可能性がある</p>
</li>
<li><p>現在の状況を確認し、被害を拡大させないことが重要</p>
</li></ul>`,
    Sections: [
      {
        Title: "1. トランザクションが終了していないか確認する",
        Html: `<ul>
<li><p>トランザクションを使用してデータの更新を行っている場合、まだCOMMITを行っていなければROLLBACKによって変更内容を取り消せる可能性がある</p>
</li>
<li><p>注意点</p>
<ul>
<li><p>誤操作を行った際と同じDB接続で確認する必要がある</p>
</li>
<li><p>既にCOMMITされている場合は、単純にROLLBACKを実行しても元に戻すことはできない</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "2. 余計な操作を行わない",
        Html: `<ul>
<li><p>誤ってデータを削除・更新してしまった場合、焦って元の状態に戻そうとしないこと</p>
<ul>
<li><p>自分はこれで検証環境のデータを数千件消し飛ばしたことがある</p>
</li></ul>
</li>
<li><p>正確な更新前のデータが分からない状態でUPDATE文やINSERT文を実行すると、被害が拡大する可能性がある</p>
</li>
<li><p>特に避けるべき行為</p>
<ul>
<li><p>記憶を頼りにデータを復元する</p>
</li>
<li><p>原因が分からないまま同じSQL文を再度実行する</p>
</li>
<li><p>データベースを再起動する</p>
</li>
<li><p>トランザクションログなどを削除する</p>
</li>
<li><p>古いバックアップを本番DBに直接上書きする</p>
</li>
<li><p>エラーや操作履歴などを削除する</p>
</li>
<li><p>誰にも報告せずに復旧作業を進める</p>
</li></ul>
</li>
<li><p>他の人による更新が続くことで復旧が難しくなる場合もある</p>
</li>
<li><p>必要に応じて、管理者と相談したうえで対象機能やバッチ処理などを一時的に停止する</p>
</li></ul>`,
      },
      {
        Title: "3. 実行したSQL文や状況を記録する",
        Html: `<ul>
<li><p>障害調査や復旧作業に必要となる情報を記録する</p>
</li>
<li><p>主な記録内容</p>
<ul>
<li><p>作業を行った日時</p>
</li>
<li><p>誤操作が発生した日時</p>
</li>
<li><p>接続先のサーバー</p>
</li>
<li><p>データベース名</p>
</li>
<li><p>テーブル名</p>
</li>
<li><p>実行したSQL文</p>
</li>
<li><p>SQL文に指定した条件</p>
</li>
<li><p>SQL文の実行結果</p>
</li>
<li><p>更新・削除されたデータ件数</p>
</li>
<li><p>COMMITの有無</p>
</li>
<li><p>誤操作後に実行した処理</p>
</li>
<li><p>表示されたエラーメッセージ</p>
</li></ul>
</li>
<li><p>SSMSなどで実行したSQL文が残っている場合は、保存しておくこと</p>
</li>
<li><p>操作履歴やアプリケーションログなどについても、可能な範囲で保全する</p>
</li></ul>`,
      },
      {
        Title: "4. 定期バックアップが存在しないか確認する",
        Html: `<ul>
<li><p>自分自身がバックアップを取得していなかったとしても、システムの運用上、定期的にバックアップが取得されている可能性がある（SQL Serverなど）</p>
</li>
<li><p>確認対象</p>
<ul>
<li><p>データベースの定期バックアップ</p>
</li>
<li><p>トランザクションログのバックアップ</p>
</li>
<li><p>クラウドサービスの自動バックアップ</p>
</li>
<li><p>スナップショット</p>
</li>
<li><p>バッチ処理などで出力されたCSVファイル</p>
</li>
<li><p>他システムに連携されたデータ</p>
</li>
<li><p>過去に取得した検証用データ</p>
</li>
<li><p>データの変更履歴を管理するテーブル</p>
</li></ul>
</li>
<li><p>SQL Serverでは、msdbデータベースにバックアップ履歴が保存されている</p>
</li>
<li><p>注意点</p>
<ul>
<li><p>バックアップ履歴が存在していても、バックアップファイル自体が残っているとは限らない</p>
</li>
<li><p>バックアップファイルが正常に復元できるかについても確認する必要がある</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "5. トランザクションログから復旧できないか確認する",
        Html: `<ul>
<li><p>トランザクションログとは</p>
<ul>
<li><p>データベースに対して行われた変更などを記録するための仕組み</p>
</li>
<li><p>トランザクションのロールバックや、障害発生時の復旧などに使用される</p>
</li></ul>
</li>
<li><p>SQL Serverでは復旧モデルやバックアップの取得状況などによって、トランザクションログのバックアップを使用した復元ができる場合がある</p>
</li>
<li><p>SQL Serverの主な復旧モデル</p>
<div class="table-scroll"><table><thead><tr><th>復旧モデル</th><th>概要</th></tr></thead><tbody><tr><td>SIMPLE</td><td>ログバックアップによる任意時点への復元は基本的にできない</td></tr><tr><td>FULL</td><td>必要なバックアップが揃っていれば、特定の時点への復元が可能</td></tr><tr><td>BULK_LOGGED</td><td>一括処理などのログ記録を抑える方式。特定時点への復元には制約がある</td></tr></tbody></table></div>
</li>
<li><p>FULLになっているからといって、必ず復元できるわけではない</p>
</li>
<li><p>復元に必要となるデータバックアップや、一連のログバックアップなどが存在している必要がある</p>
</li>
<li><p>誤操作が発生した後に復旧モデルをFULLへ変更しても、過去の変更内容を復元できるようになるわけではない</p>
</li></ul>`,
      },
      {
        Title: "6. ポイントインタイムリカバリとは",
        Html: `<ul>
<li><p>Point-in-Time Recoveryと記述し、PITRと略されることもある</p>
</li>
<li><p>データベースを特定の時点の状態へ復元するための仕組み</p>
</li>
<li><p>例えば以下のような状況</p>
<div class="table-scroll"><table><thead><tr><th>時刻</th><th>発生した内容</th></tr></thead><tbody><tr><td>00:00</td><td>完全バックアップを取得</td></tr><tr><td>09:00</td><td>通常の業務を開始</td></tr><tr><td>10:00</td><td>正常なデータ更新</td></tr><tr><td>11:00</td><td>正常なデータ更新</td></tr><tr><td>11:30</td><td>誤ってデータを削除</td></tr><tr><td>11:35</td><td>誤操作に気付く</td></tr></tbody></table></div>
</li>
<li><p>必要なバックアップやログが存在する場合、誤操作が発生する直前の状態まで復元できる可能性がある</p>
</li>
<li><p>深夜0時のバックアップしか利用できない場合と比較して、失われるデータを減らせる可能性がある</p>
</li>
<li><p>ただし、本番DB全体を誤操作前の状態に戻してしまうと、誤操作後に他のユーザーが行った正常な更新まで失われる可能性がある</p>
</li>
<li><p>そのため、以下のような復旧方法を検討する</p>
<ul>
<li><p>誤操作前の状態を別のDBとして復元する</p>
</li>
<li><p>復元したDBと現在の本番DBを比較する</p>
</li>
<li><p>誤って削除・更新したデータを特定する</p>
</li>
<li><p>必要なデータのみを本番DBへ戻す</p>
</li></ul>
</li>
<li><p>実際の復旧方法は、対象データやシステムの構成によって異なる</p>
</li>
<li><p>DB管理者などと相談し、復旧方法を決定すること</p>
</li></ul>`,
      },
      {
        Title: "8. バックアップが一切存在しない場合",
        Html: `<ul>
<li><p>以下のような情報から復元できないか検討する</p>
<ul>
<li><p>他システムに連携されたデータ</p>
</li>
<li><p>過去に出力したCSVファイル</p>
</li>
<li><p>Excel帳票</p>
</li>
<li><p>外部から取り込んだ元データ</p>
</li>
<li><p>データの変更履歴</p>
</li>
<li><p>検証環境などに存在する過去のデータ</p>
</li>
<li><p>顧客などが保持している元データ</p>
</li></ul>
</li>
<li><p>ただし、これらの情報が最新のデータであるとは限らない</p>
</li>
<li><p>古いデータを使用する場合には、正常に行われた更新内容まで失われないよう注意する必要がある</p>
</li>
<li><p>最悪の場合退職代行で逃げる手も視野に入れる</p>
</li></ul>`,
      },
      {
        Title: "9. 復旧作業を行う際の注意点",
        Html: `<ul>
<li><p>可能な限り、別のDBや検証環境で復旧作業を試す</p>
</li>
<li><p>復旧作業を行う前に、現在のDBの状態についても必要に応じて保存する</p>
</li>
<li><p>正常なデータまで上書きしてしまわないよう注意する</p>
</li>
<li><p>復旧対象となるデータを明確にする</p>
</li>
<li><p>復旧用のSQL文についてもレビューを行う</p>
</li>
<li><p>復旧作業後に、データ件数や内容、関連するテーブルとの整合性などを確認する</p>
</li>
<li><p>復旧作業によってアプリケーションが正常に動作するか確認する</p>
</li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul>
<li><p>バックアップを取得していなかったからといって、必ず復旧不可能になるわけではない</p>
</li>
<li><p>COMMIT前であればROLLBACKによって元に戻せる可能性がある</p>
</li>
<li><p>COMMIT後であっても、定期バックアップやトランザクションログ、変更履歴などから復旧できる可能性がある</p>
</li>
<li><p>焦って余計な操作を行わないこと</p>
</li>
<li><p>復旧できるかどうかは、誤操作が発生する前のバックアップやシステムの設定状況などに依存する</p>
</li>
<li><p>次からはバックアップを取得してから作業すること</p>
</li></ul>`,
      },
    ],
  },
  {
    Id: "note-2",
    Title: "CORSとは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>CORSとは</p>
<ul><li><p>Cross-Origin Resource Sharingの略称</p>
<ul><li><p>Cross-Origin（異なるオリジン間）</p></li><li><p>Resource（リソース）</p></li><li><p>Sharing（共有）</p></li></ul></li><li><p>異なるオリジン間でのリソースの共有を、HTTPヘッダーを使用して許可するための仕組み</p></li><li><p>ブラウザには、セキュリティ上の理由から異なるオリジンのリソースへのアクセスを制限する仕組みが備わっている</p>
<ul><li><p>これを同一オリジンポリシー（Same-Origin Policy）と言う</p></li></ul></li><li><p>CORSは、この制限を特定の条件下で緩和するための仕組み</p></li><li><p>要は、サーバー側から「このオリジンからのアクセスは許可して良いよ」とブラウザに伝える仕組みのこと</p></li></ul></li><li><p>そもそもオリジンとは</p>
<ul><li><p>オリジンとは、以下の3つを組み合わせたもの</p>
<ul><li><p>スキーム</p>
<ul><li><p>例：https、http</p></li></ul></li><li><p>ホスト</p>
<ul><li><p>例：example.com、localhost、192.168.1.10</p></li></ul></li><li><p>ポート</p>
<ul><li><p>例：8080、3000、443</p></li></ul></li></ul></li><li><p>例えば、<a href="https://example.com:8080" target="_blank" rel="noopener noreferrer">https://example.com:8080</a> がオリジンとなる</p></li><li><p>URLのパスやクエリパラメータなどはオリジンには含まれない</p></li><li><p>スキーム・ホスト・ポートのうち、いずれか1つでも異なれば別のオリジンとして扱われる</p>
<ul><li><p>ただし、デフォルトのポート番号を省略している場合などは同じオリジンとして扱われる</p></li></ul></li></ul></li><li><p>なぜCORSが必要なのか</p>
<ul><li><p>例えば、フロントエンドとバックエンドを別々のポートで動かしているとする</p>
<ul><li><p>フロントエンド（Nuxt） : <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">http://localhost:3000</a></p></li><li><p>バックエンド（Laravel） : <a href="http://localhost:8000" target="_blank" rel="noopener noreferrer">http://localhost:8000</a></p></li></ul></li><li><p>ホストは同じlocalhostだが、ポート番号が異なるため別のオリジンとして扱われる</p></li><li><p>フロントエンドからJavaScriptを使用してバックエンドのAPIを呼び出す場合、サーバー側で適切なCORSの設定を行う必要がある</p></li><li><p>CORSの設定が適切に行われていない場合、ブラウザがレスポンスへのアクセスを制限する</p>
<ul><li><p>開発者ツールのコンソールなどにCORSエラーが表示される</p></li></ul></li></ul></li><li><p>CORSの仕組み</p>
<ul><li><ol><li><p>ブラウザがリクエスト元のオリジンをOriginヘッダーに設定してリクエストを送信する</p></li></ol></li><li><ol><li><p>サーバーが許可するオリジンなどの情報をレスポンスヘッダーに設定する</p></li></ol></li><li><ol><li><p>ブラウザがレスポンスヘッダーの内容を確認する</p></li></ol></li><li><ol><li><p>リソースへのアクセスが許可されていれば、JavaScriptからレスポンスを利用できる</p></li></ol></li><li><p>代表的なレスポンスヘッダー</p>
<ul><li><p>Access-Control-Allow-Origin</p>
<ul><li><p>アクセスを許可するオリジン</p></li></ul></li><li><p>Access-Control-Allow-Methods</p>
<ul><li><p>プリフライトで許可するHTTPメソッド</p></li></ul></li><li><p>Access-Control-Allow-Headers</p>
<ul><li><p>プリフライトで許可するリクエストヘッダー</p></li></ul></li><li><p>Access-Control-Allow-Credentials</p>
<ul><li><p>Cookieなどの認証情報を含む通信を許可するかどうか</p></li></ul></li></ul></li></ul></li><li><p>プリフライトリクエストとは</p>
<ul><li><p>プリフライト（Preflight）は事前確認という意味</p></li><li><p>特定の条件に該当するクロスオリジンリクエストを送信する前に、ブラウザがサーバーに対して送信する確認用のリクエスト</p></li><li><p>OPTIONSというHTTPメソッドを使用して確認を行う</p></li><li><p>要は、本来のリクエストを送信する前に「このリクエストを送っても良い？」とサーバーに確認する処理</p></li><li><p>許可されていれば、本来のリクエストが送信される</p></li><li><p>すべてのクロスオリジンリクエストでプリフライトが発生するわけではない</p></li></ul></li><li><p>注意点</p>
<ul><li><p>CORSは主にブラウザが適用する仕組み</p></li><li><p>curlやサーバー間通信では、通常ブラウザのようなCORS制限は発生しない</p></li><li><p>CORSエラーが発生したからといって、サーバーにリクエストが届いていないとは限らない</p></li><li><p>CORSは認証や認可の代わりになるものではない</p></li></ul></li><li><p>参考サイト</p>
<ul><li><p><a href="https://qiita.com/TakahashiTarou/items/2d968261bb5f41025bdb" target="_blank" rel="noopener noreferrer">https://qiita.com/TakahashiTarou/items/2d968261bb5f41025bdb</a></p></li><li><p><a href="https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/CORS" target="_blank" rel="noopener noreferrer">https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/CORS</a></p></li><li><p><a href="https://developer.mozilla.org/ja/docs/Web/Security/Same-origin_policy" target="_blank" rel="noopener noreferrer">https://developer.mozilla.org/ja/docs/Web/Security/Same-origin_policy</a></p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-3",
    Title: "DOMとは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>DOMとは</p>
<ul><li><p>Document Object Modelの略称</p></li><li><p>簡単に言うと、HTMLなどの文書をツリー構造（階層構造）のオブジェクトとして表現し、プログラムから操作できるようにする仕組みのこと</p></li><li><p>HTMLファイル自体はテキストデータであるため、ブラウザはHTMLを解析してDOMツリーを構築する</p></li><li><p>JavaScriptからDOMを操作することで、画面に表示されている内容を動的に変更することができる</p></li><li><p>たとえば下記のようなHTMLがあるとする</p></li></ul>
<div class="code-block"><div class="code-language">html</div><pre><code>&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;あの屈強な男は&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;恵島に違いない&lt;/h1&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre></div>
<ul><li><p>ブラウザは上記のHTMLを解析し、DOMツリーを構築する</p>
<ul><li><a class="note-image-link" href="img/img-1.png" target="_blank" rel="noopener noreferrer" aria-label="HTMLを解析して構築されるDOMツリーを原寸で開く"><img src="img/img-1.png" alt="HTMLを解析して構築されるDOMツリー" width="326" height="281" loading="lazy" decoding="async"></a></li></ul></li></ul></li><li><p>DOMを操作するとは？</p>
<ul><li><p>JavaScriptを使用してDOMツリー内の要素を取得したり、変更したりすること</p></li><li><p>例えば、以下のような操作ができる</p>
<ul><li><p>画面上の文字列を変更する</p></li><li><p>HTML要素を追加・削除する</p></li><li><p>CSSのスタイルやクラスを変更する</p></li><li><p>ボタンにクリックイベントを設定する</p></li></ul></li><li><p>ページ全体を再読み込みしなくても、画面の内容を変更することができる</p></li></ul></li><li><p>DOMを操作する例</p>
<div class="code-block"><div class="code-language">javascript</div><pre><code>document.querySelector(&quot;h1&quot;).textContent = &quot;恵島じゃなかった&quot;;</code></pre></div>
<ul><li><p>querySelectorを使用してh1要素を取得する</p></li><li><p>textContentを使用して要素内の文字列を変更する</p></li><li><p>HTMLファイル自体を書き換えているわけではなく、ブラウザ上のDOMを変更している</p></li></ul></li><li><p>ブラウザが画面を表示するまでの流れ</p>
<ul><li><ol><li><p>HTMLを取得する</p></li></ol></li><li><ol><li><p>HTMLを解析してDOMツリーを構築する</p></li></ol></li><li><ol><li><p>CSSを解析してCSSOMを構築する</p></li></ol>
<ul><li><p>CSSOMはCSS Object Modelの略称</p></li></ul></li><li><ol><li><p>DOMとCSSOMなどの情報をもとに描画に必要な構造を構築する</p></li></ol></li><li><ol><li><p>各要素の位置やサイズを計算する</p></li></ol></li><li><ol><li><p>画面に描画する</p></li></ol></li></ul></li><li><p>まとめ</p>
<ul><li><p>HTML</p>
<ul><li><p>ページの構造を記述するもの</p></li></ul></li><li><p>CSS</p>
<ul><li><p>ページの見た目を記述するもの</p></li></ul></li><li><p>DOM</p>
<ul><li><p>ブラウザがHTMLなどを解析して構築する、操作可能なオブジェクトのツリー</p></li></ul></li><li><p>JavaScript</p>
<ul><li><p>DOMを操作してページの内容を動的に変更できるプログラミング言語</p></li></ul></li></ul></li><li><p>参考サイト</p>
<ul><li><p><a href="https://developer.mozilla.org/ja/docs/Web/API/Document_Object_Model/Introduction" target="_blank" rel="noopener noreferrer">https://developer.mozilla.org/ja/docs/Web/API/Document_Object_Model/Introduction</a></p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-4",
    Title: "リゾルバとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>リゾルバとは</p>
<ul><li><p>Resolverと記述する</p></li><li><p>DNSを利用してドメイン名に対応するIPアドレスなどを取得するソフトウェアや機能のこと</p></li><li><p>要は名前解決の処理を行ってくれるもの</p></li><li><p>例えば、ブラウザで「google.com」にアクセスすると、リゾルバはDNSサーバーに問い合わせを行い、対応するIPアドレスを取得する</p></li><li><p>取得したIPアドレスをもとに、ブラウザは接続先のサーバーと通信を行う</p></li><li><p>リゾルバの機能は通常、OSに標準で組み込まれている</p></li><li><p>Linuxでは、/etc/resolv.confなどの設定ファイルで問い合わせ先のDNSサーバーを確認できる</p>
<ul><li><p>/etc/resolv.confはリゾルバそのものではなく、リゾルバの設定ファイル</p></li><li><p>systemd-resolvedやNetworkManagerなどによって自動的に管理されている場合もある</p></li><li><p>自動管理されている環境では、設定ファイルを直接編集しても、OSの再起動やネットワークの再接続時に設定が上書きされる場合がある</p></li></ul></li></ul></li><li><p>フルサービスリゾルバ</p>
<ul><li><p>フルリゾルバや再帰リゾルバとも呼ばれる</p></li><li><p>クライアントから名前解決の依頼を受け、必要なDNSサーバーに問い合わせを行う役割を持つ</p></li><li><p>DNSの階層構造に従って、目的の情報を持つDNSサーバーを探していく</p></li><li><p>例えば、「www.example.jp」というドメイン名を解決する場合</p>
<ul><li><ol><li><p>ルートDNSサーバーに問い合わせる</p></li></ol></li><li><ol><li><p>jpを管理するDNSサーバーの情報を取得する</p></li></ol></li><li><ol><li><p>jpを管理するDNSサーバーに問い合わせる</p></li></ol></li><li><ol><li><p>example.jpを管理する権威DNSサーバーの情報を取得する</p></li></ol></li><li><ol><li><p>example.jpの権威DNSサーバーに問い合わせる</p></li></ol></li><li><ol><li><p>www.example.jpに対応するIPアドレスを取得する</p></li></ol></li><li><ol><li><p>問い合わせ元にIPアドレスを返す</p></li></ol></li></ul></li><li><p>取得したDNS情報を一定期間キャッシュする機能も持っている</p>
<ul><li><p>キャッシュが利用できる場合は、毎回ルートDNSサーバーから問い合わせを行う必要はない</p></li></ul></li><li><a class="note-image-link" href="img/img-2.png" target="_blank" rel="noopener noreferrer" aria-label="スタブリゾルバとフルサービスリゾルバによるDNS名前解決の流れを原寸で開く"><img src="img/img-2.png" alt="スタブリゾルバとフルサービスリゾルバによるDNS名前解決の流れ" width="440" height="272" loading="lazy" decoding="async"></a></li></ul></li><li><p>スタブリゾルバ</p>
<ul><li><p>フルサービスリゾルバに名前解決を依頼し、その結果を受け取る役割を持つ</p></li><li><p>自分自身でDNSの階層構造をたどって問い合わせを行うわけではない</p></li><li><p>要は、名前解決の面倒な処理をフルサービスリゾルバに任せている</p></li><li><p>一般的なPCのOSに組み込まれているリゾルバは、主にスタブリゾルバの役割を担っている</p></li><li><p>フルサービスリゾルバに名前解決を依頼し、取得したIPアドレスなどをアプリケーションに返す</p></li></ul></li><li><p>フルサービスリゾルバとスタブリゾルバの違い</p>
<ul><li><p>スタブリゾルバ</p>
<ul><li><p>名前解決を依頼する側</p></li></ul></li><li><p>フルサービスリゾルバ</p>
<ul><li><p>依頼を受けて名前解決を行う側</p></li></ul></li></ul></li><li><p>代表的なパブリックDNSサービス</p>
<ul><li><p>Google Public DNS</p>
<ul><li><p>8.8.8.8</p></li><li><p>8.8.4.4</p></li></ul></li><li><p>Cloudflare DNS</p>
<ul><li><p>1.1.1.1</p></li><li><p>1.0.0.1</p></li></ul></li><li><p>インターネット上に公開されているDNSサービスで、名前解決の問い合わせ先として利用できる</p></li></ul></li><li><p>LinuxでDNSの設定を確認する方法</p>
<ul><li><p><code>cat /etc/resolv.conf</code></p>
<ul><li><p>リゾルバの設定ファイルの内容を確認する</p></li></ul></li><li><p>resolvectl status</p>
<ul><li><p>systemd-resolvedを使用している環境でDNSの設定状況を確認する</p></li></ul></li><li><p><code>nslookup example.com</code></p>
<ul><li><p>DNSに問い合わせを行い、名前解決の結果を確認する</p></li></ul></li><li><p><code>dig example.com</code></p>
<ul><li><p>DNSへの問い合わせ結果をより詳細に確認する</p></li></ul></li></ul></li><li><p>参考サイト</p>
<ul><li><p><a href="https://it-infomation.com/full-service-resolver/" target="_blank" rel="noopener noreferrer">https://it-infomation.com/full-service-resolver/</a></p></li><li><p><a href="https://qiita.com/RyomaTaniyama/items/fc1641393ed654217a90" target="_blank" rel="noopener noreferrer">https://qiita.com/RyomaTaniyama/items/fc1641393ed654217a90</a></p></li><li><p><a href="https://man7.org/linux/man-pages/man5/resolv.conf.5.html" target="_blank" rel="noopener noreferrer">https://man7.org/linux/man-pages/man5/resolv.conf.5.html</a></p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-5",
    Title: "JWTアクセストークンとは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>そもそもJWTとは</p>
<ul><li><p>JSON Web Tokenの略称</p></li><li><p>クライアントとサーバーなどの間で情報をやり取りするためのトークン形式</p></li><li><p>一般的な署名付きJWTは、以下の3部分で構成される</p>
<ul><li><p>ヘッダー（Header）</p></li><li><p>ペイロード（Payload）</p></li><li><p>署名（Signature）</p></li></ul></li><li><p>ユーザーの識別情報や有効期限などの情報をトークン自体に保持することができる</p></li><li><p>署名を検証することで、トークンが改ざんされていないかを確認できる</p></li><li><p>JWTを利用することで、ステートレスな認証・認可の仕組みを構築することができる</p></li><li><p>ただし、JWTを使えば必ずステートレスになるというわけではない</p></li></ul></li><li><p>JWTの構成</p>
<ul><li><p>ヘッダー</p>
<ul><li><p>トークンの種類や署名アルゴリズムなどの情報を保持する</p></li></ul></li><li><p>ペイロード</p>
<ul><li><p>ユーザーIDや有効期限などの情報を保持する</p></li><li><p>ペイロードに含まれる個々の情報をクレーム（Claim）と言う</p></li><li><p>代表的なクレーム</p>
<ul><li><p>sub : トークンの主体（ユーザーIDなど）</p></li><li><p>iss : トークンの発行者</p></li><li><p>aud : トークンの利用対象</p></li><li><p>exp : トークンの有効期限</p></li><li><p>iat : トークンの発行日時</p></li></ul></li></ul></li><li><p>署名</p>
<ul><li><p>ヘッダーとペイロードの内容をもとに、鍵を使用して生成する</p></li><li><p>サーバーは署名を検証することで、トークンの改ざんを検知できる</p></li><li><p>署名アルゴリズムによって、共通鍵や公開鍵・秘密鍵などが使用される</p></li></ul></li></ul></li><li><p>JWTは暗号化されているのか</p>
<ul><li><p>一般的な署名付きJWTは暗号化されていない</p></li><li><p>ヘッダーやペイロードはBase64URLという形式でエンコードされている</p></li><li><p>Base64URLは暗号化ではないため、トークンを取得した人はペイロードの内容を読み取ることができる</p></li><li><p>要は、内容を書き換えると署名の検証に失敗するが、内容を見ること自体はできる</p></li><li><p>そのため、パスワードなどの機密情報をペイロードに含めるべきではない</p></li><li><p>JWTを暗号化するためのJWE（JSON Web Encryption）という規格も存在する</p></li></ul></li><li><p>ステートレス認証とは</p>
<ul><li><p>ステートレス（Stateless）は、状態を保持しないという意味</p></li><li><p>サーバーがユーザーごとのログイン状態をセッションとして保持せず、リクエストに含まれるトークンなどを検証することで認証を行う方式</p></li><li><p>ユーザーはリクエストごとにトークンを送信する</p></li><li><p>サーバーはトークンの署名や有効期限などを検証して、リクエストを受け付けて良いか判断する</p></li><li><p>反対に、サーバー側でユーザーのログイン状態などを保持する方式をステートフル（Stateful）と言う</p>
<ul><li><p>サーバーサイドセッションなどが該当する</p></li></ul></li></ul></li><li><p>セッションによる認証管理との違い</p>
<ul><li><p>セッションによる認証管理</p>
<ul><li><p>サーバー側にユーザーのログイン状態などを保持する</p></li><li><p>クライアント側にはセッションIDを保持する</p></li><li><p>クライアントからセッションIDが送信されると、サーバー側で対応するセッション情報を取得する</p></li><li><p>サーバー側でセッション情報を削除することで、ログイン状態を無効化することができる</p></li></ul></li><li><p>ステートレスなJWTによる認証管理</p>
<ul><li><p>トークン自体にユーザーの識別情報や有効期限などを保持する</p></li><li><p>クライアントはJWTを保持し、リクエスト時に送信する</p></li><li><p>サーバーはJWTの署名や有効期限などを検証する</p></li><li><p>ユーザーごとのセッション情報をサーバー側に保持しなくても認証・認可を行うことができる</p></li><li><p>ただし、発行済みのJWTを有効期限より前に無効化するには、追加の仕組みが必要になる場合がある</p></li></ul></li></ul></li><li><p>メリット</p>
<ul><li><p>ステートレスな構成にできる</p>
<ul><li><p>サーバー側でユーザーごとのセッション情報を保持する必要がなくなる</p></li><li><p>複数のサーバーで認証・認可処理を行う場合などに利用しやすい</p></li></ul></li><li><p>署名による改ざん検知</p>
<ul><li><p>トークンの内容が不正に変更された場合、署名を検証することで検知できる</p></li></ul></li><li><p>拡張性が高い</p>
<ul><li><p>JSON形式で情報を保持しているため、用途に応じたクレームの追加などが行える</p></li><li><p>ただし、不要な情報や機密情報を含めるべきではない</p></li></ul></li></ul></li><li><p>デメリット</p>
<ul><li><p>トークンのサイズが大きくなりやすい</p>
<ul><li><p>セッションIDと比較して保持する情報が多くなるため</p></li><li><p>リクエストごとに送信する場合は通信量も増加する</p></li></ul></li><li><p>発行済みトークンの無効化が難しい</p>
<ul><li><p>ステートレスな構成では、サーバー側でセッション情報を削除するような方法が使用できない</p></li><li><p>ログアウトしてクライアント側のJWTを削除しても、盗まれたJWTが無効になるとは限らない</p></li><li><p>トークンの有効期限を短くしたり、無効化リストを管理したりするなどの対策が必要となる</p></li></ul></li><li><p>署名鍵が漏洩した場合のリスクがある</p>
<ul><li><p>攻撃者によって正しい署名を持つ不正なトークンが生成される可能性がある</p></li><li><p>署名鍵を安全に管理する必要がある</p></li></ul></li><li><p>トークン自体が盗まれるリスクがある</p>
<ul><li><p>一般的なBearerトークンの場合、盗まれたトークンを第三者が使用できてしまう可能性がある</p></li><li><p>HTTPSを使用するなど、トークンの漏洩を防ぐ対策が必要</p></li></ul></li></ul></li><li><p>アクセストークンとは何か</p>
<ul><li><p>特定のリソースへのアクセス権を示す認可用のトークン</p></li><li><p>OAuthなどで発行され、APIの呼び出し時などに利用される</p></li><li><p>アクセストークンを送信する際には、Authorizationヘッダーを使用することが多い</p></li></ul>
<div class="code-block"><div class="code-language">text</div><pre><code>Authorization: Bearer アクセストークン</code></pre></div>
<ul><li><p>アクセストークンは必ずJWT形式であるとは限らない</p>
<ul><li><p>JWT形式のアクセストークン</p></li><li><p>ランダムな文字列などで構成されるアクセストークン</p></li></ul></li><li><p>要は、JWTはトークンの形式であり、アクセストークンはトークンの用途を指す</p></li></ul></li><li><p>リフレッシュトークンとは</p>
<ul><li><p>新しいアクセストークンを取得するために使用するトークン</p></li><li><p>アクセストークンはセキュリティ上の理由から、有効期限を短めに設定することが多い</p></li><li><p>しかし、有効期限が切れるたびにユーザーにログイン操作を行わせるのは面倒</p></li><li><p>そこで、リフレッシュトークンを使用して新しいアクセストークンを取得する</p></li><li><p>通常、アクセストークンよりも長い有効期限が設定されることが多い</p></li><li><p>漏洩すると新しいアクセストークンを発行される可能性があるため、厳重に管理する必要がある</p></li></ul></li><li><p>JWTによる認証・認可の流れ</p>
<ul><li><ol><li><p>ユーザーがログイン情報を送信する</p></li></ol></li><li><ol><li><p>サーバーがログイン情報を検証する</p></li></ol></li><li><ol><li><p>サーバーがJWTを生成し、クライアントに返す</p></li></ol></li><li><ol><li><p>クライアントがJWTを保持する</p></li></ol></li><li><ol><li><p>クライアントがAPIへのリクエスト時にJWTを送信する</p></li></ol></li><li><ol><li><p>サーバーが署名や有効期限、発行者などを検証する</p></li></ol></li><li><ol><li><p>必要なアクセス権があれば処理を行い、レスポンスを返す</p></li></ol></li></ul></li><li><p>参考サイト</p>
<ul><li><p><a href="https://datatracker.ietf.org/doc/html/rfc7519" target="_blank" rel="noopener noreferrer">https://datatracker.ietf.org/doc/html/rfc7519</a></p></li><li><p><a href="https://datatracker.ietf.org/doc/html/rfc9068" target="_blank" rel="noopener noreferrer">https://datatracker.ietf.org/doc/html/rfc9068</a></p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-6",
    Title: "OAuthとは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>OAuthとは</p>
<ul><li><p>オーオースと読む</p></li><li><p>ユーザーが自身のパスワードなどを外部のアプリケーションに渡すことなく、特定のリソースへのアクセス権を与えるための仕組み</p></li><li><p>現在広く使用されているのはOAuth 2.0</p></li><li><p>例えば、外部のアプリケーションにGoogleカレンダーの閲覧権限を与えるといったことができる</p></li></ul></li><li><p>前提として認証と認可の違い</p>
<ul><li><p>認証（Authentication）</p>
<ul><li><p>自分が何者であるかを証明・確認すること</p></li><li><p>例えば、ユーザーIDとパスワードを使用してログインするなど</p></li></ul></li><li><p>認可（Authorization）</p>
<ul><li><p>ユーザーやアプリケーションに対して、何を行う権限があるかを判断すること</p></li><li><p>例えば、ファイルの閲覧はできるが編集はできない、など</p></li></ul></li><li><p>要は以下のような違い</p>
<ul><li><p>認証 = あなたは誰ですか？</p></li><li><p>認可 = あなたは何をしても良いですか？</p></li></ul></li><li><p>OAuthは主に認可を行うための仕組み</p></li><li><p>認可されたアクセス権を示すために、アクセストークンを発行・利用する</p></li></ul></li><li><p>なぜOAuthが必要なのか</p>
<ul><li><p>例えば、自分が開発したスケジュール管理アプリからGoogleカレンダーを利用したいとする</p></li><li><p>OAuthがなければ、ユーザーのGoogleアカウントの認証情報を外部アプリに渡すような危険な設計になってしまう可能性がある</p></li><li><p>OAuthを使用すれば、ユーザーのパスワードをアプリケーションに渡すことなく、Googleカレンダーへのアクセス権を与えることができる</p></li><li><p>Googleカレンダーの閲覧だけを許可するなど、アクセス権の範囲を制限することもできる</p></li></ul></li><li><p>OAuthに登場する4つの役割</p>
<ul><li><p>リソースオーナー（Resource Owner）</p>
<ul><li><p>リソースに対するアクセスを許可できる存在</p></li><li><p>例えばGoogleカレンダーを所有するユーザー</p></li></ul></li><li><p>クライアント（Client）</p>
<ul><li><p>リソースへのアクセスを要求するアプリケーション</p></li><li><p>例えば自作のスケジュール管理アプリ</p></li></ul></li><li><p>認可サーバー（Authorization Server）</p>
<ul><li><p>ユーザーの認証やアクセス権の確認などを行い、アクセストークンを発行するサーバー</p></li></ul></li><li><p>リソースサーバー（Resource Server）</p>
<ul><li><p>アクセス対象となるリソースを管理・提供するサーバー</p></li><li><p>例えばGoogleカレンダーAPIを提供するサーバー</p></li><li><p>アクセストークンを検証し、許可された処理を行う</p></li></ul></li></ul></li><li><p>OAuthの処理の流れ</p>
<ul><li><p>認可コードフローを例とする</p></li><li><ol><li><p>ユーザーが外部アプリケーションからGoogleカレンダーとの連携を開始する</p></li></ol></li><li><ol><li><p>ユーザーがGoogleの認可画面に移動する</p></li></ol></li><li><ol><li><p>必要に応じてGoogleへのログインを行う</p></li></ol></li><li><ol><li><p>外部アプリケーションにどのようなアクセス権を与えるか確認する</p></li></ol></li><li><ol><li><p>ユーザーがアクセスを許可する</p></li></ol></li><li><ol><li><p>外部アプリケーションが認可コードを受け取る</p></li></ol></li><li><ol><li><p>認可コードを使用してアクセストークンを取得する</p></li></ol></li><li><ol><li><p>アクセストークンを使用してGoogleカレンダーAPIにアクセスする</p></li></ol></li><li><p>実際の実装ではPKCEなどのセキュリティ対策も使用される</p></li></ul></li><li><p>スコープ（Scope）とは</p>
<ul><li><p>アクセストークンに与えるアクセス権の範囲を指定するための仕組み</p></li><li><p>例えば、以下のようにアクセス権の範囲を限定できる</p>
<ul><li><p>カレンダーの閲覧のみ許可する</p></li><li><p>カレンダーへの予定の追加を許可する</p></li><li><p>ファイルの閲覧のみ許可する</p></li></ul></li><li><p>必要最低限のアクセス権のみを要求することが望ましい</p></li></ul></li><li><p>OAuthとOpenID Connectの違い</p>
<ul><li><p>OAuthは認可を行うための仕組み</p></li><li><p>OAuth自体はユーザーの認証結果をクライアントに伝えるための規格ではない</p></li><li><p>OAuth 2.0をベースとして、ユーザー認証を行うための仕組みを追加したものがOpenID Connect</p>
<ul><li><p>OIDCと略される</p></li></ul></li><li><p>Googleアカウントでログインするような機能では、OpenID Connectが使用されることがある</p></li><li><p>OpenID ConnectではIDトークンというトークンが発行される</p></li></ul></li><li><p>アクセストークンとIDトークンの違い</p>
<ul><li><p>アクセストークン</p>
<ul><li><p>リソースへのアクセス権を示すためのトークン</p></li><li><p>APIの呼び出しなどに使用する</p></li></ul></li><li><p>IDトークン</p>
<ul><li><p>ユーザーの認証結果をクライアントに伝えるためのトークン</p></li><li><p>OpenID Connectで使用される</p></li><li><p>JWT形式で発行される</p></li></ul></li></ul></li><li><p>OAuthとJWTの違い</p>
<ul><li><p>OAuth = 認可を行うための仕組み</p></li><li><p>JWT = トークンの形式</p></li><li><p>OAuthで発行するアクセストークンにJWT形式を採用することもできる</p></li><li><p>OAuthを利用する場合、必ずJWTを使用しなければならないというわけではない</p></li></ul></li><li><p>参考サイト</p>
<ul><li><p><a href="https://datatracker.ietf.org/doc/html/rfc6749" target="_blank" rel="noopener noreferrer">https://datatracker.ietf.org/doc/html/rfc6749</a></p></li><li><p><a href="https://openid.net/developers/how-connect-works/" target="_blank" rel="noopener noreferrer">https://openid.net/developers/how-connect-works/</a></p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-7",
    Title: "Cookieとは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>Cookieとは</p>
<ul><li><p>クッキーと読む</p></li><li><p>Webサイトがユーザーのブラウザに保存させることができる小さなデータ</p></li><li><p>WebサーバーはレスポンスヘッダーにSet-Cookieを設定することで、ブラウザにCookieを保存させることができる</p></li><li><p>JavaScriptからCookieを作成することもできる</p></li><li><p>ブラウザは保存したCookieを、次回以降のリクエスト時に条件に応じてサーバーへ自動的に送信する</p></li><li><p>ログイン状態の管理やユーザー設定の保存などに利用される</p></li></ul></li><li><p>なぜCookieが必要なのか</p>
<ul><li><p>HTTPは基本的にステートレスなプロトコル</p></li><li><p>サーバーはHTTPの仕組みだけでは、前回アクセスしてきたユーザーと今回アクセスしてきたユーザーが同一人物なのか判断できない</p></li><li><p>そこでCookieを使用して、リクエスト間でユーザーのセッションなどを識別できるようにする</p></li><li><p>例えば、以下のような用途で使用される</p>
<ul><li><p>ログイン状態の管理</p></li><li><p>ショッピングカートの管理</p></li><li><p>言語設定の保存</p></li><li><p>ダークモードなどの設定の保存</p></li><li><p>ユーザーのアクセス状況の分析</p></li></ul></li></ul></li><li><p>Cookieの仕組み</p>
<ul><li><ol><li><p>クライアントがWebサーバーにリクエストを送信する</p></li></ol></li><li><ol><li><p>WebサーバーがSet-Cookieヘッダーを含むレスポンスを返す</p></li></ol></li><li><ol><li><p>ブラウザがCookieを保存する</p></li></ol></li><li><ol><li><p>次回以降のリクエスト時にCookieヘッダーを使用してCookieを送信する</p></li></ol></li><li><ol><li><p>WebサーバーがCookieの内容を確認して処理を行う</p></li></ol></li></ul></li><li><p>Cookieに保存できる情報</p>
<ul><li><p>1つのCookieのサイズ : 4KB程度が一般的</p></li><li><p>1つのドメインあたりのCookie数 : ブラウザの実装によって異なる</p></li><li><p>Cookieは基本的に名前と値の組み合わせで管理される</p></li><li><p>値は文字列として保存される</p></li><li><p>Cookieは条件に一致するリクエストに付与されるため、大量の情報を保存すると通信量が増加する</p></li></ul></li><li><p>Cookieの主な属性</p>
<ul><li><p>HttpOnly</p>
<ul><li><p>JavaScriptからCookieの値を読み取ることなどを制限する属性</p></li><li><p>XSSによってCookieの値を直接盗まれるリスクを軽減できる</p></li><li><p>ただし、HttpOnlyを設定すればXSSによる被害が一切発生しなくなるというわけではない</p></li><li><p>ブラウザからサーバーへのCookieの自動送信は通常どおり行われる</p></li></ul></li><li><p>Secure</p>
<ul><li><p>原則としてHTTPS通信時のみCookieを送信するようにする属性</p></li><li><p>暗号化されていない通信によるCookieの漏洩を防ぐために使用する</p></li></ul></li><li><p>SameSite</p>
<ul><li><p>異なるサイトからのリクエストにCookieを送信するかどうかを制御する属性</p></li><li><p>CSRF対策などに利用される</p></li><li><p>以下の3種類が存在する</p>
<ul><li><p>Strict</p>
<ul><li><p>基本的に同一サイトからのリクエストにのみCookieを送信する</p></li></ul></li><li><p>Lax</p>
<ul><li><p>同一サイトからのリクエストに加え、一部の別サイトからの画面遷移でもCookieを送信する</p></li></ul></li><li><p>None</p>
<ul><li><p>別サイトからのリクエストでもCookieの送信を許可する</p></li><li><p>Secure属性の指定が必要</p></li><li><p>ただし、ブラウザのサードパーティーCookie制限などによって送信されない場合もある</p></li></ul></li></ul></li></ul></li><li><p>Domain</p>
<ul><li><p>Cookieを送信する対象のドメインを指定する</p></li><li><p>省略した場合は、原則としてCookieを設定したホストのみに送信する</p></li></ul></li><li><p>Path</p>
<ul><li><p>Cookieを送信する対象のURLパスを指定する</p></li></ul></li><li><p>Expires</p>
<ul><li><p>Cookieの有効期限を日時で指定する</p></li></ul></li><li><p>Max-Age</p>
<ul><li><p>Cookieの有効期間を秒数で指定する</p></li></ul></li></ul></li><li><p>セッションCookieとは</p>
<ul><li><p>ExpiresやMax-Ageを指定していないCookieのこと</p></li><li><p>通常はブラウザのセッションが終了すると削除される</p></li><li><p>ただし、ブラウザのセッション復元機能などによって、ブラウザを閉じても復元される場合がある</p></li><li><p>サーバー側のセッションとは別の概念なので注意</p></li></ul></li><li><p>永続Cookieとは</p>
<ul><li><p>ExpiresやMax-Ageを指定しているCookieのこと</p></li><li><p>ブラウザを閉じても、有効期限まで保持されることがある</p></li><li><p>ログイン情報の保持やユーザー設定の保存などに利用される</p></li><li><p>ユーザーによる削除やブラウザの設定などによって、有効期限前に削除される場合もある</p></li></ul></li><li><p>Cookieの設定例</p>
<div class="code-block"><div class="code-language">text</div><pre><code>Set-Cookie: session_id=abc123; Path=/; HttpOnly; Secure; SameSite=Lax</code></pre></div>
<ul><li><p>session_idという名前のCookieを保存する</p></li><li><p>値はabc123</p></li><li><p>HttpOnlyによってJavaScriptからの直接的な読み取りを制限する</p></li><li><p>Secureによって原則HTTPS通信時のみ送信する</p></li><li><p>SameSite=LaxによってクロスサイトでのCookie送信を制限する</p></li><li><p>abc123は説明用の値であり、実際のセッションIDには推測困難な値を使用する</p></li></ul></li><li><p>ファーストパーティーCookieとは？</p>
<ul><li><p>ユーザーが現在閲覧しているサイトと同じサイトの文脈で利用されるCookie</p></li><li><p>要は普通にWebサイトを利用している際、そのサイト内で使用されるCookieのこと</p></li><li><p>ログイン状態の管理やユーザー設定の保存などに利用される</p></li></ul></li><li><p>サードパーティーCookieとは？</p>
<ul><li><p>ユーザーが現在閲覧しているサイトとは異なるサイトの文脈で利用されるCookie</p></li><li><p>例えば、閲覧しているWebサイトに外部の広告サービスが埋め込まれている場合などに使用される</p></li><li><p>複数のWebサイトにまたがってユーザーの行動を追跡する目的で利用されることがある</p></li><li><p>これによって、ユーザーの閲覧履歴などに基づいた広告の表示が可能となる</p></li><li><p>一方で、外部サービスの認証や埋め込みコンテンツなどにも利用される場合がある</p></li><li><p>プライバシー保護の観点から、ブラウザによる利用制限が進んでいる</p></li><li><p>制限の内容や方針はブラウザによって異なる</p></li><li><a class="note-image-link" href="img/img-5.png" target="_blank" rel="noopener noreferrer" aria-label="サードパーティーCookieによるユーザー識別と広告配信の仕組みを原寸で開く"><img src="img/img-5.png" alt="サードパーティーCookieによるユーザー識別と広告配信の仕組み" width="455" height="236" loading="lazy" decoding="async"></a></li></ul></li><li><p>参考サイト</p>
<ul><li><p><a href="https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Cookies" target="_blank" rel="noopener noreferrer">https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Cookies</a></p></li><li><p><a href="https://developer.mozilla.org/ja/docs/Web/HTTP/Reference/Headers/Set-Cookie" target="_blank" rel="noopener noreferrer">https://developer.mozilla.org/ja/docs/Web/HTTP/Reference/Headers/Set-Cookie</a></p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-8",
    Title: "セッションとは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>セッションとは</p>
<ul><li><p>ユーザーの一連のアクセスや操作を関連付け、状態を管理するための仕組み</p></li><li><p>ここではサーバーサイドセッションについて説明する</p></li><li><p>ユーザーのセッションごとにサーバー側で情報を管理する</p></li><li><p>Cookieはブラウザ側に情報を保存する仕組みだが、サーバーサイドセッションではサーバー側に情報を保存する</p></li><li><p>データがサーバー側で管理されているため、ユーザーが保存されている情報を直接改ざんすることはできない</p></li><li><p>Cookieと比較して大量のデータを保持することができる</p>
<ul><li><p>ただし、保存しすぎるとサーバーのメモリやストレージなどのリソースを消費してしまう</p></li></ul></li></ul></li><li><p>なぜセッションが必要なのか</p>
<ul><li><p>HTTPは基本的にステートレスなプロトコル</p></li><li><p>例えば、ログイン画面で認証に成功しても、次回のリクエスト時には別途ユーザーを識別する仕組みが必要になる</p></li><li><p>そこで、サーバー側にユーザーのログイン情報などを保持しておく</p></li><li><p>クライアントにはセッションIDを保持させ、リクエスト時に送信させる</p></li><li><p>サーバーはセッションIDをもとに、対応するセッション情報を取得する</p></li><li><p>これにより、画面遷移などを行ってもログイン状態を維持することができる</p></li></ul></li><li><p>セッションの仕組み</p>
<ul><li><ol><li><p>ユーザーがログイン情報をサーバーに送信する</p></li></ol></li><li><ol><li><p>サーバーがログイン情報を検証する</p></li></ol></li><li><ol><li><p>認証に成功すると、サーバーがセッション情報を作成する</p></li></ol></li><li><ol><li><p>サーバーがセッションIDをCookieなどを使用してクライアントに返す</p></li></ol></li><li><ol><li><p>ブラウザがセッションIDを保持する</p></li></ol></li><li><ol><li><p>次回以降のリクエスト時にセッションIDを送信する</p></li></ol></li><li><ol><li><p>サーバーがセッションIDに対応するセッション情報を取得する</p></li></ol></li><li><ol><li><p>ログイン済みであることを確認し、必要な権限があれば処理を行う</p></li></ol></li></ul></li><li><p>セッションIDとは</p>
<ul><li><p>個々のセッションを識別するための、推測困難な文字列</p></li><li><p>ユーザーIDとは別物</p></li><li><p>同じユーザーであっても、異なるブラウザや端末からログインすると別々のセッションIDが発行されることがある</p></li><li><p>サーバーはセッションIDをもとに、対応するセッション情報を取得する</p></li><li><p>セッションIDを第三者に盗まれると、本人になりすましてアクセスされる可能性がある</p></li><li><p>このような攻撃をセッションハイジャックと言う</p></li><li><p>セッションIDを安全に管理するために、HTTPS通信やCookieのHttpOnly属性、Secure属性などを利用する</p></li></ul></li><li><p>セッション情報はどこに保存されるのか</p>
<ul><li><p>セッション情報の保存場所は、使用するフレームワークや設定によって異なる</p></li><li><p>代表的な保存場所</p>
<ul><li><p>サーバーのファイル</p></li><li><p>サーバーのメモリ</p></li><li><p>データベース</p></li><li><p>Redisなどの外部データストア</p></li></ul></li><li><p>サーバーのメモリに保存する構成では、プロセスやサーバーの再起動などによって情報が失われる可能性がある</p></li><li><p>複数台のサーバーでWebアプリケーションを稼働させる場合は、セッション情報の共有などを考慮する必要がある</p></li><li><p>Redisやデータベースなどを使用して、複数台のサーバーでセッション情報を共有する構成もある</p></li></ul></li><li><p>セッションの有効期限</p>
<ul><li><p>セッションには有効期限を設定することができる</p></li><li><p>一定時間操作が行われなかった場合にセッションを無効化することもできる</p></li><li><p>サーバー側のセッションの有効期限と、Cookieの有効期限は別々に管理される</p></li><li><p>CookieにセッションIDが残っていても、サーバー側のセッションが失効していればログイン状態は維持されない</p></li></ul></li><li><p>ログアウトの仕組み</p>
<ul><li><p>ログアウト時には、サーバー側のセッション情報を無効化する</p></li><li><p>クライアント側のセッションIDを保持するCookieも削除するなどの処理を行う</p></li><li><p>これにより、同じセッションIDを送信してもログイン済みとして扱われなくなる</p></li></ul></li><li><p>Cookieとセッションの違い</p>
<ul><li><p>Cookie</p>
<ul><li><p>ブラウザ側に情報を保存し、条件に応じてサーバーへ送信する仕組み</p></li></ul></li><li><p>サーバーサイドセッション</p>
<ul><li><p>サーバー側でユーザーの状態を管理する仕組み</p></li></ul></li><li><p>Cookieとセッションは対立するものではない</p></li><li><p>サーバー側のセッションを識別するために、CookieにセッションIDを保存するという使い方が一般的</p></li></ul></li><li><p>sessionStorageとは</p>
<ul><li><p>ブラウザ側にデータを保存するためのWeb Storage APIの一種</p></li><li><p>JavaScriptからデータを読み書きすることができる</p></li><li><p>基本的にオリジンとブラウザのタブごとにデータが管理される</p></li><li><p>ページを再読み込みしてもデータは保持される</p></li><li><p>通常、タブを閉じるとデータは削除される</p></li><li><p>Cookieとは異なり、保存した情報がリクエスト時に自動的にサーバーへ送信されることはない</p></li><li><p>名前が似ているが、サーバーサイドセッションとは全く別の仕組み</p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-9",
    Title: "Gitとは",
    CategoryId: "development",
    IntroHtml: `<ul><li><p>Gitとは</p>
<ul><li><p>分散型バージョン管理システム</p>
<ul><li><p>要はファイルの変更履歴やバージョンを管理するためのツール</p></li><li><p>過去の変更内容を確認したり、以前の状態に戻したりすることができる</p></li></ul></li><li><p>分散型というのは、各ユーザーが自分のPC上にリポジトリを持ち、それぞれが変更履歴を管理できるということ</p>
<ul><li><p>インターネットに接続していなくてもコミットや履歴の確認ができる</p></li></ul></li><li><p>余談だけど、Linuxカーネルを開発したリーナス・トーバルズが開発を行った</p></li></ul></li><li><p>リポジトリとは？</p>
<ul><li><p>ファイルの内容や変更履歴などを管理・保存するための領域のこと</p></li><li><p>リモートリポジトリ = ネットワーク上など、別の場所に存在するリポジトリ</p></li><li><p>ローカルリポジトリ = 自分のPC上に存在するリポジトリ</p></li><li><a class="note-image-link" href="img/img-7.png" target="_blank" rel="noopener noreferrer" aria-label="リモートリポジトリと各PCのローカルリポジトリの関係を原寸で開く"><img src="img/img-7.png" alt="リモートリポジトリと各PCのローカルリポジトリの関係" width="346" height="321" loading="lazy" decoding="async"></a></li><li><p>チーム開発ではGitLabやGitHubなどにリモートリポジトリを用意し、各ユーザーが共通で利用する</p></li><li><p>各ユーザーがローカルリポジトリで作業を行い、変更履歴をリモートリポジトリに反映させることで、複数人での開発が行える</p></li></ul></li><li><p>branchという概念</p>
<ul><li><p>ブランチと読む</p></li><li><p>ファイルの変更履歴を分岐させ、別々の作業ラインで管理するための仕組み</p></li><li><p>例えば、Aブランチではボタンの追加を行い、Bブランチでは新機能の追加を行うといったことができる</p></li><li><p>現在のバージョンをコピーして、別の作業ラインを作るイメージ</p>
<ul><li><p>実際にファイルを丸ごとコピーしているわけではない</p></li><li><p>Git内部では、コミットを指し示す情報としてブランチを管理している</p></li></ul></li><li><p>これにより、他の開発者の作業に影響を与えずに機能追加や修正を行うことができる</p></li></ul></li><li><p>branchの分類</p>
<ul><li><p>メインブランチ = プロジェクトの中心となるブランチ</p>
<ul><li><p>masterやmainという名称がよく使用される</p></li><li><p>ブランチ名自体に特別な機能があるわけではない</p></li></ul></li><li><p>その他のブランチ = 機能追加や不具合修正などを行うために分岐させた作業ライン</p>
<ul><li><p>feature = 新機能の開発</p></li><li><p>fix = 不具合の修正</p></li><li><p>develop = 開発内容の統合</p></li><li><p>release = リリースに向けた調整</p></li><li><p>hotfix = 緊急の不具合修正</p></li><li><p>これらの名称や運用方法はプロジェクトによって異なる</p></li></ul></li><li><p>ブランチを作成することを「ブランチを切る」と言う</p></li><li><p>ブランチの一覧を確認 → git branch</p></li><li><p>新規ブランチの作成 → git branch 新規ブランチ名</p></li><li><p>新規ブランチを作成して移動 → git checkout -b 新規ブランチ名</p></li><li><p>既存ブランチへの移動 → git checkout 既存ブランチ名</p></li><li><p>git switchというコマンドでもブランチの切り替えが行える</p>
<ul><li><p>新規ブランチを作成して移動 → git switch -c 新規ブランチ名</p></li><li><p>既存ブランチへの移動 → git switch 既存ブランチ名</p></li></ul></li></ul></li><li><p>forkという概念</p>
<ul><li><p>フォークと読む</p></li><li><p>他のユーザーや組織のリポジトリをコピーし、自分のアカウントなどで管理できる別のリポジトリを作成すること</p></li><li><p>これにより、コピー元のリポジトリに直接影響を与えることなく、自由に変更を加えることができる</p></li><li><p>cloneはリポジトリを自分のPCに複製する操作だが、forkはGitLabやGitHubなどのサービス上に別のリポジトリを作成する操作</p></li><li><p>forkはGit自体のコマンドではなく、GitLabやGitHubなどが提供している機能</p></li><li><p>オープンソースソフトウェアの開発などでもよく使用される</p></li></ul></li><li><p>fork作成の流れ</p>
<ul><li><p>既にコピー元のリポジトリをcloneしていることを前提とする</p></li><li><ol><li><p>GitLab上からforkを作成する</p></li></ol></li><li><ol><li><p>登録済みのリモートリポジトリの名称を変更する</p></li></ol>
<ul><li><p><code>git remote rename origin upstream</code></p></li><li><p>ローカルリポジトリ内で管理しているリモートリポジトリの名称を変更するだけなので、リモートリポジトリ本体には影響しない</p></li><li><p>upstreamという名称を使用することが一般的</p></li><li><p>upstreamは「上流」という意味で、コピー元となったリポジトリを表す名称として使用される</p></li><li><p>別にupstreamでなければ動作しないというわけではない</p></li><li><p>他の開発者にも何を指しているのかが伝わりやすいため、慣例に従ってupstreamとすることが望ましい</p></li></ul></li><li><ol><li><p>forkしたリポジトリをoriginとして追加する</p></li></ol>
<ul><li><p><code>git remote add origin https://XXXXX</code></p></li></ul></li><li><ol><li><p>リモートリポジトリの設定を確認する</p></li></ol>
<ul><li><p><code>git remote -v</code></p></li></ul></li><li><p>これにより、以下のような構成となる</p>
<ul><li><p>upstream = コピー元のリポジトリ</p></li><li><p>origin = 自分がforkしたリポジトリ</p></li></ul></li><li><p>基本的にはupstreamから最新の変更内容を取得し、originに自分の変更内容をpushする</p></li><li><p>originにpushした内容をコピー元に反映してほしい場合は、マージリクエスト（MR）やプルリクエスト（PR）を作成する</p></li><li><a class="note-image-link" href="img/img-8.png" target="_blank" rel="noopener noreferrer" aria-label="Gitのadd・commit・push・pullとリポジトリ間の関係を原寸で開く"><img src="img/img-8.png" alt="Gitのadd・commit・push・pullとリポジトリ間の関係" width="298" height="362" loading="lazy" decoding="async"></a></li></ul></li><li><p>基本のコマンド</p>
<ul><li><p>add</p>
<ul><li><p>コミットを行う前準備のようなもの</p></li><li><p>次のコミットに含めたいファイルの変更内容をインデックスに登録する作業</p></li><li><p>この作業をステージングと言う</p></li><li><p>ステージングエリアというのは、要は次のコミットに含める変更内容を一時的に準備しておく領域のこと</p></li><li><p>実際にファイル自体を別の場所に移動させているわけではない</p></li><li><p><code>git add ファイル名</code></p>
<ul><li><p>指定したファイルの変更内容をステージングする</p></li></ul></li><li><p><code>git add .</code></p>
<ul><li><p>カレントディレクトリ配下の追加・変更・削除内容をまとめてステージングする</p></li></ul></li><li><p><code>git add -A</code></p>
<ul><li><p>リポジトリ全体の追加・変更・削除内容をステージングする</p></li></ul></li></ul></li><li><p>commit</p>
<ul><li><p>ステージングエリアに登録されている内容を、ローカルリポジトリに変更履歴として保存する作業</p></li><li><p>コミットを行うと、ファイルの状態や日時、作業者、コミットメッセージなどが記録される</p></li><li><p>各コミットにはコミットIDと呼ばれる識別子が割り当てられる</p></li><li><p>コミットしただけではリモートリポジトリには反映されない</p></li><li><p><code>git commit -m &quot;コミット時のメッセージ&quot;</code></p></li></ul></li><li><p>pull</p>
<ul><li><p>リモートリポジトリの変更履歴を取得し、現在のローカルブランチに取り込む作業</p></li><li><p>要は他の人が行った変更などを、自分の作業環境に反映させること</p></li><li><p>内部的にはfetchによる変更履歴の取得と、mergeやrebaseなどによる変更履歴の統合を行っている</p></li><li><p>この際、他の人の変更内容と自分の変更内容をGitが自動で統合できない場合、コンフリクトが発生する</p></li><li><p>要は「どっちの変更を優先すればいいんだ；；」という状態</p></li><li><p>コンフリクトが発生した場合は、変更内容を確認して手動で修正する必要がある</p></li><li><p><code>git pull リモートリポジトリ名 取得元ブランチ名</code></p></li><li><p>例：<code>git pull origin main</code></p></li><li><p>リモートリポジトリ名にはoriginがよく使用される</p>
<ul><li><p>引数を省略した場合は、現在のブランチに設定されている追跡先などに従って取得・統合が行われる</p></li></ul></li></ul></li><li><p>push</p>
<ul><li><p>自分のローカルリポジトリに保存されているコミットなどを、リモートリポジトリに送信する作業</p></li><li><p>自分がpushして更新したリモートリポジトリを、他のユーザーがpullするという形で変更内容を共有する</p></li><li><p>addやcommitを行っていない変更内容は、pushしても反映されない</p></li><li><p><code>git push リモートリポジトリ名 ローカルブランチ名</code></p></li><li><p>例：<code>git push origin feature/sample</code></p></li></ul></li><li><p>clone</p>
<ul><li><p>リモートリポジトリなどに保存されているファイルや変更履歴を、自分のPCに複製する作業</p></li><li><p>今までの変更履歴を自分のローカルリポジトリに取り込み、管理することができる</p></li><li><p>通常、clone元のリポジトリがoriginという名称で自動的に登録される</p></li><li><p><code>git clone リモートリポジトリのURL</code></p></li></ul></li><li><p>fetch</p>
<ul><li><p>リモートリポジトリから最新のコミットなどを取得する作業</p></li><li><p>取得した変更履歴はローカルリポジトリに保存されるが、現在作業中のブランチには自動的に反映されない</p></li><li><p>要はリモートリポジトリの最新情報だけを取得してくるコマンド</p></li><li><p>他の開発者がpushした内容を、自分の作業環境に反映する前に確認したい場合などに使用する</p></li><li><p><code>git fetch リモートリポジトリ名</code></p></li><li><p>例：<code>git fetch origin</code></p></li><li><p>fetchとpullの違い</p>
<ul><li><p>fetch = リモートリポジトリの変更履歴を取得するだけ</p></li><li><p>pull = リモートリポジトリの変更履歴を取得し、現在のブランチに取り込む</p></li><li><p>pullは作業中のファイルの内容が変わる可能性があるが、fetchでは作業中のファイルは変更されない</p></li></ul></li><li><p>例えば、fetchを行った後に以下のコマンドで変更内容を確認することができる</p>
<ul><li><p><code>git log HEAD..origin/main</code></p>
<ul><li><p>現在のHEADに含まれていないorigin/mainのコミットを確認する</p></li></ul></li><li><p><code>git diff HEAD origin/main</code></p>
<ul><li><p>現在のHEADとorigin/mainのファイル内容の差分を確認する</p></li></ul></li></ul></li></ul></li><li><p>merge</p>
<ul><li><p>別のブランチの変更履歴を、現在のブランチに統合するコマンド</p></li><li><p>例えば、新機能の開発を行ったブランチをmainブランチに取り込む場合などに使用する</p></li><li><p><code>git merge 取り込みたいブランチ名</code></p></li><li><p>コンフリクトが発生する場合がある</p></li></ul></li><li><p>rebase</p>
<ul><li><p>現在のブランチの分岐元を変更するような形で、コミットを別のコミットの上に適用し直すコマンド</p></li><li><p>コミット履歴を直線的に整理したい場合などに使用する</p></li><li><p><code>git rebase ブランチ名</code></p></li><li><p>コミット履歴が書き換わり、コミットIDが変わる場合がある</p></li><li><p>他の開発者と共有しているブランチに対して安易にrebaseを行うと、履歴の不整合が発生する可能性があるので注意</p></li></ul></li><li><p>cherry-pick</p>
<ul><li><p>チェリーピックと読む</p></li><li><p>他のブランチなどから特定のコミットの変更内容だけを現在のブランチに取り込むコマンド</p></li><li><p>mergeやrebaseはブランチの変更履歴をまとめて統合・再適用する場合などに使用する</p></li><li><p>しかし、cherry-pickを使用すれば必要なコミットだけを取り込むことができる</p></li><li><p>例えば、開発用ブランチで行った不具合修正だけをリリース用ブランチにも反映したい場合などに使用する</p></li><li><p>取り込まれた変更内容は、通常、新しいコミットとして保存される</p></li><li><p><code>git cherry-pick コミットID</code></p></li><li><p>コミットIDはgit logで確認する</p></li></ul></li><li><p>status</p>
<ul><li><p>現在のブランチやファイルの変更状況を確認するコマンド</p></li><li><p>ステージングされているファイルや、コミットされていない変更などを確認できる</p></li><li><p><code>git status</code></p></li></ul></li><li><p>log</p>
<ul><li><p>コミット履歴を確認するコマンド</p></li><li><p>コミットID、作業者、コミット日時、コミットメッセージなどを確認できる</p></li><li><p><code>git log</code></p></li><li><p><code>git log --oneline</code></p>
<ul><li><p>コミット履歴を1コミットにつき1行で表示する</p></li></ul></li></ul></li><li><p>diff</p>
<ul><li><p>ファイルの変更前と変更後の差分を確認するコマンド</p></li><li><p><code>git diff</code></p>
<ul><li><p>ステージングされていない変更内容を確認する</p></li></ul></li><li><p><code>git diff --staged</code></p>
<ul><li><p>ステージング済みの変更内容を確認する</p></li></ul></li></ul></li><li><a class="note-image-link" href="img/img-8.png" target="_blank" rel="noopener noreferrer" aria-label="Gitのadd・commit・push・pullとリポジトリ間の関係を原寸で開く"><img src="img/img-8.png" alt="Gitのadd・commit・push・pullとリポジトリ間の関係" width="298" height="362" loading="lazy" decoding="async"></a></li></ul></li><li><p>コンフリクトとは</p>
<ul><li><p>競合や衝突という意味</p></li><li><p>複数の変更内容をGitが自動的に統合できなくなった状態のこと</p></li><li><p>merge、pull、rebase、cherry-pickなどを行った際に発生する場合がある</p></li><li><p>例えば、AさんとBさんが同じファイルの同じ箇所を別々の内容に変更した場合などに発生する</p></li><li><p>要はGitが「どっちの変更を採用したら良いんだ；；」となっている状態</p></li><li><p>同じファイルを編集したからといって、必ずコンフリクトが発生するわけではない</p>
<ul><li><p>編集箇所が異なる場合などは、Gitが自動的に統合してくれる</p></li></ul></li><li><p>ファイルの削除と編集が競合した場合などにも発生する</p></li></ul></li><li><p>コンフリクトが発生した場合</p>
<ul><li><p>Gitが自動的に統合できないため、開発者が手動で変更内容を修正する必要がある</p></li><li><p>コンフリクトが発生したテキストファイルには、変更内容を区別するための記号が挿入されることがある</p>
<ul><li><p><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code></p></li><li><p><code>=======</code></p></li><li><p><code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code></p></li></ul></li><li><p>これらの記号をコンフリクトマーカーと呼ぶ</p></li><li><p>自分の変更と他の開発者の変更を確認し、最終的にどのようなコードにすべきなのかを判断する</p></li><li><p>必ずどちらか一方を採用しなければならないというわけではない</p>
<ul><li><p>両方の変更内容を組み合わせても良い</p></li></ul></li></ul></li><li><p>コンフリクトの解消手順</p>
<ul><li><ol><li><p>git statusでコンフリクトが発生しているファイルを確認する</p></li></ol></li><li><ol><li><p>該当するファイルを開く</p></li></ol></li><li><ol><li><p>変更内容を確認して修正する</p></li></ol></li><li><ol><li><p>コンフリクトマーカーを削除する</p></li></ol></li><li><ol><li><p>修正したコードが正常に動作するか確認する</p></li></ol></li><li><ol><li><p>git addで修正したファイルをステージングする</p></li></ol></li><li><ol><li><p>中断されている処理を再開する</p></li></ol>
<ul><li><p>mergeの場合 → <code>git merge --continue</code> または <code>git commit</code></p></li><li><p>rebaseの場合 → <code>git rebase --continue</code></p></li><li><p>cherry-pickの場合 → <code>git cherry-pick --continue</code></p></li></ul></li></ul></li><li><p>コンフリクトを解消するのが難しい場合</p>
<ul><li><p>実行している処理に応じて、処理を中断することもできる</p></li><li><p>mergeの場合 → <code>git merge --abort</code></p></li><li><p>rebaseの場合 → <code>git rebase --abort</code></p></li><li><p>cherry-pickの場合 → <code>git cherry-pick --abort</code></p></li><li><p>処理開始前に未コミットの変更が存在していると、元の状態を完全に復元できない場合もあるので注意</p></li></ul></li><li><p>コンフリクトを発生させにくくするためには？</p>
<ul><li><p>複数人で同じファイルの同じ箇所を編集しないようにする</p></li><li><p>定期的にリモートリポジトリの変更内容を取り込む</p></li><li><p>大規模な変更は可能な範囲で細かく分割する</p></li><li><p>必要のないコードの整形や改行の変更などを行わない</p></li><li><p>他の開発者と作業範囲を共有する</p></li><li><p>ただし、コンフリクト自体はGitの異常ではない</p>
<ul><li><p>複数人で開発を行っていれば普通に発生するもの</p></li></ul></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-10",
    Title: "BitLockerとは",
    CategoryId: "computer",
    IntroHtml: `<ul><li><p>BitLockerとは</p>
<ul><li><p>ビットロッカーと読む</p></li><li><p>Windowsに搭載されているドライブ暗号化機能</p></li><li><p>HDDやSSDなどのストレージに保存されているデータを暗号化し、第三者に不正に読み取られることを防ぐための機能</p></li><li><p>BitLocker To Goという機能を使用すれば、USBメモリなどの外部記憶装置も暗号化することができる</p></li><li><p>主にWindowsのPro、Enterprise、Educationエディションで利用できる</p>
<ul><li><p>Windows Homeでも、対応機器であればデバイスの暗号化という機能を使用できる場合がある</p></li></ul></li></ul></li><li><p>なぜBitLockerが必要なのか</p>
<ul><li><p>Windowsにログインパスワードを設定していても、HDDやSSDを取り外し、別のPCに接続することでデータを読み取られてしまう可能性がある</p></li><li><p>BitLockerを使用すると、ストレージに保存されているデータそのものが暗号化される</p></li><li><p>そのため、パソコンの紛失や盗難時にデータが不正に読み取られるリスクを大幅に減らせる</p></li><li><p>企業の業務用PCなどで利用されることがある</p></li></ul></li><li><p>BitLocker回復キーとは</p>
<ul><li><p>BitLockerによって暗号化されたドライブのロックを解除するための48桁の数字</p></li><li><p>PCの構成変更やBIOS・UEFIの設定変更などを行った際に、回復キーの入力を求められる場合がある</p></li><li><p>回復キーを紛失し、他の解除手段も使用できない場合は、保存されているデータにアクセスできなくなる可能性がある</p></li><li><p>そのため、回復キーは安全な場所に保管しておく必要がある</p></li></ul></li><li><p>注意点</p>
<ul><li><p>BitLockerはあくまでストレージに保存されているデータを保護するための機能</p></li><li><p>Windowsにログインし、ドライブのロックが解除されている状態であれば、通常どおりデータにアクセスできる</p></li><li><p>ウイルス感染や不正アクセスなどをすべて防げるというわけではない</p></li><li><p>ウイルス対策ソフトやアクセス権限の管理なども別途必要となる</p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-11",
    Title: "プロキシとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>プロキシとは</p>
<ul><li><p>Proxyは代理という意味</p></li><li><p>クライアントの代わりにWebサーバーなどにアクセスを行う中継サーバーのこと</p></li><li><p>フォワードプロキシとも呼ばれる</p></li><li><p>主にクライアントとインターネットの間に設置される</p></li><li><p>ファイアウォールと組み合わせて使用されることもある</p>
<ul><li><p>ネットワーク内のどこに設置するかは構成によって異なる</p></li></ul></li><li><a class="note-image-link" href="img/img-9.png" target="_blank" rel="noopener noreferrer" aria-label="クライアントからプロキシを経由してWebサーバーにアクセスする流れを原寸で開く"><img src="img/img-9.png" alt="クライアントからプロキシを経由してWebサーバーにアクセスする流れ" width="652" height="107" loading="lazy" decoding="async"></a></li></ul></li><li><p>なぜわざわざプロキシを経由する？</p>
<ul><li><ol><li><p>クライアント情報の保護</p></li></ol>
<ul><li><p>プロキシを経由すると、接続先のWebサーバーからは、基本的にプロキシサーバーが通信相手として認識される</p></li><li><p>そのため、クライアントのIPアドレスを接続先のWebサーバーから隠すことができる場合がある</p></li><li><p>ただし、プロキシがクライアントのIPアドレスをHTTPヘッダーなどに付与して転送する場合もある</p></li><li><p>プロキシを経由したからといって、完全な匿名性が確保されるわけではない</p></li></ul></li><li><ol><li><p>キャッシュ機能（高速化と通信量の節約）</p></li></ol>
<ul><li><p>プロキシサーバーには、一度アクセスしたWebサイトのデータ（画像やHTMLなど）を一時的に保存しておく機能を持つものがある</p></li><li><p>このようにデータを一時的に保存しておくことをキャッシュと言う</p></li><li><p>別のユーザーが同じデータを要求した際、キャッシュが利用可能であれば、Webサーバーに取りに行かずに保存しておいたデータを返すことができる</p></li><li><p>これにより、通信量の節約やレスポンスの高速化が期待できる</p></li><li><p>ただし、すべての通信内容をキャッシュできるわけではない</p>
<ul><li><p>キャッシュに関するHTTPヘッダーの設定などによって異なる</p></li><li><p>HTTPS通信では、通常のトンネル型プロキシは暗号化された通信内容を確認できないため、コンテンツをキャッシュできない</p></li></ul></li><li><p>ブラウザにもリバースプロキシにもCDNにもキャッシュ機能があるからややこしい・・・</p></li></ul></li><li><ol><li><p>セキュリティとフィルタリング</p></li></ol>
<ul><li><p>企業や学校などでよく利用される機能</p></li><li><p>アクセス制限</p>
<ul><li><p>業務に関係のないサイトや有害なサイトへのアクセスをプロキシ側でブロックできる</p></li></ul></li><li><p>ウイルスチェック</p>
<ul><li><p>通信内容を確認し、マルウェアなどが含まれていないかを検査する機能を持つ製品もある</p></li><li><p>HTTPS通信の内容を検査する場合は、TLSインスペクションなどの仕組みが必要となる</p></li></ul></li><li><p>アクセスログの管理</p>
<ul><li><p>社内のユーザーがどのようなサイトにアクセスしたのかを記録・管理することができる</p></li></ul></li><li><p>ユーザー認証</p>
<ul><li><p>許可されたユーザーのみがプロキシを経由して通信できるようにすることができる</p></li></ul></li></ul></li></ul></li><li><p>プロキシ（フォワードプロキシ）とリバースプロキシの違い</p>
<ul><li><p>別の項目でもリバースプロキシについて説明するので簡単に説明すると</p></li><li><p>フォワードプロキシ = クライアント側の代理として動作する</p></li><li><p>リバースプロキシ = Webサーバー側の代理として動作する</p></li><li><p>保護する対象という観点では、以下のように考えると分かりやすい</p>
<ul><li><p>フォワードプロキシ = クライアント側を保護する</p></li><li><p>リバースプロキシ = Webサーバー側を保護する</p></li></ul></li><li><p>ただし、どちらも単に保護するだけではなく、通信制御やキャッシュなどの機能も持つ</p></li><li><a class="note-image-link" href="img/img-10.png" target="_blank" rel="noopener noreferrer" aria-label="フォワードプロキシとリバースプロキシの構成比較を原寸で開く"><img src="img/img-10.png" alt="フォワードプロキシとリバースプロキシの構成比較" width="651" height="350" loading="lazy" decoding="async"></a></li></ul></li><li><p>プロキシの例</p>
<ul><li><p>Squid</p></li><li><p>Blue Coat ProxySG（旧Blue Coat系の製品）</p></li><li><p>Apache HTTP Server</p>
<ul><li><p>mod_proxyなどのモジュールを利用することでプロキシとして動作させることができる</p></li></ul></li></ul></li><li><p>キャッシュとは</p>
<ul><li><p>一度取得したデータなどを一時的に保存しておき、次回以降の処理で再利用する仕組み</p></li><li><p>同じデータを何度も取得・生成する必要がなくなるため、処理の高速化や通信量の節約につながる</p></li><li><p>キャッシュという考え方自体は同じだが、どこに保存するのか、誰が利用するのかによって用途が異なる</p></li></ul></li><li><p>ブラウザキャッシュ</p>
<ul><li><p>ユーザーのPCやスマートフォンなどに保存されるキャッシュ</p></li><li><p>主に同じユーザーが再度アクセスする際の高速化を目的としている</p></li><li><p>「キャッシュが原因じゃない？キャッシュを消してみたら？」と先輩や上司が言うときはこれを指している</p></li></ul></li><li><p>フォワードプロキシのキャッシュ</p>
<ul><li><p>クライアント側のプロキシサーバーに保存されるキャッシュ</p></li><li><p>主にプロキシを利用する複数のユーザー間でキャッシュを共有し、外部への通信量を減らすことを目的としている</p></li></ul></li><li><p>リバースプロキシのキャッシュ</p>
<ul><li><p>Webサーバーの手前に設置されたリバースプロキシに保存されるキャッシュ</p></li><li><p>主にバックエンドサーバーへのアクセス回数を減らすことを目的としている</p></li></ul></li><li><p>CDNのキャッシュ</p>
<ul><li><p>各地域に分散して設置された配信サーバーなどに保存されるキャッシュ</p></li><li><p>ユーザーに近い配信拠点からデータを返すことで、通信の遅延やオリジンサーバーの負荷を減らすことを目的としている</p></li></ul></li><li><p>ちなみに、キャッシュは必ずディスクに保存されるというわけではない</p>
<ul><li><p>メモリに保存される場合もある</p></li><li><p>保存方法や有効期限はキャッシュの種類や設定によって異なる</p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-12",
    Title: "リバースプロキシとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>リバースプロキシとは</p>
<ul><li><p>クライアントのリクエストを受け取り、内部のサーバーなどに転送する役割を持つサーバー</p></li><li><p>フォワードプロキシがクライアント側の代理として動作するのに対し、リバースプロキシはWebサーバー側の代理として動作する</p></li><li><p>Webサーバーやアプリケーションサーバーの前に設置される</p></li><li><p>クライアントは内部のサーバーの構成を意識せずにアクセスすることができる</p></li></ul></li><li><p>リバースプロキシのメリット</p>
<ul><li><p>サーバーの負荷分散（ロードバランシング）</p>
<ul><li><p>複数のバックエンドサーバーにリクエストを分散することができる</p></li><li><p>単一のサーバーに処理が集中するリスクを減らすことができる</p></li><li><p>バックエンドサーバーに障害が発生した際、正常なサーバーにリクエストを転送するよう構成することもできる</p></li></ul></li><li><p>セキュリティの向上</p>
<ul><li><p>バックエンドサーバーをインターネット上に直接公開せずに済む</p></li><li><p>バックエンドサーバーへの直接的な攻撃のリスクを減らすことができる</p></li><li><p>アクセス制限や通信内容の検査などをリバースプロキシ側で行うこともできる</p></li><li><p>ただし、リバースプロキシを設置するだけですべての攻撃を防げるわけではない</p></li><li><p>バックエンドサーバーへの直接アクセスを制限するなどの設定も必要となる</p></li></ul></li><li><p>キャッシュによるパフォーマンスの向上</p>
<ul><li><p>画像、CSS、JavaScriptなどの静的コンテンツをキャッシュすることができる</p></li><li><p>キャッシュが利用できる場合はバックエンドサーバーにリクエストを転送せず、リバースプロキシからレスポンスを返すことができる</p></li><li><p>バックエンドサーバーの負荷軽減や応答速度の向上につながる</p></li></ul></li><li><p>SSL/TLS終端処理（HTTPS通信の処理）</p>
<ul><li><p>HTTPS通信の暗号化・復号処理をリバースプロキシ側で行う</p></li><li><p>バックエンドサーバー側での証明書管理や暗号化処理の負担を減らすことができる</p></li></ul></li><li><p>コンテンツの圧縮</p>
<ul><li><p>クライアントに送信するデータを圧縮することで通信量を削減する</p></li><li><p>転送するデータ量が減るため、応答速度の向上につながる場合がある</p></li><li><p>代表的な圧縮方式としてgzipやBrotliなどがある</p></li></ul></li><li><p>リクエストの振り分け</p>
<ul><li><p>URLやドメイン名などに応じて、異なるバックエンドサーバーにリクエストを転送することができる</p></li><li><p>例えば、以下のような構成にすることができる</p>
<ul><li><p>/apiへのアクセス → Laravelが稼働するサーバー</p></li><li><p>その他へのアクセス → Nuxtが稼働するサーバー</p></li></ul></li><li><p>クライアント側はバックエンドサーバーごとのポート番号などを意識せずにアクセスできる</p></li></ul></li></ul></li><li><p>リバースプロキシのデメリット</p>
<ul><li><p>リバースプロキシ停止によるシステム停止</p>
<ul><li><p>リバースプロキシが1台しか存在しない場合、そのリバースプロキシがダウンすると、すべてのバックエンドサーバーが正常に稼働していてもアクセスできなくなる可能性がある</p></li><li><p>このように、その箇所が故障することでシステム全体が停止してしまう箇所を単一障害点（SPOF）と言う</p></li><li><p>リバースプロキシを複数台用意するなど、冗長化を行うことで対策することができる</p></li></ul></li><li><p>データの転送や応答の速度低下</p>
<ul><li><p>リバースプロキシを経由することで、通信経路や処理が増える</p></li><li><p>以下のような処理によって、通信の処理時間が増加する可能性がある</p>
<ul><li><p>HTTPリクエストの解析</p></li><li><p>SSL/TLSの暗号化・復号処理</p></li><li><p>キャッシュの確認</p></li><li><p>転送先サーバーの選択</p></li></ul></li><li><p>ただし、キャッシュや負荷分散によって全体の応答速度が向上する場合もある</p></li></ul></li><li><p>セキュリティリスク</p>
<ul><li><p>外部からのリクエストがリバースプロキシに集中するため、DDoS攻撃などの対象になる可能性がある</p></li><li><p>設定に不備がある場合は、バックエンドサーバーへの意図しないアクセスを許可してしまう可能性もある</p></li><li><p>レート制限やWAFなどを組み合わせることで対策を行う場合がある</p></li></ul></li><li><p>リソース消費の増加</p>
<ul><li><p>暗号化・復号処理や圧縮処理、キャッシュ管理などにCPUやメモリを使用する</p></li><li><p>アクセス数や通信量に応じたリソースの確保が必要となる</p></li></ul></li><li><p>システム構成の複雑化</p>
<ul><li><p>管理対象となるサーバーや設定が増える</p></li><li><p>設定ミスによる通信エラーなどが発生する可能性がある</p></li><li><p>障害発生時に、リバースプロキシとバックエンドサーバーのどちらに問題があるのかを調査する必要がある</p></li></ul></li></ul></li><li><p>SSL/TLS終端とは</p>
<ul><li><p>クライアントとサーバー間のHTTPS通信を、リバースプロキシやロードバランサーなどの中間装置で一度終了させる構成のこと</p></li><li><p>クライアントから送信された暗号化データをリバースプロキシ側で復号する</p></li><li><p>復号したリクエストをバックエンドサーバーに転送する</p></li><li><p>リバースプロキシからバックエンドサーバーへの通信は、HTTPでもHTTPSでも構成できる</p></li><li><p>バックエンドサーバーとの通信も暗号化したい場合は、リバースプロキシ側で再度TLS接続を行う</p></li><li><p>HTTPS通信で現在一般的に使用されているのはTLS</p>
<ul><li><p>SSLは古い暗号化通信の規格だが、現在でもSSL証明書やSSL終端という呼び方が残っている</p></li></ul></li></ul></li><li><p>代表的なリバースプロキシソフトウェア</p>
<ul><li><p>Nginx</p></li><li><p>Apache HTTP Server</p></li><li><p>HAProxy</p></li><li><p>Traefik</p></li><li><p>Caddy</p></li></ul></li><li><p>リバースプロキシ機能を提供するサービス</p>
<ul><li><p>Cloudflare</p></li><li><p>AWS Application Load Balancer（ALB）</p></li><li><p>Cloudflareなどはリバースプロキシ専用のソフトウェアというより、リバースプロキシなどの機能を提供するサービス</p></li></ul></li><li><a class="note-image-link" href="img/img-11.png" target="_blank" rel="noopener noreferrer" aria-label="クライアントとリバースプロキシとWebサーバーの関係を原寸で開く"><img src="img/img-11.png" alt="クライアントとリバースプロキシとWebサーバーの関係" width="721" height="365" loading="lazy" decoding="async"></a></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-13",
    Title: "Linuxとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>Linuxとは</p>
<ul><li><p>オープンソースのUNIX系OS</p></li><li><p>無料で使える上にカスタマイズ性が高く、サーバー用途を中心に世界中で広く利用されている</p></li><li><p>1991年にリーナス・トーパルズによって開発され、数多くの ディストリビューションが存在する</p></li></ul></li><li><p>Unixとは</p>
<ul><li><p>UNIXというのはめっちゃ古いOS</p></li><li><p>(現存する最古のOSともいわれている)</p></li><li><p>要はUNIXをベースに開発されたのがLinuxということ</p></li></ul></li><li><p>ディストリビューションとは</p>
<ul><li><p>ディストリビューションというのは派生版のこと</p>
<ul><li><p>(ホントは配布物という意味)</p></li></ul></li><li><p>LinuxにはUbuntuやLed Hatといった派生版が多数存在する</p></li><li><p>ディストロと略して読んでいると通ぶれてカッコいい</p></li><li><p>代表的なディストロ</p>
<ul><li><p>Ubuntu</p>
<ul><li><p>無料で、初心者にも使いやすい</p></li><li><p>GUIのデスクトップがおしゃれ</p></li></ul></li><li><p>RHEL</p>
<ul><li><p>Red Hat社が提供しているディストロ</p></li><li><p>高性能で安定性も高く、サポートも長期にわたるため、企業や政府、研究機関などで広く利用されている</p></li><li><p>しかし、サポートは有償</p></li></ul></li></ul></li></ul></li><li><p>何に使える？</p>
<ul><li><ol><li><p>サーバー用途</p></li></ol>
<ul><li><p>Linuxは Webサーバー、データベースサーバー、メールサーバー など、多くのサーバー用途で使われている</p></li></ul></li><li><ol><li><p>クラウド・仮想化環境</p></li></ol>
<ul><li><p>AWS、Google Cloud、Azureなどの クラウドサービス では、LinuxベースのOSが主流</p></li></ul></li><li><ol><li><p>組み込みシステム</p></li></ol>
<ul><li><p>スマートフォンやIoTデバイスの 組み込みOS としてもLinuxは利用されている</p></li><li><p>AndroidはLinuxカーネルがベースとなっているらしい</p></li></ul></li><li><ol><li><p>スーパーコンピューター</p></li></ol>
<ul><li><p>世界のスーパーコンピューターのほぼ全てはLinuxを使用しているらしい</p></li><li><p>高性能計算や科学技術計算に最適なOSとして、世界中の研究機関で導入されている</p></li></ul></li><li><ol><li><p>デスクトップ環境</p></li></ol>
<ul><li><p>デスクトップ環境としても活躍できる</p></li><li><p>個人的にはUbuntuが好き</p></li></ul></li></ul></li><li><p>よく使うLinux用語</p>
<ul><li><p>shell（シェル）</p>
<ul><li><p>ユーザーから入力されたコマンドを解釈し、実行するためのプログラム</p></li><li><p>多くのLinuxディストリビューションでは、bashが標準的なシェルとして採用されている</p></li><li><p>その他にもsh、zsh、fishなどが存在する</p></li></ul></li><li><p>パッケージ</p>
<ul><li><p>ソフトウェアをインストール・管理できるように、プログラム本体や設定ファイル、依存関係などの情報をまとめたもの</p></li><li><p>パッケージ単位でインストール・更新・削除を行うことができる</p></li><li><p>aptやyum、dnfなどのパッケージ管理ツールを使用して管理する</p></li></ul></li><li><p>パッケージマネージャー</p>
<ul><li><p>パッケージのインストール・更新・削除などを管理するためのツール</p></li><li><p>ソフトウェアの動作に必要となる依存パッケージの解決も行う</p></li><li><p>UbuntuやDebianではapt、Red Hat系ではdnfやyumなどが使用される</p></li></ul></li><li><p>リポジトリ</p>
<ul><li><p>パッケージやその管理情報が保管・配布されている場所</p></li><li><p>パッケージマネージャーは、設定されたリポジトリから必要なパッケージを取得する</p></li></ul></li><li><p>依存関係</p>
<ul><li><p>あるソフトウェアを動作させるために、別のソフトウェアやライブラリが必要となる関係のこと</p></li></ul></li><li><p>rootユーザー</p>
<ul><li><p>Linuxにおける最高権限を持つユーザーのこと</p>
<ul><li><p>カッコイイ</p></li></ul></li><li><p>スーパーユーザーとも呼ばれる</p></li><li><p>ユーザーの管理、システム設定の変更、ソフトウェアのインストールなど、システム全体に関わる操作を行うことができる</p></li><li><p>非常に強力な権限を持つため、誤操作やセキュリティ上のリスクを考慮し、rootユーザーですべての操作を行うことは推奨されていない</p></li><li><p>通常は一般ユーザーで操作を行い、管理者権限が必要な場合にsudoコマンドなどを使用する</p></li></ul></li><li><p>カーネル</p>
<ul><li><p>OSの中核となるプログラム</p></li><li><p>ソフトウェアとハードウェアの橋渡しを行う</p></li><li><p>CPU、メモリ、ストレージなどのシステムリソースを管理する</p></li><li><p>主に以下の役割を担う</p>
<ul><li><p>プロセス管理</p></li><li><p>メモリ管理</p></li><li><p>ファイルシステム管理</p></li><li><p>デバイス管理</p></li><li><p>ネットワーク通信の制御</p></li></ul></li></ul></li></ul></li><li><p>ファイル権限について</p>
<ul><li><p>たとえば、ls -lを実行した際の出力内容</p></li><li><p><code>-rw-r--r-- 1 apache apache 2048 May 10 09:00 /var/www/html/index.html</code></p></li><li><p>上記の -rw-r--r-- は、意味としては下記のようになる</p></li></ul></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">文字位置</th><th scope="col">意味</th><th scope="col">例</th></tr></thead><tbody><tr><td>1</td><td>ファイル種別（-：通常ファイル、d：ディレクトリ、l：シンボリックリンク）</td><td><code>-</code></td></tr><tr><td>2～4</td><td>所有者（Owner）の権限</td><td><code>rw-</code></td></tr><tr><td>5～7</td><td>グループ（Group）の権限</td><td><code>r--</code></td></tr><tr><td>8～10</td><td>その他（Other）の権限</td><td><code>r--</code></td></tr></tbody></table></div>
<ul><li><p>r・w・xはそれぞれ以下の意味を持つ</p>
<ul><li><p>r（read）</p>
<ul><li><p>読み取り（ファイルは内容参照、ディレクトリはファイル一覧取得）</p></li></ul></li><li><p>w（write）</p>
<ul><li><p>書き込み（ファイルは内容変更、ディレクトリはファイルの作成・削除）</p></li></ul></li><li><p>x（execute）</p>
<ul><li><p>実行（ファイルはスクリプト等の実行、ディレクトリは中への移動）</p></li></ul></li><li><p>-</p>
<ul><li><p>未指定</p></li></ul></li></ul></li><li><p>個人的には、数値での権限指定の方が分かりやすいのでメモしておく</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">数値</th><th scope="col">権限</th><th scope="col">意味</th></tr></thead><tbody><tr><td>7</td><td><code>rwx</code></td><td>読み取り・書き込み・実行すべて許可</td></tr><tr><td>6</td><td><code>rw-</code></td><td>読み取り・書き込みのみ許可</td></tr><tr><td>5</td><td><code>r-x</code></td><td>読み取り・実行のみ許可</td></tr><tr><td>4</td><td><code>r--</code></td><td>読み取りのみ許可</td></tr><tr><td>3</td><td><code>-wx</code></td><td>書き込み・実行のみ許可</td></tr><tr><td>2</td><td><code>-w-</code></td><td>書き込みのみ許可</td></tr><tr><td>1</td><td><code>--x</code></td><td>実行のみ許可</td></tr><tr><td>0</td><td><code>---</code></td><td>すべて禁止</td></tr></tbody></table></div>
<ul><li><p>シンボリックリンクとは</p>
<ul><li><p>簡単に言うと、参照先となるファイルやディレクトリへのパスを保持し、別の場所からその実体にアクセスできるようにする仕組み</p></li><li><p>Windowsにおけるショートカットのようなもの</p></li><li><p>シンボリックリンクを利用することで、以下のようなことが可能になる</p>
<ul><li><p>ファイルやディレクトリを移動・複製することなく、別のパスからアクセスする</p></li><li><p>ライブラリやプロジェクトを任意の場所に配置したまま、開発環境を構築する</p></li><li><p>アプリケーションが参照するパスを変更することなく、参照先を切り替える</p></li><li><p>複数のアプリケーションから同じファイルやディレクトリを参照する</p></li></ul></li></ul></li><li><p>www-dataって誰？</p>
<ul><li><p>UbuntuなどでWebサーバー（Apache、nginxなど）が通常の処理を行う際に使用するユーザー</p></li><li><p>Webサーバーをrootユーザーで動かすとセキュリティ上のリスクが高いため、専用のユーザーが用意されている</p></li><li><p>人間がログインして操作するためのユーザーではなく、サービスを動かすためのユーザー</p></li><li><p>ディストリビューションやWebサーバーによってユーザー名は異なる</p>
<ul><li><p>UbuntuのApache・nginxではwww-data</p></li><li><p>CentOSのApacheではapache</p></li><li><p>CentOSのnginxではnginx</p></li></ul></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-14",
    Title: "ラズパイとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>ラズパイとは</p>
<ul><li><p>Raspberry Pi（ラズベリーパイ）の略称</p></li><li><p>手のひらサイズの小さなコンピューター</p></li><li><p>CPU、メモリ、USB、HDMI、LAN、Wi-Fiなどを備えている</p>
<ul><li><p>搭載されている機能はモデルによって異なる</p></li></ul></li><li><p>Raspberry Pi OSなどのOSを入れて動かす</p></li><li><p>Raspberry Pi OSのデスクトップ版を導入すれば、WebブラウジングやPDF閲覧、オフィスアプリでの文書作成など、一般的なパソコンと同じように使用できる</p></li><li><p>普通のPCと比較して小型で消費電力が少ない</p></li><li><p>価格はモデルやメモリ容量、付属品によって大きく異なる</p></li></ul></li><li><p>起動方法の特徴</p>
<ul><li><p>OSを書き込んだmicroSDカードを挿して起動する</p></li><li><p>普通のPCのように内蔵SSD/HDDから起動するイメージとは少し違う</p></li><li><p>microSDカードをストレージとして使う</p></li><li><p>モデルによってはUSBメモリや外付けSSDなどからも起動できる</p></li></ul></li><li><p>使い道</p>
<ul><li><p>一般的なパソコンとしての利用</p>
<ul><li><p>Webブラウジング</p></li><li><p>文書作成</p></li><li><p>プログラミング</p></li></ul></li><li><p>サーバーの構築</p>
<ul><li><p>Webサーバー</p></li><li><p>ファイルサーバー</p></li><li><p>データベースサーバー</p></li><li><p>VPNサーバー</p></li><li><p>Gitサーバー</p></li><li><p>小型かつ省電力なので、24時間稼働させるサーバーとしても使える</p></li></ul></li><li><p>電子工作</p>
<ul><li><p>GPIOと呼ばれる端子が備わっているモデルがある</p></li><li><p>LEDやモーター、各種センサーなどを接続して、プログラムから制御することができる</p></li><li><p>Pythonなどを使用して制御を行う</p></li></ul></li><li><p>IoT機器の開発</p>
<ul><li><p>温度や湿度の自動計測</p></li><li><p>監視カメラの構築</p></li><li><p>照明や家電の自動制御</p></li><li><p>センサーで取得した情報をサーバーへ送信する</p></li></ul></li><li><p>学習・検証環境としての利用</p>
<ul><li><p>Linuxの操作</p></li><li><p>ネットワークの学習</p></li><li><p>サーバー構築の練習</p></li><li><p>Dockerを使用した環境構築</p></li><li><p>Webアプリケーションの動作検証</p></li></ul></li><li><p>その他</p>
<ul><li><p>デジタルサイネージ（電子看板）</p></li><li><p>ロボットの制御</p></li><li><p>レトロゲーム機の構築</p></li><li><p>メディアプレーヤー</p></li></ul></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-15",
    Title: "MVCモデルとは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>MVCとは？</p>
<ul><li><p>Model・View・Controllerの略称</p></li><li><p>アプリケーションを3つの役割に分けて整理する設計パターンのこと</p></li><li><p>要は、データの管理・画面の表示・処理の制御をそれぞれ分離することで、プログラムを管理しやすくするための仕組み</p></li></ul></li><li><p>Model</p>
<ul><li><p>アプリケーションの中でデータや業務的な処理を担当する部分</p></li><li><p>要は、データをどう扱うかを定義する役割を持つ</p></li><li><p>主な役割は以下のとおり</p>
<ul><li><p>データの管理</p></li><li><p>DBとのやり取り（CRUD操作）</p></li><li><p>データの整合性の管理</p></li><li><p>業務的な処理や計算ロジック</p></li></ul></li><li><p>ただし、フレームワークや設計方針によっては、業務的な処理をServiceクラスなどに分離する場合もある</p></li><li><p>Modelは単にDBとのやり取りを行うためだけのものではない</p></li></ul></li><li><p>View</p>
<ul><li><p>ユーザーに見せる画面（UI）を担当する部分</p></li><li><p>要は、データや処理結果をどのように表示するかを定義する部分</p></li><li><p>主な役割は以下のとおり</p>
<ul><li><p>画面レイアウトの定義</p></li><li><p>フォームやボタンの表示</p></li><li><p>Modelなどから取得したデータの表示</p></li><li><p>処理結果やエラーメッセージの表示</p></li></ul></li><li><p>LaravelであればBladeなどが該当する</p></li></ul></li><li><p>Controller</p>
<ul><li><p>ユーザーからのリクエストを受け取り、必要な処理を呼び出して結果を返す部分</p></li><li><p>要は、アプリケーション全体の処理の流れを制御する役割を持つ</p></li><li><p>主な役割は以下のとおり</p>
<ul><li><p>クライアントからのリクエストを受け取る</p></li><li><p>リクエストの内容に応じて必要な処理を呼び出す</p></li><li><p>ModelやServiceなどを使用してデータの取得・更新を行う</p></li><li><p>処理結果をViewに渡す</p></li><li><p>クライアントにレスポンスを返す</p></li></ul></li><li><p>必ずViewを返すというわけではなく、APIなどではJSON形式のデータを返す場合もある</p></li></ul></li><li><p>MVCモデルにおける処理の流れ</p>
<ul><li><p>一般的なサーバーサイドMVCを例とする</p></li><li><ol><li><p>ユーザーがWebブラウザからリクエストを送信する</p></li></ol></li><li><ol><li><p>Controllerがリクエストを受け取る</p></li></ol></li><li><ol><li><p>ControllerがModelなどを呼び出す</p></li></ol></li><li><ol><li><p>Modelがデータの取得や更新などの処理を行う</p></li></ol></li><li><ol><li><p>Controllerが処理結果を受け取る</p></li></ol></li><li><ol><li><p>Controllerが処理結果をViewに渡す</p></li></ol></li><li><ol><li><p>ViewをもとにHTMLが生成される</p></li></ol></li><li><ol><li><p>クライアントにレスポンスが返される</p></li></ol></li></ul></li><li><p>MVCモデルのメリット</p>
<ul><li><ol><li><p>保守性が高い</p></li></ol>
<ul><li><p>Model・View・Controllerで役割が分離されているため、適切に設計されていれば変更の影響範囲を抑えることができる</p></li><li><p>バグ修正や機能追加が行いやすくなる</p></li><li><p>例えば、画面のレイアウトを変更するだけであれば、基本的にはViewを修正すれば良い</p></li></ul></li><li><ol><li><p>コードの責任範囲が明確になる</p></li></ol>
<ul><li><p>Model・View・Controllerと、それぞれの処理の責任が明確になる</p></li><li><p>どこに処理を記述すべきなのか判断しやすい構造となっている</p></li><li><p>他の開発者が記述したコードも把握しやすくなる</p></li></ul></li><li><ol><li><p>複数人での開発が行いやすい</p></li></ol>
<ul><li><p>データに関する処理と画面に関する処理が分離されているため、作業を分担しやすい</p></li><li><p>画面を開発する担当者と業務処理を開発する担当者を分けることもできる</p></li></ul></li><li><ol><li><p>テストが行いやすい</p></li></ol>
<ul><li><p>業務ロジックと画面表示の処理が分離されているため、それぞれの処理を個別にテストしやすくなる</p></li></ul></li><li><ol><li><p>処理の再利用が行いやすい</p></li></ol>
<ul><li><p>同じModelや業務ロジックを複数のControllerなどから利用することができる</p></li><li><p>同じ処理を複数箇所に記述する必要がなくなる</p></li></ul></li></ul></li><li><p>MVCモデルのデメリット</p>
<ul><li><ol><li><p>ファイル数やコード量が増加しやすい</p></li></ol>
<ul><li><p>処理をModel・View・Controllerに分離する必要があるため、単純なアプリケーションでもファイル数が増加する</p></li><li><p>小規模なアプリケーションでは、かえって構成が複雑になってしまう場合もある</p></li></ul></li><li><ol><li><p>設計に関する知識が必要となる</p></li></ol>
<ul><li><p>単純にファイルを3種類に分ければ良いというわけではない</p></li><li><p>それぞれの役割を理解したうえで、適切に処理を分離する必要がある</p></li></ul></li><li><ol><li><p>ModelやControllerが肥大化する場合がある</p></li></ol>
<ul><li><p>適切に処理を分離せず、ModelやControllerに大量の処理を記述すると、コードの管理が難しくなってしまう</p></li><li><p>肥大化したModelをFat Model、肥大化したControllerをFat Controllerと呼ぶことがある</p></li><li><p>Serviceクラスなどを用意し、さらに責任を分離することで対策する場合もある</p></li></ul></li></ul></li><li><p>従来のサーバーサイドMVCにおける画面表示のデメリット</p>
<ul><li><p>従来のサーバーサイドMVCを採用したWebアプリケーションでは、画面遷移のたびにサーバー側でHTMLを生成し、ページ全体を取得し直す構成が多い</p></li><li><p>そのため、SPAと比較すると操作感や部分的な画面更新といった点で劣る場合がある</p></li><li><p>ただし、これはMVCそのもののデメリットというよりも、画面の生成方法や画面遷移の方式による違い</p></li><li><p>MVCを採用しているアプリケーションでも、JavaScriptやAjaxなどを使用して部分的な画面更新を行うことは可能</p></li><li><p>MVCとSPAは組み合わせて使用することもできる</p></li></ul></li><li><p>MVCモデルの動作イメージ</p>
<ul><li><a class="note-image-link" href="img/img-12.png" target="_blank" rel="noopener noreferrer" aria-label="MVCモデルにおけるリクエストからレスポンスまでの処理の流れを原寸で開く"><img src="img/img-12.png" alt="MVCモデルにおけるリクエストからレスポンスまでの処理の流れ" width="767" height="317" loading="lazy" decoding="async"></a></li></ul></li><li><p>MVCを採用している代表的なフレームワーク</p>
<ul><li><p>Laravel（PHP）</p></li><li><p>Ruby on Rails（Ruby）</p></li><li><p>ASP.NET Core MVC（C#）</p></li><li><p>Spring MVC（Java）</p></li><li><p>CakePHP（PHP）</p></li></ul></li><li><p>Fat Controllerとは</p>
<ul><li><p>Controllerに大量の処理が記述され、肥大化してしまった状態のこと</p>
<ul><li><p>Laravelでよく起きる</p></li></ul></li><li><p>Fatは太っているという意味</p></li><li><p>Controllerに以下のような処理をすべて記述すると、コードが肥大化しやすい</p>
<ul><li><p>リクエストの受付</p></li><li><p>入力チェック</p></li><li><p>DBへの問い合わせ</p></li><li><p>業務的な処理</p></li><li><p>計算処理</p></li><li><p>トランザクション制御</p></li><li><p>レスポンスの生成</p></li></ul></li><li><p>Fat Controllerの何が問題なのか</p>
<ul><li><p>コードが長くなり、処理の内容を把握しづらくなる</p></li><li><p>他の処理から業務ロジックを再利用しづらくなる</p></li><li><p>業務ロジック単体でのテストが難しくなる</p></li><li><p>修正時の影響範囲が大きくなりやすい</p></li><li><p>せっかくMVCで役割を分離しているのに、Controllerに処理が集中してしまっている状態</p></li></ul></li><li><p>どうやって対策する？</p>
<ul><li><p>処理の内容に応じて、さらにクラスを分離する</p></li><li><p>例えばLaravelであれば以下のような構成が考えられる</p>
<ul><li><p>Controller</p>
<ul><li><p>リクエストの受付やレスポンスの生成</p></li></ul></li><li><p>FormRequest</p>
<ul><li><p>リクエストの入力チェック</p></li></ul></li><li><p>Service</p>
<ul><li><p>業務的な処理や計算ロジック</p></li></ul></li><li><p>Repository</p>
<ul><li><p>データの取得・保存処理の抽象化</p></li></ul></li><li><p>Model</p>
<ul><li><p>データやリレーションの管理</p></li></ul></li><li><p>View</p>
<ul><li><p>画面の表示</p></li></ul></li></ul></li><li><p>ただし、必ずServiceやRepositoryを作成しなければならないというわけではない</p></li><li><p>アプリケーションの規模や処理の複雑さに応じて設計することが重要</p></li><li><p>むやみにクラスを分割すると、逆に処理を追いづらくなる場合もある</p></li></ul></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-16",
    Title: "レンダリング方式とは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>そもそもレンダリングとは</p>
<ul><li><p>データやプログラムなどをもとに、ユーザーが見ることのできる画面を生成すること</p></li><li><p>Web開発におけるレンダリング方式とは、主にどこで、どのタイミングでHTMLや画面を生成するのかという考え方</p></li><li><p>代表的なレンダリング方式として以下のものが存在する</p>
<ul><li><p>CSR（Client Side Rendering）</p></li><li><p>SSR（Server Side Rendering）</p></li><li><p>SSG（Static Site Generation）</p></li><li><p>ISR（Incremental Static Regeneration）</p></li></ul></li></ul></li></ul>`,
    Sections: [
      {
        Title: "CSRとは",
        Html: `<ul><li><p>CSRとは</p>
<ul><li><p>Client Side Renderingの略称</p></li><li><p>クライアント側（ブラウザ側）で画面を生成する方式</p></li><li><p>サーバーからHTMLやJavaScriptなどを取得し、ブラウザ上でJavaScriptを実行することで画面を生成する</p></li><li><p>必要に応じてAPIを呼び出し、取得したデータを画面に反映させる</p></li><li><p>Vue.jsやReactなどを使用したWebアプリケーションでよく利用される</p></li></ul></li><li><p>CSRの処理の流れ</p>
<ul><li><ol><li><p>クライアントがサーバーにリクエストを送信する</p></li></ol></li><li><ol><li><p>サーバーが初期HTMLやJavaScriptを返す</p></li></ol></li><li><ol><li><p>ブラウザがJavaScriptを実行する</p></li></ol></li><li><ol><li><p>必要に応じてAPIからデータを取得する</p></li></ol></li><li><ol><li><p>ブラウザ上で画面を生成する</p></li></ol></li></ul></li><li><p>CSRのメリット</p>
<ul><li><p>部分的な画面更新が行いやすい</p></li><li><p>インタラクティブな画面を実装しやすい</p></li><li><p>サーバー側でHTMLを生成する必要がないため、画面生成に関するサーバーの負荷を抑えられる</p></li><li><p>SPAと組み合わせることで、ネイティブアプリのような操作感を実現できる</p></li></ul></li><li><p>CSRのデメリット</p>
<ul><li><p>初回表示時にJavaScriptの取得・実行が必要となるため、画面表示に時間がかかる場合がある</p></li><li><p>クライアント端末の性能によって処理速度が左右される</p></li><li><p>JavaScriptが正常に実行されなければ画面が表示されない場合がある</p></li><li><p>SEO対策において考慮すべき点が増える</p></li></ul></li></ul>`,
      },
      {
        Title: "SSRとは",
        Html: `<ul><li><p>SSRとは</p>
<ul><li><p>Server Side Renderingの略称</p></li><li><p>サーバー側でHTMLを生成し、クライアントに返す方式</p></li><li><p>クライアントからリクエストを受け取った際に、サーバー側で必要なデータを取得してHTMLを生成する</p></li><li><p>ブラウザはサーバーから取得したHTMLをもとに画面を表示する</p></li><li><p>LaravelのBladeなどを使用した従来のWebアプリケーションでも、サーバー側でHTMLの生成が行われている</p></li><li><p>NuxtやNext.jsなどのフレームワークでもSSRを利用することができる</p></li></ul></li><li><p>SSRの処理の流れ</p>
<ul><li><ol><li><p>クライアントがサーバーにリクエストを送信する</p></li></ol></li><li><ol><li><p>サーバーが必要なデータを取得する</p></li></ol></li><li><ol><li><p>サーバー側でHTMLを生成する</p></li></ol></li><li><ol><li><p>生成したHTMLをクライアントに返す</p></li></ol></li><li><ol><li><p>ブラウザがHTMLをもとに画面を表示する</p></li></ol></li><li><ol><li><p>必要に応じてJavaScriptを実行し、画面の操作を可能にする</p></li></ol></li></ul></li><li><p>SSRのメリット</p>
<ul><li><p>画面の初期表示に必要なHTMLをサーバーから取得できる</p></li><li><p>初回表示が高速になる場合がある</p></li><li><p>検索エンジンがページの内容を取得しやすくなるため、SEO対策を行いやすい</p></li><li><p>リクエスト時点の最新データを使用してHTMLを生成できる</p></li></ul></li><li><p>SSRのデメリット</p>
<ul><li><p>リクエストに応じてサーバー側でHTMLを生成するため、サーバーの負荷が高くなる場合がある</p></li><li><p>サーバー側の処理に時間がかかると、初回レスポンスが遅くなる</p></li><li><p>クライアント側とサーバー側の両方で動作するコードを考慮する必要がある場合がある</p></li><li><p>キャッシュやサーバーの性能なども考慮する必要がある</p></li></ul></li></ul>`,
      },
      {
        Title: "SSGとは",
        Html: `<ul><li><p>SSGとは</p>
<ul><li><p>Static Site Generationの略称</p></li><li><p>静的サイト生成とも呼ばれる</p></li><li><p>ビルド時などにあらかじめHTMLを生成しておく方式</p></li><li><p>SSRとは違い、クライアントからリクエストが送信されるたびにHTMLを生成する必要がない</p></li><li><p>要は、事前に完成したHTMLを用意しておき、アクセスがあった際にそれを返す方式</p></li></ul></li><li><p>SSGの処理の流れ</p>
<ul><li><ol><li><p>アプリケーションのビルドを行う</p></li></ol></li><li><ol><li><p>ビルド時に必要なデータを取得する</p></li></ol></li><li><ol><li><p>各ページのHTMLを事前に生成する</p></li></ol></li><li><ol><li><p>生成したHTMLなどをサーバーやCDNに配置する</p></li></ol></li><li><ol><li><p>クライアントからのリクエストに対して生成済みのHTMLを返す</p></li></ol></li></ul></li><li><p>SSGのメリット</p>
<ul><li><p>リクエスト時にHTMLを生成する必要がないため、レスポンスが高速になりやすい</p></li><li><p>HTMLを生成するためのサーバー処理が不要となる</p></li><li><p>CDNなどを利用して効率的にコンテンツを配信できる</p></li><li><p>SEO対策を行いやすい</p></li><li><p>構成によってはアプリケーションサーバーを常時稼働させる必要がない</p></li></ul></li><li><p>SSGのデメリット</p>
<ul><li><p>事前に生成したHTMLには、生成時点のデータが反映されている</p></li><li><p>HTMLに含まれるデータを更新するには、基本的に再生成が必要となる</p></li><li><p>ページ数が多い場合はビルドに時間がかかる</p></li><li><p>ユーザーごとに異なる内容をサーバー側でリアルタイムに生成する用途には向いていない</p></li><li><p>ただし、JavaScriptを使用してAPIから最新データを取得することは可能</p></li></ul></li><li><p>SSGに向いているWebサイト</p>
<ul><li><p>ブログ</p></li><li><p>企業のホームページ</p></li><li><p>技術ドキュメント</p></li><li><p>ポートフォリオ</p></li><li><p>ランディングページ</p></li><li><p>その他、更新頻度が比較的低いWebサイト</p></li></ul></li></ul>`,
      },
      {
        Title: "ISRとは",
        Html: `<ul><li><p>ISRとは</p>
<ul><li><p>Incremental Static Regenerationの略称</p></li><li><p>事前に生成した静的ページを、運用中に部分的に再生成する方式</p></li><li><p>SSGではデータの更新に伴ってHTMLを再生成する必要があるが、ISRではアプリケーション全体を再ビルドせずにページを更新できる</p></li><li><p>要は、SSGの高速性を維持しながら、定期的なページ更新も行えるようにした仕組み</p></li><li><p>再生成のタイミングや動作は、使用するフレームワークや実行環境によって異なる</p></li></ul></li><li><p>ISRのメリット</p>
<ul><li><p>生成済みのHTMLを返すため、レスポンスが高速になりやすい</p></li><li><p>アプリケーション全体を再ビルドせずにページを更新できる</p></li><li><p>SSRと比較してHTMLの生成回数を抑えることができる</p></li><li><p>ページ数が多いWebサイトでも効率的にコンテンツを管理できる</p></li></ul></li><li><p>ISRのデメリット</p>
<ul><li><p>再生成が行われるまで古い情報が表示される場合がある</p></li><li><p>キャッシュや再生成のタイミングを考慮する必要がある</p></li><li><p>フレームワークやホスティング環境によって利用できる機能が異なる</p></li></ul></li><li><p>ISRに向いているWebサイト</p>
<ul><li><p>ニュースサイト</p></li><li><p>ECサイトの商品詳細ページ</p></li><li><p>不動産情報サイト</p></li><li><p>定期的に更新される記事サイト</p></li></ul></li></ul>`,
      },
      {
        Title: "各レンダリング方式の比較",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">CSR</th><th scope="col">SSR</th><th scope="col">SSG</th><th scope="col">ISR</th></tr></thead><tbody><tr><td>主な生成場所</td><td>ブラウザ</td><td>サーバー</td><td>ビルド環境など</td><td>ビルド環境・サーバーなど</td></tr><tr><td>主な生成タイミング</td><td>ブラウザでの実行時</td><td>リクエスト時</td><td>ビルド時</td><td>ビルド時・再生成時</td></tr><tr><td>初回表示速度</td><td>JSの実行速度に依存</td><td>サーバーの処理速度に依存</td><td>高速になりやすい</td><td>高速になりやすい</td></tr><tr><td>サーバーの画面生成負荷</td><td>低い</td><td>高くなりやすい</td><td>低い</td><td>再生成時に発生</td></tr><tr><td>データのリアルタイム性</td><td>APIの実装による</td><td>高い</td><td>生成時点の情報</td><td>再生成の間隔などによる</td></tr><tr><td>SEO対策</td><td>考慮が必要</td><td>行いやすい</td><td>行いやすい</td><td>行いやすい</td></tr><tr><td>主な用途</td><td>業務システムなど</td><td>動的な公開サイトなど</td><td>ブログ・企業サイトなど</td><td>ECサイト・ニュースサイトなど</td></tr></tbody></table></div>
<ul><li><p>どのレンダリング方式が優れているのか</p>
<ul><li><p>一概にどれが優れているとは言えない</p></li><li><p>Webアプリケーションの用途や要件によって適切な方式が異なる</p></li><li><p>例えば、ログインが必須の業務システムではSEOを考慮する必要性が低いため、CSRでも十分な場合が多い</p></li><li><p>一方で、一般公開されているECサイトやニュースサイトではSEOや初回表示速度が重要となるため、SSRやSSG、ISRなどが採用される場合がある</p></li></ul></li></ul>`,
      },
      {
        Title: "ハイドレーションとは",
        Html: `<ul><li><p>ハイドレーション（Hydration）とは</p>
<ul><li><p>サーバー側などで生成済みのHTMLに対して、クライアント側でJavaScriptを実行し、操作可能な状態にする処理のこと</p></li><li><p>例えば、SSRで生成されたHTMLにはボタンなどが存在しているが、JavaScriptによるクリックイベントなどはまだ有効になっていない場合がある</p></li><li><p>ハイドレーションによって、イベントやコンポーネントの状態などを既存のDOMに関連付ける</p></li><li><p>要は、事前に生成された画面にJavaScriptによる動的な機能を持たせる処理</p></li></ul></li><li><p>ハイドレーションの処理の流れ</p>
<ul><li><ol><li><p>サーバー側でHTMLを生成する</p></li></ol></li><li><ol><li><p>クライアントがHTMLを取得する</p></li></ol></li><li><ol><li><p>ブラウザがHTMLを表示する</p></li></ol></li><li><ol><li><p>ブラウザがJavaScriptを取得・実行する</p></li></ol></li><li><ol><li><p>既存のDOMにイベントやコンポーネントの状態などを関連付ける</p></li></ol></li><li><ol><li><p>JavaScriptによる動的な画面操作が可能となる</p></li></ol></li></ul></li><li><p>ハイドレーションミスマッチとは</p>
<ul><li><p>サーバー側で生成されたHTMLと、クライアント側でJavaScriptを実行した際に期待される画面の内容が一致しないこと</p></li><li><p>以下のような場合に発生する可能性がある</p>
<ul><li><p>サーバー側とクライアント側で異なる日時を使用している</p></li><li><p>Math.random()などによって異なる値が生成されている</p></li><li><p>クライアント側でのみ取得可能な情報を画面生成に使用している</p></li><li><p>サーバー側とクライアント側で取得したデータが異なる</p></li></ul></li><li><p>フレームワークによっては警告やエラーが発生したり、画面の再生成が行われたりする</p></li></ul></li></ul>`,
      },
      {
        Title: "SPAとは",
        Html: `<ul><li><p>SPAとは</p>
<ul><li><p>Single Page Applicationの略称</p></li><li><p>ページ全体を再読み込みすることなく、JavaScriptを使用して画面の内容を切り替えるWebアプリケーションの方式</p></li><li><p>画面遷移時には必要なデータなどを取得し、画面の一部または全体を更新する</p></li><li><p>ネイティブアプリのような操作感を実現しやすい</p></li></ul></li><li><p>SPAのメリット</p>
<ul><li><p>ページ全体の再読み込みを減らすことができる</p></li><li><p>スムーズな画面遷移を実現しやすい</p></li><li><p>画面遷移時にもアプリケーションの状態を保持しやすい</p></li><li><p>複雑な画面操作を実装しやすい</p></li></ul></li><li><p>SPAのデメリット</p>
<ul><li><p>JavaScriptの処理量が増加しやすい</p></li><li><p>アプリケーションの規模によっては初回読み込みに時間がかかる</p></li><li><p>ルーティングや状態管理などを考慮する必要がある</p></li><li><p>使用するレンダリング方式によってはSEO対策が必要となる</p></li></ul></li></ul>`,
      },
      {
        Title: "MPAとは",
        Html: `<ul><li><p>MPAとは</p>
<ul><li><p>Multi Page Applicationの略称</p></li><li><p>画面遷移の際に、サーバーなどから新しいHTML文書を取得するWebアプリケーションの方式</p></li><li><p>従来のWebアプリケーションでよく採用されている方式</p></li><li><p>MPAであってもJavaScriptを使用して部分的な画面更新を行うことは可能</p></li></ul></li><li><p>MPAのメリット</p>
<ul><li><p>ページごとの処理を独立させやすい</p></li><li><p>クライアント側の状態管理を比較的単純にできる</p></li><li><p>JavaScriptへの依存度を抑えた構成にできる</p></li></ul></li><li><p>MPAのデメリット</p>
<ul><li><p>画面遷移時にページ全体の再読み込みが発生する</p></li><li><p>SPAと比較して画面遷移時の操作感が劣る場合がある</p></li><li><p>画面遷移をまたいで状態を保持するための仕組みが必要となる場合がある</p></li></ul></li></ul>`,
      },
      {
        Title: "SPAとCSRの違い",
        Html: `<ul><li><p>SPAとCSRは同じものなのか</p>
<ul><li><p>別物</p></li><li><p>SPAは画面遷移の方式を指す</p></li><li><p>CSRは画面の生成方式を指す</p></li><li><p>SPAでCSRを使用することは多いが、SSRやSSGと組み合わせることも可能</p></li><li><p>例えば、初回アクセス時にはSSRによって生成されたHTMLを表示し、その後の画面遷移はクライアント側で行うといった構成も可能</p></li></ul></li></ul>`,
      },
      {
        Title: "ハイブリッドレンダリングとは",
        Html: `<ul><li><p>ハイブリッドレンダリングとは</p>
<ul><li><p>1つのWebアプリケーション内で複数のレンダリング方式を組み合わせる考え方</p></li><li><p>アプリケーション全体を必ず同じレンダリング方式にする必要はない</p></li><li><p>ページの用途や要件に応じてレンダリング方式を使い分ける</p></li></ul></li><li><p>例えばECサイトの場合</p>
<ul><li><p>トップページ</p>
<ul><li><p>SSG</p></li></ul></li><li><p>商品詳細ページ</p>
<ul><li><p>SSRやISR</p></li></ul></li><li><p>商品検索ページ</p>
<ul><li><p>SSRやCSR</p></li></ul></li><li><p>ログイン画面</p>
<ul><li><p>CSR</p></li></ul></li><li><p>管理者向けの管理画面</p>
<ul><li><p>CSR</p></li></ul></li><li><p>利用規約ページ</p>
<ul><li><p>SSG</p></li></ul></li></ul></li><li><p>このようにページごとに適切なレンダリング方式を採用することで、SEO・表示速度・サーバー負荷などのバランスを取ることができる</p></li><li><p>NuxtやNext.jsなどでは、複数のレンダリング方式を組み合わせた構成を実現できる</p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-18",
    Title: "NuGetとは",
    CategoryId: "development",
    IntroHtml: `<ul><li><p>NuGetとは何なのか</p>
<ul><li><p>ニューゲットと読む</p></li><li><p>.NET開発のためのパッケージマネージャーのこと</p></li><li><p>.NETで使用するライブラリなどの取得・追加・更新・削除を行うための仕組み</p></li><li><p>Linuxにおけるaptや、JavaScript開発におけるnpmのようなもの</p></li><li><p>パッケージ間の依存関係についても管理してくれる</p></li></ul></li><li><p>なぜNuGetを使用するのか</p>
<ul><li><p>アプリケーションの開発に必要な機能をすべて自分で実装するのは大変</p></li><li><p>そこで、他の開発者や企業が公開しているライブラリをパッケージとして取得し、自分のプロジェクトで使用する</p></li><li><p>パッケージのバージョン管理や依存関係の解決も行ってくれるため、ライブラリを手動でダウンロードして管理する必要がなくなる</p></li></ul></li><li><p>代表的なNuGetパッケージ</p>
<ul><li><p>Newtonsoft.Json</p>
<ul><li><p>JSONデータのシリアライズ・デシリアライズを行うためのライブラリ</p></li></ul></li><li><p>Microsoft.Data.SqlClient</p>
<ul><li><p>SQL Serverとの接続やデータの取得・更新などを行うためのライブラリ</p></li></ul></li><li><p>Microsoft.EntityFrameworkCore</p>
<ul><li><p>ORMを使用したデータベース操作を行うためのライブラリ</p></li></ul></li><li><p>Dapper</p>
<ul><li><p>SQLの実行結果をC#のオブジェクトにマッピングするための軽量なORM</p></li></ul></li><li><p>NLog</p>
<ul><li><p>ログ出力を行うためのライブラリ</p></li></ul></li></ul></li><li><p>NuGetパッケージはどこから取得するのか</p>
<ul><li><p>一般的にはNuGet.orgというパッケージの公開・配布サービスから取得する</p></li><li><p><a href="https://www.nuget.org/" target="_blank" rel="noopener noreferrer">https://www.nuget.org/</a></p></li><li><p>自社専用のパッケージ配布環境を構築することもできる</p>
<ul><li><p>社内で共通して使用するライブラリなどを配布する際に利用できる</p></li></ul></li></ul></li><li><p>NuGetパッケージの管理方法</p>
<ul><li><p>Visual StudioのNuGetパッケージマネージャーから管理する</p></li><li><p>dotnetコマンドを使用して管理する</p></li><li><p>一般的な.NETプロジェクトでは、使用するパッケージやバージョンなどの情報が.csprojファイルなどに記録される</p></li></ul></li><li><p>基本的なコマンド</p>
<ul><li><p><code>dotnet add package パッケージ名</code></p>
<ul><li><p>パッケージを追加する</p></li></ul></li><li><p><code>dotnet add package パッケージ名 --version バージョン</code></p>
<ul><li><p>バージョンを指定してパッケージを追加する</p></li></ul></li><li><p><code>dotnet remove package パッケージ名</code></p>
<ul><li><p>パッケージを削除する</p></li></ul></li><li><p><code>dotnet list package</code></p>
<ul><li><p>プロジェクトで使用しているパッケージを確認する</p></li></ul></li><li><p><code>dotnet restore</code></p>
<ul><li><p>プロジェクトに必要なパッケージや依存パッケージを取得する</p></li></ul></li></ul></li><li><p>パッケージの復元（Restore）とは</p>
<ul><li><p>プロジェクトに記録されているパッケージの情報をもとに、必要なパッケージを取得する処理のこと</p></li><li><p>例えば、Gitからプロジェクトをcloneしてきた際に、必要なパッケージを復元することで開発環境を整えることができる</p></li><li><p>dotnet buildなどを実行した際にも、通常は自動的に復元処理が行われる</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "代表的なパッケージ管理ツール",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">パッケージ管理ツール</th><th scope="col">主な利用環境</th><th scope="col">パッケージの配布元</th></tr></thead><tbody><tr><td>NuGet</td><td>.NET（C#など）</td><td>NuGet.org</td></tr><tr><td>npm</td><td>JavaScript・TypeScript</td><td>npm Registry</td></tr><tr><td>Composer</td><td>PHP</td><td>Packagist</td></tr><tr><td>pip</td><td>Python</td><td>PyPI</td></tr><tr><td>Cargo</td><td>Rust</td><td>crates.io</td></tr><tr><td>apt</td><td>Ubuntu・Debian</td><td>APTリポジトリ</td></tr><tr><td>dnf・yum</td><td>Red Hat系Linux</td><td>RPMリポジトリ</td></tr></tbody></table></div>`,
      },
      {
        Title: "NuGetパッケージの参照情報について",
        Html: `<ul><li><p>.csprojファイルとは</p>
<ul><li><p>C#プロジェクトの構成情報を記述するためのXML形式のファイル</p></li><li><p>プロジェクトで使用する.NETのバージョンや、参照するパッケージなどの情報が記述されている</p></li></ul></li><li><p>例えば、NuGetパッケージを追加すると、以下のような情報が.csprojファイルに記録される</p>
<div class="code-block"><div class="code-language">xml</div><pre><code>&lt;ItemGroup&gt;
  &lt;PackageReference Include=&quot;Newtonsoft.Json&quot; Version=&quot;13.0.3&quot; /&gt;
&lt;/ItemGroup&gt;</code></pre></div>
<ul><li><p>Include : 使用するパッケージ名</p></li><li><p>Version : 使用するパッケージのバージョン</p></li></ul></li><li><p>このように使用するパッケージの情報を記録しておくことで、他の開発者も同じパッケージを取得することができる</p></li><li><p>JavaScript開発におけるpackage.jsonや、PHP開発におけるcomposer.jsonの依存関係の記述に近いもの</p>
<ul><li><p>ただし、.csprojファイルにはパッケージ以外のプロジェクト構成情報も記述されている</p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-19",
    Title: "HttpContextとは",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>HttpContextとは？</p>
<ul><li><p>現在処理しているHTTPリクエストやレスポンス、ユーザー情報などをまとめて管理するオブジェクトのこと</p></li><li><p>ざっくり言うと、現在処理しているHTTP通信に関する様々な情報を保持したオブジェクト</p></li><li><p>クライアントから送信されたリクエストの内容を確認したり、サーバーから返却するレスポンスの内容を設定したりすることができる</p></li><li><p>ASP.NETやASP.NET Coreで使用される</p></li><li><p>基本的にHTTPリクエストごとに用意される</p></li></ul></li><li><p>主なプロパティ</p>
<ul><li><p>Request</p>
<ul><li><p>クライアントから送信されたリクエストに関する情報を保持する</p></li><li><p>主なプロパティは以下のとおり</p>
<ul><li><p>Method</p>
<ul><li><p>HTTPメソッドを保持する</p></li><li><p>GET、POST、PUT、DELETEなど</p></li></ul></li><li><p>Path</p>
<ul><li><p>リクエストURLのパス部分を保持する</p></li></ul></li><li><p>Scheme</p>
<ul><li><p>HTTP、HTTPSなどのスキームを保持する</p></li></ul></li><li><p>Host</p>
<ul><li><p>リクエスト先のホスト名やポート番号を保持する</p></li></ul></li><li><p>Query[&quot;キー&quot;]</p>
<ul><li><p>指定したクエリパラメータの値を取得する</p></li></ul></li><li><p>Headers</p>
<ul><li><p>リクエストヘッダーを保持する</p></li></ul></li><li><p>Cookies</p>
<ul><li><p>クライアントから送信されたCookieを保持する</p></li></ul></li><li><p>Body</p>
<ul><li><p>リクエストボディを読み取るためのストリーム</p></li></ul></li></ul></li></ul></li><li><p>Response</p>
<ul><li><p>クライアントへ返却するレスポンスに関する情報を管理する</p></li><li><p>主なプロパティは以下のとおり</p>
<ul><li><p>StatusCode</p>
<ul><li><p>HTTPステータスコードを取得・設定する</p></li><li><p>200、400、404、500など</p></li></ul></li><li><p>Headers</p>
<ul><li><p>レスポンスヘッダーを取得・設定する</p></li></ul></li><li><p>Cookies</p>
<ul><li><p>クライアントにCookieを保存させたり、削除させたりする際に使用する</p></li></ul></li><li><p>ContentType</p>
<ul><li><p>レスポンスのデータ形式を取得・設定する</p></li><li><p>application/json、text/htmlなど</p></li></ul></li><li><p>Body</p>
<ul><li><p>レスポンスボディを書き込むためのストリーム</p></li></ul></li></ul></li></ul></li><li><p>Session</p>
<ul><li><p>現在のリクエストに関連付けられたセッション情報を管理する</p></li><li><p>セッション情報の取得・登録・削除などを行うことができる</p></li><li><p>ASP.NET Coreでは、セッションを利用するための設定を事前に行う必要がある</p></li></ul></li><li><p>User</p>
<ul><li><p>現在のリクエストにおけるユーザーの認証・認可に関する情報を保持する</p></li><li><p>ユーザー名やユーザーID、ロール、クレームなどの情報を取得することができる</p></li><li><p>ログイン済みであるかどうかの確認も行える</p></li><li><p>未認証のユーザーであってもUserオブジェクトは存在する</p></li></ul></li><li><p>Connection</p>
<ul><li><p>クライアントとの接続に関する情報を保持する</p></li><li><p>主なプロパティは以下のとおり</p>
<ul><li><p>RemoteIpAddress</p>
<ul><li><p>接続元のIPアドレスを取得する</p></li></ul></li><li><p>RemotePort</p>
<ul><li><p>接続元のポート番号を取得する</p></li></ul></li><li><p>LocalIpAddress</p>
<ul><li><p>接続先となるサーバー側のIPアドレスを取得する</p></li></ul></li><li><p>LocalPort</p>
<ul><li><p>接続先となるサーバー側のポート番号を取得する</p></li></ul></li></ul></li></ul></li><li><p>Items</p>
<ul><li><p>現在のHTTPリクエスト内で一時的にデータを共有するための領域</p></li><li><p>ミドルウェアやControllerなどの間でデータを引き渡す際に使用できる</p></li><li><p>セッションとは異なり、次回のHTTPリクエストには情報が引き継がれない</p></li></ul></li><li><p>RequestServices</p>
<ul><li><p>現在のHTTPリクエストにおけるDIコンテナへのアクセスを提供する</p></li><li><p>DIコンテナに登録されているServiceなどを取得することができる</p></li><li><p>ただし、通常はコンストラクタインジェクションなどを使用して取得する方が望ましい</p></li></ul></li><li><p>RequestAborted</p>
<ul><li><p>HTTPリクエストが中断されたことを検知するためのCancellationToken</p></li><li><p>クライアントとの通信が切断された場合などに、実行中の処理をキャンセルするために利用できる</p></li></ul></li></ul></li></ul>`,
    Sections: [
      {
        Title: "HttpContextの使用例",
        Html: `<ul><li><p>リクエスト情報の取得</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// HTTPメソッドの取得
var method = HttpContext.Request.Method;

// リクエストURLのパス部分を取得
var path = HttpContext.Request.Path;

// クエリパラメータの取得
var id = HttpContext.Request.Query[&quot;id&quot;];

// リクエストヘッダーの取得
var userAgent = HttpContext.Request.Headers[&quot;User-Agent&quot;];

// Cookieの取得
var cookie = HttpContext.Request.Cookies[&quot;key&quot;];</code></pre></div></li><li><p>レスポンス情報の設定</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// HTTPステータスコードの設定
HttpContext.Response.StatusCode = 200;

// Content-Typeの設定
HttpContext.Response.ContentType = &quot;application/json&quot;;

// レスポンスヘッダーの設定
HttpContext.Response.Headers[&quot;X-Custom-Header&quot;] = &quot;sample&quot;;

// Cookieの設定
HttpContext.Response.Cookies.Append(&quot;key&quot;, &quot;value&quot;);

// Cookieの削除
HttpContext.Response.Cookies.Delete(&quot;key&quot;);</code></pre></div></li><li><p>ユーザー情報の取得</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// ログイン済みであるかを確認
var isAuthenticated =
    HttpContext.User.Identity?.IsAuthenticated ?? false;

// ユーザー名の取得
var userName = HttpContext.User.Identity?.Name;

// ロールの確認
var isAdmin = HttpContext.User.IsInRole(&quot;Admin&quot;);</code></pre></div></li><li><p>セッション情報の操作</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// セッション情報の登録
HttpContext.Session.SetString(&quot;UserName&quot;, &quot;sample&quot;);

// セッション情報の取得
var userName = HttpContext.Session.GetString(&quot;UserName&quot;);

// 指定したセッション情報の削除
HttpContext.Session.Remove(&quot;UserName&quot;);

// セッション情報の全削除
HttpContext.Session.Clear();</code></pre></div></li><li><p>接続情報の取得</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// 接続元のIPアドレスを取得
var ipAddress =
    HttpContext.Connection.RemoteIpAddress?.ToString();

// 接続元のポート番号を取得
var remotePort = HttpContext.Connection.RemotePort;</code></pre></div></li><li><p>リクエスト内でのデータ共有</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// データの登録
HttpContext.Items[&quot;SampleKey&quot;] = &quot;SampleValue&quot;;

// データの取得
var value = HttpContext.Items[&quot;SampleKey&quot;];</code></pre></div></li></ul>`,
      },
      {
        Title: "HttpContextの有効期間について",
        Html: `<ul><li><p>HttpContextは基本的にHTTPリクエスト単位で管理される</p>
<ul><li><p>リクエストを受け取ってからレスポンスの処理が完了するまで使用される</p></li><li><p>別のHTTPリクエストには別のHttpContextが用意される</p></li></ul></li><li><p>HttpContextを使用する際の注意点</p>
<ul><li><p>HttpContextをstatic変数などに保持するべきではない</p>
<ul><li><p>複数のユーザーからリクエストが送信された場合に、別のユーザーの情報を参照してしまうなどの問題が発生する可能性がある</p></li></ul></li><li><p>HttpContextはスレッドセーフではない</p>
<ul><li><p>複数のスレッドから同時に操作するべきではない</p></li></ul></li><li><p>HTTPリクエストの処理が完了した後にHttpContextへアクセスするべきではない</p>
<ul><li><p>バックグラウンド処理などでリクエスト情報を使用する場合は、必要な情報だけを事前に取得しておく</p></li></ul></li></ul></li></ul>`,
      },
      {
        Title: "IHttpContextAccessorとは",
        Html: `<ul><li><p>IHttpContextAccessorとは</p>
<ul><li><p>現在のHttpContextにアクセスするためのインターフェース</p></li><li><p>Controller以外のServiceクラスなどからHttpContextを参照したい場合に使用する</p></li><li><p>DI（依存性の注入）を利用して取得することができる</p></li></ul></li><li><p>使用方法</p>
<ul><li><ol><li><p>Program.csにてサービスを登録する</p></li></ol></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>builder.Services.AddHttpContextAccessor();</code></pre></div>
<ul><li><ol><li><p>Serviceクラスのコンストラクタで受け取る</p></li></ol></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public class SampleService
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    public SampleService(
        IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    public string? GetUserName()
    {
        return _httpContextAccessor
            .HttpContext?
            .User.Identity?.Name;
    }
}</code></pre></div></li><li><p>注意点</p>
<ul><li><p>HTTPリクエストの処理中でなければ、HttpContextがnullとなる場合がある</p></li><li><p>ServiceクラスがHttpContextに依存すると、単体テストや処理の再利用が難しくなる場合がある</p></li><li><p>ユーザーIDなどの情報が必要なだけであれば、Controller側で取得してServiceクラスの引数として渡す方法もある</p></li></ul></li></ul>`,
      },
      {
        Title: "主なプロパティまとめ",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">プロパティ</th><th scope="col">役割</th></tr></thead><tbody><tr><td>Request</td><td>クライアントからのリクエスト情報を管理する</td></tr><tr><td>Response</td><td>クライアントへのレスポンス情報を管理する</td></tr><tr><td>Session</td><td>セッション情報を管理する</td></tr><tr><td>User</td><td>ユーザーの認証・認可に関する情報を保持する</td></tr><tr><td>Connection</td><td>IPアドレスやポート番号などの接続情報を保持する</td></tr><tr><td>Items</td><td>現在のリクエスト内で一時的にデータを共有する</td></tr><tr><td>RequestServices</td><td>現在のリクエストのDIコンテナへのアクセスを提供する</td></tr><tr><td>RequestAborted</td><td>リクエストの中断を検知する</td></tr><tr><td>TraceIdentifier</td><td>HTTPリクエストを識別するためのIDを保持する</td></tr></tbody></table></div>`,
      },
    ],
  },
  {
    Id: "note-20",
    Title: ".NETとは",
    CategoryId: "development",
    IntroHtml: `<ul><li><p>.NETとは</p>
<ul><li><p>ドットネットと読む</p></li><li><p>Microsoftが中心となって開発している、アプリケーション開発・実行のためのプラットフォーム</p></li><li><p>アプリケーションの開発や実行に必要となるライブラリ、実行環境、開発ツールなどが用意されている</p></li><li><p>C#、F#、Visual Basicなどのプログラミング言語を使用して開発を行うことができる</p></li><li><p>要は、アプリケーションを開発して動かすための土台のようなもの</p></li><li><p>.NETを使用することで、以下のようなアプリケーションを開発できる</p>
<ul><li><p>Webアプリケーション</p></li><li><p>Web API</p></li><li><p>デスクトップアプリケーション</p></li><li><p>コンソールアプリケーション</p></li><li><p>スマートフォン向けアプリケーション</p></li><li><p>バッチ処理</p></li><li><p>ゲーム</p></li></ul></li></ul></li><li><p>C#と.NETの違いって何？</p>
<ul><li><p>C#</p>
<ul><li><p>プログラミング言語</p></li><li><p>アプリケーションの処理を記述するために使用する</p></li></ul></li><li><p>.NET</p>
<ul><li><p>アプリケーションの開発・実行に必要となる環境や機能を提供するプラットフォーム</p></li></ul></li><li><p>C#と.NETはセットで使用されることが多いが、同じものではない</p></li><li><p>C#以外のプログラミング言語でも.NETを使用することができる</p></li></ul></li><li><p>.NETの主な構成要素</p>
<ul><li><p>ランタイム（Runtime）</p>
<ul><li><p>アプリケーションを実行するための環境</p></li><li><p>メモリ管理や例外処理など、プログラムの実行に必要となる機能を提供する</p></li><li><p>.NETで開発されたアプリケーションを動かす際に必要となる</p></li><li><p>ただし、ランタイムをアプリケーションに含めて配布することもできる</p></li></ul></li><li><p>SDK（Software Development Kit）</p>
<ul><li><p>ソフトウェアを開発するためのツールをまとめたもの</p></li><li><p>.NET SDKには以下のようなものが含まれている</p>
<ul><li><p>コンパイラ</p></li><li><p>ランタイム</p></li><li><p>ビルドツール</p></li><li><p>プロジェクトのテンプレート</p></li><li><p>dotnetコマンド</p></li></ul></li><li><p>要は、アプリケーションを動かすだけならランタイム、開発するのであればSDKが必要になるということ</p></li></ul></li><li><p>標準ライブラリ</p>
<ul><li><p>アプリケーションの開発でよく使用される機能をまとめたもの</p></li><li><p>以下のような処理を自分で一から実装する必要がなくなる</p>
<ul><li><p>ファイルの読み書き</p></li><li><p>文字列操作</p></li><li><p>日付操作</p></li><li><p>HTTP通信</p></li><li><p>JSONデータの操作</p></li><li><p>暗号化</p></li><li><p>コレクションの操作</p></li></ul></li></ul></li><li><p>NuGet</p>
<ul><li><p>.NET開発におけるパッケージ管理の仕組み</p></li><li><p>標準ライブラリだけでは不足している機能を、外部のライブラリなどから追加することができる</p></li></ul></li></ul></li><li><p>.NET Framework、.NET Core、.NETの違い</p>
<ul><li><p>.NET Framework</p>
<ul><li><p>従来から存在する.NETの実装</p></li><li><p>主にWindows向けのアプリケーション開発で使用される</p></li><li><p>Windows上で動作する</p></li><li><p>既存の業務システムなどでは現在でも使用されている</p></li><li><p>現在もサポート対象のバージョンについては保守が行われている</p></li></ul></li><li><p>.NET Core</p>
<ul><li><p>.NET Frameworkとは別に開発された、クロスプラットフォーム対応の.NET</p></li><li><p>Windows、Linux、macOSなどで動作する</p></li><li><p>オープンソースとして開発されている</p></li><li><p>.NET Core 3.1まで.NET Coreという名称が使用されていた</p></li></ul></li><li><p>.NET</p>
<ul><li><p>.NET Coreの後継となるプラットフォーム</p></li><li><p>.NET 5以降は、名称からCoreがなくなり、単に.NETと呼ばれるようになった</p></li><li><p>Windows、Linux、macOSなどで動作する</p></li><li><p>新規開発では、特別な制約がなければ現在サポートされている.NETの利用が望ましい</p></li><li><p>ただし、.NET Frameworkとは互換性のない機能も存在するため、既存システムを移行する場合には注意が必要</p></li></ul></li></ul></li><li><p>クロスプラットフォームとは</p>
<ul><li><p>複数のOSや実行環境に対応していること</p></li><li><p>例えば、Windowsで開発したWebアプリケーションをLinux上で動かすことができる</p></li><li><p>ただし、.NETで開発されたすべてのアプリケーションが複数のOSで動作するわけではない</p>
<ul><li><p>WPFやWindows FormsなどはWindows向けの技術</p></li><li><p>OS固有の機能やライブラリを使用している場合も制約がある</p></li></ul></li></ul></li><li><p>ASP.NET Coreとは</p>
<ul><li><p>.NET上でWebアプリケーションやWeb APIを開発するためのフレームワーク</p></li><li><p>HTTPリクエストの受付やルーティング、認証・認可など、Web開発に必要となる機能が用意されている</p></li><li><p>MVCモデルを採用したWebアプリケーションの開発も行える</p></li><li><p>PHPにおけるLaravelのように、Webアプリケーションの開発を支援するためのフレームワークと考えると分かりやすい</p></li><li><p>WindowsだけでなくLinux上でも動作する</p></li></ul></li><li><p>Entity Framework Coreとは</p>
<ul><li><p>.NETでデータベース操作を行うためのORM</p></li><li><p>ORMはObject Relational Mappingの略称</p></li><li><p>データベースのテーブルやレコードと、プログラム上のクラスやオブジェクトを対応付ける仕組み</p></li><li><p>SQLを直接記述しなくても、C#のコードからデータの取得・登録・更新・削除などを行うことができる</p></li><li><p>ただし、SQLの知識が不要になるわけではない</p>
<ul><li><p>内部的にどのようなSQLが実行されるのかを理解しておかないと、パフォーマンス上の問題が発生する場合がある</p></li></ul></li></ul></li><li><p>.NETで使用される代表的な技術</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">技術</th><th scope="col">用途</th></tr></thead><tbody><tr><td>ASP.NET Core</td><td>Webアプリケーション・Web APIの開発</td></tr><tr><td>Blazor</td><td>C#を使用したWeb UIの開発</td></tr><tr><td>WPF</td><td>Windows向けデスクトップアプリケーションの開発</td></tr><tr><td>Windows Forms</td><td>Windows向けデスクトップアプリケーションの開発</td></tr><tr><td>.NET MAUI</td><td>スマートフォン・デスクトップ向けアプリケーションの開発</td></tr><tr><td>Entity Framework Core</td><td>ORMによるデータベース操作</td></tr><tr><td>ADO.NET</td><td>データベースへの接続・SQLの実行など</td></tr><tr><td>NuGet</td><td>パッケージ管理</td></tr></tbody></table></div></li><li><p>C#で記述されたプログラムが実行されるまでの流れ</p>
<ul><li><p>一般的なJITコンパイル方式を例とする</p></li><li><ol><li><p>C#などを使用してソースコードを記述する</p></li></ol></li><li><ol><li><p>コンパイラによってILと呼ばれる中間言語などに変換される</p></li></ol></li><li><ol><li><p>.NETのランタイムがアプリケーションを読み込む</p></li></ol></li><li><ol><li><p>JITコンパイラによって、実行に必要なILが機械語に変換される</p></li></ol></li><li><ol><li><p>CPUが機械語を実行する</p></li></ol></li><li><p>JITコンパイルというのは、プログラムの実行時にコンパイルを行う仕組み</p></li><li><p>事前に機械語へコンパイルするAOT（Ahead of Time）という方式も存在する</p></li></ul></li><li><p>ガベージコレクション（GC）とは</p>
<ul><li><p>プログラム内で使用されなくなったオブジェクトのメモリ領域を自動的に回収する仕組み</p></li><li><p>開発者がメモリの確保や解放をすべて手動で行う必要がなくなる</p></li><li><p>ただし、ガベージコレクションがあるからといってメモリ管理を一切考慮しなくて良いわけではない</p></li><li><p>ファイルやDB接続などのリソースについては、usingやDisposeなどを使用して適切に解放する必要がある</p></li></ul></li><li><p>基本的なdotnetコマンド</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">コマンド</th><th scope="col">意味</th></tr></thead><tbody><tr><td>dotnet --version</td><td>使用しているSDKのバージョンを確認する</td></tr><tr><td>dotnet --info</td><td>.NETの実行環境に関する情報を確認する</td></tr><tr><td>dotnet --list-sdks</td><td>インストール済みのSDKを確認する</td></tr><tr><td>dotnet --list-runtimes</td><td>インストール済みのランタイムを確認する</td></tr><tr><td>dotnet new</td><td>新規プロジェクトなどを作成する</td></tr><tr><td>dotnet restore</td><td>必要なNuGetパッケージを復元する</td></tr><tr><td>dotnet build</td><td>プロジェクトをビルドする</td></tr><tr><td>dotnet run</td><td>プロジェクトを実行する</td></tr><tr><td>dotnet test</td><td>テストを実行する</td></tr><tr><td>dotnet publish</td><td>アプリケーションを配布できる形式にする</td></tr><tr><td>dotnet clean</td><td>ビルドによって生成された成果物などを削除する</td></tr></tbody></table></div></li><li><p>LTSとは</p>
<ul><li><p>Long Term Supportの略称</p></li><li><p>長期間サポートされるバージョンのこと</p></li><li><p>業務システムなど、長期間にわたって運用するアプリケーションではLTSが採用されることが多い</p></li><li><p>.NETにはLTS以外にSTS（Standard Term Support）と呼ばれるサポート区分も存在する</p></li><li><p>サポートが終了すると、原則としてセキュリティ修正などが提供されなくなる</p></li><li><p>使用している.NETのバージョンだけでなく、サポート終了日についても確認しておく必要がある</p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-21",
    Title: "AWSとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>AWSとは</p>
<ul><li><p>Amazon Web Servicesの略称</p></li><li><p>Amazonが提供しているクラウドコンピューティングサービスのこと</p></li><li><p>サーバー、データベース、ストレージ、ネットワークなど、システムの開発や運用に必要となる様々な機能を提供している</p></li><li><p>自社で物理サーバーなどを購入しなくても、必要なITインフラを利用することができる</p></li><li><p>要は、システムを動かすための環境や様々な機能をAmazonから借りることができるサービス</p></li></ul></li><li><p>そもそもクラウドとは</p>
<ul><li><p>サーバーやストレージ、データベースなどのITリソースをネットワーク経由で利用する仕組みのこと</p></li><li><p>自分たちで物理的な機器を購入・設置しなくても、必要な環境を用意することができる</p></li><li><p>必要に応じてサーバーの性能や台数を変更することもできる</p></li><li><p>AWS以外にも以下のようなクラウドサービスが存在する</p>
<ul><li><p>Microsoft Azure</p></li><li><p>Google Cloud</p></li><li><p>Oracle Cloud Infrastructure（OCI）</p></li></ul></li></ul></li><li><p>オンプレミスとは</p>
<ul><li><p>自社の施設などにサーバーやネットワーク機器を設置し、自社で管理・運用する形態のこと</p></li><li><p>サーバーの購入から設置、OSの導入、ネットワークの構築、保守などを行う必要がある</p></li><li><p>クラウドと比較して物理的な機器やネットワーク構成を細かく管理しやすい</p></li><li><p>ただし、機器の故障や老朽化などについても自分たちで対応する必要がある</p></li></ul></li><li><p>オンプレミスとクラウドの違い</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">オンプレミス</th><th scope="col">クラウド</th></tr></thead><tbody><tr><td>サーバーの調達</td><td>自社などで購入する</td><td>クラウド事業者から利用する</td></tr><tr><td>初期費用</td><td>高くなりやすい</td><td>抑えやすい</td></tr><tr><td>環境構築</td><td>機器の調達などが必要</td><td>比較的短期間で行える</td></tr><tr><td>性能の変更</td><td>機器の増設・交換などが必要</td><td>設定変更などで対応できる場合がある</td></tr><tr><td>物理機器の保守</td><td>自社などで行う</td><td>クラウド事業者が行う</td></tr><tr><td>費用</td><td>機器の購入費・維持費など</td><td>利用量などに応じた料金</td></tr><tr><td>管理の自由度</td><td>高い</td><td>サービスの仕様に依存する</td></tr></tbody></table></div>
<ul><li><p>どちらの方が費用を抑えられるかは、システムの規模や運用期間などによって異なる</p></li></ul></li><li><p>クラウドサービスの分類</p>
<ul><li><p>IaaS（Infrastructure as a Service）</p>
<ul><li><p>サーバーやストレージ、ネットワークなどのインフラを提供するサービス</p></li><li><p>OSやミドルウェア、アプリケーションなどについては利用者側で管理する</p></li><li><p>代表例としてAmazon EC2がある</p></li></ul></li><li><p>PaaS（Platform as a Service）</p>
<ul><li><p>アプリケーションを開発・実行するための環境を提供するサービス</p></li><li><p>インフラや実行環境などの管理をサービス提供者に任せることができる</p></li><li><p>利用者は主にアプリケーションの開発や運用に集中できる</p></li><li><p>代表例としてAWS Elastic Beanstalkなどがある</p></li><li><p>具体的な管理範囲はサービスによって異なる</p></li></ul></li><li><p>SaaS（Software as a Service）</p>
<ul><li><p>完成済みのソフトウェアをネットワーク経由で提供するサービス</p></li><li><p>利用者は基本的にソフトウェアを利用するだけで良い</p></li><li><p>Gmail、Microsoft 365、Salesforceなどが代表例</p></li></ul></li></ul></li><li><p>AWSの代表的なサービス</p>
<h4>Amazon EC2（Elastic Compute Cloud）</h4>
<ul><li><p>AWS上に仮想サーバーを構築するためのサービス</p></li><li><p>Windows ServerやLinuxなどを使用することができる</p></li><li><p>CPUやメモリなどの性能を用途に応じて選択できる</p></li><li><p>EC2で作成した仮想サーバーのことをインスタンスと呼ぶ</p></li><li><p>SSHやリモートデスクトップなどを使用して接続することができる</p></li><li><p>WebサーバーやAPサーバー、バッチ処理用のサーバーなどとして利用できる</p></li><li><p>要は、クラウド上に自分で操作できるサーバーを用意するためのサービス</p></li></ul>
<h4>Amazon S3（Simple Storage Service）</h4>
<ul><li><p>ファイルなどのデータを保存するためのオブジェクトストレージサービス</p></li><li><p>画像、PDF、動画、ログ、バックアップファイルなどの保存に利用できる</p></li><li><p>S3では以下のような単位でデータを管理する</p>
<ul><li><p>バケット</p>
<ul><li><p>オブジェクトを保存するための入れ物</p></li></ul></li><li><p>オブジェクト</p>
<ul><li><p>保存されるデータ本体やメタデータなど</p></li></ul></li></ul></li><li><p>一般的なHDDやSSDのファイルシステムとは異なる仕組みでデータを管理している</p></li><li><p>APIなどを使用してファイルの登録・取得・削除を行うことができる</p></li></ul>
<h4>Amazon EBS（Elastic Block Store）</h4>
<ul><li><p>主にEC2インスタンスに接続して使用するブロックストレージサービス</p></li><li><p>EC2に接続する仮想的なHDDやSSDのようなもの</p></li><li><p>OSやアプリケーション、ファイルなどを保存するために使用する</p></li><li><p>スナップショットを取得してバックアップを行うこともできる</p></li></ul>
<h4>Amazon RDS（Relational Database Service）</h4>
<ul><li><p>リレーショナルデータベースを構築・運用するためのマネージドサービス</p></li><li><p>MySQL、PostgreSQL、SQL Serverなどのデータベースエンジンを利用できる</p></li><li><p>データベースのバックアップや一部の更新作業などをAWS側に任せることができる</p></li><li><p>EC2上に自分でデータベースを構築する場合と比較して、運用・保守の負担を軽減できる</p></li><li><p>ただし、テーブル設計やSQLの最適化、ユーザー権限の管理などは利用者側で行う必要がある</p></li></ul>
<h4>Amazon DynamoDB</h4>
<ul><li><p>AWSが提供しているマネージド型のNoSQLデータベースサービス</p></li><li><p>一般的なリレーショナルデータベースとは異なり、主にキーと値の組み合わせなどでデータを管理する</p></li><li><p>大量のデータやリクエストを処理するシステムなどで利用される</p></li></ul>
<h4>Amazon VPC（Virtual Private Cloud）</h4>
<ul><li><p>AWS上に仮想的なネットワークを構築するためのサービス</p></li><li><p>IPアドレスの範囲やサブネット、ルーティングなどを設定することができる</p></li><li><p>EC2やRDSなどを配置するネットワーク環境として使用される</p></li><li><p>要は、AWS上に自分たち専用のネットワーク環境を用意する仕組み</p></li></ul>
<h4>AWS IAM（Identity and Access Management）</h4>
<ul><li><p>AWS上のリソースに対するアクセス権限を管理するためのサービス</p></li><li><p>誰が、どのAWSサービスに対して、どのような操作を行って良いのかを設定する</p></li><li><p>例えば以下のような権限を設定できる</p>
<ul><li><p>EC2の起動・停止のみ許可する</p></li><li><p>S3のファイルの閲覧のみ許可する</p></li><li><p>特定のサービスへのアクセスを禁止する</p></li></ul></li><li><p>AWSを安全に利用するうえで非常に重要なサービス</p></li></ul>
<h4>AWS Lambda</h4>
<ul><li><p>サーバーを直接管理することなくプログラムを実行できるサービス</p></li><li><p>イベントの発生などをきっかけとして、あらかじめ登録しておいたプログラムを実行することができる</p></li><li><p>例えば以下のような用途で利用できる</p>
<ul><li><p>S3にファイルが登録された際に処理を実行する</p></li><li><p>APIへのリクエストに応じて処理を実行する</p></li><li><p>定期的なバッチ処理を実行する</p></li></ul></li><li><p>サーバーレスという構成でよく使用される</p></li></ul>
<h4>Elastic Load Balancing（ELB）</h4>
<ul><li><p>複数のサーバーなどに通信を振り分けるためのサービス</p></li><li><p>ロードバランサーとして使用される</p></li><li><p>特定のサーバーにアクセスが集中することを防いだり、障害が発生したサーバーへの通信を停止したりすることができる</p></li><li><p>代表的な種類として以下のものがある</p>
<ul><li><p>ALB（Application Load Balancer）</p>
<ul><li><p>主にHTTPやHTTPSの通信を振り分ける</p></li></ul></li><li><p>NLB（Network Load Balancer）</p>
<ul><li><p>主にTCPやUDPなどの通信を振り分ける</p></li></ul></li></ul></li></ul>
<h4>Amazon CloudFront</h4>
<ul><li><p>AWSが提供しているCDN（Content Delivery Network）サービス</p></li><li><p>世界各地の配信拠点を利用してコンテンツを配信する</p></li><li><p>ユーザーに近い配信拠点からキャッシュされたコンテンツを返すことで、通信の高速化や配信元サーバーの負荷軽減を行う</p></li></ul>
<h4>Amazon Route 53</h4>
<ul><li><p>AWSが提供しているDNSサービス</p></li><li><p>ドメイン名とIPアドレスなどの対応関係を管理することができる</p></li><li><p>ドメインの登録やDNSレコードの管理、通信先の制御などに使用される</p></li></ul>
<h4>Amazon CloudWatch</h4>
<ul><li><p>AWS上のサービスやアプリケーションの状態を監視するためのサービス</p></li><li><p>CPU使用率や通信量、ログなどの情報を収集・確認できる</p></li><li><p>特定の条件を満たした際にアラームを発生させることもできる</p></li></ul>
<h4>Amazon ECS・Amazon EKS</h4>
<ul><li><p>コンテナ化されたアプリケーションを管理・実行するためのサービス</p></li><li><p>ECS</p>
<ul><li><p>AWSが提供するコンテナオーケストレーションサービス</p></li></ul></li><li><p>EKS</p>
<ul><li><p>Kubernetesを利用するためのマネージドサービス</p></li></ul></li><li><p>AWS Fargateと組み合わせることで、コンテナを実行するサーバーの管理をAWS側に任せることもできる</p></li></ul></li><li><p>代表的なAWSサービスのまとめ</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">サービス名</th><th scope="col">何をするためのものか</th></tr></thead><tbody><tr><td>EC2</td><td>仮想サーバーを構築する</td></tr><tr><td>S3</td><td>ファイルなどを保存する</td></tr><tr><td>EBS</td><td>仮想サーバーのストレージとして使用する</td></tr><tr><td>RDS</td><td>リレーショナルデータベースを利用する</td></tr><tr><td>DynamoDB</td><td>NoSQLデータベースを利用する</td></tr><tr><td>VPC</td><td>仮想ネットワークを構築する</td></tr><tr><td>IAM</td><td>AWSのアクセス権限を管理する</td></tr><tr><td>Lambda</td><td>サーバーを直接管理せずにプログラムを実行する</td></tr><tr><td>ELB</td><td>通信を複数のサーバーなどに振り分ける</td></tr><tr><td>CloudFront</td><td>コンテンツを効率的に配信する</td></tr><tr><td>Route 53</td><td>DNSやドメインを管理する</td></tr><tr><td>CloudWatch</td><td>システムの状態やログを監視する</td></tr><tr><td>ECS</td><td>コンテナを管理・実行する</td></tr><tr><td>EKS</td><td>Kubernetesを利用する</td></tr></tbody></table></div></li><li><p>マネージドサービスとは</p>
<ul><li><p>インフラやソフトウェアの運用・保守などの一部をサービス提供者に任せることができるサービス</p></li><li><p>例えば、自分でEC2にMySQLをインストールして運用することもできるが、RDSを使用することでデータベースの管理作業の一部をAWS側に任せることができる</p></li><li><p>開発者はアプリケーションの開発など、本来行うべき作業に集中しやすくなる</p></li><li><p>ただし、すべての管理を任せられるわけではない</p></li></ul></li><li><p>リージョンとは</p>
<ul><li><p>AWSのインフラが設置されている地理的な地域のこと</p></li><li><p>日本国内には東京リージョンや大阪リージョンなどが存在する</p></li><li><p>利用するリージョンによって以下のような違いがある</p>
<ul><li><p>通信速度</p></li><li><p>利用できるサービス</p></li><li><p>利用料金</p></li><li><p>データが保存される地域</p></li></ul></li><li><p>利用者との距離やシステムの要件などを考慮して選択する</p></li></ul></li><li><p>アベイラビリティゾーン（AZ）とは</p>
<ul><li><p>Availability Zoneの略称</p></li><li><p>リージョン内に存在する、互いに分離されたデータセンターのグループ</p></li><li><p>1つのリージョンには複数のAZが存在する</p></li><li><p>複数のAZにサーバーなどを配置することで、特定のAZで障害が発生した際の影響を抑えることができる</p></li></ul></li><li><p>サーバーレスとは</p>
<ul><li><p>開発者がサーバーの構築や管理などを直接行う必要がない構成のこと</p></li><li><p>サーバーレスという名前だが、実際にサーバーが存在しないというわけではない</p></li><li><p>サーバーの管理をクラウド事業者側に任せているだけ</p></li><li><p>AWS Lambdaなどが代表的なサービス</p></li></ul></li><li><p>スケールアップ・スケールアウトとは</p>
<ul><li><p>スケールアップ</p>
<ul><li><p>1台のサーバーの性能を向上させること</p></li><li><p>例えばCPUやメモリの容量を増やすなど</p></li></ul></li><li><p>スケールアウト</p>
<ul><li><p>サーバーの台数を増やすこと</p></li><li><p>複数のサーバーに処理を分散することで、システム全体の処理能力を向上させる</p></li></ul></li><li><p>スケールダウン</p>
<ul><li><p>サーバーの性能を下げること</p></li></ul></li><li><p>スケールイン</p>
<ul><li><p>サーバーの台数を減らすこと</p></li></ul></li><li><p>オートスケーリング</p>
<ul><li><p>負荷などに応じてサーバーの台数や処理容量を自動的に調整する仕組み</p></li></ul></li></ul></li><li><p>AWSのメリット</p>
<ul><li><p>物理サーバーなどを購入する必要がないため、初期費用を抑えやすい</p></li><li><p>必要な環境を比較的短期間で構築できる</p></li><li><p>サーバーの性能や台数を柔軟に変更できる</p></li><li><p>マネージドサービスを利用することで運用・保守の負担を軽減できる</p></li><li><p>複数のリージョンやAZを利用して、障害に強い構成を実現できる</p></li></ul></li><li><p>AWSのデメリット</p>
<ul><li><p>サービスの種類が非常に多いため、学習コストが高い</p></li><li><p>利用するサービスの組み合わせによってはシステム構成が複雑になる</p></li><li><p>利用量や設定によって費用が大きくなる可能性がある</p></li><li><p>AWS独自のサービスに強く依存すると、他のクラウドサービスなどへの移行が難しくなる場合がある</p>
<ul><li><p>このような状態をベンダーロックインと呼ぶ</p></li></ul></li><li><p>AWS側で大規模な障害が発生した場合、システムが影響を受ける可能性がある</p></li></ul></li><li><p>AWSの料金について</p>
<ul><li><p>基本的には使用したサービスや利用量などに応じて料金が発生する</p></li><li><p>サービスによっては、使用していなくてもリソースを確保しているだけで料金が発生する</p></li><li><p>例えば、EC2インスタンスを停止しても、接続されているEBSなどの料金は発生する場合がある</p></li><li><p>学習目的で使用する際にも、料金の発生条件を確認しておく必要がある</p></li><li><p>AWS Budgetsなどを使用して予算や料金に関する通知を設定することができる</p>
<ul><li><p>ただし、通知を設定しただけで料金の発生が自動的に停止するわけではない</p></li></ul></li><li><p>不要になったリソースは適切に削除すること</p></li></ul></li><li><p>AWSの責任共有モデルとは</p>
<ul><li><p>AWSを利用する際のセキュリティや管理に関する責任を、AWS側と利用者側で分担するという考え方</p></li><li><p>AWS側の責任</p>
<ul><li><p>データセンターの管理</p></li><li><p>物理サーバーの管理</p></li><li><p>基盤となるネットワークの管理</p></li></ul></li><li><p>利用者側の責任</p>
<ul><li><p>アプリケーションのセキュリティ</p></li><li><p>ユーザーやアクセス権限の管理</p></li><li><p>保存するデータの管理</p></li><li><p>利用するサービスの設定</p></li></ul></li><li><p>EC2の場合は、利用者側でOSの更新やセキュリティパッチの適用などを行う必要がある</p></li><li><p>責任の範囲は利用するサービスによって異なる</p></li><li><p>AWSを利用しているからといって、セキュリティ対策を行わなくても良いというわけではない</p></li></ul></li><li><p>AWSを利用したWebシステムの構成例</p>
<ul><li><p>Route 53でドメインやDNSを管理する</p></li><li><p>ALBでクライアントからの通信を振り分ける</p></li><li><p>EC2上でASP.NET CoreやLaravelなどのアプリケーションを稼働させる</p></li><li><p>RDSを使用してデータベースを管理する</p></li><li><p>S3にアップロードされたファイルなどを保存する</p></li><li><p>CloudWatchを使用してサーバーの状態やログを監視する</p></li><li><p>このように、様々なサービスを組み合わせて1つのシステムを構築する</p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-22",
    Title: "APサーバーとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>APサーバーとは</p>
<ul><li><p>アプリケーションサーバーのこと</p></li><li><p>アプリケーションを実行し、クライアントから要求された業務的な処理などを行うサーバーのこと</p></li><li><p>Webアプリケーションにおいて、データの取得・登録・更新や計算処理、認証処理などを行う</p></li><li><p>要は、実際にシステムの機能を動かしているサーバー</p></li></ul></li><li><p>そもそもサーバーとは</p>
<ul><li><p>他のコンピューターなどからの要求を受け付け、機能やデータを提供するコンピューターやソフトウェアのこと</p></li><li><p>サーバーという言葉は、物理的なコンピューターを指す場合と、機能を提供するソフトウェアを指す場合がある</p></li><li><p>提供する機能によって、以下のような名称で呼ばれる</p>
<ul><li><p>Webサーバー</p></li><li><p>APサーバー</p></li><li><p>DBサーバー</p></li><li><p>DNSサーバー</p></li><li><p>メールサーバー</p></li><li><p>ファイルサーバー</p></li></ul></li></ul></li><li><p>Webサーバーとは</p>
<ul><li><p>クライアントからHTTPやHTTPSのリクエストを受け付け、レスポンスを返す役割を持つサーバー</p></li><li><p>HTML、CSS、JavaScript、画像などの静的コンテンツを配信する</p></li><li><p>必要に応じてAPサーバーに処理を依頼する</p></li><li><p>代表的なWebサーバーソフトウェア</p>
<ul><li><p>Apache HTTP Server</p></li><li><p>Nginx</p></li><li><p>IIS</p></li><li><p>Kestrel</p></li></ul></li></ul></li><li><p>APサーバーとは</p>
<ul><li><p>Webアプリケーションなどのプログラムを実行する役割を持つサーバー</p></li><li><p>クライアントやWebサーバーからの要求に応じて、アプリケーションの処理を実行する</p></li><li><p>主に以下のような処理を行う</p>
<ul><li><p>ログイン処理</p></li><li><p>入力内容のチェック</p></li><li><p>データの取得・登録・更新・削除</p></li><li><p>業務的な処理</p></li><li><p>計算処理</p></li><li><p>外部APIとの通信</p></li><li><p>DBサーバーとの通信</p></li><li><p>HTMLやJSONなどの動的なレスポンスの生成</p></li></ul></li></ul></li><li><p>DBサーバーとは</p>
<ul><li><p>Database Server（データベースサーバー）の略称</p></li><li><p>データの保存や管理を行うサーバー</p></li><li><p>APサーバーなどからの要求に応じてデータの取得・登録・更新・削除などを行う</p></li><li><p>代表的なデータベース管理システム</p>
<ul><li><p>SQL Server</p></li><li><p>MySQL</p></li><li><p>PostgreSQL</p></li><li><p>Oracle Database</p></li><li><p>MariaDB</p></li></ul></li></ul></li><li><p>Webサーバー・APサーバー・DBサーバーの違い</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">サーバー</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>Webサーバー</td><td>HTTP通信の受付や静的コンテンツの配信</td></tr><tr><td>APサーバー</td><td>アプリケーションや業務ロジックの実行</td></tr><tr><td>DBサーバー</td><td>データの保存・管理</td></tr></tbody></table></div>
<ul><li><p>Webサーバー = リクエストの受付やコンテンツの配信を担当する</p></li><li><p>APサーバー = リクエストに応じて必要な処理を行う</p></li><li><p>DBサーバー = 処理に必要なデータを管理する</p></li><li><p>ただし、それぞれの役割が完全に分離されているとは限らない</p></li><li><p>1台のサーバーがWebサーバーとAPサーバーの両方の役割を持つ場合もある</p></li></ul></li><li><p>Web3層構造とは</p>
<ul><li><p>Webシステムを以下の3つの役割に分けて構成する考え方</p>
<ul><li><p>Webサーバー</p></li><li><p>APサーバー</p></li><li><p>DBサーバー</p></li></ul></li><li><p>それぞれの役割を分離することで、システムの保守性や拡張性、セキュリティなどを向上させやすくなる</p></li><li><p>3層構造だからといって、必ず3台の物理サーバーが必要になるというわけではない</p></li><li><p>1台の物理サーバー上にすべての機能を構築することもできる</p></li><li><p>また、3層構造とMVCは別の概念なので注意</p>
<ul><li><p>3層構造はシステムの構成や役割の分離に関する考え方</p></li><li><p>MVCはアプリケーション内部の設計に関する考え方</p></li></ul></li></ul></li><li><p>Web3層構造における処理の流れ</p>
<ul><li><p>例えば、ユーザーが商品一覧画面にアクセスしたとする</p></li><li><ol><li><p>クライアントがWebサーバーにリクエストを送信する</p></li></ol></li><li><ol><li><p>WebサーバーがAPサーバーにリクエストを転送する</p></li></ol></li><li><ol><li><p>APサーバーが商品一覧を取得するための処理を実行する</p></li></ol></li><li><ol><li><p>APサーバーがDBサーバーにSQLなどを使用して問い合わせを行う</p></li></ol></li><li><ol><li><p>DBサーバーが商品データをAPサーバーに返す</p></li></ol></li><li><ol><li><p>APサーバーが取得したデータをもとにレスポンスを生成する</p></li></ol></li><li><ol><li><p>Webサーバーを経由してレスポンスがクライアントに返される</p></li></ol></li><li><ol><li><p>クライアント側で商品一覧が表示される</p></li></ol></li><li><p>画像やCSSなどの静的コンテンツを取得するだけであれば、Webサーバーだけで処理が完結する場合もある</p></li></ul></li><li><p>静的コンテンツと動的コンテンツの違い</p>
<ul><li><p>静的コンテンツ</p>
<ul><li><p>あらかじめ用意されているファイルなどを、そのままクライアントに返すもの</p></li><li><p>HTML、CSS、JavaScript、画像など</p></li><li><p>ただし、静的に配信されたJavaScriptがブラウザ上で動的な処理を行う場合もある</p></li></ul></li><li><p>動的コンテンツ</p>
<ul><li><p>リクエストの内容やデータベースの情報などに応じて生成されるもの</p></li><li><p>ログインユーザーごとに異なるマイページ</p></li><li><p>商品の検索結果</p></li><li><p>在庫情報</p></li><li><p>APIから返却されるJSONデータ</p></li></ul></li></ul></li><li><p>代表的なアプリケーションサーバー関連のソフトウェア</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ソフトウェア</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>Apache Tomcat</td><td>JavaのServletなどを使用したWebアプリケーションの実行</td></tr><tr><td>WildFly</td><td>Jakarta EEアプリケーションの実行</td></tr><tr><td>WebLogic Server</td><td>Java系の企業向けアプリケーションの実行</td></tr><tr><td>WebSphere Application Server</td><td>Java系の企業向けアプリケーションの実行</td></tr><tr><td>Gunicorn</td><td>PythonのWSGIアプリケーションの実行</td></tr><tr><td>Uvicorn</td><td>PythonのASGIアプリケーションの実行</td></tr><tr><td>PHP-FPM</td><td>PHPプログラムを実行するプロセスの管理</td></tr><tr><td>ASP.NET Core + Kestrel</td><td>.NETによるWebアプリケーションの実行・HTTP通信</td></tr></tbody></table></div>
<ul><li><p>上記は厳密にはすべて同じ種類のソフトウェアというわけではない</p></li><li><p>アプリケーションサーバー、Servletコンテナ、Webサーバー、実行プロセスの管理ソフトウェアなど、技術によって役割や呼び方が異なる</p></li><li><p>ここではアプリケーションをサーバー上で動かすための代表的な技術として記載している</p></li></ul></li><li><p>ASP.NET CoreにおけるWebサーバーとAPサーバー</p>
<ul><li><p>ASP.NET CoreにはKestrelというWebサーバーが用意されている</p></li><li><p>KestrelはHTTPリクエストを受け付け、ASP.NET Coreのアプリケーションに処理を渡す</p></li><li><p>Kestrelを直接インターネットに公開する構成も可能</p></li><li><p>NginxやIISなどを手前に設置する構成も存在する</p></li><li><p>例えば以下のような構成</p>
<ul><li><p>Nginxが外部からのHTTPリクエストを受け付ける</p></li><li><p>NginxがKestrelへリクエストを転送する</p></li><li><p>ASP.NET Coreのアプリケーションが処理を実行する</p></li><li><p>必要に応じてSQL ServerなどのDBにアクセスする</p></li><li><p>処理結果がクライアントに返される</p></li></ul></li><li><p>この構成におけるNginxはリバースプロキシとして動作している</p></li></ul></li><li><p>LaravelにおけるWebサーバーとAPサーバー</p>
<ul><li><p>LaravelではNginxやApacheなどとPHPの実行環境を組み合わせて使用することが多い</p></li><li><p>例えば以下のような構成</p>
<ul><li><p>NginxがHTTPリクエストを受け付ける</p></li><li><p>PHPの実行が必要なリクエストをFastCGI経由でPHP-FPMに渡す</p></li><li><p>PHP-FPMの管理するPHPプロセスでLaravelの処理が実行される</p></li><li><p>必要に応じてMySQLなどのDBにアクセスする</p></li><li><p>処理結果がクライアントに返される</p></li></ul></li><li><p>artisan serveを使用することで開発用のWebサーバーを起動することもできる</p></li><li><p>ただし、artisan serveは主に開発用であり、本番環境向けのWebサーバーとして使用することは想定されていない</p></li></ul></li><li><p>サーバーの役割を分離するメリット</p>
<ul><li><p>保守性の向上</p>
<ul><li><p>アプリケーションやデータベースなどを個別に管理しやすくなる</p></li></ul></li><li><p>拡張性の向上</p>
<ul><li><p>APサーバーの処理能力が不足している場合、APサーバーだけを増やすことができる</p></li></ul></li><li><p>セキュリティの向上</p>
<ul><li><p>DBサーバーなどを外部に直接公開しない構成にすることができる</p></li></ul></li><li><p>障害調査が行いやすくなる</p>
<ul><li><p>各サーバーのログや稼働状況を確認することで、問題の発生箇所を切り分けやすくなる</p></li></ul></li></ul></li><li><p>サーバーの役割を分離するデメリット</p>
<ul><li><p>管理するサーバーやサービスが増える</p></li><li><p>ネットワークの設定が複雑になる</p></li><li><p>サーバー間で通信が発生するため、通信時間を考慮する必要がある</p></li><li><p>インフラの構築費用や維持費用が増加する場合がある</p></li><li><p>小規模なシステムであれば、1台のサーバーに複数の役割を持たせた方が管理しやすい場合もある</p></li></ul></li><li><p>ミドルウェアとは</p>
<ul><li><p>OSとアプリケーションの間などに位置し、アプリケーションの実行や開発に必要な共通機能を提供するソフトウェア</p></li><li><p>例えば以下のようなものが該当する</p>
<ul><li><p>Webサーバーソフトウェア</p></li><li><p>アプリケーションサーバーソフトウェア</p></li><li><p>データベース管理システム</p></li><li><p>メッセージキューなど</p></li></ul></li><li><p>ちなみにASP.NET Coreなどにもミドルウェアという用語が存在する</p>
<ul><li><p>こちらはHTTPリクエストやレスポンスの処理途中で実行されるコンポーネントを指す</p></li><li><p>インフラ構成で使用されるミドルウェアとは意味合いが異なるので注意</p></li></ul></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-23",
    Title: "保守性・可読性の高いコードの書き方",
    CategoryId: "development",
    IntroHtml: ``,
    Sections: [
      {
        Title: "そもそも保守性・可読性とは",
        Html: `<ul><li><p>保守性とは</p>
<ul><li><p>プログラムの修正や機能追加、不具合の調査などがどれだけ行いやすいかを表すもの</p></li><li><p>保守性が低いコードの場合、ちょっとした仕様変更でも大量の修正が必要になったり、別の機能に影響を与えてしまったりする</p></li><li><p>要は、将来的にどれだけ修正しやすいコードになっているかということ</p></li></ul></li><li><p>可読性とは</p>
<ul><li><p>プログラムの内容がどれだけ読みやすく、理解しやすいかを表すもの</p></li><li><p>可読性が低いコードの場合、処理内容を把握するだけでも時間がかかってしまう</p></li><li><p>要は、他人がコードを読んだ際に、何をしているのかを理解しやすいかということ</p></li></ul></li><li><p>なぜ保守性・可読性を意識する必要があるのか</p>
<ul><li><p>システムは一度開発して終わりというわけではない</p></li><li><p>リリース後にも以下のような作業が発生する</p>
<ul><li><p>不具合の修正</p></li><li><p>仕様変更</p></li><li><p>機能追加</p></li><li><p>法改正などへの対応</p></li><li><p>セキュリティ対策</p></li><li><p>パフォーマンスの改善</p></li></ul></li><li><p>開発した本人がずっと保守を行うとは限らない</p></li><li><p>他の開発者がコードを読んで修正を行うことも多い</p></li><li><p>また、自分が書いたコードであっても、数ヶ月後には処理内容を忘れている可能性がある</p></li><li><p>プログラムはコンピューターが実行するものだが、ソースコードは人間が読んで管理するものでもある</p></li><li><p>そのため、単純に動作すれば良いというわけではない</p></li></ul></li></ul>`,
      },
      {
        Title: "1. 変数名・関数名は分かりやすい名称にする",
        Html: `<ul><li><p>変数名や関数名から、何の情報を保持しているのか、何の処理を行っているのかを判断できるようにする</p></li><li><p>むやみに略称を使用することは避ける</p></li><li><p>変数名が多少長くなったとしても、意味が伝わる名称の方が望ましい</p></li><li><p>特に業務的な意味を持つ変数については、何の値なのかが分かる名称にする</p></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>decimal a = 10000m;
decimal b = 0.10m;
decimal c = a * (1 + b);</code></pre></div>
<ul><li><p>a、b、cが何の情報を保持しているのか分からない</p></li><li><p>処理内容から推測する必要がある</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>decimal basePrice = 10000m;
decimal taxRate = 0.10m;
decimal priceIncludingTax = basePrice * (1 + taxRate);</code></pre></div>
<ul><li><p>変数名を見るだけで何の値を扱っているのか判断できる</p></li></ul></li><li><p>関数名についても同様</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>GetData();
Process();
Check();</code></pre></div>
<ul><li><p>何のデータを取得するのか、何の処理を行うのか分からない</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>GetCustomerList();
CalculateTotalPrice();
ValidateContractPeriod();</code></pre></div>
<ul><li><p>関数名を見るだけで処理内容をある程度把握できる</p></li></ul></li><li><p>ただし、iやjなどのループ変数については、用途が明確であれば短い名称でも問題ない</p></li></ul>`,
      },
      {
        Title: "2. 命名規則を統一する",
        Html: `<ul><li><p>プロジェクト内で変数名や関数名などの命名規則を統一する</p></li><li><p>開発者ごとに命名規則が異なると、コード全体の統一感がなくなってしまう</p></li><li><p>プログラミング言語やフレームワークによって一般的な命名規則が存在する</p></li><li><p>代表的な命名規則</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">名称</th><th scope="col">記述例</th></tr></thead><tbody><tr><td>PascalCase</td><td>CustomerName</td></tr><tr><td>camelCase</td><td>customerName</td></tr><tr><td>snake_case</td><td>customer_name</td></tr><tr><td>kebab-case</td><td>customer-name</td></tr><tr><td>UPPER_SNAKE_CASE</td><td>CUSTOMER_NAME</td></tr></tbody></table></div></li><li><p>C#における一般的な命名規則の例</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">対象</th><th scope="col">命名規則</th><th scope="col">例</th></tr></thead><tbody><tr><td>クラス</td><td>PascalCase</td><td>CustomerService</td></tr><tr><td>メソッド</td><td>PascalCase</td><td>GetCustomer</td></tr><tr><td>プロパティ</td><td>PascalCase</td><td>CustomerName</td></tr><tr><td>ローカル変数</td><td>camelCase</td><td>customerName</td></tr><tr><td>引数</td><td>camelCase</td><td>customerId</td></tr><tr><td>privateフィールド</td><td>_camelCase</td><td>_customerService</td></tr><tr><td>定数</td><td>PascalCase</td><td>MaxRetryCount</td></tr><tr><td>インターフェース</td><td>I + PascalCase</td><td>ICustomerService</td></tr></tbody></table></div></li><li><p>bool型の変数名について</p>
<ul><li><p>trueやfalseが何を意味しているのか分かる名称にする</p></li><li><p>is、has、canなどを使用することで意味が伝わりやすくなる</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>bool isAuthenticated = true;
bool hasError = false;
bool canEdit = true;
bool isDeleted = false;</code></pre></div></li><li><p>メソッド名には動詞を使用すると分かりやすい</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">動詞</th><th scope="col">用途</th></tr></thead><tbody><tr><td>Get</td><td>データを取得する</td></tr><tr><td>Create</td><td>データやオブジェクトを作成する</td></tr><tr><td>Update</td><td>データを更新する</td></tr><tr><td>Delete</td><td>データを削除する</td></tr><tr><td>Calculate</td><td>計算を行う</td></tr><tr><td>Validate</td><td>値などの妥当性を確認する</td></tr><tr><td>Convert</td><td>データ形式などを変換する</td></tr><tr><td>Initialize</td><td>初期化する</td></tr><tr><td>Is</td><td>特定の状態であるかを確認する</td></tr><tr><td>Has</td><td>特定の情報などを保持しているか確認する</td></tr><tr><td>Can</td><td>特定の処理を行えるか確認する</td></tr></tbody></table></div></li><li><p>上記はあくまで一般的な命名規則</p></li><li><p>既存のプロジェクトに独自のコーディング規約が存在する場合は、基本的にそちらに従うこと</p></li></ul>`,
      },
      {
        Title: "3. マジックナンバーを使用しない",
        Html: `<ul><li><p>マジックナンバーとは</p>
<ul><li><p>プログラム内に直接記述されている、意味の分かりづらい数値のこと</p></li><li><p>数値だけでは何を意味しているのか判断できないため、可読性や保守性が低下する</p></li></ul></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if (status == 3)
{
    ExecuteProcess();
}</code></pre></div>
<ul><li><p>3が何のステータスを表しているのか分からない</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>const int ApprovedStatus = 3;

if (status == ApprovedStatus)
{
    ExecuteProcess();
}</code></pre></div></li><li><p>ステータスなどについてはenumを使用する方法もある</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public enum ApplicationStatus
{
    Draft = 0,
    Submitted = 1,
    Reviewing = 2,
    Approved = 3,
    Rejected = 4
}</code></pre></div>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if (status == ApplicationStatus.Approved)
{
    ExecuteProcess();
}</code></pre></div>
<ul><li><p>数値ではなく名称で判定できるため、処理内容を把握しやすくなる</p></li></ul></li><li><p>計算処理でも同様</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>decimal totalPrice = basePrice * 1.10m;</code></pre></div></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>const decimal TaxRate = 0.10m;

decimal totalPrice = basePrice * (1 + TaxRate);</code></pre></div></li><li><p>ただし、税率などの将来的に変更される可能性のある業務的な値については、定数ではなく設定ファイルやマスタなどで管理することも検討する</p></li><li><p>すべての数値を定数化すれば良いというわけではない</p>
<ul><li><p>ループ処理で使用する0や1など、文脈から意味が明確な数値については直接記述しても問題ない</p></li></ul></li></ul>`,
      },
      {
        Title: "4. ハードコーディングを避ける",
        Html: `<ul><li><p>ハードコーディングとは</p>
<ul><li><p>設定値や業務上のルールなどをソースコード内に直接記述すること</p></li><li><p>設定内容を変更するたびにソースコードを修正し、再ビルドや再デプロイなどを行う必要が発生する場合がある</p></li></ul></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string outputDirectory = @&quot;C:\\Project\\Output&quot;;
string apiUrl = &quot;https://example.com/api&quot;;
int timeoutSeconds = 30;</code></pre></div>
<ul><li><p>開発環境と本番環境で設定値が異なる場合などに対応しづらい</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">json</div><pre><code>{
    &quot;OutputSettings&quot;: {
        &quot;Directory&quot;: &quot;C:\\\\Project\\\\Output&quot;
    },
    &quot;ApiSettings&quot;: {
        &quot;BaseUrl&quot;: &quot;https://example.com/api&quot;,
        &quot;TimeoutSeconds&quot;: 30
    }
}</code></pre></div>
<ul><li><p>ASP.NET Coreであればappsettings.jsonなどに設定値を記述することができる</p></li><li><p>環境ごとに設定ファイルや環境変数などを使用して設定値を切り替えることができる</p></li></ul></li><li><p>外部で管理することを検討した方が良い情報</p>
<ul><li><p>DBへの接続情報</p></li><li><p>APIの接続先</p></li><li><p>ファイルの出力先</p></li><li><p>タイムアウト時間</p></li><li><p>リトライ回数</p></li><li><p>業務上変更される可能性のある計算値</p></li></ul></li><li><p>注意点</p>
<ul><li><p>パスワードやAPIキーなどの機密情報は、Gitなどで共有される設定ファイルに直接記述しないこと</p></li><li><p>環境変数やシークレット管理サービスなどを使用して安全に管理する</p></li><li><p>何でも設定値として外部に切り出せば良いというわけではない</p></li><li><p>変更される可能性や管理の必要性などを考慮して判断する</p></li></ul></li></ul>`,
      },
      {
        Title: "5. コメントは処理の意図が伝わるように記述する",
        Html: `<ul><li><p>コメントは、コードだけでは伝わりづらい情報を補足するために記述する</p></li><li><p>特に以下のような情報はコメントとして記載しておく価値がある</p>
<ul><li><p>なぜこの処理が必要なのか</p></li><li><p>なぜこのような計算式を使用しているのか</p></li><li><p>どのような業務仕様に基づいて処理を行っているのか</p></li><li><p>例外的な処理を行っている理由</p></li><li><p>他の機能との関連性</p></li><li><p>修正時に注意するべき事項</p></li></ul></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// iに1を加算する
i++;</code></pre></div>
<ul><li><p>コードを見れば分かる内容なので、コメントとしての価値は低い</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// ヘッダー行を除外しているため、
// Excel上の行番号に合わせるために1を加算する
i++;</code></pre></div>
<ul><li><p>なぜ1を加算しているのかが分かる</p></li></ul></li><li><p>業務システムでは計算式の根拠をコメントとして記載することも有効</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>/* ==========================================================
 * 工事価格算出
 * ----------------------------------------------------------
 * ・直接工事費 + 間接工事費 + 一般管理費等
 * ・合計金額の千円未満を切り捨てる
 * ・Excel式 : ROUNDDOWN(C12+C14+C18,-3)
 * ========================================================== */
decimal constructionPrice =
    directCost + indirectCost + generalAdministrativeCost;

constructionPrice =
    Math.Truncate(constructionPrice / 1000m) * 1000m;</code></pre></div>
<ul><li><p>何を計算しているのかだけでなく、Excel上の計算式なども記載することで仕様との対応関係を確認しやすくなる</p></li><li><p>仕様書や既存システムをもとに実装を行う場合などに有効</p></li></ul></li><li><p>長い処理については、処理単位でコメントを記述する方法もある（恵島はこうしている）</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>/* ==========================================================
 * 事前処理
 * ========================================================== */

/* ==========================================================
 * データ取得
 * ========================================================== */

/* ==========================================================
 * データチェック
 * ========================================================== */

/* ==========================================================
 * データ更新
 * ========================================================== */

/* ==========================================================
 * 終了処理
 * ========================================================== */</code></pre></div>
<ul><li><p>処理の流れを把握しやすくなる</p></li><li><p>ただし、大きな区切りのコメントが大量に必要となる場合は、メソッド自体の分割も検討すること</p></li></ul></li><li><p>コメントを記述する際の注意点</p>
<ul><li><p>コードを修正した際には、関連するコメントについても確認する</p></li><li><p>コードとコメントの内容が一致していない状態は、コメントが存在しない場合よりも問題になることがある</p></li><li><p>コメントで無理やり説明しないと理解できないコードについては、コード自体の改善も検討する</p></li></ul></li></ul>`,
      },
      {
        Title: "6. ネストを深くしすぎない",
        Html: `<ul><li><p>ネストとは</p>
<ul><li><p>if文やfor文などの内部に、さらにif文やfor文などが存在する入れ子の構造のこと</p></li><li><p>ネストが深くなるほど、現在どの条件下で処理が実行されているのかを把握しづらくなる</p></li></ul></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public void Execute(User? user)
{
    if (user != null)
    {
        if (user.IsActive)
        {
            if (user.HasPermission)
            {
                ExecuteProcess();
            }
        }
    }
}</code></pre></div></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public void Execute(User? user)
{
    if (user == null)
    {
        return;
    }

    if (!user.IsActive)
    {
        return;
    }

    if (!user.HasPermission)
    {
        return;
    }

    ExecuteProcess();
}</code></pre></div>
<ul><li><p>処理を実行できない条件については、先にreturnを行う</p></li><li><p>正常時の処理が分かりやすくなる</p></li><li><p>このような書き方を早期リターンと呼ぶ</p></li><li><p>処理を続行できない条件を先に確認する記述をガード節（Guard Clause）と呼ぶこともある</p></li></ul></li><li><p>ただし、早期リターンを使用したことによって必要な終了処理などが実行されなくならないよう注意すること</p></li></ul>`,
      },
      {
        Title: "7. 複雑な条件式には意味のある名称を付ける",
        Html: `<ul><li><p>複数の条件式を1つのif文に大量に記述すると、何を判定しているのか分かりづらくなる</p></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if (user.IsActive &amp;&amp;
    !user.IsDeleted &amp;&amp;
    user.HasPermission &amp;&amp;
    user.ContractEndDate &gt;= today)
{
    ExecuteProcess();
}</code></pre></div></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>bool isValidUser =
    user.IsActive &amp;&amp; !user.IsDeleted;

bool isContractValid =
    user.ContractEndDate &gt;= today;

bool canExecute =
    isValidUser &amp;&amp; isContractValid &amp;&amp; user.HasPermission;

if (canExecute)
{
    ExecuteProcess();
}</code></pre></div>
<ul><li><p>どのような条件を確認しているのかが分かりやすくなる</p></li></ul></li><li><p>複数箇所で同様の判定を行う場合は、メソッドとして分離することも検討する</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if (CanExecuteProcess(user, today))
{
    ExecuteProcess();
}</code></pre></div></li><li><p>ただし、単純な条件式まで無理に変数やメソッドに切り出す必要はない</p></li></ul>`,
      },
      {
        Title: "8. 1つのメソッドに大量の処理を記述しない",
        Html: `<ul><li><p>1つのメソッド内に大量の処理が記述されていると、処理内容を把握することが難しくなる</p></li><li><p>また、一部の処理だけを再利用したり、テストしたりすることも難しくなる</p></li><li><p>処理の責任や意味のある処理単位に応じてメソッドを分割すること</p></li><li><p>悪い例</p>
<ul><li><p>1つのメソッド内で以下の処理をすべて行っている</p>
<ul><li><p>ファイルの読み込み</p></li><li><p>データのチェック</p></li><li><p>データの変換</p></li><li><p>DBへの登録</p></li><li><p>ログ出力</p></li><li><p>処理結果の通知</p></li></ul></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public async Task ImportDataAsync(string filePath)
{
    var records = await ReadFileAsync(filePath);

    ValidateRecords(records);

    var convertedRecords = ConvertRecords(records);

    await SaveRecordsAsync(convertedRecords);

    WriteImportLog(convertedRecords.Count);
}</code></pre></div>
<ul><li><p>各メソッドの名称を見るだけで、処理全体の流れを把握することができる</p></li><li><p>詳細な処理内容を確認したい場合のみ、各メソッドの実装を確認すれば良い</p></li></ul></li><li><p>メソッドの行数について</p>
<ul><li><p>何行以内に収めなければならないという絶対的なルールはない</p></li><li><p>単純に行数だけで判断するのではなく、処理の責任範囲や複雑さなどを考慮する</p></li><li><p>むやみに細かく分割すると、逆に処理を追いづらくなることもある</p></li></ul></li></ul>`,
      },
      {
        Title: "9. 単一責任の原則を意識する",
        Html: `<ul><li><p>単一責任の原則とは</p>
<ul><li><p>Single Responsibility Principleの略で、SRPとも呼ばれる</p></li><li><p>クラスやモジュールの責任を明確にし、変更が必要となる理由をできるだけ1つにするという設計上の考え方</p></li><li><p>SOLID原則の1つ</p></li></ul></li><li><p>例えば、CustomerServiceというクラスが以下の処理をすべて担当しているとする</p>
<ul><li><p>顧客情報の管理</p></li><li><p>PDFファイルの生成</p></li><li><p>メールの送信</p></li><li><p>ログファイルの管理</p></li></ul></li><li><p>この場合、顧客情報の仕様変更だけでなく、PDFの出力方法やメール送信方法の変更によってもCustomerServiceを修正する必要がある</p></li><li><p>それぞれの処理を以下のようなクラスに分離することで、責任範囲を明確にすることができる</p>
<ul><li><p>CustomerService</p>
<ul><li><p>顧客に関する業務処理</p></li></ul></li><li><p>PdfService</p>
<ul><li><p>PDF生成処理</p></li></ul></li><li><p>MailService</p>
<ul><li><p>メール送信処理</p></li></ul></li><li><p>LogService</p>
<ul><li><p>ログ出力処理</p></li></ul></li></ul></li><li><p>ただし、何でも別のクラスに分離すれば良いというわけではない</p></li><li><p>関連性の高い処理はまとめ、責任や変更理由が異なる処理について分離を検討する</p></li></ul>`,
      },
      {
        Title: "10. 同じ処理を何度も記述しない",
        Html: `<ul><li><p>DRY原則とは</p>
<ul><li><p>Don&#39;t Repeat Yourselfの略称</p></li><li><p>同じ知識や仕様、処理などを複数箇所で重複して管理することを避けるという考え方</p></li><li><p>同じ計算処理などが複数箇所に記述されている場合、仕様変更の際にすべての箇所を修正する必要がある</p></li><li><p>修正漏れによる不具合が発生する可能性も高くなる</p></li></ul></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>decimal orderPrice =
    orderBasePrice * (1 + taxRate);

decimal invoicePrice =
    invoiceBasePrice * (1 + taxRate);

decimal estimatePrice =
    estimateBasePrice * (1 + taxRate);</code></pre></div></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public decimal CalculatePriceIncludingTax(
    decimal basePrice,
    decimal taxRate)
{
    return basePrice * (1 + taxRate);
}</code></pre></div>
<div class="code-block"><div class="code-language">csharp</div><pre><code>decimal orderPrice =
    CalculatePriceIncludingTax(orderBasePrice, taxRate);

decimal invoicePrice =
    CalculatePriceIncludingTax(invoiceBasePrice, taxRate);

decimal estimatePrice =
    CalculatePriceIncludingTax(estimateBasePrice, taxRate);</code></pre></div>
<ul><li><p>同じ計算仕様を使用するのであれば、1箇所で管理することができる</p></li><li><p>計算仕様が変更された場合にも修正箇所を減らせる</p></li></ul></li><li><p>注意点</p>
<ul><li><p>現時点で処理内容が同じだからといって、必ず共通化する必要があるというわけではない</p></li><li><p>業務上の意味が異なる処理を無理に共通化すると、一方の仕様変更がもう一方の処理に影響を与えてしまう場合がある</p></li><li><p>コードが似ているかどうかだけでなく、同じ仕様を実装しているのかを考慮すること</p></li></ul></li></ul>`,
      },
      {
        Title: "11. インデントや改行を適切に行う",
        Html: `<ul><li><p>インデントとは</p>
<ul><li><p>ソースコードの行頭に空白などを入れて、処理の階層構造を分かりやすくすること</p></li></ul></li><li><p>インデントや改行が適切に行われていないコードは、処理内容を理解しづらくなる</p></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if(isValid){for(int i=0;i&lt;10;i++){ExecuteProcess(i);}}</code></pre></div></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if (isValid)
{
    for (int i = 0; i &lt; 10; i++)
    {
        ExecuteProcess(i);
    }
}</code></pre></div></li><li><p>処理の意味が切り替わる箇所では、適切に空行を入れることも有効</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var customer = GetCustomer(customerId);

ValidateCustomer(customer);

var totalPrice = CalculateTotalPrice(customer);

SaveCustomerPrice(customerId, totalPrice);</code></pre></div></li><li><p>コードフォーマッターなどを使用して、プロジェクト全体の記述形式を統一することもできる</p></li></ul>`,
      },
      {
        Title: "12. SQLについても可読性を意識する",
        Html: `<ul><li><p>SQLもソースコードと同様に、インデントや改行などを意識すること</p></li><li><p>特に複数のテーブルを結合している場合や、条件式が複雑な場合は適切に整形する</p></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT A.CustomerId,A.CustomerName,B.OrderDate FROM Customers A INNER JOIN Orders B ON A.CustomerId=B.CustomerId WHERE A.IsDeleted=0 AND B.Status=1 ORDER BY B.OrderDate DESC</code></pre></div></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,O.OrderDate
FROM
    Customers AS C
INNER JOIN
    Orders AS O
    ON C.CustomerId = O.CustomerId
WHERE
    C.IsDeleted = 0
    AND O.Status = 1
ORDER BY
    O.OrderDate DESC;</code></pre></div>
<ul><li><p>取得する項目や結合条件、抽出条件を把握しやすくなる</p></li><li><p>テーブルの別名についても、何のテーブルなのかが分かる名称にすると良い</p></li></ul></li><li><p>SELECT * は必要性を考慮して使用する</p>
<ul><li><p>必要なカラムを明示することで、何のデータを使用しているのかを把握しやすくなる</p></li><li><p>不要なデータの取得を避けることができる</p></li><li><p>テーブルの構成変更による意図しない影響を抑えられる場合がある</p></li></ul></li><li><p>SQLを動的に生成する場合は、ユーザーから入力された値などを直接連結しないこと</p>
<ul><li><p>SQLインジェクションの原因となる可能性がある</p></li><li><p>パラメータを使用して値を渡すこと</p></li></ul></li><li><p>C#での悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string sql =
    &quot;SELECT * FROM Customers WHERE CustomerId = &quot;
    + customerId;</code></pre></div></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>const string sql = @&quot;
    SELECT
        CustomerId
        ,CustomerName
    FROM
        Customers
    WHERE
        CustomerId = @CustomerId;
&quot;;

using var command = new SqlCommand(sql, connection);

command.Parameters
    .Add(&quot;@CustomerId&quot;, SqlDbType.Int)
    .Value = customerId;</code></pre></div>
<ul><li><p>SQLとパラメータの値を分離できる</p></li><li><p>SQLインジェクションへの対策にもなる</p></li><li><p>上記の例ではCustomerIdの型をintと想定している</p></li></ul></li></ul>`,
      },
      {
        Title: "13. 例外処理を適切に記述する",
        Html: `<ul><li><p>プログラムの実行中には、想定外の問題が発生する場合がある</p>
<ul><li><p>DBとの接続に失敗する</p></li><li><p>ファイルが存在しない</p></li><li><p>外部APIとの通信に失敗する</p></li><li><p>データの変換に失敗する</p></li></ul></li><li><p>そのような問題に対応するために例外処理を行う</p></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>try
{
    ExecuteProcess();
}
catch (Exception)
{
}</code></pre></div>
<ul><li><p>エラーが発生しているにもかかわらず何も処理を行っていない</p></li><li><p>エラーが発生したこと自体を把握できなくなってしまう</p></li><li><p>障害の原因を調査することが難しくなる</p></li><li><p>このような処理を例外の握りつぶしと呼ぶことがある</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>try
{
    ExecuteProcess();
}
catch (Exception ex)
{
    logger.LogError(
        ex,
        &quot;処理の実行中にエラーが発生しました。&quot;
    );

    throw;
}</code></pre></div>
<ul><li><p>ログにエラー情報を記録する</p></li><li><p>呼び出し元に例外を通知する</p></li></ul></li><li><p>例外を再度送出する際の注意点</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>throw ex;</code></pre></div>
<ul><li><p>上記の記述では、元の例外が発生した箇所に関するスタックトレースの情報が失われる場合がある</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>throw;</code></pre></div>
<ul><li><p>元のスタックトレースを保持したまま例外を再送出することができる</p></li></ul></li><li><p>ただし、すべてのメソッドにtry-catchを記述する必要はない</p>
<ul><li><p>例外から復旧できる箇所や、エラー情報の記録・変換が必要な箇所などで適切に処理する</p></li><li><p>ASP.NET Coreなどでは、共通の例外処理をミドルウェアなどにまとめることもできる</p></li><li><p>複数の階層で同じエラーを記録するとログが重複するため、どこで記録するのかも考慮する</p></li></ul></li></ul>`,
      },
      {
        Title: "14. ログを適切に出力する",
        Html: `<ul><li><p>ログとは</p>
<ul><li><p>プログラムの実行状況やエラー情報などを記録したもの</p></li><li><p>システムの稼働状況の確認や障害調査などに使用する</p></li></ul></li><li><p>特にバッチ処理などでは以下のような情報を記録しておくと、処理状況を把握しやすい</p>
<ul><li><p>処理の開始日時</p></li><li><p>処理の終了日時</p></li><li><p>処理対象</p></li><li><p>処理件数</p></li><li><p>成功件数</p></li><li><p>失敗件数</p></li><li><p>エラー内容</p></li><li><p>処理に要した時間</p></li></ul></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>logger.LogError(&quot;エラーが発生しました。&quot;);</code></pre></div>
<ul><li><p>何の処理でエラーが発生したのか分からない</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>logger.LogError(
    ex,
    &quot;顧客情報の更新に失敗しました。CustomerId: {CustomerId}&quot;,
    customerId
);</code></pre></div>
<ul><li><p>何の処理でエラーが発生したのかを把握できる</p></li><li><p>対象となるデータも確認できる</p></li><li><p>例外情報も記録できる</p></li><li><p>上記のように値を個別の項目として記録する方法を構造化ログと呼ぶ</p></li></ul></li><li><p>主なログレベル</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ログレベル</th><th scope="col">意味</th></tr></thead><tbody><tr><td>Trace</td><td>非常に詳細な処理情報</td></tr><tr><td>Debug</td><td>デバッグや調査用の情報</td></tr><tr><td>Information</td><td>通常の処理状況</td></tr><tr><td>Warning</td><td>注意が必要だが処理を継続できるような情報</td></tr><tr><td>Error</td><td>処理の失敗に関する情報</td></tr><tr><td>Critical</td><td>システム全体などに関わる重大な障害情報</td></tr></tbody></table></div></li><li><p>注意点</p>
<ul><li><p>パスワードやアクセストークンなどの機密情報をログに出力しないこと</p></li><li><p>個人情報についても、出力の必要性や管理方法を十分に考慮すること</p></li><li><p>大量のログを出力すると、ストレージの圧迫や処理速度の低下などが発生する場合がある</p></li><li><p>必要な情報を適切なログレベルで記録すること</p></li></ul></li></ul>`,
      },
      {
        Title: "15. 不要なコードを残さない",
        Html: `<ul><li><p>使用されていない変数やメソッドなどは、必要性を確認したうえで削除する</p></li><li><p>使用しなくなった処理を大量にコメントアウトしたまま残すことも避ける</p></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>// var result = OldProcess();
// var data = GetOldData();
// SaveOldData(data);

var result = NewProcess();</code></pre></div>
<ul><li><p>どのコードが現在使用されているのか分かりづらい</p></li><li><p>過去の処理を残しておく必要がある場合は、基本的にGitの変更履歴などで管理する</p></li><li><p>ただし、外部から呼び出されるメソッドなどは、プロジェクト内で参照されていないからといって安易に削除しないこと</p></li></ul></li><li><p>一時的に処理を無効化する場合などは、無効化した理由や再度有効化する条件などを記載しておく</p></li></ul>`,
      },
      {
        Title: "16. nullを適切に扱う",
        Html: `<ul><li><p>nullとは</p>
<ul><li><p>値やオブジェクトが存在しないことを表すもの</p></li><li><p>nullの状態でプロパティやメソッドなどにアクセスすると、実行時エラーが発生する場合がある</p></li></ul></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var customer = GetCustomer(customerId);

string customerName = customer.Name;</code></pre></div>
<ul><li><p>GetCustomerの戻り値がnullだった場合、NullReferenceExceptionが発生する可能性がある</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var customer = GetCustomer(customerId);

if (customer == null)
{
    throw new InvalidOperationException(
        &quot;対象の顧客情報が存在しません。&quot;
    );
}

string customerName = customer.Name;</code></pre></div></li><li><p>nullの場合に代替値を使用しても良い仕様であれば、以下のような書き方もできる</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string customerName = customer?.Name ?? string.Empty;</code></pre></div></li><li><p>C#ではNull許容参照型（Nullable Reference Types）という仕組みも存在する</p>
<ul><li><p>nullになる可能性のある参照型を明示することができる</p></li><li><p>コンパイラがnullに関する潜在的な問題を警告してくれる</p></li></ul>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string customerName = &quot;Sample&quot;;
string? customerNameOrNull = null;</code></pre></div></li><li><p>nullに関するコンパイラの警告が発生した際に、むやみに!を付けて警告を無効化しないこと</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string customerName = customer!.Name;</code></pre></div>
<ul><li><p>!はNull免除演算子と呼ばれる</p></li><li><p>コンパイラに対してnullではないものとして扱うよう指示するもの</p></li><li><p>実行時にnullでなくなるというわけではない</p></li><li><p>実際にnullだった場合にはエラーが発生する可能性がある</p></li></ul></li><li><p>nullを空文字や0などに変換すれば良いというわけではない</p>
<ul><li><p>データが存在しないことと、値が空文字や0であることは業務上異なる意味を持つ場合がある</p></li><li><p>仕様に応じて適切な処理を行うこと</p></li></ul></li></ul>`,
      },
      {
        Title: "17. リソースを適切に解放する",
        Html: `<ul><li><p>DBへの接続やファイルの読み書きなどでは、処理に必要となるリソースを確保する</p></li><li><p>使用しなくなったリソースを適切に解放しないと、システムの動作に影響を与える場合がある</p>
<ul><li><p>DB接続が解放されず、接続可能数の上限に達する</p></li><li><p>ファイルが開かれたままとなり、他の処理から操作できなくなる</p></li><li><p>メモリなどのリソースを消費し続ける</p></li></ul></li><li><p>C#ではusingを使用することで、IDisposableを実装しているオブジェクトを適切に解放することができる</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>using var connection =
    new SqlConnection(connectionString);

connection.Open();

using var command =
    new SqlCommand(sql, connection);

command.ExecuteNonQuery();</code></pre></div>
<ul><li><p>usingで宣言されたオブジェクトはスコープを抜ける際にDisposeが実行される</p></li><li><p>途中で例外が発生した場合にもリソースの解放が行われる</p></li></ul></li><li><p>ただし、外部から渡されたオブジェクトについては、誰が解放する責任を持っているのかを考慮すること</p>
<ul><li><p>自分で生成していないDB接続やDIによって管理されているServiceなどを安易にDisposeしないこと</p></li></ul></li></ul>`,
      },
      {
        Title: "18. 依存関係を意識する",
        Html: `<ul><li><p>依存関係とは</p>
<ul><li><p>あるクラスや処理が、別のクラスや処理を使用している関係のこと</p></li></ul></li><li><p>密結合とは</p>
<ul><li><p>クラスやモジュール同士の依存関係が強い状態のこと</p></li><li><p>一方の処理を変更すると、もう一方の処理にも影響が発生しやすい</p></li></ul></li><li><p>疎結合とは</p>
<ul><li><p>クラスやモジュール同士の依存関係が比較的弱い状態のこと</p></li><li><p>一方の処理を変更しても、他の処理への影響を抑えやすい</p></li></ul></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public class CustomerService
{
    private readonly CustomerRepository _repository =
        new CustomerRepository();
}</code></pre></div>
<ul><li><p>CustomerServiceがCustomerRepositoryの生成まで行っている</p></li><li><p>別の実装に切り替えたり、テスト用のRepositoryを使用したりすることが難しくなる</p></li></ul></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public class CustomerService
{
    private readonly ICustomerRepository _repository;

    public CustomerService(
        ICustomerRepository repository)
    {
        _repository = repository;
    }
}</code></pre></div>
<ul><li><p>外部からRepositoryを受け取る構成にする</p></li><li><p>CustomerServiceはRepositoryの具体的な生成方法を意識する必要がなくなる</p></li><li><p>このように依存するオブジェクトを外部から受け取る仕組みをDI（Dependency Injection）と呼ぶ</p></li><li><p>日本語では依存性の注入と呼ばれる</p></li></ul></li><li><p>ASP.NET Coreであれば、DIコンテナを使用して依存するオブジェクトを管理することができる</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>builder.Services.AddScoped&lt;
    ICustomerRepository,
    CustomerRepository
&gt;();</code></pre></div></li><li><p>DIを使用するために必ずインターフェースが必要というわけではない</p></li><li><p>すべてのクラスに対してインターフェースを作成すれば良いというわけでもない</p></li><li><p>テストの必要性や変更可能性などを考慮して設計すること</p></li></ul>`,
      },
      {
        Title: "19. エラーが発生した場合のデータの整合性を考慮する",
        Html: `<ul><li><p>複数のDB更新処理を行う場合などは、途中でエラーが発生した際のデータの状態を考慮する必要がある</p></li><li><p>例えば、以下のような処理を行うとする</p>
<ul><li><ol><li><p>注文情報を登録する</p></li></ol></li><li><ol><li><p>注文明細を登録する</p></li></ol></li><li><ol><li><p>商品の在庫数を減らす</p></li></ol></li></ul></li><li><p>1と2の処理が完了した後、3の処理でエラーが発生した場合、注文情報だけが登録されてしまう可能性がある</p></li><li><p>このような問題を防ぐためにトランザクションを使用する</p></li><li><p>トランザクションとは</p>
<ul><li><p>複数の処理を1つの処理単位として扱う仕組み</p></li><li><p>すべての処理が正常に完了した場合にコミットを行う</p></li><li><p>途中でエラーが発生した場合にはロールバックを行い、更新内容を取り消す</p></li></ul></li><li><p>C#における処理の例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>using var transaction = connection.BeginTransaction();

try
{
    InsertOrder(connection, transaction);
    InsertOrderDetails(connection, transaction);
    UpdateStock(connection, transaction);

    transaction.Commit();
}
catch
{
    transaction.Rollback();

    throw;
}</code></pre></div></li><li><p>トランザクションを使用することで、関連するDB更新処理の整合性を維持しやすくなる</p></li><li><p>ただし、各メソッド内で実行するSQLも同じトランザクションに関連付けておく必要がある</p></li><li><p>実際の実装ではロールバック自体が失敗する場合なども考慮すること</p></li><li><p>ファイル出力やメール送信、外部APIへの通信などは、DBのトランザクションで自動的に取り消せるわけではないので注意</p></li></ul>`,
      },
      {
        Title: "20. テストを行いやすいコードを書く",
        Html: `<ul><li><p>プログラムを修正した際に、既存の機能が正常に動作するか確認する必要がある</p></li><li><p>テストが行いやすい構造にしておくことで、不具合の発見や仕様変更への対応が行いやすくなる</p></li><li><p>主なテストの種類</p>
<ul><li><p>単体テスト（Unit Test）</p>
<ul><li><p>メソッドやクラスなどの小さな単位で処理を確認する</p></li></ul></li><li><p>結合テスト（Integration Test）</p>
<ul><li><p>複数の処理やシステムを組み合わせた状態で動作を確認する</p></li></ul></li><li><p>E2Eテスト（End to End Test）</p>
<ul><li><p>ユーザーの操作などを想定し、システム全体の動作を確認する</p></li></ul></li></ul></li><li><p>テストが行いやすいコードの特徴</p>
<ul><li><p>メソッドの責任範囲が明確になっている</p></li><li><p>入力値と戻り値が明確になっている</p></li><li><p>業務的な計算処理とDB操作などが適切に分離されている</p></li><li><p>外部サービスなどへの依存関係を管理しやすい</p></li></ul></li><li><p>例えば、税額の計算処理などを独立したメソッドとして実装する</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>public decimal CalculateTax(
    decimal basePrice,
    decimal taxRate)
{
    return basePrice * taxRate;
}</code></pre></div>
<ul><li><p>このメソッドであればDBやWebサーバーなどを使用することなく、計算処理だけをテストできる</p></li></ul></li><li><p>xUnitを使用したテストコードの例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>[Theory]
[InlineData(10000, 10, 1000)]
[InlineData(10000, 8, 800)]
[InlineData(0, 10, 0)]
public void CalculateTax_ReturnsExpectedTax(
    int basePrice,
    int taxRatePercent,
    int expected)
{
    var service = new PriceService();

    decimal actual = service.CalculateTax(
        basePrice,
        taxRatePercent / 100m
    );

    Assert.Equal((decimal)expected, actual);
}</code></pre></div>
<ul><li><p>複数の入力値に対して期待どおりの計算結果が返されることを確認できる</p></li><li><p>計算仕様を修正した場合にも、既存の仕様に影響が発生していないかを確認しやすくなる</p></li></ul></li><li><p>正常系だけでなく異常系や境界値についてもテストを行うこと</p>
<ul><li><p>0</p></li><li><p>負数</p></li><li><p>最小値</p></li><li><p>最大値</p></li><li><p>null</p></li><li><p>空文字</p></li><li><p>小数点以下の値</p></li><li><p>日付の境界</p></li><li><p>ただし、何をテストするべきかは対象となる処理の仕様によって異なる</p></li></ul></li></ul>`,
      },
      {
        Title: "21. リファクタリングを行う",
        Html: `<ul><li><p>リファクタリングとは</p>
<ul><li><p>プログラムの外部から見た動作を変更することなく、内部の構造を改善すること</p></li><li><p>主に保守性や可読性などを向上させるために行う</p></li></ul></li><li><p>例えば以下のような作業が該当する</p>
<ul><li><p>分かりづらい変数名やメソッド名の変更</p></li><li><p>肥大化したメソッドの分割</p></li><li><p>重複した処理の共通化</p></li><li><p>不要なコードの削除</p></li><li><p>複雑な条件分岐の整理</p></li><li><p>クラスの責任範囲の見直し</p></li></ul></li><li><p>リファクタリングを行う際の注意点</p>
<ul><li><p>リファクタリングの前後でプログラムの動作が変わっていないことを確認する</p></li><li><p>事前にテストコードなどが存在していることが望ましい</p></li><li><p>大規模なリファクタリングは小さな単位に分けて行う</p></li><li><p>不具合修正や機能追加と無関係なリファクタリングを同じコミットに含めることは、なるべく避ける</p>
<ul><li><p>何のための修正なのかが分かりづらくなる</p></li><li><p>コードレビューを行う際の負担も増えてしまう</p></li></ul></li></ul></li></ul>`,
      },
      {
        Title: "22. 過剰な設計を行わない",
        Html: `<ul><li><p>保守性の高いコードを書こうとするあまり、必要以上に処理を分割したり、複雑な設計を採用したりしてしまう場合がある</p></li><li><p>例えば以下のような状態</p>
<ul><li><p>数行の処理しか存在しないクラスが大量に作成されている</p></li><li><p>単純な処理にも何層ものインターフェースが存在している</p></li><li><p>将来的に使用するかもしれないという理由だけで機能を実装している</p></li><li><p>何でも共通化しようとして、大量の引数や条件分岐を持つ共通メソッドが作成されている</p></li></ul></li><li><p>KISS原則とは</p>
<ul><li><p>Keep It Simpleの考え方</p></li><li><p>必要以上に複雑な実装を避け、シンプルな構造を維持するという考え方</p></li><li><p>複雑な実装よりも、単純で分かりやすい実装の方が保守しやすい場合が多い</p></li></ul></li><li><p>YAGNI原則とは</p>
<ul><li><p>You Aren&#39;t Gonna Need Itの略称</p></li><li><p>現時点で必要ではない機能については、必要になってから実装するという考え方</p></li><li><p>将来的に使用するかもしれない機能をむやみに実装すると、開発工数や保守コストが増えてしまう</p></li><li><p>ただし、将来の要件が明確になっている場合などは、それを考慮した設計を行うことも必要</p></li></ul></li><li><p>設計パターンについても同様</p>
<ul><li><p>設計パターンを採用すること自体が目的ではない</p></li><li><p>解決したい問題が存在し、その問題を解決するために設計パターンを採用する</p></li><li><p>必要のない設計パターンを無理に採用すると、逆に可読性や保守性が低下する場合がある</p></li></ul></li></ul>`,
      },
      {
        Title: "23. コードフォーマッター・静的解析ツールを使用する",
        Html: `<ul><li><p>コードフォーマッターとは</p>
<ul><li><p>ソースコードのインデントや改行、空白などを自動的に整形するためのツール</p></li><li><p>開発者ごとの記述形式の違いを減らすことができる</p></li></ul></li><li><p>静的解析とは</p>
<ul><li><p>プログラムを実行することなく、ソースコードなどを解析すること</p></li><li><p>潜在的な不具合やコーディング規約違反などを検出することができる</p></li></ul></li><li><p>代表的なツール</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ツール</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>dotnet format</td><td>.NETのコード整形など</td></tr><tr><td>Roslyn Analyzers</td><td>C#などの静的解析</td></tr><tr><td>SonarQube</td><td>コード品質やセキュリティなどの分析</td></tr><tr><td>ESLint</td><td>JavaScript・TypeScriptなどの静的解析</td></tr><tr><td>Prettier</td><td>JavaScript・TypeScriptなどのコード整形</td></tr><tr><td>PHPStan</td><td>PHPの静的解析</td></tr><tr><td>Laravel Pint</td><td>PHPのコード整形</td></tr></tbody></table></div></li><li><p>.editorconfigとは</p>
<ul><li><p>インデントや改行、文字コード、命名規則などの設定を記述するためのファイル</p></li><li><p>対応するエディターや開発ツール間で設定を共有することができる</p></li></ul></li><li><p>.editorconfigの記述例</p>
<div class="code-block"><div class="code-language">ini</div><pre><code>root = true

[*]
charset = utf-8
indent_style = space
indent_size = 4
insert_final_newline = true
trim_trailing_whitespace = true</code></pre></div></li><li><p>プロジェクト内で設定ファイルを共有しておくことで、開発者ごとの記述形式の違いを減らすことができる</p></li></ul>`,
      },
      {
        Title: "24. Gitのコミット単位も意識する",
        Html: `<ul><li><p>コードそのものの可読性とは少し異なるが、変更履歴の可読性も保守性に関わる重要な要素</p></li><li><p>1つのコミットには、なるべく関連性の高い変更内容をまとめる</p></li><li><p>悪い例</p>
<ul><li><p>顧客一覧画面の修正</p></li><li><p>ログイン処理の修正</p></li><li><p>DB接続処理の修正</p></li><li><p>無関係なコードの整形</p></li><li><p>上記をすべて1つのコミットに含める</p></li></ul></li><li><p>このようなコミットでは、変更内容の確認や特定の修正だけを取り消すことなどが難しくなる</p></li><li><p>コミットメッセージについても、何を変更したのかが分かるように記述する</p></li><li><p>悪い例</p>
<div class="code-block"><div class="code-language">text</div><pre><code>修正
対応
更新
test</code></pre></div></li><li><p>改善例</p>
<div class="code-block"><div class="code-language">text</div><pre><code>顧客一覧画面の検索条件に契約終了日を追加

工事価格算出時の千円未満切捨処理を修正

所属マスタ取込時の開始年月日チェックを追加</code></pre></div></li><li><p>プロジェクトによってはConventional Commitsなどのコミットメッセージの規約を採用している場合もある</p>
<div class="code-block"><div class="code-language">text</div><pre><code>feat: 顧客検索機能を追加
fix: 工事価格の算出処理を修正
refactor: 所属情報のチェック処理を共通化
docs: 環境構築手順を更新
test: 税額算出処理の単体テストを追加</code></pre></div></li><li><p>コミットの粒度やメッセージの記述方法については、プロジェクト内で統一しておくと良い</p></li></ul>`,
      },
      {
        Title: "25. コードを書く際に意識しておきたい考え方",
        Html: `<ul><li><p>自分だけが理解できるコードを書かない</p>
<ul><li><p>他の開発者が読んでも処理内容を理解できるようにする</p></li></ul></li><li><p>動作することと、品質が高いことは別</p>
<ul><li><p>正常に動作していても、修正が困難な構造になっている場合がある</p></li><li><p>反対に、きれいに見えるコードであっても仕様を満たしていなければ意味がない</p></li></ul></li><li><p>修正時の影響範囲を意識する</p>
<ul><li><p>どの処理を修正すれば良いのかが明確な構造にする</p></li><li><p>1箇所の修正が無関係な機能に影響を与えないようにする</p></li></ul></li><li><p>既存のコードや設計方針を尊重する</p>
<ul><li><p>自分が好む書き方が必ず正しいというわけではない</p></li><li><p>プロジェクト全体の統一性を考慮する</p></li><li><p>既存の構造に問題がある場合は、チーム内で改善方針を共有する</p></li></ul></li><li><p>コードを記述する時間だけでなく、読む時間も意識する</p>
<ul><li><p>コードを書く際には数分で済む処理でも、他の開発者が理解するために長時間かかる場合がある</p></li><li><p>開発者全体の工数を意識してコードを書くこと</p></li></ul></li><li><p>処理を簡潔に書くことと、コードを読みやすく書くことは別</p>
<ul><li><p>短いコードが必ず読みやすいというわけではない</p></li><li><p>複雑な処理を無理に1行で記述する必要はない</p></li><li><p>必要に応じて変数やメソッドを使用し、処理の意味を明確にする</p></li></ul></li><li><p>過度に完璧を求めない</p>
<ul><li><p>システム開発には納期や予算などの制約が存在する</p></li><li><p>すべてのコードを理想的な構造にすることは難しい</p></li><li><p>現時点で必要となる品質や、将来的な修正コストなどを考慮して判断する</p></li></ul></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul><li><p>プログラムは動作すれば良いというわけではない</p></li><li><p>他の開発者がコードを理解し、修正できることも重要</p></li><li><p>変数名やメソッド名、コメントなどを適切に記述する</p></li><li><p>処理の責任範囲を明確にし、修正時の影響範囲を抑える</p></li><li><p>同じ仕様の処理を必要以上に重複させない</p></li><li><p>エラーが発生した場合のことも考慮して実装を行う</p></li><li><p>必要以上に複雑な設計を行わない</p></li><li><p>プロジェクト全体のコーディング規約や設計方針を尊重する</p></li><li><p>将来的にコードを修正する人間のことを考えて実装する</p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-24",
    Title: "VPNとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>VPNとは</p>
<ul><li><p>Virtual Private Networkの略称</p></li><li><p>日本語では仮想専用通信網と呼ばれる</p></li><li><p>インターネットなどのネットワーク上に、仮想的な専用ネットワークを構築するための仕組み</p></li><li><p>インターネットを経由しながらも、専用のネットワークで通信しているかのような環境を構築できる</p></li><li><p>インターネットVPNでは、通信内容の暗号化や接続元の認証などを行うことで、安全に通信できるようにしている</p></li><li><p>企業の社内ネットワークへのリモートアクセスなどでよく使用される</p></li></ul></li><li><p>なぜVPNが必要なのか</p>
<ul><li><p>例えば、会社の社内システムが社内ネットワークからしかアクセスできないように構築されているとする</p></li><li><p>この場合、自宅などからインターネットを経由して直接アクセスすることはできない</p></li><li><p>そこでVPNを使用することで、自宅にいながら社内ネットワークに接続できるようになる</p></li><li><p>要は、離れた場所にいながら、社内ネットワークに接続しているかのような環境を構築することができる</p></li></ul></li><li><p>VPNの仕組み</p>
<ul><li><ol><li><p>クライアントがVPNサーバーなどに接続する</p></li></ol></li><li><ol><li><p>ユーザーや端末の認証を行う</p></li></ol></li><li><ol><li><p>クライアントとVPNサーバー間に仮想的な通信経路を構築する</p></li></ol></li><li><ol><li><p>構築された通信経路を使用して通信を行う</p></li></ol></li><li><ol><li><p>VPNサーバーを経由して社内ネットワークなどにアクセスする</p></li></ol></li></ul></li><li><p>トンネリングとは</p>
<ul><li><p>ある通信プロトコルのデータを、別の通信プロトコルなどで包んで転送する仕組み</p></li><li><p>VPNでは、ネットワーク上に仮想的な通信経路を構築するために使用される</p></li><li><p>要は、インターネット上に専用のトンネルを作り、その中を通して通信を行うイメージ</p></li><li><p>ちなみに、トンネリング自体は必ずしも暗号化を意味するものではない</p></li><li><p>安全に通信を行うためには、暗号化や認証などの仕組みも必要となる</p></li></ul></li><li><p>VPNの主な種類</p>
<ul><li><p>リモートアクセスVPN</p>
<ul><li><p>個人のPCなどから企業のネットワークに接続するためのVPN</p></li><li><p>テレワークや外出先からの社内システムへのアクセスなどで使用される</p></li></ul></li><li><p>拠点間VPN</p>
<ul><li><p>離れた場所に存在するネットワーク同士を接続するためのVPN</p></li><li><p>例えば、本社と支社のネットワークを接続する場合などに使用される</p></li><li><p>オンプレミス環境とAWSなどのクラウド環境を接続する際にも使用される</p></li></ul></li></ul></li><li><p>VPNで使用される代表的な技術</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">技術</th><th scope="col">概要</th></tr></thead><tbody><tr><td>IPsec</td><td>IP通信の認証・暗号化などを行う技術</td></tr><tr><td>SSL/TLS VPN</td><td>TLSなどを使用して安全な通信経路を構築する方式</td></tr><tr><td>OpenVPN</td><td>TLSなどを利用するVPNソフトウェア</td></tr><tr><td>WireGuard</td><td>比較的シンプルな構造を持つVPNプロトコル・ソフトウェア</td></tr><tr><td>L2TP/IPsec</td><td>L2TPによるトンネリングとIPsecを組み合わせた方式</td></tr></tbody></table></div></li><li><p>VPNのメリット</p>
<ul><li><p>離れた場所から社内ネットワークなどにアクセスすることができる</p></li><li><p>通信内容を暗号化することで、通信経路上でデータを盗み見られるリスクを軽減できる</p></li><li><p>複数の拠点間でネットワークを共有することができる</p></li><li><p>専用線を用意する場合と比較して、費用を抑えられる場合がある</p></li></ul></li><li><p>VPNのデメリット</p>
<ul><li><p>暗号化・復号処理などによって通信速度が低下する場合がある</p></li><li><p>VPNサーバーに障害が発生すると、接続できなくなる可能性がある</p></li><li><p>VPNサーバーなどの設定や保守を行う必要がある</p></li><li><p>VPN機器の脆弱性や認証情報の漏洩などによって、不正アクセスを受ける可能性がある</p></li><li><p>VPNを使用すればすべての通信が安全になるというわけではない</p></li></ul></li><li><p>フルトンネルとスプリットトンネルの違い</p>
<ul><li><p>フルトンネル</p>
<ul><li><p>原則としてクライアントのすべての通信をVPN経由で行う方式</p></li><li><p>インターネットへのアクセスについてもVPNサーバーを経由する</p></li><li><p>企業側で通信を管理しやすいが、VPNサーバーなどに負荷が集中しやすい</p></li></ul></li><li><p>スプリットトンネル</p>
<ul><li><p>特定のネットワークへの通信のみをVPN経由で行う方式</p></li><li><p>例えば、社内システムへのアクセスのみVPNを経由し、それ以外のインターネット通信は通常どおり行う</p></li><li><p>VPNサーバーへの負荷を抑えられるが、セキュリティ面も考慮して設定する必要がある</p></li></ul></li></ul></li><li><p>VPNとプロキシの違い</p>
<ul><li><p>VPN</p>
<ul><li><p>仮想的なネットワークや通信経路を構築する</p></li><li><p>設定に応じて様々なアプリケーションの通信を通すことができる</p></li></ul></li><li><p>プロキシ</p>
<ul><li><p>クライアントなどの代わりに通信を行う中継サーバー</p></li><li><p>主に対応する通信プロトコルやアプリケーションの通信を中継する</p></li></ul></li><li><p>どちらも通信を中継することがあるが、目的や仕組みが異なる</p></li></ul></li><li><p>VPNを利用する際の注意点</p>
<ul><li><p>VPNサーバーやVPN機器のセキュリティパッチを適切に適用する</p></li><li><p>多要素認証（MFA）などを利用する</p></li><li><p>必要最低限のネットワークへのアクセスのみを許可する</p></li><li><p>VPNに接続している端末自体がウイルスに感染している場合などは、VPNだけでは防ぐことができない</p></li><li><p>VPNへの接続を許可されたからといって、すべての社内システムへのアクセスを許可する必要はない</p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-25",
    Title: "SSHとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>SSHとは</p>
<ul><li><p>Secure Shellの略称</p></li><li><p>ネットワークを経由して、別のコンピューターを安全に操作するための通信プロトコル</p></li><li><p>通信内容を暗号化することで、第三者に通信内容を盗み見られるリスクを軽減する</p></li><li><p>主にLinuxサーバーへのリモート接続などで使用される</p></li><li><p>要は、自分のPCから離れた場所にあるサーバーにログインして、コマンド操作などを行うための仕組み</p></li></ul></li><li><p>なぜSSHが必要なのか</p>
<ul><li><p>例えば、AWS上にLinuxサーバーを構築したとする</p></li><li><p>AWS上のサーバーは自分の目の前に存在しているわけではないため、直接キーボードなどを接続して操作することはできない</p></li><li><p>そこでSSHを使用して、自分のPCからサーバーに接続する</p></li><li><p>SSHで接続することで、以下のような操作を行うことができる</p>
<ul><li><p>ファイルやディレクトリの操作</p></li><li><p>パッケージのインストール</p></li><li><p>アプリケーションのデプロイ</p></li><li><p>ログファイルの確認</p></li><li><p>Webサーバーなどの設定変更</p></li><li><p>サービスの起動・停止</p></li></ul></li></ul></li><li><p>SSHクライアントとSSHサーバー</p>
<ul><li><p>SSHクライアント</p>
<ul><li><p>SSH接続を行う側のソフトウェア</p></li><li><p>自分のPCなどで使用する</p></li></ul></li><li><p>SSHサーバー</p>
<ul><li><p>SSH接続を受け付ける側のソフトウェア</p></li><li><p>接続先のLinuxサーバーなどで動作している</p></li></ul></li><li><p>OpenSSHというソフトウェアが広く使用されている</p></li><li><p>OpenSSHでは、クライアント側のコマンドをssh、サーバー側のプログラムをsshdと呼ぶ</p></li></ul></li><li><p>SSHの基本的な接続方法</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>ssh ユーザー名@接続先ホスト</code></pre></div>
<ul><li><p>例えば、192.168.1.100というIPアドレスのサーバーにubuntuユーザーで接続する場合</p></li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code>ssh ubuntu@192.168.1.100</code></pre></div>
<ul><li><p>SSHではデフォルトでTCPの22番ポートを使用する</p></li><li><p>ポート番号が変更されている場合は、以下のように指定する</p></li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code>ssh -p 2222 ubuntu@192.168.1.100</code></pre></div></li><li><p>SSHの主な認証方式</p>
<ul><li><p>パスワード認証</p>
<ul><li><p>接続先のユーザー名とパスワードを使用して認証を行う方式</p></li><li><p>比較的簡単に利用できる</p></li><li><p>パスワードの漏洩や総当たり攻撃などのリスクがある</p></li></ul></li><li><p>公開鍵認証</p>
<ul><li><p>公開鍵と秘密鍵の組み合わせを使用して認証を行う方式</p></li><li><p>クライアント側で秘密鍵を保持する</p></li><li><p>接続先のサーバー側に公開鍵を登録する</p></li><li><p>クライアントが対応する秘密鍵を持っていることを確認することで認証を行う</p></li><li><p>秘密鍵そのものをサーバーへ送信しているわけではない</p></li><li><p>適切に管理することで、パスワード認証より安全な構成を実現しやすい</p></li></ul></li></ul></li><li><p>公開鍵と秘密鍵とは</p>
<ul><li><p>公開鍵</p>
<ul><li><p>他のサーバーなどに登録して使用する鍵</p></li><li><p>基本的に他人に知られても問題ない</p></li></ul></li><li><p>秘密鍵</p>
<ul><li><p>自分だけが保持する鍵</p></li><li><p>他人に渡したり、Gitなどに登録したりしてはいけない</p></li></ul></li><li><p>公開鍵認証では、この2つの鍵の組み合わせを使用する</p></li></ul></li><li><p>公開鍵認証を使用するための基本的な手順</p>
<ul><li><ol><li><p>クライアント側で鍵を生成する</p></li></ol></li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code>ssh-keygen -t ed25519</code></pre></div>
<ul><li><ol><li><p>公開鍵を接続先のサーバーに登録する</p></li></ol></li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code>ssh-copy-id ubuntu@192.168.1.100</code></pre></div>
<ul><li><p>ssh-copy-idが利用できない環境では、別の安全な方法で公開鍵を登録する</p></li><li><ol><li><p>秘密鍵を使用してSSH接続を行う</p></li></ol></li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code>ssh -i ~/.ssh/id_ed25519 ubuntu@192.168.1.100</code></pre></div>
<ul><li><p>秘密鍵には必要に応じてパスフレーズを設定する</p></li></ul></li><li><p>SSHに関連する主なファイル</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ファイル</th><th scope="col">役割</th></tr></thead><tbody><tr><td>~/.ssh/id_ed25519</td><td>秘密鍵</td></tr><tr><td>~/.ssh/id_ed25519.pub</td><td>公開鍵</td></tr><tr><td>~/.ssh/authorized_keys</td><td>サーバー側で接続を許可する公開鍵の一覧</td></tr><tr><td>~/.ssh/known_hosts</td><td>接続先サーバーのホスト鍵などを記録する</td></tr><tr><td>~/.ssh/config</td><td>クライアント側のSSH接続設定</td></tr><tr><td>/etc/ssh/sshd_config</td><td>SSHサーバー側の設定</td></tr></tbody></table></div>
<ul><li><p>ファイル名や保存場所は環境や設定によって異なる場合がある</p></li></ul></li><li><p>known_hostsとは</p>
<ul><li><p>過去に接続したSSHサーバーのホスト鍵などを記録するファイル</p></li><li><p>SSHでは、クライアント側だけでなく接続先のサーバーが正しいかどうかについても確認する</p></li><li><p>サーバーのホスト鍵が以前と異なる場合、警告が表示されることがある</p></li><li><p>サーバーの再構築などでも鍵が変わる場合があるが、第三者が通信を中継する攻撃の可能性もある</p></li><li><p>警告が表示された場合は、接続先の管理者などに確認してから対応すること</p></li></ul></li><li><p>SSH接続先を設定ファイルで管理する</p>
<ul><li><p>毎回ユーザー名やIPアドレス、秘密鍵のパスを指定するのは面倒</p></li><li><p>~/.ssh/configに接続情報を記載しておくことで、簡単に接続することができる</p></li></ul>
<div class="code-block"><div class="code-language">sshconfig</div><pre><code>Host development
    HostName 192.168.1.100
    User ubuntu
    Port 22
    IdentityFile ~/.ssh/id_ed25519</code></pre></div>
<ul><li><p>上記の設定を行えば、以下のコマンドで接続できる</p></li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code>ssh development</code></pre></div></li><li><p>SSHを使用したファイル転送</p>
<ul><li><p>SCP</p>
<ul><li><p>SSHを利用してファイルを転送するコマンド</p></li></ul></li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code>scp sample.txt ubuntu@192.168.1.100:/home/ubuntu/</code></pre></div>
<ul><li><p>SFTP</p>
<ul><li><p>SSHを利用してファイルの転送や操作を行うためのプロトコル</p></li></ul></li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code>sftp ubuntu@192.168.1.100</code></pre></div>
<ul><li><p>FTPとは異なるプロトコルなので注意</p></li><li><p>現在のOpenSSHでは、scpコマンドが内部的にSFTPを使用する構成が標準となっている</p></li></ul></li><li><p>SSHポートフォワーディングとは</p>
<ul><li><p>SSH接続を利用して、別の通信を転送するための仕組み</p></li><li><p>SSHトンネルとも呼ばれる</p></li><li><p>外部に直接公開されていないDBサーバーなどに、安全な通信経路を使用して接続する場合などに利用される</p></li><li><p>利用する際は、接続先ネットワークのセキュリティ方針やアクセス権限を守ること</p></li></ul></li><li><p>SSHとVPNの違い</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">SSH</th><th scope="col">VPN</th></tr></thead><tbody><tr><td>主な目的</td><td>リモート操作や通信の転送</td><td>ネットワークへの接続</td></tr><tr><td>主な接続対象</td><td>特定のサーバー</td><td>社内ネットワークなど</td></tr><tr><td>通信の対象</td><td>SSH接続や転送対象の通信</td><td>設定されたネットワーク通信</td></tr><tr><td>通信の暗号化</td><td>あり</td><td>方式による</td></tr><tr><td>代表的な用途</td><td>Linuxサーバーの操作</td><td>テレワーク・拠点間接続</td></tr></tbody></table></div>
<ul><li><p>VPNで社内ネットワークに接続した後、SSHで社内のLinuxサーバーに接続するという使い方もある</p></li></ul></li><li><p>SSHを使用する際の注意点</p>
<ul><li><p>rootユーザーによる直接ログインは、必要性を考慮して制限する</p></li><li><p>可能であれば公開鍵認証を利用する</p></li><li><p>秘密鍵を第三者に渡さない</p></li><li><p>不要なSSH接続を許可しない</p></li><li><p>ファイアウォールなどを使用して接続元を制限する</p></li><li><p>SSHサーバーを適切に更新する</p></li><li><p>SSHのポート番号を変更しただけで十分なセキュリティ対策になるわけではない</p></li></ul></li></ul>`,
    Sections: [],
  },
  {
    Id: "note-26",
    Title: "SSL証明書とは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>SSL証明書とは</p>
<ul><li><p>Webサーバーなどの公開鍵と、そのサーバーのドメイン名などを関連付けるための電子証明書</p></li><li><p>HTTPS通信を行う際に使用される</p></li><li><p>接続先のWebサーバーが、アクセスしようとしているドメインに対応する正当なサーバーであることなどを確認するために利用される</p></li><li><p>通信の暗号化に使用されるTLSの仕組みにおいて、重要な役割を持つ</p></li><li><p>現在ではTLSが使用されているため、厳密にはTLS証明書と呼ぶ方が適切だが、SSL証明書という呼び方が広く残っている</p></li></ul></li><li><p>SSL・TLSとは</p>
<ul><li><p>SSL</p>
<ul><li><p>Secure Sockets Layerの略称</p></li><li><p>ネットワーク上で安全な通信を行うために開発された古いプロトコル</p></li></ul></li><li><p>TLS</p>
<ul><li><p>Transport Layer Securityの略称</p></li><li><p>SSLの後継となるプロトコル</p></li><li><p>現在のHTTPS通信ではTLSが使用されている</p></li></ul></li><li><p>SSLという名称は現在でも使用されることがあるが、古いSSLプロトコルを使用することは推奨されていない</p></li></ul></li><li><p>HTTPとHTTPSの違い</p>
<ul><li><p>HTTP</p>
<ul><li><p>WebブラウザとWebサーバーなどが通信を行うためのプロトコル</p></li><li><p>通信内容は基本的に暗号化されていない</p></li><li><p>デフォルトのポート番号は80</p></li></ul></li><li><p>HTTPS</p>
<ul><li><p>HTTP通信をTLSによって保護したもの</p></li><li><p>通信内容の暗号化や改ざん検知、接続先サーバーの認証などを行う</p></li><li><p>デフォルトのポート番号は443</p></li></ul></li></ul></li><li><p>なぜ通信を暗号化する必要があるのか</p>
<ul><li><p>例えば、HTTP通信でログインIDやパスワードを送信したとする</p></li><li><p>通信経路上で第三者にデータを盗み見られた場合、ログイン情報などが漏洩する可能性がある</p></li><li><p>HTTPSを使用することで、通信内容を暗号化し、第三者が内容を読み取ることを困難にすることができる</p></li><li><p>また、通信内容が途中で改ざんされていないかを確認する仕組みも備わっている</p></li></ul></li><li><p>暗号化するだけでは駄目なのか</p>
<ul><li><p>例えば、接続先のサーバーが本物ではなく、第三者が用意した偽のサーバーだったとする</p></li><li><p>偽のサーバーとの通信が暗号化されていたとしても、安全とは言えない</p></li><li><p>そこで、SSL/TLS証明書を使用して接続先のサーバーを確認する</p></li><li><p>要は、通信を暗号化することと、正しい相手と通信していることの確認は別の話</p></li></ul></li><li><p>HTTPS通信によって実現される主な機能</p>
<ul><li><p>機密性</p>
<ul><li><p>第三者に通信内容を盗み見られることを防ぐ</p></li></ul></li><li><p>完全性</p>
<ul><li><p>通信内容が途中で改ざんされていないことを確認する</p></li></ul></li><li><p>認証</p>
<ul><li><p>接続先のサーバーが正しいドメインに対応していることなどを確認する</p></li></ul></li></ul></li><li><p>SSL/TLS証明書に含まれる主な情報</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">項目</th><th scope="col">意味</th></tr></thead><tbody><tr><td>Subject</td><td>証明書の主体に関する情報</td></tr><tr><td>Subject Alternative Name（SAN）</td><td>証明書の対象となるドメイン名など</td></tr><tr><td>Issuer</td><td>証明書を発行した認証局など</td></tr><tr><td>Public Key</td><td>サーバーの公開鍵</td></tr><tr><td>Validity</td><td>証明書の有効期間</td></tr><tr><td>Serial Number</td><td>証明書の識別番号</td></tr><tr><td>Signature</td><td>発行者による電子署名</td></tr></tbody></table></div>
<ul><li><p>証明書には公開鍵が含まれているが、サーバーの秘密鍵は含まれていない</p></li><li><p>秘密鍵はWebサーバー側などで厳重に管理する必要がある</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "CA（認証局）とは",
        Html: `<ul><li><p>CAとは</p>
<ul><li><p>Certificate Authorityの略称</p></li><li><p>日本語では認証局と呼ばれる</p></li><li><p>電子証明書の発行や管理などを行う、信頼された第三者機関のこと</p></li></ul></li><li><p>なぜCAが必要なのか</p>
<ul><li><p>自分自身で「このWebサイトは本物です」と記載した証明書を発行したとしても、第三者から見れば信用できるとは限らない</p></li><li><p>そこで、認証局が一定の確認を行ったうえで電子証明書を発行する</p></li><li><p>ブラウザは認証局の電子署名などを検証することで、その証明書が信頼できるかどうかを判断する</p></li><li><p>要は、証明書の信頼性を第三者が保証するための仕組み</p></li></ul></li><li><p>代表的な認証局</p>
<ul><li><p>Let&#39;s Encrypt</p></li><li><p>DigiCert</p></li><li><p>GlobalSign</p></li><li><p>Sectigo</p></li></ul></li><li><p>ルート認証局とは</p>
<ul><li><p>証明書の信頼関係の最上位に位置する認証局</p></li><li><p>信頼の起点となるルート証明書が、OSやブラウザなどの信頼ストアに登録されている</p></li><li><p>ブラウザなどは、この信頼ストアをもとに証明書の信頼性を確認する</p></li></ul></li><li><p>中間認証局とは</p>
<ul><li><p>ルート認証局などから信頼を与えられ、証明書の発行を行う認証局</p></li><li><p>一般的なWebサイトの証明書は、中間認証局によって発行されることが多い</p></li><li><p>ルート認証局の秘密鍵を日常的な証明書発行に使用するリスクを抑えるためにも利用される</p></li></ul></li><li><p>証明書チェーンとは</p>
<ul><li><p>証明書間の署名による信頼関係をたどるための仕組み</p></li><li><p>一般的には以下のような関係になっている</p>
<ul><li><p>ルート証明書</p></li><li><p>中間証明書</p></li><li><p>Webサーバーの証明書</p></li></ul></li><li><p>ブラウザはWebサーバーの証明書から、信頼しているルート証明書までの関係を検証する</p></li><li><p>証明書チェーンが正しく構成されていない場合、ブラウザで警告が表示されることがある</p></li></ul></li><li><p>SSL/TLS証明書の種類</p>
<ul><li><p>DV証明書（Domain Validation）</p>
<ul><li><p>対象となるドメインを管理していることなどを確認して発行される証明書</p></li><li><p>比較的簡単に取得できる</p></li><li><p>Let&#39;s Encryptなどで無料で取得できる</p></li></ul></li><li><p>OV証明書（Organization Validation）</p>
<ul><li><p>ドメインの管理権限に加え、組織の実在性などを確認して発行される証明書</p></li></ul></li><li><p>EV証明書（Extended Validation）</p>
<ul><li><p>組織の実在性や申請者の権限などについて、より厳格な確認を行って発行される証明書</p></li></ul></li><li><p>DV、OV、EVの違いは主に発行時に確認する情報や審査の内容</p></li><li><p>EV証明書だからといって、必ずDV証明書よりも強力な暗号化が行われるわけではない</p></li></ul></li><li><p>ワイルドカード証明書とは</p>
<ul><li><p>特定の階層に存在する複数のサブドメインに対応する証明書</p></li><li><p>例えば、*.example.comという証明書の場合</p>
<ul><li><p>www.example.com</p></li><li><p>api.example.com</p></li><li><p>admin.example.com</p></li></ul></li><li><p>上記のようなサブドメインに対応する</p></li><li><p>ただし、example.com自体やapi.dev.example.comなどには、その指定だけでは対応しない</p></li></ul></li><li><p>自己署名証明書とは</p>
<ul><li><p>第三者の認証局ではなく、自身の秘密鍵を使用して署名した証明書</p></li><li><p>オレオレ証明書と呼ばれることもある</p></li><li><p>開発環境や検証環境などで使用される場合がある</p></li><li><p>通常、ブラウザから自動的に信頼されるわけではないため、警告が表示される</p></li><li><p>自己署名証明書でもTLSによる暗号化は可能</p></li><li><p>ただし、接続先を正しく認証できるようにするには、証明書を安全に信頼させるなどの仕組みが必要になる</p></li><li><p>ブラウザの警告を無視して運用することは望ましくない</p></li></ul></li><li><p>HTTPS通信が行われるまでの流れ</p>
<ul><li><p>一般的な証明書を使用したTLS通信の簡略化した流れ</p></li><li><ol><li><p>クライアントがサーバーにTLS通信の開始を要求する</p></li></ol></li><li><ol><li><p>サーバーが電子証明書などをクライアントに送信する</p></li></ol></li><li><ol><li><p>クライアントが証明書の署名、有効期限、ドメイン名などを確認する</p></li></ol></li><li><ol><li><p>サーバーが対応する秘密鍵を保持していることなどを確認する</p></li></ol></li><li><ol><li><p>鍵交換などを行い、通信に使用する共通の鍵を生成する</p></li></ol></li><li><ol><li><p>生成した鍵を使用して暗号化された通信を行う</p></li></ol></li><li><p>このような通信開始時の処理をTLSハンドシェイクと呼ぶ</p></li><li><p>実際の処理の流れはTLSのバージョンや暗号方式によって異なる</p></li></ul></li><li><p>公開鍵暗号方式と共通鍵暗号方式</p>
<ul><li><p>公開鍵暗号方式</p>
<ul><li><p>公開鍵と秘密鍵という異なる鍵を使用する方式</p></li><li><p>TLSでは鍵交換や電子署名などに関連して使用される</p></li></ul></li><li><p>共通鍵暗号方式</p>
<ul><li><p>暗号化と復号に共通の秘密鍵を使用する方式</p></li><li><p>比較的高速に処理できるため、実際の通信内容の暗号化などに使用される</p></li></ul></li><li><p>TLSでは、これらの技術などを組み合わせて安全かつ効率的な通信を実現している</p></li></ul></li></ul>`,
      },
      {
        Title: "Let's Encryptとは",
        Html: `<ul><li><p>Let&#39;s Encryptとは</p>
<ul><li><p>SSL/TLS証明書を無料で発行している認証局</p></li><li><p>WebサイトをHTTPS化する際に利用できる</p></li><li><p>無料のDV証明書を取得することができる</p></li><li><p>無料だからといって、必ず有料の証明書よりも暗号化の強度が低いというわけではない</p></li><li><p>証明書には有効期限が存在するため、自動更新を行う構成が望ましい</p></li></ul></li><li><p>Certbotとは</p>
<ul><li><p>Let&#39;s Encryptなどから証明書を取得・更新するために使用できるソフトウェア</p></li><li><p>NginxやApacheなどと組み合わせて使用される</p></li></ul></li><li><p>証明書を取得するコマンドの例</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>sudo certbot --nginx -d example.com</code></pre></div>
<ul><li><p>Certbotや必要なプラグインがインストールされていることを前提とする</p></li><li><p>ドメインのDNS設定やNginxの設定、認証方式などが適切に構成されている必要がある</p></li></ul></li><li><p>証明書の更新処理を確認するコマンド</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>sudo certbot renew --dry-run</code></pre></div></li><li><p>SSL/TLS証明書を管理する際の注意点</p>
<ul><li><p>証明書の有効期限が切れないように管理する</p></li><li><p>秘密鍵を第三者に渡さない</p></li><li><p>秘密鍵をGitなどに登録しない</p></li><li><p>対象のドメイン名が証明書に含まれていることを確認する</p></li><li><p>必要な中間証明書などを適切に設定する</p></li><li><p>証明書を更新した後は、Webサーバーなどに更新内容が反映されていることを確認する</p></li></ul></li><li><p>HTTPSだからといって安全なWebサイトとは限らない</p>
<ul><li><p>HTTPSは主に通信内容や接続先の認証を保護するための仕組み</p></li><li><p>Webサイト自体が悪意のあるサイトである可能性は残る</p></li><li><p>フィッシングサイトなどでもSSL/TLS証明書を取得することができる</p></li><li><p>また、HTTPSを使用していてもSQLインジェクションやXSSなどの脆弱性が存在する可能性はある</p></li><li><p>要は、HTTPS化とWebアプリケーション自体のセキュリティ対策は別の話</p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-27",
    Title: "プロジェクトの炎上について調べたこと",
    CategoryId: "development",
    IntroHtml: `<ul><li><p>そもそもプロジェクトの炎上とは</p>
<ul><li><p>システム開発などにおいて、スケジュールの大幅な遅延や品質の低下、予算の超過などが発生し、プロジェクトの進行が困難になっている状態のこと</p></li><li><p>デスマーチと呼ばれることもある</p>
<ul><li><p>厳密には、デスマーチは無理な条件下で開発を続けなければならない状態などを指す</p></li></ul></li><li><p>炎上は突然発生するというよりも、小さな問題が積み重なった結果として発生する場合が多い</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "なぜプロジェクトは炎上するのか？",
        Html: `<ul><li><ol><li><p>要件定義・仕様が曖昧</p></li></ol>
<ul><li><p>何を作るべきなのかが明確になっていない状態で開発を進めてしまう</p></li><li><p>開発者と顧客の間で認識の相違が発生する</p></li><li><p>実装後やテスト工程で仕様の誤りが発覚し、大規模な手戻りが発生する</p></li><li><p>後工程で仕様の誤りが発覚するほど、修正の影響範囲が大きくなりやすい</p></li></ul></li><li><ol><li><p>無理なスケジュール</p></li></ol>
<ul><li><p>必要な開発工数を十分に見積もらずに納期を設定してしまう</p></li><li><p>開発者の人数や技術力、既存業務などを考慮していない</p></li><li><p>実装工数だけを考慮し、以下のような作業の工数が不足している場合もある</p>
<ul><li><p>仕様確認</p></li><li><p>既存システムの解析</p></li><li><p>コードレビュー</p></li><li><p>テスト</p></li><li><p>不具合修正</p></li><li><p>ドキュメントの作成</p></li><li><p>環境構築</p></li><li><p>顧客との調整</p></li></ul></li></ul></li><li><ol><li><p>仕様変更の管理ができていない</p></li></ol>
<ul><li><p>開発途中で顧客から追加要望や仕様変更の依頼が発生する</p></li><li><p>追加の工数が必要となるにもかかわらず、納期や予算が変更されない</p></li><li><p>特にテスト工程などの後工程で仕様変更が発生すると、実装だけでなく以下のような作業も必要となる</p>
<ul><li><p>設計書の修正</p></li><li><p>既存処理の影響調査</p></li><li><p>テスト仕様書の修正</p></li><li><p>テストの再実施</p></li><li><p>操作マニュアルの修正</p></li></ul></li><li><p>一見すると小さな仕様変更でも、関連する作業を含めると大きな工数が必要になる場合がある</p></li></ul></li><li><ol><li><p>スコープクリープ</p></li></ol>
<ul><li><p>Scope Creepと記述する</p></li><li><p>プロジェクトの作業範囲が、適切な承認や納期・予算の調整を伴わずに少しずつ拡大していくこと</p></li><li><p>「ついでにこの機能も追加してほしい」といった依頼を繰り返し受け入れることで発生する</p></li><li><p>1件ごとの変更は小さくても、積み重なることで当初の計画では対応できなくなる</p></li></ul></li><li><ol><li><p>進捗状況を正確に把握できていない</p></li></ol>
<ul><li><p>実際には作業が遅延しているにもかかわらず、管理者が把握できていない</p></li><li><p>進捗率が開発者の感覚だけで報告されている</p></li><li><p>例えば「実装は90%完了しています」と報告されていても、テストや不具合修正がほとんど行われていない場合がある</p></li><li><p>問題が発覚した時点では、既に対応するための時間が残されていない</p></li></ul></li><li><ol><li><p>コミュニケーション不足</p></li></ol>
<ul><li><p>顧客、管理者、開発者の間で必要な情報が共有されていない</p></li><li><p>仕様変更が一部の開発者にしか伝わっていない</p></li><li><p>不明点が解消されないまま実装を進めてしまう</p></li><li><p>問題を報告しづらい雰囲気によって、問題の発覚が遅れる場合もある</p></li></ul></li><li><ol><li><p>属人化</p></li></ol>
<ul><li><p>特定の開発者しか仕様やプログラムの内容を把握していない状態のこと</p></li><li><p>その開発者が休職・退職した場合などに、開発や保守を継続できなくなる可能性がある</p></li><li><p>設計書や引継ぎ資料が存在しなかったり、コードの可読性が低かったりすることが原因となる場合もある</p></li></ul></li><li><ol><li><p>品質管理ができていない</p></li></ol>
<ul><li><p>スケジュールの遅延を理由として、テストやコードレビューを省略してしまう</p></li><li><p>不具合の多い状態で後工程に進んでしまう</p></li><li><p>結果として、不具合の修正や再テストによってさらにスケジュールが遅延する</p></li><li><p>遅延を解消するために品質を犠牲にした結果、余計に遅延してしまうという悪循環が発生する</p></li></ul></li><li><ol><li><p>技術的負債</p></li></ol>
<ul><li><p>本来であれば改善するべき設計や実装上の問題を残したまま開発を進めることで、将来的な修正コストが増加している状態のこと</p></li><li><p>例えば以下のようなもの</p>
<ul><li><p>可読性の低いコード</p></li><li><p>同じ処理が大量に重複している</p></li><li><p>設計書と実際のプログラムが一致していない</p></li><li><p>古いライブラリを使用し続けている</p></li><li><p>テストコードが存在しない</p></li></ul></li><li><p>短期的には開発工数を削減できたとしても、長期的には保守や機能追加に必要な工数が増加する場合がある</p></li></ul></li></ul>`,
      },
      {
        Title: "炎上し始めているプロジェクトの特徴",
        Html: `<ul><li><p>スケジュールの遅延が常態化している</p></li><li><p>残業や休日出勤が前提となっている</p></li><li><p>仕様が確定していない状態で実装を進めている</p></li><li><p>テスト工程に入っているにもかかわらず仕様変更が続いている</p></li><li><p>不具合を修正しても、新しい不具合が次々と発生する</p></li><li><p>問題を報告しても、具体的な対策が行われない</p></li><li><p>未解決の課題が増え続けている</p></li><li><p>一部の開発者に作業が集中している</p></li><li><p>納期を守るためにテストやレビューを省略している</p></li><li><p>進捗会議が報告だけで終わり、問題の解決につながっていない</p></li></ul>`,
      },
      {
        Title: "プロジェクトの炎上を防ぐためには？",
        Html: `<ul><li><ol><li><p>要件や仕様を明確にする</p></li></ol>
<ul><li><p>実装を開始する前に、不明点や認識の相違を可能な範囲で解消する</p></li><li><p>口頭だけで決定した内容についても、議事録や仕様書などに記録する</p></li><li><p>顧客と開発者の間で認識を共有する</p></li></ul></li><li><ol><li><p>仕様変更と不具合を区別する</p></li></ol>
<ul><li><p>不具合</p>
<ul><li><p>合意済みの仕様を満たしていないこと</p></li></ul></li><li><p>仕様変更</p>
<ul><li><p>合意済みの仕様自体を変更すること</p></li></ul></li><li><p>機能追加</p>
<ul><li><p>当初の作業範囲に含まれていなかった機能を追加すること</p></li></ul></li><li><p>仕様変更や機能追加については、影響範囲や追加工数を確認してから対応する</p></li><li><p>契約内容やプロジェクトの管理方針に応じて、納期や費用についても調整する</p></li></ul></li><li><ol><li><p>変更管理を適切に行う</p></li></ol>
<ul><li><p>変更依頼の内容を記録する</p></li><li><p>変更による影響範囲を調査する</p></li><li><p>追加で必要となる工数を算出する</p></li><li><p>納期や品質、費用への影響を確認する</p></li><li><p>関係者の承認を得てから対応する</p></li></ul></li><li><ol><li><p>進捗を具体的に管理する</p></li></ol>
<ul><li><p>WBSなどを使用して作業を細分化する</p></li><li><p>各作業の担当者や期限を明確にする</p></li><li><p>実際に完了した作業をもとに進捗を管理する</p></li><li><p>実装完了とテスト完了を区別する</p></li><li><p>作業が遅延している場合は、原因と残作業を確認する</p></li></ul></li><li><ol><li><p>問題を早い段階で報告する</p></li></ol>
<ul><li><p>問題を隠したり、解決できるか分からないまま抱え込んだりしない</p></li><li><p>早い段階で問題を共有することで、対応方法を検討する時間を確保できる</p></li><li><p>報告する際には以下のような内容を整理する</p>
<ul><li><p>何が問題なのか</p></li><li><p>どのような影響があるのか</p></li><li><p>現時点でどこまで調査できているのか</p></li><li><p>どのような対応が必要なのか</p></li></ul></li></ul></li><li><ol><li><p>品質管理を行う</p></li></ol>
<ul><li><p>コードレビューを行う</p></li><li><p>必要なテストを実施する</p></li><li><p>保守性・可読性を意識したコードを書く</p></li><li><p>テスト結果や不具合の傾向を確認する</p></li><li><p>後工程で大量の不具合が発覚しないようにする</p></li></ul></li><li><ol><li><p>知識を共有する</p></li></ol>
<ul><li><p>特定の開発者だけが仕様や実装内容を把握している状態を避ける</p></li><li><p>設計書や技術資料、環境構築手順などを作成する</p></li><li><p>コードレビューや勉強会などを通して知識を共有する</p></li><li><p>他の開発者でも修正や障害調査を行える状態にしておく</p></li></ul></li></ul>`,
      },
      {
        Title: "炎上したプロジェクトに人を追加すれば解決するのか？",
        Html: `<ul><li><p>ブルックスの法則というものが存在する</p>
<ul><li><p>遅延しているソフトウェアプロジェクトに人員を追加すると、さらに遅延する場合があるという考え方</p></li><li><p>人員を追加しても、すぐに既存の開発者と同じように作業できるわけではない</p></li><li><p>新しく参加した開発者に対して以下のような作業が必要になる</p>
<ul><li><p>開発環境の構築</p></li><li><p>システムの仕様説明</p></li><li><p>既存プログラムの説明</p></li><li><p>作業内容の割り振り</p></li><li><p>質問への対応</p></li><li><p>コードレビュー</p></li></ul></li><li><p>これらの作業によって、既存の開発者の作業時間が減少してしまう場合がある</p></li><li><p>人員が増えることで、情報共有や調整に必要となる工数も増える</p></li></ul></li><li><p>ただし、人員を追加すること自体が悪いというわけではない</p>
<ul><li><p>独立した作業を割り振ることができる場合などは、人員の追加が有効になることもある</p></li><li><p>プロジェクトの状況や残作業の内容を考慮して判断する必要がある</p></li></ul></li></ul>`,
      },
      {
        Title: "WBSとは",
        Html: `<ul><li><p>Work Breakdown Structureの略称</p></li><li><p>プロジェクトに必要となる作業を階層的に分解して整理したもの</p></li><li><p>例えば、顧客管理機能の開発という作業を以下のように分割する</p>
<ul><li><p>仕様確認</p></li><li><p>詳細設計</p></li><li><p>DBの設計</p></li><li><p>APIの実装</p></li><li><p>画面の実装</p></li><li><p>単体テスト</p></li><li><p>結合テスト</p></li><li><p>不具合修正</p></li></ul></li><li><p>分割した作業に担当者や期限などを関連付けることで、進捗管理に利用できる</p></li><li><p>作業の抜け漏れを防ぐためにも有効</p></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul><li><p>プロジェクトの炎上は、単純に開発者の技術力が不足しているから発生するというわけではない</p></li><li><p>要件定義、見積もり、仕様変更、進捗管理、品質管理など、様々な要因が関係している</p></li><li><p>開発者の残業や休日出勤だけで根本的な問題を解決できるとは限らない</p></li><li><p>仕様変更によって作業範囲が増えるのであれば、納期や人員、予算などについても調整する必要がある</p></li><li><p>問題を早期に発見し、関係者間で共有することが重要</p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-28",
    Title: "スマホはなぜ外でも使える？",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>そもそもなぜ外出先でもインターネットに接続できるのか</p>
<ul><li><p>スマートフォンはWi-Fi以外にも、携帯電話会社が提供するモバイル通信網を利用することができる</p></li><li><p>街中などに設置されている基地局と無線通信を行うことで、インターネットに接続している</p></li><li><p>基地局は携帯電話会社のネットワークなどに接続されている</p></li><li><p>要は、自宅のWi-Fiルーターの代わりに、携帯電話会社の基地局などを利用して通信を行っているイメージ</p>
<ul><li><p>厳密にはWi-Fiとは通信方式やネットワークの構成が異なる</p></li></ul></li></ul></li><li><p>基地局とは</p>
<ul><li><p>スマートフォンなどの端末と無線通信を行うための設備</p></li><li><p>建物の屋上や鉄塔などに設置されている</p></li><li><p>地域によっては地下や建物の内部にも設置されている</p></li><li><p>基地局を各地域に設置することで、広い範囲でモバイル通信を利用できるようにしている</p></li></ul></li><li><p>モバイル通信の大まかな流れ</p>
<ul><li><ol><li><p>スマートフォンがWebサイトへのアクセスを要求する</p></li></ol></li><li><ol><li><p>スマートフォンが基地局と無線通信を行う</p></li></ol></li><li><ol><li><p>基地局から携帯電話会社のネットワークへデータが送られる</p></li></ol></li><li><ol><li><p>携帯電話会社のネットワークを経由してインターネットに接続する</p></li></ol></li><li><ol><li><p>Webサーバーなどからレスポンスが返される</p></li></ol></li><li><ol><li><p>携帯電話会社のネットワークや基地局を経由してスマートフォンにデータが返される</p></li></ol></li></ul></li><li><p>SIMカードとは</p>
<ul><li><p>Subscriber Identity Moduleの略称</p></li><li><p>携帯電話会社のネットワークで契約者などを識別・認証するために使用される</p></li><li><p>契約者の識別情報や認証に必要となる情報などを保持している</p></li><li><p>スマートフォンが携帯電話会社の通信網を利用する際に、正規の契約に基づく接続であるかなどを確認するために使用される</p></li></ul></li><li><p>eSIMとは</p>
<ul><li><p>物理的なSIMカードを差し替えることなく、端末に組み込まれた仕組みを利用して契約情報などを設定できるもの</p></li><li><p>対応端末であれば、携帯電話会社の変更などをオンラインで行える場合がある</p></li></ul></li><li><p>4G・5Gとは</p>
<ul><li><p>携帯電話の通信規格の世代を表すもの</p></li><li><p>GはGeneration（世代）を意味する</p></li><li><p>4Gは第4世代移動通信システム</p></li><li><p>5Gは第5世代移動通信システム</p></li><li><p>5Gでは高速通信や低遅延、多数の端末への対応などを目的とした技術が採用されている</p></li><li><p>ただし、実際の通信速度は電波状況や混雑状況、通信方式などによって異なる</p></li></ul></li><li><p>Wi-Fiとモバイル通信の違い</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">Wi-Fi</th><th scope="col">モバイル通信</th></tr></thead><tbody><tr><td>主な接続先</td><td>無線LANアクセスポイント</td><td>携帯電話会社の基地局</td></tr><tr><td>通信可能範囲</td><td>比較的狭い</td><td>広い</td></tr><tr><td>利用する回線</td><td>固定回線など</td><td>携帯電話会社の通信網</td></tr><tr><td>移動中の通信</td><td>接続先の環境による</td><td>移動中の通信を考慮して設計されている</td></tr><tr><td>利用料金</td><td>接続先の回線契約などによる</td><td>携帯電話会社の契約内容による</td></tr></tbody></table></div></li><li><p>電波が届いているのに通信できないことがあるのはなぜ？</p>
<ul><li><p>電波の強さと通信速度は必ずしも一致しない</p></li><li><p>多数のユーザーが同じ基地局などを利用している場合、通信が混雑することがある</p></li><li><p>例えばイベント会場などでは、電波が十分に届いていても通信速度が低下する場合がある</p></li><li><p>基地局より先に存在するネットワークの混雑や障害なども関係する</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "ギガの仕組みについて",
        Html: `<ul><li><p>そもそもギガとは</p>
<ul><li><p>一般的にスマートフォンの料金プランなどで使用されるギガという言葉は、GB（ギガバイト）単位のデータ通信量を指す</p></li><li><p>例えば月20GBのプランであれば、契約内容に応じて20GB分のデータ通信が行えるということ</p></li><li><p>スマートフォンのストレージ容量とは別物なので注意</p>
<ul><li><p>ストレージ容量 = 端末にどれだけデータを保存できるか</p></li><li><p>データ通信量 = ネットワークを経由してどれだけデータを送受信したか</p></li></ul></li></ul></li><li><p>ギガを消費するとはどういうこと？</p>
<ul><li><p>スマートフォンでWebサイトを閲覧したり動画を再生したりすると、ネットワークを経由してデータの送受信が行われる</p></li><li><p>携帯電話会社は、通信したデータ量を契約などに関連付けて管理している</p></li><li><p>契約したデータ通信量に応じて、通信速度の制限や追加料金などが発生する場合がある</p></li><li><p>要は、ギガというものがスマートフォンの中に蓄えられているわけではなく、携帯電話会社が通信量を計測・管理している</p></li></ul></li><li><p>なぜ動画を見るとギガの消費が激しいのか</p>
<ul><li><p>動画には映像や音声など、大量のデータが含まれているため</p></li><li><p>動画の画質やビットレートが高くなるほど、一般的には通信量も増える</p></li><li><p>文字だけのWebページと比較すると、大量のデータを継続して取得する必要がある</p></li></ul></li><li><p>ビットレートとは</p>
<ul><li><p>1秒間にどれだけのデータを送受信するかを表したもの</p></li><li><p>bps（bits per second）という単位などが使用される</p></li><li><p>例えば、5Mbpsのビットレートで動画を1時間再生した場合</p>
<ul><li><p>5,000,000bit × 3,600秒 ÷ 8</p></li><li><p>約2.25GBのデータ通信量となる</p></li></ul></li><li><p>実際の通信量は動画の圧縮方式や画質の変動、通信に必要な追加データなどによって異なる</p></li></ul></li><li><p>ダウンロードだけでなくアップロードも通信量に含まれる</p>
<ul><li><p>動画を見る</p></li><li><p>Webサイトを閲覧する</p></li><li><p>ファイルをダウンロードする</p></li><li><p>写真をSNSに投稿する</p></li><li><p>クラウドストレージへファイルをアップロードする</p></li><li><p>テザリングを使用する</p></li><li><p>これらの処理によって発生するデータ通信が計測対象となる</p></li><li><p>ただし、契約プランによって計測対象外となる通信が存在する場合もある</p></li></ul></li><li><p>Wi-Fiを使用するとギガを消費しないのはなぜ？</p>
<ul><li><p>Wi-Fi経由で通信を行っている場合、通常はスマートフォンのモバイルデータ通信を使用していないため</p></li><li><p>自宅のWi-Fiであれば、自宅のインターネット回線を使用して通信している</p></li><li><p>ただし、Wi-Fiの接続状況が悪い場合などに、モバイル通信へ切り替わることもある</p></li></ul></li><li><p>テザリングとは</p>
<ul><li><p>スマートフォンのモバイル通信を、PCなどの別の端末から利用できるようにする機能</p></li><li><p>スマートフォンがWi-Fiアクセスポイントのような役割を持つ</p></li><li><p>PCを外出先でインターネットに接続する際などに使用される</p></li><li><p>PC側で大容量ファイルのダウンロードやOSの更新などが行われると、短時間で大量のデータ通信が発生する場合がある</p></li></ul></li><li><p>ギガを使い切るとどうなるのか</p>
<ul><li><p>契約している料金プランによって異なる</p></li><li><p>通信速度が制限される</p></li><li><p>追加料金が発生する</p></li><li><p>追加のデータ容量を購入できる</p></li><li><p>一定期間経過すると通信量の計測がリセットされる</p></li><li><p>無制限プランであっても、混雑時や特定の条件下では通信速度が制限される場合がある</p></li></ul></li><li><p>通信速度とデータ通信量は別物</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">用語</th><th scope="col">意味</th></tr></thead><tbody><tr><td>Mbps</td><td>1秒間にどれだけのデータを通信できるか</td></tr><tr><td>GB</td><td>どれだけのデータを送受信したか</td></tr><tr><td>ms</td><td>通信の遅延時間など</td></tr></tbody></table></div>
<ul><li><p>例えば通信速度が速いからといって、同じファイルを取得する際のデータ量が必ず増えるわけではない</p></li><li><p>100MBのファイルであれば、高速回線でも低速回線でも基本的なファイルサイズは100MB</p></li><li><p>ただし、高速通信によって動画の画質が自動的に上がるなど、結果として通信量が増加する場合はある</p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-29",
    Title: "結局のところ一番良いエディタは何なのか",
    CategoryId: "development",
    IntroHtml: `<p>答えはVisual Studio Codeです。</p><p>好きなエディタの話は、政治・宗教・野球に次いで慎重に触れるべき話題として挙げられています。</p><ul><li><p>そもそもエディタとは</p>
      <ul><li><p>テキストやソースコードなどを編集するためのソフトウェア</p></li><li><p>プログラミング向けのエディタには、開発を支援するための様々な機能が備わっている</p></li></ul></li><li><p>IDEとは</p>
      <ul><li><p>Integrated Development Environmentの略称</p></li><li><p>日本語では統合開発環境と呼ばれる</p></li><li><p>ソースコードの編集だけでなく、アプリケーションの開発に必要となる様々な機能をまとめたもの</p></li><li><p>主に以下のような機能を備えている</p>
      <ul><li><p>ソースコードの編集</p></li><li><p>コード補完</p></li><li><p>ビルド</p></li><li><p>デバッグ</p></li><li><p>テスト</p></li><li><p>リファクタリング</p></li><li><p>Gitによるバージョン管理</p></li><li><p>プロジェクト管理</p></li></ul></li></ul></li><li><p>エディタとIDEの違い</p>
      <ul><li><p>エディタ</p>
      <ul><li><p>主にソースコードなどの編集を行うもの</p></li></ul></li><li><p>IDE</p>
      <ul><li><p>アプリケーションの開発に必要となる機能をまとめた開発環境</p></li></ul></li><li><p>ただし、最近ではエディタにも拡張機能などを追加することでIDEに近い機能を持たせることができる</p></li><li><p>そのため、両者の境界は以前よりも曖昧になっている</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "代表的なエディタ・IDE",
        Html: `<ul><li><p>Visual Studio Code</p>
<ul><li><p>VS Codeと呼ばれることが多い</p></li><li><p>Microsoftが開発しているコードエディタ</p></li><li><p>Windows、Linux、macOSなどで利用できる</p></li><li><p>拡張機能を追加することで様々なプログラミング言語に対応できる</p></li><li><p>Git、ターミナル、デバッグなどの機能も備えている</p></li><li><p>SSHやWSL、Dockerコンテナなどの開発環境と連携できる</p></li><li><p>Web開発から様々なプログラミング言語の学習まで、幅広く利用できる</p></li><li><p>汎用性が高いため、特定の用途に限定しないのであれば有力な選択肢</p></li></ul></li><li><p>Visual Studio</p>
<ul><li><p>Microsoftが開発している統合開発環境</p></li><li><p>主にWindows上での.NET開発やC++開発などで使用される</p></li><li><p>C#やASP.NET Core、Windows Forms、WPFなどの開発に適している</p></li><li><p>デバッグやテスト、プロジェクト管理などの機能が充実している</p></li><li><p>Visual Studio Codeとは別のソフトウェアなので注意</p></li><li><p>Community、Professional、Enterpriseなどのエディションが存在する</p></li><li><p>Communityは無料で利用できるが、企業などで利用する場合にはライセンス条件を確認する必要がある</p></li></ul></li><li><p>IntelliJ IDEA</p>
<ul><li><p>JetBrainsが開発している統合開発環境</p></li><li><p>主にJavaやKotlinなどの開発で利用される</p></li><li><p>コード補完や静的解析、リファクタリング機能などが充実している</p></li></ul></li><li><p>Rider</p>
<ul><li><p>JetBrainsが開発している.NET向けの統合開発環境</p></li><li><p>C#やASP.NET Coreなどの開発に対応している</p></li><li><p>Windows、Linux、macOSなどで利用できる</p></li><li><p>コード解析やリファクタリング機能が充実している</p></li></ul></li><li><p>PhpStorm</p>
<ul><li><p>JetBrainsが開発しているPHP向けの統合開発環境</p></li><li><p>Laravelなどを使用したPHP開発にも利用できる</p></li><li><p>PHPだけでなくHTMLやCSS、JavaScriptなどの開発にも対応している</p></li></ul></li><li><p>WebStorm</p>
<ul><li><p>JetBrainsが開発しているJavaScript・TypeScript向けの統合開発環境</p></li><li><p>Vue.js、React、Node.jsなどを使用した開発にも利用できる</p></li></ul></li><li><p>Vim</p>
<ul><li><p>キーボード操作を中心としたテキストエディタ</p></li><li><p>コマンド操作を覚えることで、効率的にソースコードを編集できる</p></li><li><p>カスタマイズ性が高い</p></li><li><p>Vim使いはVimmerと呼ばれる</p></li><li><p>慣れるまでは操作が難しい</p></li><li><p>エディタの操作を習得するための学習コストも考慮する必要がある</p></li></ul></li><li><p>nano</p>
<ul><li><p>主にターミナル上で使用するテキストエディタ</p></li><li><p>Vimなどと比較して操作が分かりやすい</p></li><li><p>Linuxサーバー上で設定ファイルなどを編集する際に利用しやすい</p></li></ul></li><li><p>Cursor</p>
<ul><li><p>AIによる開発支援機能を中心としたコードエディタ</p></li><li><p>Visual Studio Codeをベースとしている</p></li><li><p>ソースコードの生成や修正、既存コードに関する質問などを行える</p></li><li><p>AIの機能や利用量によって料金が発生する場合がある</p></li><li><p>業務で使用する場合には、ソースコードの外部送信や機密情報の取り扱いに関するルールを確認する必要がある</p></li></ul></li></ul>`,
      },
      {
        Title: "開発用途ごとのエディタ・IDE",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">開発用途</th><th scope="col">代表的なエディタ・IDE</th></tr></thead><tbody><tr><td>C#・.NET</td><td>Visual Studio、Rider、VS Code</td></tr><tr><td>ASP.NET Core</td><td>Visual Studio、Rider、VS Code</td></tr><tr><td>Windows Forms・WPF</td><td>Visual Studio</td></tr><tr><td>PHP・Laravel</td><td>VS Code、PhpStorm</td></tr><tr><td>Java・Kotlin</td><td>IntelliJ IDEA、Eclipse</td></tr><tr><td>JavaScript・TypeScript</td><td>VS Code、WebStorm</td></tr><tr><td>Vue.js・Nuxt</td><td>VS Code、WebStorm</td></tr><tr><td>React・Next.js</td><td>VS Code、WebStorm</td></tr><tr><td>Python</td><td>VS Code、PyCharm</td></tr><tr><td>Androidアプリ</td><td>Android Studio</td></tr><tr><td>iOSアプリ</td><td>Xcode</td></tr><tr><td>Linux上の設定ファイル編集</td><td>Vim、nano</td></tr><tr><td>AIを利用した開発</td><td>Cursor、VS Codeなど</td></tr></tbody></table></div>`,
      },
      {
        Title: "開発環境の便利な機能",
        Html: `<ul><li><p>コード補完</p>
<ul><li><p>入力途中の変数名やメソッド名などを補完する機能</p></li></ul></li><li><p>シンタックスハイライト</p>
<ul><li><p>プログラムの構文に応じて文字の色などを変更する機能</p></li><li><p>コードの構造を把握しやすくなる</p></li></ul></li><li><p>定義への移動</p>
<ul><li><p>使用している変数やメソッド、クラスなどの定義箇所へ移動する機能</p></li></ul></li><li><p>参照の検索</p>
<ul><li><p>特定のメソッドや変数などが、どこで使用されているのかを確認する機能</p></li><li><p>既存システムの解析や影響調査などで便利</p></li></ul></li><li><p>リファクタリング</p>
<ul><li><p>変数名やメソッド名の変更、メソッドの抽出などを支援する機能</p></li><li><p>参照箇所も含めて安全に変更できる場合がある</p></li></ul></li><li><p>デバッグ</p>
<ul><li><p>プログラムの実行を一時停止し、変数の値や処理の流れなどを確認する機能</p></li><li><p>ブレークポイントを設定することで、任意の箇所で処理を停止できる</p></li></ul></li><li><p>静的解析</p>
<ul><li><p>プログラムを実行することなく、潜在的な問題などを検出する機能</p></li></ul></li><li><p>コードフォーマット</p>
<ul><li><p>インデントや改行などを自動的に整形する機能</p></li></ul></li></ul>`,
      },
      {
        Title: "結局のところ一番良いエディタは？",
        Html: `人による`,
      },
    ],
  },
  {
    Id: "note-30",
    Title: "なぜ/var/www/html配下にサイトを配置するのが良いとされているのか",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>/var/www/htmlとは</p>
<ul><li><p>UbuntuなどでWebサーバーを構築した際に、Webサイトの配置先としてよく使用されるディレクトリ</p></li><li><p>Apacheなどでは、デフォルトの公開ディレクトリとして設定されている場合がある</p></li><li><p>例えば、Apacheの初期設定で/var/www/htmlにindex.htmlを配置すると、ブラウザからアクセスできる</p></li></ul></li><li><p>そもそもLinuxのディレクトリ構成について</p>
<ul><li><p>Linuxでは、ファイルの用途などに応じてディレクトリを分けて管理している</p></li><li><p>例えば以下のようなディレクトリが存在する</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ディレクトリ</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>/</td><td>ルートディレクトリ</td></tr><tr><td>/home</td><td>一般ユーザーのホームディレクトリ</td></tr><tr><td>/root</td><td>rootユーザーのホームディレクトリ</td></tr><tr><td>/etc</td><td>システムやソフトウェアなどの設定ファイル</td></tr><tr><td>/var</td><td>ログやキャッシュなどの変化するデータ</td></tr><tr><td>/var/log</td><td>ログファイル</td></tr><tr><td>/var/lib</td><td>ソフトウェアの状態などを保持するデータ</td></tr><tr><td>/tmp</td><td>一時ファイル</td></tr><tr><td>/usr</td><td>プログラムやライブラリなど</td></tr><tr><td>/opt</td><td>追加のソフトウェアなど</td></tr><tr><td>/srv</td><td>システムが提供するサービスに関連するデータ</td></tr></tbody></table></div></li><li><p>FHSとは</p>
<ul><li><p>Filesystem Hierarchy Standardの略称</p></li><li><p>Linuxなどにおけるディレクトリ構成やファイルの配置方法について定めた標準</p></li><li><p>ファイルを用途に応じて一定の場所に配置することで、システムの管理を行いやすくすることを目的としている</p></li><li><p>ただし、Linuxディストリビューションやソフトウェアによってディレクトリ構成が異なる場合もある</p></li><li><p>/var/www/htmlという配置先が、すべてのLinux環境で必須となっているわけではない</p></li></ul></li><li><p>/var/www/htmlの意味</p>
<ul><li><p>/var</p>
<ul><li><p>variableに由来するディレクトリ名</p></li><li><p>ログやキャッシュなど、システムの運用中に変化するデータなどを配置する</p></li></ul></li><li><p>/www</p>
<ul><li><p>World Wide Webに由来する名称</p></li><li><p>Webサイトに関連するファイルなどを配置するために使用される</p></li></ul></li><li><p>/html</p>
<ul><li><p>Webサーバーから公開するコンテンツの配置先として使用されている</p></li></ul></li></ul></li><li><p>なぜ/var/www/htmlが使用されるのか</p>
<ul><li><ol><li><p>Webサーバーの初期設定として使用されているため</p></li></ol>
<ul><li><p>UbuntuのApacheでは、デフォルトのDocumentRootが/var/www/htmlに設定されている</p></li><li><p>そのため、追加の設定を行わなくてもWebサイトを公開できる場合がある</p></li></ul></li><li><ol><li><p>ファイルの配置先が分かりやすいため</p></li></ol>
<ul><li><p>Webサイトの関連ファイルが一定の場所に配置されていることで、他の開発者や管理者もファイルを探しやすくなる</p></li><li><p>複数の開発者でサーバーを管理する場合などに便利</p></li></ul></li><li><ol><li><p>個人ユーザーのホームディレクトリと分離できるため</p></li></ol>
<ul><li><p>/home配下は主に各ユーザーが使用するファイルを管理するための場所</p></li><li><p>Webサイトの配置先を分離することで、個人のファイルとシステムが提供するサービスのファイルを区別しやすくなる</p></li><li><p>ただし、ホームディレクトリ配下でWebサイトを稼働させること自体が禁止されているわけではない</p></li></ul></li><li><ol><li><p>運用・保守を行いやすいため</p></li></ol>
<ul><li><p>ファイルの配置先を統一することで、デプロイやバックアップ、障害調査などを行いやすくなる</p></li></ul></li></ul></li></ul>`,
    Sections: [
      {
        Title: "DocumentRootとは",
        Html: `<ul><li><p>DocumentRootとは</p>
<ul><li><p>Apacheなどにおいて、Webサイトとして公開するファイルの基準となるディレクトリを指定する設定</p></li><li><p>要は、ブラウザからアクセスされた際に、Webサーバーがどのディレクトリを参照するのかを設定するもの</p></li></ul></li><li><p>例えば、DocumentRootを以下のように設定したとする</p>
<div class="code-block"><div class="code-language">apache</div><pre><code>DocumentRoot /var/www/html</code></pre></div></li><li><p>この場合、一般的には以下のような対応関係になる</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ブラウザからのアクセス</th><th scope="col">サーバー上のファイル</th></tr></thead><tbody><tr><td><a href="https://example.com/index.html" target="_blank" rel="noopener noreferrer">https://example.com/index.html</a></td><td>/var/www/html/index.html</td></tr><tr><td><a href="https://example.com/sample.css" target="_blank" rel="noopener noreferrer">https://example.com/sample.css</a></td><td>/var/www/html/sample.css</td></tr><tr><td><a href="https://example.com/images/sample.png" target="_blank" rel="noopener noreferrer">https://example.com/images/sample.png</a></td><td>/var/www/html/images/sample.png</td></tr></tbody></table></div>
<ul><li><p>実際にはルーティングやリライト、Aliasなどの設定によって対応関係が変わることもある</p></li></ul></li><li><p>Nginxの場合はrootという設定項目が使用される</p>
<div class="code-block"><div class="code-language">nginx</div><pre><code>server {
    listen 80;
    server_name example.com;

    root /var/www/html;
    index index.html;
}</code></pre></div></li><li><p>DocumentRootやrootの設定を変更すれば、別のディレクトリからWebサイトを公開することもできる</p></li></ul>`,
      },
      {
        Title: "Webサイトは必ず/var/www/htmlに配置しなければならないのか",
        Html: `<ul><li><p>そんなことはない</p></li><li><p>Webサーバーの設定やアクセス権限などが適切に設定されていれば、他のディレクトリに配置することも可能</p></li><li><p>例えば以下のような配置先も考えられる</p>
<ul><li><p>/var/www/project</p></li><li><p>/srv/www/project</p></li><li><p>/opt/project</p></li><li><p>/home/developer/project</p></li></ul></li><li><p>Dockerなどを使用する場合は、コンテナ内部のディレクトリに配置することもある</p></li><li><p>プロジェクトの構成や運用方針に応じて配置先を決定すること</p></li></ul>`,
      },
      {
        Title: "Webアプリケーションの公開範囲について",
        Html: `<ul><li><p>Webアプリケーションを公開する際には、アプリケーション全体を公開ディレクトリとして設定してしまわないように注意する</p></li><li><p>例えばLaravelには以下のようなファイルやディレクトリが存在する</p>
<div class="code-block"><div class="code-language">text</div><pre><code>/var/www/project/
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
│   └── index.php
├── resources/
├── routes/
├── storage/
├── vendor/
└── .env</code></pre></div></li><li><p>Laravelではpublicディレクトリを公開ディレクトリとして設定することが推奨されている</p>
<div class="code-block"><div class="code-language">nginx</div><pre><code>root /var/www/project/public;</code></pre></div></li><li><p>アプリケーションのルートディレクトリを直接公開すると、設定によっては以下のような情報が外部に公開されてしまう可能性がある</p>
<ul><li><p>環境設定ファイル</p></li><li><p>データベースの接続情報</p></li><li><p>アプリケーションのソースコード</p></li><li><p>ログファイル</p></li><li><p>その他の機密情報</p></li></ul></li><li><p>そのため、外部に公開する必要があるファイルだけを公開できる構成にすることが重要</p></li></ul>`,
      },
      {
        Title: "ファイルのアクセス権限について",
        Html: `<ul><li><p>ApacheやNginxなどは、Webサーバー用のユーザー権限でファイルの読み取りなどを行う</p></li><li><p>UbuntuのApacheやNginxでは、www-dataユーザーが使用されることが多い</p></li><li><p>Webサイトのファイルについて、Webサーバーが必要なアクセス権限を持っている必要がある</p></li><li><p>一般的な考え方</p>
<ul><li><p>静的ファイルやプログラム本体</p>
<ul><li><p>Webサーバーに必要な読み取り権限を付与する</p></li></ul></li><li><p>ログやキャッシュ、アップロード先など</p>
<ul><li><p>書き込みが必要なディレクトリにのみ書き込み権限を付与する</p></li></ul></li><li><p>Webサーバーにアプリケーション全体の書き込み権限を与える必要があるとは限らない</p></li></ul></li><li><p>権限エラーが発生したからといって、安易にchmod -R 777などを実行することは避ける</p>
<ul><li><p>必要以上の権限を付与してしまうため</p></li><li><p>ファイルの所有者やグループ、必要となる権限を確認して対応すること</p></li></ul></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul><li><p>/var/www/htmlはWebサイトの配置先としてよく使用されるディレクトリ</p></li><li><p>UbuntuのApacheなどではデフォルトで公開ディレクトリとして設定されている</p></li><li><p>ただし、必ずこの場所に配置しなければならないというわけではない</p></li><li><p>Webサーバーの設定によって公開するディレクトリは変更できる</p></li><li><p>重要なのは配置先そのものよりも、ファイルの管理方法やアクセス権限、外部への公開範囲などが適切に設定されていること</p></li><li><p>参考サイト</p>
<ul><li><p><a href="https://ubuntu.com/server/docs/how-to/web-services/configure-apache2-settings/" target="_blank" rel="noopener noreferrer">https://ubuntu.com/server/docs/how-to/web-services/configure-apache2-settings/</a></p></li><li><p><a href="https://specifications.freedesktop.org/fhs/latest-single/" target="_blank" rel="noopener noreferrer">https://specifications.freedesktop.org/fhs/latest-single/</a></p></li><li><p><a href="https://laravel.com/docs/deployment" target="_blank" rel="noopener noreferrer">https://laravel.com/docs/deployment</a></p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-31",
    Title: "無料の公開APIについて",
    CategoryId: "web",
    IntroHtml: `<ul><li><p>そもそもAPIとは</p>
<ul><li><p>Application Programming Interfaceの略称</p></li><li><p>ソフトウェア同士が機能やデータなどを利用するためのインターフェース</p></li><li><p>Web APIの場合は、HTTP通信などを使用して外部のサービスから情報を取得したり、処理を依頼したりすることができる</p></li></ul></li><li><p>公開APIとは</p>
<ul><li><p>外部の開発者などが利用できるように公開されているAPIのこと</p></li><li><p>企業や政府機関などが保有するデータや機能を、自分が開発したアプリケーションから利用することができる</p></li><li><p>例えば、天気予報のAPIを利用すれば、自分で天気予報のデータを収集する必要がなくなる</p></li></ul></li><li><p>無料の公開APIとは</p>
<ul><li><p>無料で利用できる範囲が用意されている公開API</p></li><li><p>完全に無料で利用できるものもあれば、一定の利用量まで無料となっているものもある</p></li><li><p>APIキーの取得やユーザー登録が必要となる場合もある</p></li><li><p>無料で利用できるからといって、商用利用や大量のリクエストが許可されているとは限らない</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "代表的な無料・無料枠のある公開API",
        Html: `<h5>Open-Meteo</h5>
<ul><li><p>気象情報を取得するためのAPI</p></li><li><p>天気予報や気温、降水量などの情報を取得できる</p></li><li><p>APIキーを必要としない無料の非商用向け利用枠が用意されている</p></li><li><p>商用利用などについては別途利用条件を確認すること</p></li><li><p>取得できる情報</p>
<ul><li><p>気温</p></li><li><p>降水量</p></li><li><p>湿度</p></li><li><p>風速</p></li><li><p>天気予報</p></li><li><p>過去の気象データ</p></li></ul></li><li><p>使用例</p>
<div class="code-block"><div class="code-language">text</div><pre><code>https://api.open-meteo.com/v1/forecast?latitude=35.68&amp;longitude=139.76&amp;current=temperature_2m</code></pre></div></li><li><p>アプリケーションの開発例</p>
<ul><li><p>天気予報アプリ</p></li><li><p>外出時の服装提案アプリ</p></li><li><p>気温の変化を確認するダッシュボード</p></li><li><p>洗濯物を干すタイミングを通知するアプリ</p></li></ul></li><li><p>公式サイト</p>
<ul><li><p><a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">https://open-meteo.com/</a></p></li></ul></li></ul>
<h5>NASA Open APIs</h5>
<ul><li><p>NASAが提供している公開API</p></li><li><p>宇宙や天体などに関連する様々なデータを取得できる</p></li><li><p>APIによって取得できる情報が異なる</p></li><li><p>APIキーを取得して利用できる</p></li><li><p>DEMO_KEYを使用して、制限付きで試すこともできる</p></li><li><p>使用例</p>
<div class="code-block"><div class="code-language">text</div><pre><code>https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY</code></pre></div></li><li><p>APODというAPIを使用すると、天体などに関連する画像や説明を取得できる</p></li><li><p>アプリケーションの開発例</p>
<ul><li><p>宇宙画像の閲覧アプリ</p></li><li><p>日替わりの天体画像を表示するサイト</p></li><li><p>宇宙に関する学習アプリ</p></li></ul></li><li><p>画像などの二次利用については、個別の著作権や利用条件も確認すること</p></li><li><p>公式サイト</p>
<ul><li><p><a href="https://api.nasa.gov/" target="_blank" rel="noopener noreferrer">https://api.nasa.gov/</a></p></li></ul></li></ul>
<h5>e-Stat API</h5>
<ul><li><p>日本政府の統計情報を取得するためのAPI</p></li><li><p>政府統計の総合窓口であるe-Statが提供している</p></li><li><p>ユーザー登録およびアプリケーションIDの発行が必要となる</p></li><li><p>取得できる情報の例</p>
<ul><li><p>人口</p></li><li><p>世帯数</p></li><li><p>労働に関する統計</p></li><li><p>経済に関する統計</p></li><li><p>物価に関する統計</p></li></ul></li><li><p>アプリケーションの開発例</p>
<ul><li><p>都道府県ごとの人口比較</p></li><li><p>日本の人口推移を確認するダッシュボード</p></li><li><p>地域ごとの経済状況の比較</p></li><li><p>物価の変動を可視化するアプリ</p></li></ul></li><li><p>公式サイト</p>
<ul><li><p><a href="https://www.e-stat.go.jp/api/" target="_blank" rel="noopener noreferrer">https://www.e-stat.go.jp/api/</a></p></li></ul></li></ul>
<h5>不動産情報ライブラリAPI</h5>
<ul><li><p>国土交通省が提供している不動産情報などに関する公開API</p></li><li><p>利用申請を行うことでAPIを利用できる</p></li><li><p>取得できる情報の例</p>
<ul><li><p>不動産取引価格</p></li><li><p>地価公示</p></li><li><p>都道府県地価調査</p></li><li><p>防災に関する情報</p></li><li><p>都市計画に関する情報</p></li><li><p>周辺施設に関する情報</p></li><li><p>将来推計人口など</p></li></ul></li><li><p>アプリケーションの開発例</p>
<ul><li><p>地域ごとの不動産価格比較アプリ</p></li><li><p>引っ越し先の候補を調査するアプリ</p></li><li><p>土地価格の推移を確認するアプリ</p></li><li><p>地域の防災情報や生活環境を調査するアプリ</p></li></ul></li><li><p>データによって商用利用などの条件が異なる場合があるため注意</p></li><li><p>公式サイト</p>
<ul><li><p><a href="https://www.reinfolib.mlit.go.jp/" target="_blank" rel="noopener noreferrer">https://www.reinfolib.mlit.go.jp/</a></p></li><li><p><a href="https://www.reinfolib.mlit.go.jp/help/apiManual/" target="_blank" rel="noopener noreferrer">https://www.reinfolib.mlit.go.jp/help/apiManual/</a></p></li></ul></li></ul>
<h5>GitHub REST API</h5>
<ul><li><p>GitHub上のリポジトリやユーザー、Issueなどの情報を取得・操作するためのAPI</p></li><li><p>公開情報の取得については、認証なしで利用できるものもある</p></li><li><p>認証なしで利用する場合は、リクエスト回数などの制限が比較的厳しくなる</p></li><li><p>取得できる情報の例</p>
<ul><li><p>リポジトリの情報</p></li><li><p>コミット履歴</p></li><li><p>Issue</p></li><li><p>Pull Request</p></li><li><p>リリース情報</p></li><li><p>ユーザーの公開情報</p></li></ul></li><li><p>使用例</p>
<div class="code-block"><div class="code-language">text</div><pre><code>https://api.github.com/repos/torvalds/linux</code></pre></div></li><li><p>LinuxのGitHubリポジトリに関する情報を取得することができる</p></li><li><p>アプリケーションの開発例</p>
<ul><li><p>OSSの更新状況を確認するアプリ</p></li><li><p>ライブラリのリリース情報を取得するアプリ</p></li><li><p>開発プロジェクトの統計情報を可視化するアプリ</p></li></ul></li><li><p>公式サイト</p>
<ul><li><p><a href="https://docs.github.com/ja/rest" target="_blank" rel="noopener noreferrer">https://docs.github.com/ja/rest</a></p></li></ul></li></ul>`,
      },
      {
        Title: "公開APIの一覧",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">API名</th><th scope="col">取得できる主な情報</th><th scope="col">主な利用条件</th></tr></thead><tbody><tr><td>Open-Meteo</td><td>天気予報・気象情報</td><td>無料非商用枠など</td></tr><tr><td>NASA Open APIs</td><td>宇宙・天体情報など</td><td>APIキー、デモ利用可能</td></tr><tr><td>e-Stat API</td><td>日本政府の統計情報</td><td>ユーザー登録・ID発行</td></tr><tr><td>不動産情報ライブラリAPI</td><td>不動産価格・地域情報など</td><td>利用申請</td></tr><tr><td>GitHub REST API</td><td>リポジトリ・Issueなど</td><td>認証なしで利用できる機能もある</td></tr></tbody></table></div>
<ul><li><p>利用条件や無料枠などは変更される可能性がある</p></li><li><p>実際に使用する際には公式ドキュメントを確認すること</p></li></ul>`,
      },
      {
        Title: "APIを使用する方法",
        Html: `<ul><li><p>公開APIを使用する場合、HTTPのGETリクエストなどを送信してデータを取得することが多い</p></li><li><p>取得したデータはJSON形式で返されることが多い</p></li><li><p>XMLやCSVなどの形式でデータを取得できるAPIも存在する</p></li><li><p>例えば、curlを使用してGitHubのAPIを呼び出す場合</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>curl https://api.github.com/repos/torvalds/linux</code></pre></div></li><li><p>リポジトリに関する情報がJSON形式で返される</p></li><li><p>JavaScriptからAPIを呼び出す例</p>
<div class="code-block"><div class="code-language">javascript</div><pre><code>const response = await fetch(
  &quot;https://api.github.com/repos/torvalds/linux&quot;
);

if (!response.ok) {
  throw new Error(\`HTTP Error: \${response.status}\`);
}

const data = await response.json();

console.log(data.full_name);
console.log(data.stargazers_count);</code></pre></div></li><li><p>fetchを使用してHTTPリクエストを送信する</p></li><li><p>response.okでHTTPリクエストの結果を確認する</p></li><li><p>response.json()を使用してレスポンスのJSONデータを取得する</p></li><li><p>取得したデータを画面に表示したり、別の処理で使用したりすることができる</p></li><li><p>C#からAPIを呼び出す例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>using System.Net.Http.Json;

using var client = new HttpClient();

client.DefaultRequestHeaders.UserAgent.ParseAdd(
    &quot;SampleApplication/1.0&quot;
);

using var response = await client.GetAsync(
    &quot;https://api.github.com/repos/torvalds/linux&quot;
);

response.EnsureSuccessStatusCode();

string json = await response.Content.ReadAsStringAsync();

Console.WriteLine(json);</code></pre></div></li><li><p>HttpClientを使用してHTTP通信を行う</p></li><li><p>GetAsyncを使用してGETリクエストを送信する</p></li><li><p>EnsureSuccessStatusCodeを使用してHTTPリクエストの成功を確認する</p></li><li><p>ReadAsStringAsyncを使用してレスポンスの内容を文字列として取得する</p></li><li><p>実際のアプリケーションで繰り返しHTTP通信を行う場合は、HttpClientの再利用やIHttpClientFactoryの利用などを検討する</p></li></ul>`,
      },
      {
        Title: "APIキーとは",
        Html: `<ul><li><p>APIを利用するアプリケーションなどを識別するための文字列</p></li><li><p>APIによっては認証や利用量の管理などにも使用される</p></li><li><p>APIキーを発行することで、サービス提供者はどのアプリケーションなどからAPIが利用されているかを把握できる</p></li><li><p>不正利用の防止や利用回数の制限などにも利用される</p></li><li><p>APIキーは以下のような方法で送信する場合がある</p>
<ul><li><p>HTTPリクエストヘッダー</p></li><li><p>クエリパラメータ</p></li><li><p>その他、APIが指定する方法</p></li></ul></li><li><p>機密情報として扱う必要のあるAPIキーは、ソースコード内に直接記述しないこと</p></li><li><p>GitHubなどの公開リポジトリにAPIキーを登録しないように注意すること</p></li><li><p>ブラウザ側のJavaScriptに機密性のあるAPIキーを記述すると、開発者ツールなどから確認できてしまう</p></li><li><p>必要に応じてバックエンド側でAPIを呼び出す構成にする</p></li></ul>`,
      },
      {
        Title: "レートリミットとは",
        Html: `<ul><li><p>Rate Limitと記述する</p></li><li><p>一定時間内に実行できるAPIリクエストの回数などを制限する仕組み</p></li><li><p>例えば、1時間あたり100回までしかAPIを呼び出せないように制限されている場合などがある</p>
<ul><li><p>上記は説明用の数値</p></li></ul></li><li><p>大量のリクエストによってサービスに負荷が集中することなどを防ぐために利用される</p></li><li><p>無料で利用できるAPIであっても、レートリミットが存在する場合が多い</p></li><li><p>レートリミットを超過するとどうなるのか</p>
<ul><li><p>HTTPステータスコード429（Too Many Requests）が返される場合がある</p></li><li><p>APIによっては403など、別のステータスコードが返される場合もある</p></li><li><p>一定時間経過するまでAPIを利用できなくなる場合がある</p></li><li><p>契約内容によっては追加料金が発生する場合もある</p></li></ul></li><li><p>対策</p>
<ul><li><p>必要のないAPIリクエストを行わない</p></li><li><p>取得した情報を利用条件に従ってキャッシュする</p></li><li><p>同じ情報を何度も取得しない</p></li><li><p>エラーが発生した場合、短時間に何度もリトライしない</p></li><li><p>Retry-Afterヘッダーなどが返される場合は、その内容を考慮する</p></li></ul></li></ul>`,
      },
      {
        Title: "公開APIを使用する際の注意点",
        Html: `<ul><li><p>商用利用が可能か確認する</p>
<ul><li><p>無料で使用できても、個人利用や学習目的に限定されている場合がある</p></li></ul></li><li><p>データの利用条件を確認する</p>
<ul><li><p>出典の表示が必要な場合がある</p></li><li><p>データの再配布や加工について制限が存在する場合がある</p></li></ul></li><li><p>レートリミットを確認する</p>
<ul><li><p>一定時間内に利用できる回数などが制限されている場合がある</p></li></ul></li><li><p>CORSの設定を確認する</p>
<ul><li><p>公開APIであってもブラウザから直接呼び出せるとは限らない</p></li><li><p>CORSによる制限が存在する場合は、利用条件に従ってバックエンド側から呼び出すなどの構成を検討する</p></li></ul></li><li><p>APIの仕様変更や提供終了を考慮する</p>
<ul><li><p>外部サービスに依存することになるため、突然仕様が変更される可能性がある</p></li><li><p>無料で提供されていたサービスが有料化される場合もある</p></li><li><p>APIが利用できない場合にアプリケーションがどのように動作するべきかを考慮する</p></li></ul></li><li><p>APIのレスポンスを無条件に信用しない</p>
<ul><li><p>必要な項目が存在しているか確認する</p></li><li><p>nullや想定外のデータなどを考慮する</p></li><li><p>通信エラーやタイムアウトなどを考慮する</p></li></ul></li></ul>`,
      },
      {
        Title: "無料の公開APIを使用するメリット",
        Html: `<ul><li><p>自分で大量のデータを収集する必要がなくなる</p></li><li><p>外部サービスが持つ機能や情報を利用できる</p></li><li><p>Web APIの呼び出し方法について学習できる</p></li><li><p>JSONデータの操作について学習できる</p></li><li><p>HTTPステータスコードや例外処理について学習できる</p></li><li><p>少ない開発工数で様々なアプリケーションを作成できる</p></li><li><p>個人開発やポートフォリオの作成にも利用できる</p>
<ul><li><p>TTLとは</p></li><li><p>ストアドとは</p></li><li><p>トリガーとは</p></li><li><p>DBにおけるインデックスとは</p></li><li><p>ビューとマテビューについて</p></li><li><p>「INNNER JOINの方がLEFT JOINより早いんだから極力そっちを使ってよ」← なんで？</p>
<ul><li><p>データ操作における速度について</p></li></ul></li><li><p>RIGHT JOIN君の存在意義は一体</p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-32",
    Title: "TTLとは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>TTLとは</p>
<ul><li><p>Time To Liveの略称</p></li><li><p>日本語では生存時間などと訳される</p></li><li><p>データや情報などが、どれくらいの期間または範囲で有効であるかを管理するための仕組み</p></li><li><p>ネットワーク通信やDNS、キャッシュ、データベースなど、様々な場面で使用される</p></li><li><p>ただし、使用される場面によってTTLの意味合いや単位が異なる</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "DNSにおけるTTL",
        Html: `<ul><li><p>DNSにおけるTTLとは</p>
<ul><li><p>DNSレコードをキャッシュしておくことができる時間を表すもの</p></li><li><p>基本的に秒単位で指定される</p></li><li><p>例えば、TTLが3600に設定されている場合、取得したDNSレコードを最大3600秒（1時間）キャッシュできる</p></li></ul></li><li><p>なぜDNSにTTLが必要なのか</p>
<ul><li><p>WebサイトにアクセスするたびにDNSサーバーへ名前解決の問い合わせを行うと、通信量やDNSサーバーの負荷が増加する</p></li><li><p>そこで、一度取得したDNSレコードをキャッシュして再利用する</p></li><li><p>しかし、永久にキャッシュしてしまうと、WebサーバーのIPアドレスが変更された場合などに対応できなくなる</p></li><li><p>そのため、TTLを設定することでキャッシュの有効期間を管理している</p></li></ul></li><li><p>TTLが長い場合</p>
<ul><li><p>DNSサーバーへの問い合わせ回数を減らすことができる</p></li><li><p>DNSレコードを変更した際に、変更前の情報が長く使用される可能性がある</p></li></ul></li><li><p>TTLが短い場合</p>
<ul><li><p>DNSレコードの変更内容が比較的早く反映される</p></li><li><p>DNSサーバーへの問い合わせ回数が増加する</p></li></ul></li><li><p>DNSレコードのTTLの設定例</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">TTL</th><th scope="col">キャッシュ可能な時間</th></tr></thead><tbody><tr><td>60</td><td>1分</td></tr><tr><td>300</td><td>5分</td></tr><tr><td>600</td><td>10分</td></tr><tr><td>3600</td><td>1時間</td></tr><tr><td>86400</td><td>24時間</td></tr></tbody></table></div></li><li><p>サーバー移行時にTTLを短くするのはなぜ？</p>
<ul><li><p>Webサーバーの移行などによってIPアドレスが変更される場合、変更前のIPアドレスがキャッシュされ続けると問題が発生する</p></li><li><p>そこで、サーバー移行前にTTLを短く設定しておくことで、DNSレコードの変更内容が比較的早く反映されるようにする</p></li><li><p>ただし、TTLを短く設定しても、既にキャッシュされているDNSレコードの有効期限が即座に短くなるわけではない</p></li><li><p>そのため、変更前のTTLを考慮し、サーバー移行よりも前に設定を変更しておく必要がある</p></li></ul></li></ul>`,
      },
      {
        Title: "キャッシュにおけるTTL",
        Html: `<ul><li><p>キャッシュにおけるTTLとは</p>
<ul><li><p>キャッシュされたデータの有効期間を表すもの</p></li><li><p>Redisなどのキャッシュを管理するソフトウェアでも使用される</p></li><li><p>TTLが経過すると、キャッシュされたデータが無効化されるなどの処理が行われる</p></li></ul></li><li><p>例えば、商品情報をDBから取得する処理があるとする</p>
<ul><li><p>毎回DBにアクセスすると、DBサーバーに負荷がかかる</p></li><li><p>一度取得した商品情報をRedisなどにキャッシュする</p></li><li><p>キャッシュにTTLを設定しておく</p></li><li><p>TTLの有効期間中はキャッシュされたデータを使用する</p></li><li><p>TTLが経過した後は、必要に応じて再度DBからデータを取得する</p></li></ul></li><li><p>RedisにおけるTTLの設定例</p>
<p><code>SET customer:1001 &quot;sample&quot; EX 300</code></p>
<ul><li><p>customer:1001というキーにデータを保存する</p></li><li><p>EX 300によって有効期間を300秒（5分）に設定する</p></li></ul></li><li><p>残りの有効期間を確認するコマンド</p>
<p>TTL customer:1001</p>
<ul><li><p>残りの有効期間が秒単位で返される</p></li><li><p>-1が返された場合は、有効期限が設定されていない</p></li><li><p>-2が返された場合は、対象のキーが存在しない</p></li></ul></li><li><p>注意点</p>
<ul><li><p>TTLの有効期間中は、DB上のデータが変更されても古いキャッシュが使用される可能性がある</p></li><li><p>データの更新時に関連するキャッシュを削除するなど、キャッシュの整合性についても考慮する必要がある</p></li></ul></li></ul>`,
      },
      {
        Title: "IP通信におけるTTL",
        Html: `<ul><li><p>IP通信におけるTTLとは</p>
<ul><li><p>IPv4パケットがネットワーク上を永久に転送され続けることを防ぐための仕組み</p></li><li><p>DNSやキャッシュのTTLとは異なり、現在の一般的なIP通信では、主にルーターを経由できる回数を制限するために使用される</p></li></ul></li><li><p>なぜ必要なのか</p>
<ul><li><p>ネットワークのルーティング設定などに問題があると、パケットが複数のルーター間を繰り返し転送される可能性がある</p></li><li><p>このような状態をルーティングループと呼ぶ</p></li><li><p>パケットが永久に転送されると、ネットワークに負荷がかかり続けてしまう</p></li><li><p>そこでTTLを使用して、転送回数を制限する</p></li></ul></li><li><p>IP通信におけるTTLの仕組み</p>
<ul><li><p>送信元の端末がIPパケットにTTLを設定する</p></li><li><p>ルーターを経由する際に、通常はTTLの値が1ずつ減少する</p></li><li><p>TTLが0になると、パケットは破棄される</p></li><li><p>通常は送信元にICMPのTime Exceededというエラーが返される</p></li></ul></li><li><p>tracerouteとは</p>
<ul><li><p>通信先までに経由するルーターなどを調査するためのコマンド</p></li><li><p>IP通信におけるTTLの仕組みを利用している</p></li><li><p>Linuxではtraceroute、Windowsではtracertというコマンドが使用される</p></li></ul></li><li><p>ちなみにIPv6では、TTLに相当する項目をHop Limitと呼ぶ</p></li></ul>`,
      },
      {
        Title: "データベースにおけるTTL",
        Html: `<ul><li><p>データベースによっては、保存したデータに有効期限を設定することができる</p></li><li><p>有効期限が経過したデータを自動的に削除する機能などが存在する</p></li><li><p>MongoDBやAmazon DynamoDBなどに、このような機能が用意されている</p></li><li><p>使用例</p>
<ul><li><p>一時的な認証情報</p></li><li><p>有効期限付きのデータ</p></li><li><p>古いアクセスログ</p></li><li><p>一定期間のみ保存する通知情報</p></li></ul></li><li><p>ただし、有効期限が経過した瞬間に必ず削除されるとは限らない</p>
<ul><li><p>削除のタイミングはデータベースの仕様によって異なる</p></li><li><p>認証情報などについては、削除されているかどうかだけでなく、有効期限そのものも確認する必要がある</p></li></ul></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">使用される場面</th><th scope="col">TTLの役割</th></tr></thead><tbody><tr><td>DNS</td><td>DNSレコードのキャッシュ可能な時間を管理する</td></tr><tr><td>Redisなど</td><td>キャッシュやキーの有効期間を管理する</td></tr><tr><td>IPv4通信</td><td>パケットの転送回数などを制限する</td></tr><tr><td>データベース</td><td>保存されたデータの有効期限などを管理する</td></tr></tbody></table></div>
<ul><li><p>使用される場面によって意味合いは異なるが、情報などがいつまでも存在し続けないように管理するという考え方は共通している</p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-33",
    Title: "ストアドとは",
    CategoryId: "database",
    IntroHtml: `<ul><li><p>ストアドとは</p>
<ul><li><p>ストアドプロシージャ（Stored Procedure）の略称として使用されることが多い</p></li><li><p>複数のSQL文や処理などをまとめ、データベース側に登録しておくことができる仕組み</p></li><li><p>登録したストアドプロシージャは、名称を指定することで呼び出すことができる</p></li><li><p>引数を受け取ったり、処理結果を返却したりすることもできる</p></li><li><p>要は、DB側に登録しておくことができる関数やメソッドのようなもの</p></li></ul></li><li><p>ストアドプロシージャで行える主な処理</p>
<ul><li><p>データの取得</p></li><li><p>データの登録・更新・削除</p></li><li><p>複数のSQL文の実行</p></li><li><p>条件分岐</p></li><li><p>繰り返し処理</p></li><li><p>計算処理</p></li><li><p>トランザクション制御</p></li><li><p>例外処理</p></li><li><p>他のストアドプロシージャの呼び出し</p></li><li><p>使用できる機能や構文はDBMSによって異なる</p></li></ul></li><li><p>なぜストアドプロシージャを使用するのか</p>
<ul><li><p>例えば、複数のアプリケーションで同じ集計処理を使用しているとする</p></li><li><p>各アプリケーションに同じSQL文を記述している場合、集計仕様が変更されるたびに各アプリケーションを修正する必要がある</p></li><li><p>そこで、共通するDB処理をストアドプロシージャとしてDB側に登録しておく</p></li><li><p>各アプリケーションはストアドプロシージャを呼び出すだけで良くなる</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "ストアドプロシージャの作成方法",
        Html: `<ul><li><p>SQL Serverにおけるストアドプロシージャの例</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE PROCEDURE dbo.GetCustomer
    @CustomerId INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        CustomerId
        ,CustomerName
        ,Address
    FROM
        dbo.Customers
    WHERE
        CustomerId = @CustomerId;
END;</code></pre></div></li><li><p>上記のストアドプロシージャの内容</p>
<ul><li><p>dbo.GetCustomerという名称で登録する</p></li><li><p>CustomerIdを引数として受け取る</p></li><li><p>指定されたCustomerIdに対応する顧客情報を取得する</p></li></ul></li><li><p>ストアドプロシージャの実行方法</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>EXEC dbo.GetCustomer
    @CustomerId = 1001;</code></pre></div></li><li><p>SQL ServerではCREATE PROCEDUREを使用して新規作成する</p></li><li><p>ALTER PROCEDUREを使用して既存のストアドプロシージャを変更する</p></li><li><p>DROP PROCEDUREを使用して削除する</p></li><li><p>対応するバージョンであればCREATE OR ALTER PROCEDUREを使用することもできる</p></li></ul>`,
      },
      {
        Title: "ストアドプロシージャのメリット",
        Html: `<ul><li><ol><li><p>DB処理の共通化が行える</p></li></ol>
<ul><li><p>複数のアプリケーションから同じDB処理を呼び出すことができる</p></li><li><p>SQL文や処理の重複を減らすことができる</p></li></ul></li><li><ol><li><p>ネットワーク通信の回数を減らせる場合がある</p></li></ol>
<ul><li><p>アプリケーションからSQL文を何度も送信する代わりに、1回のストアドプロシージャの呼び出しで複数の処理を実行できる</p></li><li><p>APサーバーとDBサーバー間の通信回数を削減できる場合がある</p></li></ul></li><li><ol><li><p>実行計画を再利用できる場合がある</p></li></ol>
<ul><li><p>SQL Serverでは、ストアドプロシージャの実行計画をキャッシュして再利用することができる</p></li><li><p>SQL文の解析や実行計画の生成に必要となる負荷を抑えられる場合がある</p></li><li><p>ただし、通常のSQL文でも実行計画が再利用される場合がある</p></li><li><p>ストアドプロシージャだからといって必ず処理が高速になるわけではない</p></li></ul></li><li><ol><li><p>アクセス権限を管理しやすくなる場合がある</p></li></ol>
<ul><li><p>テーブルに対する直接的な操作権限を与えず、特定のストアドプロシージャの実行権限だけを与えるような構成が可能</p></li><li><p>利用者が実行できるDB操作を制限することができる</p></li><li><p>実際の権限管理の仕組みはDBMSや設定によって異なる</p></li></ul></li></ul>`,
      },
      {
        Title: "ストアドプロシージャのデメリット",
        Html: `<ul><li><ol><li><p>処理の全体像を把握しづらくなる場合がある</p></li></ol>
<ul><li><p>アプリケーション側のソースコードを確認するだけでは、実際にどのような処理が行われているのか分からない</p></li><li><p>DB側のストアドプロシージャについても調査する必要がある</p></li></ul></li><li><ol><li><p>バージョン管理が複雑になりやすい</p></li></ol>
<ul><li><p>アプリケーション側のコードとは別に、DB側の処理も管理する必要がある</p></li><li><p>開発環境と本番環境でストアドプロシージャの内容が異なると、不具合の原因となる可能性がある</p></li><li><p>CREATE PROCEDUREやALTER PROCEDUREなどのSQLファイルもGitで管理することが望ましい</p></li></ul></li><li><ol><li><p>DBMSへの依存度が高くなる</p></li></ol>
<ul><li><p>SQL ServerではT-SQL、Oracle DatabaseではPL/SQLなどが使用される</p></li><li><p>DBMSごとに使用できる構文や機能が異なる</p></li><li><p>別のDBMSに移行する際には、ストアドプロシージャの修正が必要となる場合がある</p></li></ul></li><li><ol><li><p>DBサーバーに処理が集中する可能性がある</p></li></ol>
<ul><li><p>業務ロジックなどを大量にストアドプロシージャに実装すると、DBサーバーのCPUやメモリなどを消費する</p></li><li><p>APサーバー側で処理を行った方が適切な場合もある</p></li></ul></li><li><ol><li><p>テストやデバッグが複雑になる場合がある</p></li></ol>
<ul><li><p>DBの状態や登録されているデータなどによって処理結果が変わる</p></li><li><p>アプリケーション側の単体テストだけでは動作を確認できない場合がある</p></li><li><p>検証用のDBやテストデータなどを用意する必要がある</p></li></ul></li></ul>`,
      },
      {
        Title: "ストアドプロシージャと関数の違い",
        Html: `<ul><li><p>SQL Serverを例とする</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">ストアドプロシージャ</th><th scope="col">ユーザー定義関数</th></tr></thead><tbody><tr><td>主な用途</td><td>一連のDB処理の実行</td><td>値やテーブルの返却</td></tr><tr><td>呼び出し方法</td><td>EXECなど</td><td>SELECTなどのSQL文内</td></tr><tr><td>引数</td><td>使用可能</td><td>使用可能</td></tr><tr><td>テーブルの更新</td><td>可能</td><td>原則不可</td></tr><tr><td>トランザクション制御</td><td>可能</td><td>制限される</td></tr><tr><td>結果セットの返却</td><td>可能</td><td>戻り値として値やテーブルを返す</td></tr></tbody></table></div></li><li><p>例えば、複数のテーブルを更新する一連の処理にはストアドプロシージャが利用できる</p></li><li><p>SQL文内で特定の計算結果を取得したい場合などにはユーザー定義関数が利用できる</p></li><li><p>ただし、DBMSによって仕様が異なるため注意</p></li></ul>`,
      },
      {
        Title: "どこまでストアドプロシージャに実装するべきなのか",
        Html: `<ul><li><p>一概にすべてのDB処理をストアドプロシージャとして実装すれば良いというわけではない</p></li><li><p>大量のデータに対する集計処理など、DB側で完結させた方が効率的な処理もある</p></li><li><p>複雑な業務ロジックなど、アプリケーション側で管理した方が保守しやすい処理もある</p></li><li><p>DBへの依存度や保守性、処理速度、テストの行いやすさなどを考慮して判断すること</p></li><li><p>参考サイト</p>
<ul><li><p><a href="https://learn.microsoft.com/ja-jp/sql/relational-databases/stored-procedures/stored-procedures-database-engine" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/sql/relational-databases/stored-procedures/stored-procedures-database-engine</a></p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-34",
    Title: "トリガーとは",
    CategoryId: "database",
    IntroHtml: `<ul><li><p>トリガーとは</p>
<ul><li><p>Triggerと記述する</p></li><li><p>特定のイベントが発生した際に、自動的に処理を実行するための仕組み</p></li><li><p>データベースでは、テーブルに対するINSERT、UPDATE、DELETEなどをきっかけとして処理を実行するトリガーがよく使用される</p></li><li><p>ストアドプロシージャは明示的に呼び出すことで実行されるが、トリガーは設定されたイベントの発生に伴って自動的に実行される</p></li><li><p>要は、特定のDB操作が行われたら、自動的に別の処理を実行してくれる仕組み</p></li></ul></li><li><p>トリガーの主な用途</p>
<ul><li><p>データの変更履歴を保存する</p></li><li><p>監査ログを記録する</p></li><li><p>特定の業務ルールに違反する更新を制限する</p></li><li><p>関連するテーブルのデータを更新する</p></li><li><p>更新日時などを自動的に設定する</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "SQL Serverにおけるトリガーの種類",
        Html: `<ul><li><p>DMLトリガー</p>
<ul><li><p>INSERT、UPDATE、DELETEなどのデータ操作をきっかけとして実行される</p></li></ul></li><li><p>DDLトリガー</p>
<ul><li><p>CREATE、ALTER、DROPなどのデータベース構造に関する操作をきっかけとして実行される</p></li></ul></li><li><p>LOGONトリガー</p>
<ul><li><p>SQL Serverへのログインなどをきっかけとして実行される</p></li></ul></li><li><p>一般的な業務システムではDMLトリガーを見かけることが多い</p></li></ul>`,
      },
      {
        Title: "AFTERトリガーとINSTEAD OFトリガー",
        Html: `<ul><li><p>AFTERトリガー</p>
<ul><li><p>対象となるINSERT、UPDATE、DELETEなどが正常に実行された後に処理を行う</p></li><li><p>データの変更履歴や監査ログの登録などに利用できる</p></li><li><p>ただし、トランザクションのコミットが完了した後という意味ではない</p></li></ul></li><li><p>INSTEAD OFトリガー</p>
<ul><li><p>本来実行されるはずだったINSERT、UPDATE、DELETEなどの代わりに、トリガー内の処理を実行する</p></li><li><p>独自の更新処理を定義する場合などに使用される</p></li></ul></li><li><p>PostgreSQLやMySQLなどにはBEFOREトリガーも存在する</p>
<ul><li><p>対象となる操作が実行される前に処理を行う</p></li><li><p>SQL Serverには同じ形式のBEFOREトリガーは存在しない</p></li><li><p>トリガーの仕様はDBMSによって異なるので注意</p></li></ul></li></ul>`,
      },
      {
        Title: "トリガーの作成例",
        Html: `<ul><li><p>例えば、Customersテーブルのデータが更新された際に、顧客情報の変更履歴を別のテーブルへ保存するとする</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE TRIGGER dbo.TRG_Customers_Update
ON dbo.Customers
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO dbo.CustomerUpdateLogs
    (
        CustomerId
        ,BeforeCustomerName
        ,AfterCustomerName
        ,UpdatedAt
    )
    SELECT
        I.CustomerId
        ,D.CustomerName
        ,I.CustomerName
        ,SYSDATETIME()
    FROM
        inserted AS I
    INNER JOIN
        deleted AS D
        ON I.CustomerId = D.CustomerId;
END;</code></pre></div></li><li><p>上記のトリガーの処理内容</p>
<ul><li><p>Customersテーブルに対してUPDATEが実行される</p></li><li><p>更新前と更新後の顧客情報を取得する</p></li><li><p>CustomerUpdateLogsテーブルに変更履歴を登録する</p></li><li><p>アプリケーション側でログの登録処理を記述していなくても、自動的に実行される</p></li><li><p>上記はCustomerIdが更新されないことを前提とした例</p></li></ul></li></ul>`,
      },
      {
        Title: "inserted・deletedとは",
        Html: `<ul><li><p>SQL ServerのDMLトリガー内で使用できる特殊な論理テーブル</p></li><li><p>データの変更前や変更後の情報を取得するために使用する</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">操作</th><th scope="col">inserted</th><th scope="col">deleted</th></tr></thead><tbody><tr><td>INSERT</td><td>登録されたデータ</td><td>なし</td></tr><tr><td>UPDATE</td><td>更新後のデータ</td><td>更新前のデータ</td></tr><tr><td>DELETE</td><td>なし</td><td>削除前のデータ</td></tr></tbody></table></div></li><li><p>UPDATEの場合はinsertedとdeletedの両方を参照することができる</p></li><li><p>これにより、変更前と変更後の値を比較することができる</p></li></ul>`,
      },
      {
        Title: "トリガーを実装する際の注意点",
        Html: `<ul><li><p>SQL ServerのDMLトリガーは、基本的に1レコードごとではなくSQL文単位で実行される</p></li><li><p>例えば、以下のSQLを実行したとする</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>UPDATE dbo.Customers
SET
    IsActive = 0
WHERE
    IsDeleted = 1;</code></pre></div></li><li><p>更新対象となるレコードが100件存在する場合、insertedやdeletedにも複数件のデータが含まれる</p></li><li><p>そのため、トリガー内では1件しかデータが存在しないという前提で実装してはいけない</p></li><li><p>複数件のデータが処理されることを想定して実装する必要がある</p></li></ul>`,
      },
      {
        Title: "トリガーのメリット",
        Html: `<ul><li><ol><li><p>処理を自動化できる</p></li></ol>
<ul><li><p>特定のDB操作に伴って必要な処理を自動的に実行できる</p></li></ul></li><li><ol><li><p>アプリケーションに依存せず処理を実行できる</p></li></ol>
<ul><li><p>C#、PHPなど、どのアプリケーションからDBを更新しても同じトリガーが動作する</p></li><li><p>SQL Server Management Studioなどから直接UPDATEを実行した場合にも動作する</p></li></ul></li><li><ol><li><p>監査ログなどの登録漏れを防ぎやすい</p></li></ol>
<ul><li><p>アプリケーションごとに変更履歴の登録処理を実装する必要がなくなる</p></li></ul></li><li><ol><li><p>データの整合性を維持するために利用できる</p></li></ol>
<ul><li><p>通常の制約だけでは表現できない処理などを実装できる</p></li><li><p>ただし、PRIMARY KEY、FOREIGN KEY、CHECK制約などで対応できる場合は、そちらを優先的に検討する</p></li></ul></li></ul>`,
      },
      {
        Title: "トリガーのデメリット",
        Html: `<ul><li><ol><li><p>処理の流れが分かりづらくなる</p></li></ol>
<ul><li><p>アプリケーション側では単純なUPDATE文を実行しているだけでも、DB側で別の処理が実行されている場合がある</p></li><li><p>ソースコードやSQL文を確認するだけでは、実際に実行される処理を把握できないことがある</p></li></ul></li><li><ol><li><p>パフォーマンスが低下する可能性がある</p></li></ol>
<ul><li><p>本来のINSERTやUPDATEなどに加え、トリガー内の処理も実行する必要がある</p></li><li><p>大量のデータを更新する際などに影響が出やすい</p></li></ul></li><li><ol><li><p>障害調査が難しくなる</p></li></ol>
<ul><li><p>アプリケーション側の処理に問題がなくても、トリガー内の処理でエラーが発生している可能性がある</p></li><li><p>SQL ServerのDMLトリガーは元の操作と同じトランザクション内で実行される</p></li><li><p>トリガー内で発生したエラーなどによって、元の更新処理も失敗する場合がある</p></li></ul></li><li><ol><li><p>トリガーが連鎖する場合がある</p></li></ol>
<ul><li><p>Aテーブルの更新によってトリガーが実行される</p></li><li><p>AテーブルのトリガーがBテーブルを更新する</p></li><li><p>Bテーブルのトリガーがさらに別の処理を実行する</p></li><li><p>このように処理が連鎖すると、影響範囲を把握しづらくなる</p></li><li><p>再帰や連鎖の動作についてはDBMSや設定によって異なる</p></li></ul></li></ul>`,
      },
      {
        Title: "ストアドプロシージャとトリガーの違い",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">ストアドプロシージャ</th><th scope="col">トリガー</th></tr></thead><tbody><tr><td>実行のきっかけ</td><td>明示的な呼び出し</td><td>特定のイベントの発生</td></tr><tr><td>引数</td><td>使用可能</td><td>通常は直接渡さない</td></tr><tr><td>主な用途</td><td>DB処理の共通化など</td><td>イベントに伴う自動処理</td></tr><tr><td>処理の追跡</td><td>比較的行いやすい</td><td>複雑になりやすい</td></tr><tr><td>実行のタイミング</td><td>呼び出し元で制御する</td><td>トリガーの定義による</td></tr></tbody></table></div>`,
      },
      {
        Title: "トリガーを使用する際に意識すること",
        Html: `<ul><li><p>トリガーは便利だが、処理が自動的に実行されるという特徴が、逆に保守性を低下させる原因にもなる</p></li><li><p>複雑な業務ロジックを安易にトリガーへ実装しないこと</p></li><li><p>どのテーブルにどのようなトリガーが存在するのかをドキュメントなどで管理する</p></li><li><p>トリガーの定義もGitなどでバージョン管理する</p></li><li><p>トリガーを使用する必要があるのか、アプリケーション側やDBの制約などで対応できないのかを検討すること</p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-35",
    Title: "DBにおけるインデックスとは",
    CategoryId: "database",
    IntroHtml: `<ul><li><p>インデックスとは</p>
<ul><li><p>Indexと記述する</p></li><li><p>データベースに保存されているデータを効率的に検索するための仕組み</p></li><li><p>日本語では索引という意味</p></li><li><p>テーブルとは別に検索に使用するためのデータ構造などを用意することで、目的のデータを効率的に取得できるようにする</p></li><li><p>要は、本の巻末にある索引のようなもの</p></li></ul></li><li><p>なぜインデックスが必要なのか</p>
<ul><li><p>例えば、100万件の顧客情報が登録されているテーブルから、特定の顧客を検索するとする</p></li><li><p>適切なインデックスが存在しない場合、目的のデータを探すためにテーブル全体を読み取る必要がある場合がある</p></li><li><p>インデックスが存在する場合は、インデックスを利用して目的のデータが存在する場所を効率的に特定できる</p></li><li><p>これにより、DBが読み取る必要のあるデータ量を減らすことができる</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "インデックスの作成方法",
        Html: `<ul><li><p>例えば、CustomersテーブルのCustomerNameというカラムにインデックスを作成する</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE INDEX IX_Customers_CustomerName
ON dbo.Customers (CustomerName);</code></pre></div></li><li><p>CREATE INDEXを使用することでインデックスを作成できる</p></li><li><p>IX_Customers_CustomerNameはインデックスの名称</p>
<ul><li><p>IXはインデックスを表す接頭辞として使用されることがある</p></li><li><p>必ずIXを付けなければならないというわけではない</p></li></ul></li><li><p>インデックスを作成することで、以下のような検索処理が高速化される可能性がある</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    CustomerId
    ,CustomerName
FROM
    dbo.Customers
WHERE
    CustomerName = N&#39;えじ男太郎&#39;;</code></pre></div></li><li><p>インデックスを作成したからといって、必ずインデックスが使用されるわけではない</p></li><li><p>DBMSがデータ件数や検索条件などを考慮して、インデックスを使用するべきか判断する</p></li></ul>`,
      },
      {
        Title: "インデックスの内部構造について",
        Html: `<ul><li><p>一般的なリレーショナルデータベースでは、B-treeやB+treeなどのデータ構造がインデックスに利用されている</p></li><li><p>SQL Serverの一般的な行ストアインデックスでは、B+tree構造が使用されている</p></li><li><p>データを階層的に管理することで、目的のデータを効率的に探すことができる</p></li><li><p>主な構成要素</p>
<ul><li><p>ルートノード</p>
<ul><li><p>ツリー構造の最上位に位置する</p></li></ul></li><li><p>中間ノード</p>
<ul><li><p>検索対象となる範囲などに応じて、次に参照するノードを判断する</p></li></ul></li><li><p>リーフノード</p>
<ul><li><p>ツリー構造の最下位に位置する</p></li><li><p>インデックスの種類に応じて、データ本体やデータの格納場所などの情報を保持する</p></li></ul></li></ul></li><li><p>すべてのデータを先頭から順番に確認するのではなく、階層構造をたどることで検索対象を絞り込んでいく</p></li></ul>`,
      },
      {
        Title: "クラスター化インデックスと非クラスター化インデックス",
        Html: `<ul><li><p>SQL Serverには主に以下の2種類の行ストアインデックスが存在する</p></li><li><p>クラスター化インデックス（Clustered Index）</p>
<ul><li><p>インデックスのキーに従ってテーブルのデータを論理的に整理するインデックス</p></li><li><p>リーフレベルにテーブルのデータ本体が存在する</p></li><li><p>1つのテーブルに対して1つしか作成することができない</p></li><li><p>SQL Serverでは、PRIMARY KEYを作成した際にクラスター化インデックスが作成される場合が多い</p>
<ul><li><p>ただし、PRIMARY KEYとクラスター化インデックスは別の概念</p></li><li><p>PRIMARY KEYに非クラスター化インデックスを使用することもできる</p></li></ul></li></ul></li><li><p>非クラスター化インデックス（Nonclustered Index）</p>
<ul><li><p>テーブルのデータ本体とは別に検索用のデータ構造を用意するインデックス</p></li><li><p>検索に使用するキーや、データ本体を参照するための情報などを保持する</p></li><li><p>1つのテーブルに対して複数作成することができる</p></li><li><p>WHERE句やJOIN句などで頻繁に使用されるカラムに対して作成することが多い</p></li></ul></li><li><p>クラスター化インデックスが存在しないテーブルをヒープ（Heap）と呼ぶ</p></li><li><p>なお、クラスター化インデックスが存在していても、SELECT文の取得結果が必ずキーの順番になるわけではない</p>
<ul><li><p>取得結果の並び順を保証したい場合はORDER BYを使用すること</p></li></ul></li></ul>`,
      },
      {
        Title: "複合インデックスとは",
        Html: `<ul><li><p>複数のカラムを組み合わせて作成するインデックスのこと</p></li><li><p>例えば、所属コードと顧客コードを組み合わせて検索することが多い場合、以下のようなインデックスを作成することができる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE INDEX IX_Customers_DepartmentId_CustomerId
ON dbo.Customers
(
    DepartmentId
    ,CustomerId
);</code></pre></div></li><li><p>以下のようなSQL文で利用される可能性がある</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    CustomerId
    ,CustomerName
FROM
    dbo.Customers
WHERE
    DepartmentId = 10
    AND CustomerId = 1001;</code></pre></div></li><li><p>複合インデックスでは、カラムを指定する順番が重要となる</p></li><li><p>上記のインデックスの場合、DepartmentIdを先頭のキーとしてデータが整理される</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">検索条件</th><th scope="col">インデックスの利用しやすさ</th></tr></thead><tbody><tr><td>DepartmentIdのみ</td><td>利用しやすい</td></tr><tr><td>DepartmentIdとCustomerId</td><td>利用しやすい</td></tr><tr><td>CustomerIdのみ</td><td>効率的な絞り込みには利用しづらい</td></tr></tbody></table></div></li><li><p>先頭のキーを検索条件に含めていないからといって、インデックスが絶対に使用されないというわけではない</p></li><li><p>インデックス全体を読み取ることで、テーブル全体を読み取るよりも効率的になる場合などもある</p></li><li><p>WHERE句内に記述する条件の順番ではなく、インデックスに定義したキーの順番が重要となる</p></li></ul>`,
      },
      {
        Title: "ユニークインデックスとは",
        Html: `<ul><li><p>インデックスのキーとなる値の重複を制限するインデックス</p></li><li><p>例えば、社員番号の重複を許可したくない場合などに使用できる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE UNIQUE INDEX UX_Employees_EmployeeCode
ON dbo.Employees (EmployeeCode);</code></pre></div></li><li><p>データの検索効率を向上させるだけでなく、データの整合性を維持するためにも使用できる</p></li><li><p>ただし、業務上の一意性を定義する場合はUNIQUE制約の使用も検討する</p></li></ul>`,
      },
      {
        Title: "カバリングインデックスとは",
        Html: `<ul><li><p>SQL文の実行に必要なカラムがすべて含まれているインデックスのこと</p></li><li><p>インデックスだけで必要なデータを取得できるため、テーブルのデータ本体を追加で参照する必要がなくなる場合がある</p></li><li><p>例えば、以下のようなSQL文が頻繁に実行されているとする</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    CustomerName
    ,Address
FROM
    dbo.Customers
WHERE
    CustomerCode = &#39;C0001&#39;;</code></pre></div></li><li><p>SQL ServerではINCLUDEを使用して、検索用のキーとは別に取得対象となるカラムをインデックスに含めることができる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE INDEX IX_Customers_CustomerCode
ON dbo.Customers (CustomerCode)
INCLUDE
(
    CustomerName
    ,Address
);</code></pre></div></li><li><p>CustomerCodeを使用して検索する</p></li><li><p>CustomerNameとAddressについてもインデックスから取得することができる</p></li><li><p>これにより、データ本体への追加アクセスを削減できる場合がある</p></li></ul>`,
      },
      {
        Title: "インデックスはどのようなカラムに作成するべきなのか",
        Html: `<ul><li><p>以下のようなカラムはインデックスの作成候補となる</p>
<ul><li><p>WHERE句で頻繁に使用されるカラム</p></li><li><p>JOIN句の結合条件として頻繁に使用されるカラム</p></li><li><p>ORDER BY句で頻繁に使用されるカラム</p></li><li><p>GROUP BY句で頻繁に使用されるカラム</p></li><li><p>データの重複を許可したくないカラム</p></li></ul></li><li><p>ただし、上記に該当するカラムすべてにインデックスを作成すれば良いというわけではない</p></li><li><p>SQL文の実行頻度や検索条件、データ件数、データの分布などを考慮して判断する必要がある</p></li></ul>`,
      },
      {
        Title: "選択性（Selectivity）とは",
        Html: `<ul><li><p>検索条件によって、どれくらいデータを絞り込めるかという考え方</p></li><li><p>例えば、100万件のレコードが登録されているテーブルが存在するとする</p>
<ul><li><p>顧客ID</p>
<ul><li><p>顧客ごとに異なる値が設定されている</p></li><li><p>特定の顧客IDを指定すれば1件程度に絞り込むことができる</p></li></ul></li><li><p>削除フラグ</p>
<ul><li><p>0または1の値しか存在しない</p></li><li><p>ほとんどのデータが0の場合、0を検索しても大量のレコードが対象となる</p></li></ul></li></ul></li><li><p>一般的に、少数のレコードに絞り込める検索条件ではインデックスによる効果が得られやすい</p></li><li><p>反対に、大量のレコードを取得する場合は、インデックスを経由するよりもテーブル全体を読み取った方が効率的になることもある</p></li><li><p>削除フラグなどの値の種類が少ないカラムでも、データの分布や複合インデックス、フィルター選択されたインデックスなどによっては有効な場合がある</p></li></ul>`,
      },
      {
        Title: "インデックスのメリット",
        Html: `<ul><li><p>データの検索処理を高速化できる場合がある</p></li><li><p>JOINによる結合処理を効率化できる場合がある</p></li><li><p>ソートや集計処理を効率化できる場合がある</p></li><li><p>DBから読み取る必要のあるデータ量を削減できる</p></li><li><p>ユニークインデックスによって値の重複を制限できる</p></li></ul>`,
      },
      {
        Title: "インデックスのデメリット",
        Html: `<ul><li><ol><li><p>データの登録・更新・削除にかかる処理が増える</p></li></ol>
<ul><li><p>INSERT、UPDATE、DELETEなどによってデータが変更された際には、関連するインデックスについても更新が必要となる</p></li><li><p>インデックスが多いほど、データの更新処理に負荷がかかる場合がある</p></li></ul></li><li><ol><li><p>ストレージを消費する</p></li></ol>
<ul><li><p>非クラスター化インデックスなどはデータ本体とは別に管理される</p></li><li><p>インデックスを増やすほど、追加の保存領域が必要となる</p></li></ul></li><li><ol><li><p>インデックス自体の管理が必要になる</p></li></ol>
<ul><li><p>データの増減や検索条件の変化によって、適切なインデックスも変わる場合がある</p></li><li><p>使用されていないインデックスが大量に存在すると、不要な負荷が発生する可能性がある</p></li></ul></li><li><ol><li><p>必ず検索速度が向上するわけではない</p></li></ol>
<ul><li><p>インデックスの構成や取得するデータ量などによっては、期待した効果が得られない場合もある</p></li></ul></li></ul>`,
      },
      {
        Title: "結局のところインデックスは多い方が良いのか",
        Html: `<ul><li><p>そんなことはない</p></li><li><p>インデックスは検索処理を高速化するために使用されるが、更新処理やストレージなどにコストが発生する</p></li><li><p>参照処理が多いテーブルと、登録・更新処理が多いテーブルでは、適切なインデックスの構成も異なる</p></li><li><p>要は、検索速度と更新速度、保存容量などのバランスを考慮して作成する必要がある</p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-36",
    Title: "ビューとマテビューについて",
    CategoryId: "database",
    IntroHtml: ``,
    Sections: [
      {
        Title: "ビューとは",
        Html: `<ul><li><p>ビューとは</p>
<ul><li><p>SELECT文などによって定義された仮想的なテーブルのこと</p></li><li><p>複数のテーブルを結合した結果や、特定の条件で絞り込んだデータなどを、1つのテーブルのように扱うことができる</p></li><li><p>一般的なビューはSQL文の定義をDB側に保存しているだけであり、取得結果のデータ自体を別途保存しているわけではない</p></li><li><p>要は、よく使用するSELECT文に名称を付けて、テーブルのように参照できるようにしたもの</p></li></ul></li><li><p>なぜビューを使用するのか</p>
<ul><li><p>例えば、顧客情報を取得する際に、顧客マスタと所属マスタを毎回結合する必要があるとする</p></li></ul>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    dbo.Customers AS C
INNER JOIN
    dbo.Departments AS D
    ON C.DepartmentId = D.DepartmentId
WHERE
    C.IsDeleted = 0;</code></pre></div>
<ul><li><p>同じSQL文を複数箇所に記述すると、結合条件や抽出条件が変更された際に修正漏れが発生する可能性がある</p></li><li><p>そこで、上記のSQL文をビューとして登録する</p></li></ul></li></ul>`,
      },
      {
        Title: "ビューの作成方法",
        Html: `<ul><li><p>SQL Serverにおける作成例</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE VIEW dbo.V_CustomerList
AS
SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    dbo.Customers AS C
INNER JOIN
    dbo.Departments AS D
    ON C.DepartmentId = D.DepartmentId
WHERE
    C.IsDeleted = 0;</code></pre></div></li><li><p>作成したビューは通常のテーブルと同じようにSELECT文で参照できる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    CustomerId
    ,CustomerName
    ,DepartmentName
FROM
    dbo.V_CustomerList;</code></pre></div></li><li><p>ビューに対してWHERE句を指定することもできる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    CustomerId
    ,CustomerName
FROM
    dbo.V_CustomerList
WHERE
    CustomerId = 1001;</code></pre></div></li><li><p>元となるテーブルのデータが更新された場合、通常のビューを参照した際にも更新内容が反映される</p></li><li><p>データの取得結果はトランザクションの分離レベルなどにも影響を受ける</p></li></ul>`,
      },
      {
        Title: "ビューのメリット",
        Html: `<ul><li><ol><li><p>複雑なSQL文を簡略化できる</p></li></ol>
<ul><li><p>複数のテーブルを結合するSQL文などを毎回記述する必要がなくなる</p></li></ul></li><li><ol><li><p>SQL文の共通化が行える</p></li></ol>
<ul><li><p>共通する結合条件や抽出条件などをビュー側で管理できる</p></li><li><p>仕様変更時の修正箇所を減らせる場合がある</p></li></ul></li><li><ol><li><p>アクセス権限を管理しやすくなる</p></li></ol>
<ul><li><p>利用者にテーブル全体を参照させるのではなく、特定のカラムやレコードのみを含むビューを公開することができる</p></li><li><p>例えば、個人情報を含むテーブルから、個人情報を除いたビューを作成するなど</p></li></ul></li><li><ol><li><p>テーブルの構造を隠すことができる</p></li></ol>
<ul><li><p>アプリケーション側は、複数のテーブルがどのように結合されているのかを意識せずにデータを取得できる</p></li><li><p>テーブル構造が変更された場合でも、ビュー側で吸収できる場合がある</p></li></ul></li></ul>`,
      },
      {
        Title: "ビューのデメリット",
        Html: `<ul><li><ol><li><p>ビューを使用したからといって処理速度が向上するわけではない</p></li></ol>
<ul><li><p>通常のビューは取得結果を保存していない</p></li><li><p>ビューを参照する際には、定義されているSQL文などをもとに処理が行われる</p></li></ul></li><li><ol><li><p>処理の全体像を把握しづらくなる場合がある</p></li></ol>
<ul><li><p>ビューの名称だけでは、どのテーブルにアクセスしているのか分からない</p></li><li><p>ビューの定義についても調査する必要がある</p></li></ul></li><li><ol><li><p>ビューを多重に使用すると構造が複雑になる</p></li></ol>
<ul><li><p>AというビューがBというビューを参照する</p></li><li><p>BというビューがCというビューを参照する</p></li><li><p>Cというビューが複数のテーブルを参照する</p></li><li><p>このような構造になると、依存関係や修正時の影響範囲を把握しづらくなる</p></li><li><p>ビューが複雑になることで、SQL文の最適化が難しくなる場合もある</p></li></ul></li><li><ol><li><p>データの更新に制限がある</p></li></ol>
<ul><li><p>ビューを経由して元となるテーブルを更新できる場合もある</p></li><li><p>ただし、集計処理や複数テーブルの結合などを含むビューでは更新に制限がある場合が多い</p></li><li><p>更新可能な条件はDBMSによって異なる</p></li></ul></li></ul>`,
      },
      {
        Title: "マテビューとは",
        Html: `<ul><li><p>マテビューとは</p>
<ul><li><p>マテリアライズドビューの略称</p></li><li><p>SQL文の定義だけでなく、そのSQL文を実行した結果も保存しておくビューのこと</p></li><li><p>日本語では実体化ビューなどと呼ばれる</p></li><li><p>通常のビューとは異なり、事前に取得・集計したデータなどを保存しておくことができる</p></li><li><p>要は、時間のかかるSQL文をあらかじめ実行し、その結果を保存しておく仕組み</p></li></ul></li><li><p>なぜマテビューが必要なのか</p>
<ul><li><p>例えば、数百万件の売上データから月別・店舗別の売上金額を集計するとする</p></li><li><p>集計結果を表示するたびに大量のデータを読み取って計算すると、DBサーバーに負荷がかかる</p></li><li><p>そこで、集計結果をマテビューとして事前に保存しておく</p></li><li><p>アプリケーション側は保存済みの集計結果を取得するだけで良くなる</p></li><li><p>これにより、集計処理にかかる時間を削減できる場合がある</p></li></ul></li></ul>`,
      },
      {
        Title: "マテビューの作成方法",
        Html: `<ul><li><p>PostgreSQLにおける作成例</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE MATERIALIZED VIEW MV_MonthlySales
AS
SELECT
    DATE_TRUNC(&#39;month&#39;, SaleDate) AS SaleMonth
    ,StoreId
    ,SUM(Amount) AS TotalAmount
FROM
    Sales
GROUP BY
    DATE_TRUNC(&#39;month&#39;, SaleDate)
    ,StoreId;</code></pre></div></li><li><p>作成したマテビューを参照する</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    SaleMonth
    ,StoreId
    ,TotalAmount
FROM
    MV_MonthlySales;</code></pre></div></li><li><p>PostgreSQLでは、以下のSQL文を使用してマテビューの内容を再生成することができる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>REFRESH MATERIALIZED VIEW MV_MonthlySales;</code></pre></div></li><li><p>PostgreSQLのマテビューでは、元となるテーブルを更新しても、マテビューの内容が自動的に更新されるわけではない</p></li><li><p>定期的なバッチ処理などによってマテビューの更新を行うことができる</p></li></ul>`,
      },
      {
        Title: "マテビューのメリット",
        Html: `<ul><li><p>複雑な結合処理や集計処理を毎回行う必要がなくなる</p></li><li><p>データの取得処理を高速化できる場合がある</p></li><li><p>同じ集計結果を繰り返し取得する場合に有効</p></li><li><p>大量のデータを対象とする帳票やダッシュボードなどで使用できる</p></li></ul>`,
      },
      {
        Title: "マテビューのデメリット",
        Html: `<ul><li><p>元となるテーブルと保存済みのデータに差異が発生する場合がある</p>
<ul><li><p>更新方式によっては、最新のデータが取得できない</p></li></ul></li><li><p>取得結果を保存するためのストレージが必要となる</p></li><li><p>マテビューの内容を更新するための処理が必要となる</p></li><li><p>更新処理によってDBサーバーに負荷がかかる場合がある</p></li><li><p>リアルタイム性が求められる処理では、更新方式などを考慮する必要がある</p></li></ul>`,
      },
      {
        Title: "SQL Serverにおけるマテビュー",
        Html: `<ul><li><p>SQL Serverでは、PostgreSQLのようにCREATE MATERIALIZED VIEWという構文を使用することはできない</p></li><li><p>その代わりに、インデックス付きビュー（Indexed View）という仕組みが存在する</p></li><li><p>ビューに対して一意のクラスター化インデックスを作成することで、ビューの結果をDB内に実体として保持することができる</p></li><li><p>インデックス付きビューの作成例</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>CREATE VIEW dbo.V_CustomerCountByDepartment
WITH SCHEMABINDING
AS
SELECT
    DepartmentId
    ,COUNT_BIG(*) AS CustomerCount
FROM
    dbo.Customers
GROUP BY
    DepartmentId;
GO

CREATE UNIQUE CLUSTERED INDEX
    IX_V_CustomerCountByDepartment
ON dbo.V_CustomerCountByDepartment
(
    DepartmentId
);</code></pre></div></li><li><p>WITH SCHEMABINDINGとは</p>
<ul><li><p>ビューと参照先のテーブルなどの構造を関連付けるための設定</p></li><li><p>ビューの定義に影響するようなテーブル構造の変更を制限する</p></li><li><p>インデックス付きビューを作成するための条件の1つ</p></li></ul></li><li><p>COUNT_BIG(*)とは</p>
<ul><li><p>レコード数を取得するための集計関数</p></li><li><p>COUNTとは異なり、bigint型の値を返す</p></li><li><p>SQL ServerでGROUP BYを含むインデックス付きビューを作成する場合などに必要となる</p></li></ul></li><li><p>SQL Serverのインデックス付きビューは、元となるテーブルのデータが更新された際に関連する内容も維持・更新される</p></li><li><p>PostgreSQLのマテビューのように、定期的にREFRESHを実行する方式とは異なる</p></li><li><p>参照処理が高速になる可能性がある反面、元となるテーブルの更新処理には追加の負荷がかかる</p></li><li><p>注意点</p>
<ul><li><p>インデックス付きビューの作成には、SETオプションや使用できるSQL構文などに様々な制約が存在する</p></li><li><p>上記は構文を理解するための簡略化した例</p></li><li><p>実際に作成する際にはSQL Serverの公式ドキュメントを確認すること</p></li></ul></li></ul>`,
      },
      {
        Title: "DBMSによるマテビューの違い",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">DBMS</th><th scope="col">マテビューに関連する機能</th></tr></thead><tbody><tr><td>PostgreSQL</td><td>マテリアライズドビュー</td></tr><tr><td>Oracle Database</td><td>マテリアライズドビュー</td></tr><tr><td>SQL Server</td><td>インデックス付きビュー</td></tr><tr><td>MySQL</td><td>標準的なマテリアライズドビュー機能は存在しない</td></tr></tbody></table></div>
<ul><li><p>DBMSによって更新方法や利用できる構文などが異なる</p></li><li><p>MySQLなどでは、集計結果を別のテーブルに保存し、定期的に更新することで似た仕組みを実装することもできる</p></li></ul>`,
      },
      {
        Title: "ビューとマテビューの違い",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">通常のビュー</th><th scope="col">マテビュー</th></tr></thead><tbody><tr><td>SQL文の定義</td><td>保存する</td><td>保存する</td></tr><tr><td>SQL文の実行結果</td><td>原則保存しない</td><td>保存する</td></tr><tr><td>参照時の処理</td><td>元テーブルなどから取得</td><td>保存済みの結果を取得</td></tr><tr><td>データの鮮度</td><td>元テーブルの状態に依存</td><td>更新方式に依存</td></tr><tr><td>追加ストレージ</td><td>比較的少ない</td><td>必要となる</td></tr><tr><td>参照速度</td><td>定義されているSQL文などによる</td><td>高速化できる場合がある</td></tr><tr><td>更新処理</td><td>原則不要</td><td>再生成や自動維持などが必要</td></tr><tr><td>主な用途</td><td>SQL文の共通化・簡略化</td><td>集計処理などの高速化</td></tr></tbody></table></div>`,
      },
      {
        Title: "ビュー・マテビュー・ストアドプロシージャの違い",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">機能</th><th scope="col">主な役割</th></tr></thead><tbody><tr><td>ビュー</td><td>SQL文を仮想的なテーブルとして扱う</td></tr><tr><td>マテビュー</td><td>SQL文の実行結果を保存して利用する</td></tr><tr><td>ストアドプロシージャ</td><td>一連のDB処理を登録して呼び出す</td></tr><tr><td>トリガー</td><td>特定のイベントに伴って処理を実行する</td></tr><tr><td>インデックス</td><td>データへのアクセスを効率化する</td></tr></tbody></table></div></ul>`,
      },
    ],
  },
  {
    Id: "note-37",
    Title:
      "「INNER JOINの方がLEFT JOINより早いんだから極力そっちを使ってよ」← なんで？",
    CategoryId: "database",
    IntroHtml: ``,
    Sections: [
      {
        Title: "そもそもINNER JOINとLEFT JOINの違い",
        Html: `<ul><li><p>INNER JOIN</p>
<ul><li><p>内部結合とも呼ばれる</p></li><li><p>結合条件に一致するデータのみを取得する</p></li><li><p>結合先に対応するデータが存在しない場合、そのレコードは取得されない</p></li></ul></li><li><p>LEFT JOIN</p>
<ul><li><p>LEFT OUTER JOINとも記述する</p></li><li><p>左外部結合と呼ばれる</p></li><li><p>左側のテーブルについては、結合条件に一致するデータが存在しない場合でも取得する</p></li><li><p>右側のテーブルに対応するデータが存在しない場合、右側のカラムの値はNULLとなる</p></li></ul></li></ul>`,
      },
      {
        Title: "具体例",
        Html: `<ul><li><p>以下のような顧客マスタと所属マスタが存在するとする</p></li><li><p>顧客マスタ（Customers）</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">CustomerId</th><th scope="col">CustomerName</th><th scope="col">DepartmentId</th></tr></thead><tbody><tr><td>1</td><td>えじ男</td><td>10</td></tr><tr><td>2</td><td>えじ助</td><td>20</td></tr><tr><td>3</td><td>恵島</td><td>NULL</td></tr><tr><td>4</td><td>小松えじ</td><td>30</td></tr></tbody></table></div></li><li><p>所属マスタ（Departments）</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">DepartmentId</th><th scope="col">DepartmentName</th></tr></thead><tbody><tr><td>10</td><td>営業部</td></tr><tr><td>20</td><td>開発部</td></tr></tbody></table></div></li><li><p>この例では、所属マスタに存在しない所属コードも顧客マスタに登録できる構成を想定している</p></li><li><p>INNER JOINを使用した場合</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    Customers AS C
INNER JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId;</code></pre></div></li><li><p>取得結果</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">CustomerId</th><th scope="col">CustomerName</th><th scope="col">DepartmentName</th></tr></thead><tbody><tr><td>1</td><td>えじ男</td><td>営業部</td></tr><tr><td>2</td><td>えじ助</td><td>開発部</td></tr></tbody></table></div></li><li><p>恵島と小松えじについては、所属マスタに対応するデータが存在しないため取得されない</p></li><li><p>LEFT JOINを使用した場合</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    Customers AS C
LEFT JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId;</code></pre></div></li><li><p>取得結果</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">CustomerId</th><th scope="col">CustomerName</th><th scope="col">DepartmentName</th></tr></thead><tbody><tr><td>1</td><td>えじ男</td><td>営業部</td></tr><tr><td>2</td><td>えじ助</td><td>開発部</td></tr><tr><td>3</td><td>恵島</td><td>NULL</td></tr><tr><td>4</td><td>小松えじ</td><td>NULL</td></tr></tbody></table></div></li><li><p>所属マスタに対応するデータが存在しない場合でも、顧客情報は取得される</p></li><li><p>上記の取得結果の並び順は説明用のものであり、実際に順番を保証する場合にはORDER BYが必要となる</p></li></ul>`,
      },
      {
        Title: "なぜINNER JOINの方が高速になりやすいと言われているのか",
        Html: `<ul><li><p>主に以下のような理由が存在する</p></li><li><ol><li><p>結合条件に一致しないレコードを除外できる</p></li></ol>
<ul><li><p>INNER JOINでは、結合条件に一致するデータだけを取得すれば良い</p></li><li><p>LEFT JOINでは、右側のテーブルに一致するデータが存在しない場合でも、左側のレコードを取得する必要がある</p></li><li><p>結果として、INNER JOINの方が後続の処理対象となるレコード数を減らせる場合がある</p></li><li><p>取得件数が少なくなれば、ソートや集計、ネットワーク通信などの負荷も減る可能性がある</p></li></ul></li><li><ol><li><p>オプティマイザによる最適化の自由度が高い</p></li></ol>
<ul><li><p>INNER JOINは結合するテーブルの順番などを変更しても、同じ結果を取得できる場合が多い</p></li><li><p>そのため、DBMSが効率的な結合順序を検討しやすい</p></li><li><p>一方でLEFT JOINは、左側のテーブルのレコードを保持する必要がある</p></li><li><p>結合する順番を安易に変更すると取得結果が変わってしまう場合がある</p></li><li><p>そのため、INNER JOINと比較して最適化の自由度が制限される場合がある</p></li></ul></li><li><ol><li><p>条件によっては早い段階で処理対象を絞り込める</p></li></ol>
<ul><li><p>複数のテーブルを結合する場合、取得対象となるレコードを早い段階で減らすことができれば、後続の結合処理の負荷を抑えられる</p></li><li><p>INNER JOINでは、このような最適化を行いやすい場合がある</p></li></ul></li></ul>`,
      },
      {
        Title: "LEFT JOINは必ず全件検索を行うのか",
        Html: `<ul><li><p>そんなことはない</p></li><li><p>LEFT JOINであっても、結合条件などに適切なインデックスが存在すれば、効率的に対応するデータを検索することができる</p></li><li><p>INNER JOINもLEFT JOINも、DBMSが様々な結合アルゴリズムを使用して処理を行う</p></li><li><p>LEFT JOINは遅いから必ずINNER JOINに変更した方が良いというわけではない</p></li></ul>`,
      },
      {
        Title: "オプティマイザとは",
        Html: `<ul><li><p>Query Optimizer（クエリオプティマイザ）とも呼ばれる</p></li><li><p>SQL文をどのような手順で実行すれば効率的なのかを判断するDBMSの機能</p></li><li><p>SQL文には、基本的に何のデータを取得したいのかを記述する</p></li><li><p>実際にどのテーブルから読み取るのか、どのインデックスを使用するのか、どのようにテーブルを結合するのかなどは、DBMSが判断する</p></li><li><p>オプティマイザが判断する主な内容</p>
<ul><li><p>どのインデックスを使用するか</p></li><li><p>インデックスを使用せずテーブル全体を読み取るか</p></li><li><p>どのテーブルから処理を開始するか</p></li><li><p>どのような順番でテーブルを結合するか</p></li><li><p>どの結合アルゴリズムを使用するか</p></li><li><p>並列処理を行うか</p></li><li><p>どのようにソートや集計を行うか</p></li></ul></li><li><p>要は、SQL文を効率的に実行するための手順を考えてくれる機能</p></li></ul>`,
      },
      {
        Title: "実行計画とは",
        Html: `<ul><li><p>Execution Planと記述する</p></li><li><p>DBMSがSQL文をどのような手順で実行するのかを表したもの</p></li><li><p>SQL文の記述内容が似ていても、実際の実行計画が異なる場合がある</p></li><li><p>SQLの処理速度について調査する際に非常に重要となる</p></li><li><p>実行計画から確認できる主な情報</p>
<ul><li><p>参照するテーブル</p></li><li><p>使用するインデックス</p></li><li><p>データへのアクセス方法</p></li><li><p>テーブルの結合順序</p></li><li><p>結合アルゴリズム</p></li><li><p>推定されるレコード件数</p></li><li><p>実際に処理されたレコード件数</p>
<ul><li><p>実際の実行計画などで確認できる</p></li></ul></li><li><p>ソートや集計などの処理</p></li><li><p>推定される処理コスト</p></li><li><p>パフォーマンスに関する警告</p></li></ul></li></ul>`,
      },
      {
        Title: "結合アルゴリズムについて",
        Html: `<ul><li><p>SQL Serverでは、主に以下のような結合アルゴリズムが使用される</p></li><li><p>Nested Loops Join</p>
<ul><li><p>一方のデータについて、もう一方のデータから結合条件に一致するものを探す方式</p></li><li><p>繰り返し処理を使用した結合のイメージ</p></li><li><p>一方のデータ件数が少なく、もう一方の結合キーに適切なインデックスが存在する場合などに有効</p></li><li><p>大量のデータを対象として何度も検索を行う場合には、処理負荷が高くなる可能性がある</p></li></ul></li><li><p>Hash Join</p>
<ul><li><p>結合に使用するキーなどをもとにハッシュテーブルを作成し、対応するデータを探す方式</p></li><li><p>大量のデータを等価結合する場合などに有効</p></li><li><p>インデックスが存在しない場合でも効率的に結合できる場合がある</p></li><li><p>ハッシュテーブルを作成するためのメモリが必要となる</p></li><li><p>メモリが不足した場合は、一時領域への書き込みなどが発生する可能性がある</p></li></ul></li><li><p>Merge Join</p>
<ul><li><p>結合するデータを結合キーの順番に整理し、順番に比較していく方式</p></li><li><p>両方のデータが適切な順番に並んでいる場合などに有効</p></li><li><p>適切なインデックスによって結合キーの順番でデータを取得できる場合は効率的に処理できる</p></li><li><p>事前にソート処理が必要となる場合は、その処理にも負荷がかかる</p></li></ul></li><li><p>Adaptive Join</p>
<ul><li><p>対応するSQL Serverのバージョンや実行モードなどでは、実行時のデータ件数に応じて結合方法を選択する仕組みも存在する</p></li></ul></li><li><p>注意点</p>
<ul><li><p>INNER JOINだからNested Loops Joinになる、LEFT JOINだからHash Joinになるというわけではない</p></li><li><p>INNER JOINやLEFT JOINは、どのような結合結果を取得するかという論理的な結合方法</p></li><li><p>Nested Loops JoinやHash Joinなどは、実際にどのような処理方法で結合するかという物理的な結合方法</p></li><li><p>論理的な結合方法と物理的な結合方法は別の概念</p></li></ul></li></ul>`,
      },
      {
        Title: "INNER JOINとLEFT JOINで速度差がほとんど発生しない場合",
        Html: `<ul><li><p>結合先に対応するデータが必ず存在する場合</p></li><li><p>結合条件に適切なインデックスが存在する場合</p></li><li><p>データ件数が少ない場合</p></li><li><p>DBMSが同等の実行計画を使用する場合</p></li><li><p>処理全体の中で結合処理にかかる時間が小さい場合</p></li><li><p>例えば、NOT NULL制約や外部キー制約によって結合先のデータが必ず存在することが保証されている場合、INNER JOINとLEFT JOINの取得結果が同じになることもある</p></li><li><p>SQL文や制約の内容によっては、DBMSが外部結合を内部結合に変換して処理する場合もある</p></li><li><p>LEFT JOINの方が高速になる場合もある</p>
<ul><li><p>選択された実行計画などによって処理時間が異なるため</p></li><li><p>結合方法の名称だけを見て処理速度を判断することはできない</p></li></ul></li></ul>`,
      },
      {
        Title: "LEFT JOINにおけるON句とWHERE句の違い",
        Html: `<ul><li><p>LEFT JOINを使用する際には、右側のテーブルに対する抽出条件をON句とWHERE句のどちらに記述するかによって取得結果が変わる場合がある</p></li><li><p>ON句に条件を記述する場合</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    Customers AS C
LEFT JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId
    AND D.IsActive = 1;</code></pre></div>
<ul><li><p>有効な所属情報のみを結合する</p></li><li><p>所属情報が存在しない場合や、所属が無効となっている場合でも、顧客情報は取得される</p></li><li><p>この場合、所属情報のカラムはNULLとなる</p></li></ul></li><li><p>WHERE句に条件を記述する場合</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    Customers AS C
LEFT JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId
WHERE
    D.IsActive = 1;</code></pre></div>
<ul><li><p>結合後に、有効な所属情報を持つレコードのみを取得する</p></li><li><p>所属情報が存在しない顧客についてはD.IsActiveがNULLとなる</p></li><li><p>NULLはD.IsActive = 1という条件を満たさないため、取得対象から除外される</p></li><li><p>結果として、以下のINNER JOINと同じ取得結果になる</p></li></ul>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    Customers AS C
INNER JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId
    AND D.IsActive = 1;</code></pre></div></li><li><p>このように、LEFT JOINを使用しているにもかかわらず、実質的にINNER JOINと同じ処理になっているSQL文も存在する</p></li><li><p>DBMSがこのような条件を認識し、内部的にINNER JOINへ変換することもある</p></li><li><p>条件を記述する場所は処理速度だけでなく、取得するデータの仕様を考慮して決定すること</p></li></ul>`,
      },
      {
        Title: "結合先にデータが存在しないレコードを取得したい場合",
        Html: `<ul><li><p>LEFT JOINは、結合先に対応するデータが存在しないレコードを取得する際にも利用できる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
FROM
    Customers AS C
LEFT JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId
WHERE
    D.DepartmentId IS NULL;</code></pre></div></li><li><p>所属マスタに対応するデータが存在しない顧客を取得できる</p></li><li><p>NULL判定には、結合先で本来NULLにならない主キーなどを使用することが望ましい</p></li><li><p>NOT EXISTSを使用して同様の処理を行うこともできる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
FROM
    Customers AS C
WHERE
    NOT EXISTS
    (
        SELECT
            1
        FROM
            Departments AS D
        WHERE
            D.DepartmentId = C.DepartmentId
    );</code></pre></div></li><li><p>存在しないデータを探すという目的が明確な場合は、NOT EXISTSの方が処理の意図を理解しやすいこともある</p></li><li><p>どちらが高速になるかは実行計画などによって異なる</p></li></ul>`,
      },
      {
        Title: "結局のところINNER JOINを優先して使用した方が良いのか",
        Html: `<ul><li><p>結合先に対応するデータが存在するレコードのみを取得する仕様であれば、INNER JOINを使用する</p></li><li><p>結合先に対応するデータが存在しない場合でも取得する必要があるのであれば、LEFT JOINを使用する</p></li><li><p>不要なLEFT JOINを使用しないという考え方自体は妥当</p></li><li><p>ただし、処理速度を理由として必要なLEFT JOINまでINNER JOINに変更してしまうのは問題</p></li><li><p>SQL文の正確性を確保したうえで、実行計画などを確認して処理速度の改善を行うこと</p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-38",
    Title: "RIGHT JOIN君の存在意義は一体",
    CategoryId: "database",
    IntroHtml: ``,
    Sections: [
      {
        Title: "RIGHT JOINとは",
        Html: `<ul><li><p>RIGHT OUTER JOINとも記述する</p></li><li><p>日本語では右外部結合と呼ばれる</p></li><li><p>LEFT JOINとは逆に、右側のテーブルを基準としてデータを取得する</p></li><li><p>左側のテーブルに対応するデータが存在しない場合でも、右側のテーブルのデータは取得される</p></li><li><p>左側のテーブルに対応するデータが存在しない場合は、左側のカラムの値がNULLとなる</p></li></ul>`,
      },
      {
        Title: "RIGHT JOINの使用例",
        Html: `<ul><li><p>以下のような顧客マスタと所属マスタが存在するとする</p></li><li><p>顧客マスタ（Customers）</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">CustomerId</th><th scope="col">CustomerName</th><th scope="col">DepartmentId</th></tr></thead><tbody><tr><td>1</td><td>えじ男</td><td>10</td></tr><tr><td>2</td><td>えじ助</td><td>20</td></tr><tr><td>3</td><td>恵島</td><td>20</td></tr></tbody></table></div></li><li><p>所属マスタ（Departments）</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">DepartmentId</th><th scope="col">DepartmentName</th></tr></thead><tbody><tr><td>10</td><td>営業部</td></tr><tr><td>20</td><td>開発部</td></tr><tr><td>30</td><td>総務部</td></tr></tbody></table></div></li><li><p>RIGHT JOINを使用して顧客情報と所属情報を取得する</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    Customers AS C
RIGHT JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId;</code></pre></div></li><li><p>取得結果</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">CustomerId</th><th scope="col">CustomerName</th><th scope="col">DepartmentName</th></tr></thead><tbody><tr><td>1</td><td>えじ男</td><td>営業部</td></tr><tr><td>2</td><td>えじ助</td><td>開発部</td></tr><tr><td>3</td><td>恵島</td><td>開発部</td></tr><tr><td>NULL</td><td>NULL</td><td>総務部</td></tr></tbody></table></div></li><li><p>総務部に所属する顧客が存在しない場合でも、総務部のデータは取得される</p></li><li><p>RIGHT JOINでは右側に記述したDepartmentsテーブルのレコードが保持されるため</p></li></ul>`,
      },
      {
        Title: "これってLEFT JOINでも良くない？",
        Html: `<ul><li><p>その通り</p></li><li><p>テーブルを記述する順番を逆にすることで、LEFT JOINを使用して同じ結合結果を取得することができる</p></li><li><p>RIGHT JOINを使用する場合</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    Customers AS C
RIGHT JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId;</code></pre></div></li><li><p>LEFT JOINを使用する場合</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
FROM
    Departments AS D
LEFT JOIN
    Customers AS C
    ON D.DepartmentId = C.DepartmentId;</code></pre></div></li><li><p>上記の2つのSQL文は同じデータを取得する</p></li><li><p>SELECT句で指定するカラムの順番も同じなので、出力されるカラムの構成も同じ</p></li><li><p>ただし、ORDER BYを指定していないため、取得結果の並び順まで同じになるとは限らない</p></li></ul>`,
      },
      {
        Title: "RIGHT JOINの方が遅いのか",
        Html: `<ul><li><p>RIGHT JOINだからといって、LEFT JOINよりも処理速度が遅くなるというわけではない</p></li><li><p>同等のSQL文であれば、DBMSのオプティマイザが同じような実行計画を選択する場合がある</p></li><li><p>RIGHT JOINを内部的にLEFT JOINと同等の形に変換して処理する場合もある</p></li><li><p>処理速度を理由としてRIGHT JOINを避ける必要があるとは限らない</p></li></ul>`,
      },
      {
        Title: "では、なぜLEFT JOINの方が使用されることが多いのか",
        Html: `<ul><li><p>主に可読性や記述方法の統一などの観点から、LEFT JOINを優先する考え方がある</p></li><li><p>例えば、顧客情報を基準として以下の情報を取得するとする</p>
<ul><li><p>所属情報</p></li><li><p>契約情報</p></li><li><p>担当者情報</p></li><li><p>住所情報</p></li></ul></li><li><p>LEFT JOINを使用する場合</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    C.CustomerId
    ,C.CustomerName
    ,D.DepartmentName
    ,CT.ContractName
    ,S.StaffName
    ,A.Address
FROM
    Customers AS C
LEFT JOIN
    Departments AS D
    ON C.DepartmentId = D.DepartmentId
LEFT JOIN
    Contracts AS CT
    ON C.ContractId = CT.ContractId
LEFT JOIN
    Staffs AS S
    ON C.StaffId = S.StaffId
LEFT JOIN
    Addresses AS A
    ON C.AddressId = A.AddressId;</code></pre></div></li><li><p>FROM句に記述されているCustomersが取得するデータの基準となっている</p></li><li><p>Customersに関連するデータを順番にLEFT JOINしていく構造となっているため、処理の意図が分かりやすい</p></li><li><p>LEFT JOINとRIGHT JOINを複雑に組み合わせると、どのテーブルのレコードが保持されるのかを把握しづらくなる場合がある</p></li></ul>`,
      },
      {
        Title: "RIGHT JOINが存在する理由",
        Html: `<ul><li><p>LEFT JOINに対して対称的な結合方法を提供している</p></li><li><p>SQL文を記述する際に、テーブルの順番を変更せず右側を基準とする結合を表現することができる</p></li><li><p>既存のSQL文の構成などによっては、RIGHT JOINを使用した方が意図を理解しやすい場合もある</p></li><li><p>LEFT JOINだけでは実現できない特別な結合機能を持っているというわけではない</p></li><li><p>プログラミング言語における以下のような違いに近い</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if (a &gt; b)
{
    ExecuteProcess();
}</code></pre></div>
<div class="code-block"><div class="code-language">csharp</div><pre><code>if (b &lt; a)
{
    ExecuteProcess();
}</code></pre></div></li><li><p>どちらも同じ条件を表現している</p></li><li><p>要は、同じ内容を別の方向から表現できるようになっているということ</p></li></ul>`,
      },
      {
        Title: "FULL OUTER JOINについて",
        Html: `<ul><li><p>LEFT JOINは左側のテーブルのレコードを保持する</p></li><li><p>RIGHT JOINは右側のテーブルのレコードを保持する</p></li><li><p>FULL OUTER JOINは両方のテーブルについて、結合先が存在しないレコードも保持する</p></li><li><p>例えば、旧システムと新システムの顧客データを比較する場合などに利用できる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    O.CustomerId AS OldCustomerId
    ,N.CustomerId AS NewCustomerId
    ,O.CustomerName AS OldCustomerName
    ,N.CustomerName AS NewCustomerName
FROM
    OldCustomers AS O
FULL OUTER JOIN
    NewCustomers AS N
    ON O.CustomerId = N.CustomerId;</code></pre></div></li><li><p>旧システムにしか存在しないデータを取得できる</p></li><li><p>新システムにしか存在しないデータを取得できる</p></li><li><p>両方のシステムに存在するデータを取得できる</p></li><li><p>データ移行後の比較処理などで利用できる</p></li><li><p>片方にしか存在しないデータのみを取得する例</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    O.CustomerId AS OldCustomerId
    ,N.CustomerId AS NewCustomerId
FROM
    OldCustomers AS O
FULL OUTER JOIN
    NewCustomers AS N
    ON O.CustomerId = N.CustomerId
WHERE
    O.CustomerId IS NULL
    OR N.CustomerId IS NULL;</code></pre></div></li><li><p>上記はCustomerIdが主キーなどのNULLにならないカラムであることを前提としている</p></li><li><p>FULL OUTER JOINは単純にテーブルの順番を入れ替えるだけではLEFT JOINに置き換えることができない</p></li><li><p>DBMSによってはFULL OUTER JOINに対応していない場合もある</p></li></ul>`,
      },
      {
        Title: "CROSS JOINとは",
        Html: `<ul><li><p>2つのテーブルのすべての組み合わせを取得する結合方法</p></li><li><p>直積やデカルト積と呼ばれることもある</p></li><li><p>例えば、商品マスタが100件、店舗マスタが20件存在する場合、両方のテーブルをCROSS JOINすると2000件のデータが生成される</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    P.ProductName
    ,S.StoreName
FROM
    Products AS P
CROSS JOIN
    Stores AS S;</code></pre></div></li><li><p>例えば、全店舗と全商品の組み合わせを作成したい場合などに利用できる</p></li><li><p>データ件数が多いテーブルをCROSS JOINすると、取得結果が膨大になる可能性があるので注意</p></li></ul>`,
      },
      {
        Title: "各JOINのまとめ",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">結合方法</th><th scope="col">取得するデータ</th></tr></thead><tbody><tr><td>INNER JOIN</td><td>結合条件に一致するデータ</td></tr><tr><td>LEFT JOIN</td><td>左側の全データと対応する右側のデータ</td></tr><tr><td>RIGHT JOIN</td><td>右側の全データと対応する左側のデータ</td></tr><tr><td>FULL OUTER JOIN</td><td>両側のデータ</td></tr><tr><td>CROSS JOIN</td><td>両側のデータのすべての組み合わせ</td></tr></tbody></table></div>
<ul><li><p>LEFT JOINやRIGHT JOINにおける全データとは、結合処理において保持される側のデータを指す</p></li><li><p>WHERE句などによって、最終的な取得結果から除外される場合はある</p></li><li><p>結合先に複数の対応するレコードが存在すれば、基準となるレコードについても複数行取得される</p></li></ul>`,
      },
      {
        Title: "まとめ：RIGHT JOIN君の存在意義",
        Html: `<ul><li><p>LEFT JOINと対称的な結合方法を提供している</p></li><li><p>右側のテーブルを基準とする結合をそのまま表現できる</p></li><li><p>ただし、テーブルの順番を逆にすればLEFT JOINで代替できる</p></li><li><p>プロジェクト内でLEFT JOINを優先するというコーディング規約を設けても、基本的には問題ない</p></li><li><p>RIGHT JOINを使用すると処理速度が低下するというわけではない</p></li><li><p>どちらを使用するかは主に可読性やSQL文の構造、プロジェクト内の方針などを考慮して判断する</p></li><li><p>でもまぁ別に要らない</p></li></ul>`,
      },
    ],
  },
  {
    Id: "note-39",
    Title: "環境変数とは",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>環境変数とは</p>
<ul><li><p>Environment Variableと記述する</p></li><li><p>OSやプログラムの実行環境などで管理される、名前と値の組み合わせで構成された情報のこと</p></li><li><p>プログラムは環境変数を参照することで、実行環境に関する情報や設定値などを取得することができる</p></li><li><p>要は、プログラムの外部で設定しておくことができる変数のようなもの</p></li><li><p>Windows、Linux、macOSなどで使用される</p></li></ul></li><li><p>環境変数に設定される情報の例</p>
<ul><li><p>OSに関する情報</p></li><li><p>ログインユーザーに関する情報</p></li><li><p>ホームディレクトリのパス</p></li><li><p>コマンドの検索先</p></li><li><p>アプリケーションの実行環境</p></li><li><p>データベースの接続情報</p></li><li><p>APIの接続先</p></li><li><p>APIキーなどの認証情報</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "なぜ環境変数が必要なのか",
        Html: `<ul><li><p>例えば、開発環境と本番環境で接続先のDBが異なるアプリケーションが存在するとする</p></li><li><p>ソースコード内にDBの接続先を直接記述している場合、環境が変わるたびにソースコードを修正する必要がある</p></li><li><p>そこで、DBの接続先を環境変数などで管理する</p></li><li><p>開発環境</p>
<div class="code-block"><div class="code-language">env</div><pre><code>DB_HOST=localhost
DB_DATABASE=development_db</code></pre></div></li><li><p>本番環境</p>
<div class="code-block"><div class="code-language">env</div><pre><code>DB_HOST=production-db
DB_DATABASE=production_db</code></pre></div></li><li><p>プログラム側ではDB_HOSTやDB_DATABASEという名前の設定値を取得する</p></li><li><p>これにより、ソースコードを変更することなく、実行環境に応じて接続先を切り替えることができる</p></li><li><p>要は、プログラムの処理と実行環境に依存する設定値を分離するためにも使用される</p></li></ul>`,
      },
      {
        Title: "環境変数の有効範囲について",
        Html: `<ul><li><p>環境変数は基本的にプロセス単位で保持される</p></li><li><p>プロセスとは、実行中のプログラムのこと</p></li><li><p>親プロセスから子プロセスを起動する際、通常は親プロセスの環境変数が子プロセスに引き継がれる</p></li><li><p>子プロセス側で環境変数を変更しても、通常は親プロセス側の環境変数には影響しない</p></li><li><p>OSやシェルの設定などによって、環境変数を永続的に設定することもできる</p></li><li><p>Windowsの場合</p>
<ul><li><p>プロセス単位の環境変数</p></li><li><p>ユーザー単位の環境変数</p></li><li><p>システム単位の環境変数</p></li><li><p>などが存在する</p></li></ul></li><li><p>Linuxの場合</p>
<ul><li><p>現在のシェルや、そこから起動したプロセスで利用できる環境変数</p></li><li><p>ユーザーのログイン時などに設定される環境変数</p></li><li><p>システム全体や特定のサービスに対して設定される環境変数</p></li><li><p>などが存在する</p></li></ul></li><li><p>環境変数を変更しても、既に起動しているプログラムに変更内容が即座に反映されるとは限らない</p></li><li><p>そのため、環境変数を変更した後にターミナルやアプリケーションなどを再起動する必要がある場合がある</p></li></ul>`,
      },
      {
        Title: "Windowsにおける環境変数の確認・設定方法",
        Html: `<ul><li><p>コマンドプロンプトの場合</p>
<div class="code-block"><div class="code-language">bat</div><pre><code>rem 環境変数の一覧を確認する
set

rem PATHの内容を確認する
echo %PATH%

rem 環境変数を一時的に設定する
set APP_ENV=development</code></pre></div></li><li><p>PowerShellの場合</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code># 環境変数の一覧を確認する
Get-ChildItem Env:

# PATHの内容を確認する
$env:PATH

# 環境変数を一時的に設定する
$env:APP_ENV = &quot;development&quot;</code></pre></div></li><li><p>永続的に環境変数を設定する場合は、Windowsのシステムの詳細設定などから設定することができる</p></li><li><p>setxコマンドを使用して設定することもできる</p>
<div class="code-block"><div class="code-language">bat</div><pre><code>setx APP_ENV development</code></pre></div>
<ul><li><p>setxで設定した値は、原則として新しく起動したプロセスから利用できる</p></li><li><p>現在起動しているコマンドプロンプトには即座に反映されない</p></li><li><p>PATHなどの既存の重要な環境変数をsetxで変更する際には、値の切り詰めなどに注意すること</p></li></ul></li></ul>`,
      },
      {
        Title: "Linuxにおける環境変数の確認・設定方法",
        Html: `<ul><li><p>環境変数の一覧を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>printenv</code></pre></div></li><li><p>特定の環境変数の値を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>printenv PATH</code></pre></div></li><li><p>シェル上で変数の値を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>echo &quot;$PATH&quot;</code></pre></div></li><li><p>環境変数を設定する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>export APP_ENV=development</code></pre></div></li><li><p>環境変数を削除する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>unset APP_ENV</code></pre></div></li><li><p>特定のコマンドに対してのみ環境変数を設定する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>APP_ENV=development dotnet run</code></pre></div>
<ul><li><p>dotnet runとして起動されるプロセスにAPP_ENVを設定する</p></li><li><p>現在のシェルの環境変数を永続的に変更しているわけではない</p></li></ul></li><li><p>exportで設定した環境変数は、基本的に現在のシェルや、そこから起動されるプロセスで利用できる</p></li><li><p>シェルを終了すると、そのシェル内で設定した環境変数も失われる</p></li></ul>`,
      },
      {
        Title: "Linuxで環境変数を永続的に設定するには？",
        Html: `<ul><li><p>シェルや利用目的などに応じて、以下のようなファイルに設定を記述する</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">ファイル</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>~/.bashrc</td><td>Bashの対話型シェルなどの設定</td></tr><tr><td>~/.profile</td><td>ユーザーのログイン時などの設定</td></tr><tr><td>~/.zshrc</td><td>Zshの対話型シェルの設定</td></tr><tr><td>/etc/environment</td><td>対応するログイン環境で共通して使用する環境変数の設定</td></tr><tr><td>/etc/profile</td><td>対応するログインシェルの共通設定</td></tr></tbody></table></div></li><li><p>例えば、Bashの設定ファイルに以下の内容を追記する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>export APP_ENV=development</code></pre></div></li><li><p>設定内容を現在のBashに反映する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>source ~/.bashrc</code></pre></div></li><li><p>ただし、すべてのプログラムが.bashrcを読み込むわけではない</p></li><li><p>systemdによって起動されるサービスなどでは、サービス側の設定で環境変数を指定する必要がある場合がある</p></li><li><p>/etc/environmentは通常のシェルスクリプトとは異なるため、exportなどを使用せず、名前と値の組み合わせを記述する</p></li></ul>`,
      },
      {
        Title: "PATHとは",
        Html: `<ul><li><p>PATHとは</p>
<ul><li><p>実行可能なプログラムなどを検索するディレクトリを指定する環境変数</p></li><li><p>WindowsやLinuxなどで使用される</p></li></ul></li><li><p>例えば、ターミナル上で以下のコマンドを実行するとする</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>git --version</code></pre></div></li><li><p>gitというコマンドの実体がどこに存在するのか、毎回フルパスで指定しているわけではない</p></li><li><p>PATHに登録されているディレクトリなどから、実行するプログラムを検索している</p></li><li><p>LinuxにおけるPATHの例</p>
<div class="code-block"><div class="code-language">text</div><pre><code>/usr/local/bin:/usr/bin:/bin</code></pre></div></li><li><p>Linuxではコロン（:）で複数のディレクトリを区切る</p></li><li><p>Windowsではセミコロン（;）で複数のディレクトリを区切る</p></li><li><p>LinuxでPATHにディレクトリを追加する例</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>export PATH=&quot;$PATH:$HOME/bin&quot;</code></pre></div></li><li><p>既存のPATHに新しいディレクトリを追加している</p></li><li><p>注意点</p>
<ul><li><p>PATHの内容を完全に上書きすると、既存のコマンドが実行できなくなる場合がある</p></li><li><p>PATHの検索順序によっては、意図していないプログラムが実行される可能性もある</p></li><li><p>信頼できないディレクトリをPATHに追加しないこと</p></li></ul></li><li><p>コマンドの実体を確認する方法</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>command -v git</code></pre></div>
<ul><li><p>Linuxのシェル上でgitコマンドがどのように解決されるかを確認できる</p></li></ul>
<div class="code-block"><div class="code-language">powershell</div><pre><code>Get-Command git</code></pre></div>
<ul><li><p>PowerShell上でgitコマンドの情報を確認できる</p></li></ul></li></ul>`,
      },
      {
        Title: "代表的な環境変数",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">環境変数</th><th scope="col">主な用途</th></tr></thead><tbody><tr><td>PATH</td><td>コマンドなどの検索先</td></tr><tr><td>HOME</td><td>Linuxなどにおけるユーザーのホームディレクトリ</td></tr><tr><td>USERPROFILE</td><td>Windowsにおけるユーザープロファイルのディレクトリ</td></tr><tr><td>USER</td><td>Linuxなどにおけるユーザー名</td></tr><tr><td>USERNAME</td><td>Windowsにおけるユーザー名</td></tr><tr><td>TEMP・TMP</td><td>一時ファイルの保存先など</td></tr><tr><td>LANG</td><td>言語やロケールの設定</td></tr><tr><td>JAVA_HOME</td><td>Javaのインストール先を指定するためなどに使用される</td></tr><tr><td>ASPNETCORE_ENVIRONMENT</td><td>ASP.NET Coreの実行環境を指定する</td></tr><tr><td>DOTNET_ENVIRONMENT</td><td>.NETのホスト環境などを指定する</td></tr></tbody></table></div>
<ul><li><p>環境変数の有無や使用方法はOSやソフトウェアによって異なる</p></li></ul>`,
      },
      {
        Title: ".envファイルとは",
        Html: `<ul><li><p>.envファイルとは</p>
<ul><li><p>アプリケーションの環境設定などを記述するためによく使用されるファイル</p></li><li><p>名前と値の組み合わせで設定値を記述する</p></li><li><p>LaravelやNode.jsを使用したアプリケーションなどで見かけることが多い</p></li></ul></li><li><p>.envファイルの記述例</p>
<div class="code-block"><div class="code-language">env</div><pre><code>APP_ENV=local
APP_DEBUG=true

DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=sample
DB_USERNAME=sample_user
DB_PASSWORD=sample_password</code></pre></div></li><li><p>.envファイルと環境変数は厳密には同じものではない</p>
<ul><li><p>環境変数はプロセスなどが保持している情報</p></li><li><p>.envファイルは設定値を記述しているテキストファイル</p></li><li><p>フレームワークやライブラリなどが.envファイルを読み込むことで、プログラムから設定値を利用できるようになる</p></li><li><p>.envファイルを作成しただけで、OSの環境変数に自動的に登録されるわけではない</p></li></ul></li></ul>`,
      },
      {
        Title: "C#から環境変数を取得する方法",
        Html: `<ul><li><p>Environment.GetEnvironmentVariableを使用する</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string? environment =
    Environment.GetEnvironmentVariable(&quot;APP_ENV&quot;);

Console.WriteLine(environment);</code></pre></div></li><li><p>指定した環境変数が存在しない場合はnullが返される</p></li><li><p>必須の環境変数が存在しない場合にエラーとする例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string apiUrl =
    Environment.GetEnvironmentVariable(&quot;API_URL&quot;)
    ?? throw new InvalidOperationException(
        &quot;API_URLが設定されていません。&quot;
    );</code></pre></div></li></ul>`,
      },
      {
        Title: "ASP.NET Coreにおける環境変数",
        Html: `<ul><li><p>ASP.NET Coreでは環境変数などを使用して実行環境や設定値を切り替えることができる</p></li><li><p>代表的な実行環境</p>
<ul><li><p>Development</p>
<ul><li><p>開発環境</p></li></ul></li><li><p>Staging</p>
<ul><li><p>検証環境など</p></li></ul></li><li><p>Production</p>
<ul><li><p>本番環境</p></li></ul></li></ul></li><li><p>実行環境に応じて、以下のような設定ファイルを使い分けることもできる</p>
<ul><li><p>appsettings.json</p></li><li><p>appsettings.Development.json</p></li><li><p>appsettings.Staging.json</p></li><li><p>appsettings.Production.json</p></li></ul></li><li><p>ASP.NET Coreでは、階層構造を持つ設定値を環境変数で指定する際に、ダブルアンダースコア（__）を使用できる</p></li><li><p>例えば以下のようなappsettings.jsonが存在するとする</p>
<div class="code-block"><div class="code-language">json</div><pre><code>{
    &quot;ApiSettings&quot;: {
        &quot;BaseUrl&quot;: &quot;https://development.example.com&quot;
    }
}</code></pre></div></li><li><p>環境変数で設定値を指定する例</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>export ApiSettings__BaseUrl=&quot;https://production.example.com&quot;</code></pre></div></li><li><p>プログラム側で設定値を取得する例</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>string? apiUrl =
    configuration[&quot;ApiSettings:BaseUrl&quot;];</code></pre></div></li><li><p>ASP.NET Coreの標準的な構成では、環境変数によってappsettings.jsonなどの設定値を上書きできる</p></li><li><p>設定値の優先順位は、構成プロバイダーの登録順序などによって異なる</p></li></ul>`,
      },
      {
        Title: "Laravelにおける環境変数",
        Html: `<ul><li><p>Laravelでは.envファイルを使用してアプリケーションの設定値を管理することが多い</p></li><li><p>configディレクトリ配下の設定ファイルなどでenv関数を使用して値を取得する</p>
<div class="code-block"><div class="code-language">php</div><pre><code>&#39;url&#39; =&gt; env(&#39;API_URL&#39;, &#39;https://example.com&#39;),</code></pre></div></li><li><p>config/services.phpなどに上記の設定を記述した場合、アプリケーション側ではconfig関数などを使用して取得できる</p>
<div class="code-block"><div class="code-language">php</div><pre><code>$apiUrl = config(&#39;services.url&#39;);</code></pre></div></li><li><p>Laravelでは設定値をキャッシュする仕組みが存在する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>php artisan config:cache</code></pre></div></li><li><p>設定キャッシュを使用している場合、.envファイルを変更しただけでは設定値が反映されないことがある</p></li><li><p>設定キャッシュを再生成するなどの対応が必要となる</p></li><li><p>そのため、env関数は原則として設定ファイル内で使用し、アプリケーション側ではconfig関数を使用することが推奨されている</p></li></ul>`,
      },
      {
        Title: "環境変数を使用するメリット",
        Html: `<ul><li><p>ソースコードを変更せずに設定値を変更できる</p></li><li><p>開発環境と本番環境などで設定値を切り替えやすい</p></li><li><p>環境に依存する情報とプログラムの処理を分離できる</p></li><li><p>DockerやCI/CDなどの仕組みと組み合わせやすい</p></li><li><p>機密情報をソースコード内に直接記述することを避けられる</p></li></ul>`,
      },
      {
        Title: "環境変数を使用する際の注意点",
        Html: `<ul><li><p>環境変数は暗号化された情報というわけではない</p></li><li><p>実行中のプロセスや管理者などから参照できる場合がある</p></li><li><p>デバッグ情報やログなどに出力される可能性もある</p></li><li><p>環境変数にパスワードなどを設定すれば、それだけで安全になるというわけではない</p></li><li><p>必要に応じてAWS Secrets Managerなどのシークレット管理サービスを使用する</p></li><li><p>機密情報が記述されている.envファイルはGitなどに登録しないこと</p></li><li><p>.gitignoreに設定を記述する</p>
<div class="code-block"><div class="code-language">gitignore</div><pre><code>.env</code></pre></div></li><li><p>一方で、必要な設定項目を他の開発者に共有するために.env.exampleなどを用意することがある</p>
<div class="code-block"><div class="code-language">env</div><pre><code>APP_ENV=local
DB_HOST=localhost
DB_DATABASE=
DB_USERNAME=
DB_PASSWORD=</code></pre></div></li><li><p>実際のパスワードやAPIキーなどは記述しない</p></li><li><p>.gitignoreに追加しても、既にGitで管理されているファイルや過去のコミット履歴から機密情報が消えるわけではない</p></li><li><p>機密情報を誤ってコミットした場合は、該当する認証情報の無効化や再発行なども必要となる</p></li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul><li><p>環境変数はプログラムの実行環境などで管理される名前と値の組み合わせ</p></li><li><p>プログラムの処理と設定値を分離するために使用される</p></li><li><p>PATHも代表的な環境変数の1つ</p></li><li><p>.envファイルは環境変数などの設定値を記述するためのファイル</p></li><li><p>開発環境と本番環境の切り替えなどに便利</p></li><li><p>環境変数を変更しても、既に起動しているプログラムには反映されない場合がある</p></li><li><p>環境変数自体が機密情報を暗号化してくれるわけではないので注意</p></li><li><p>参考サイト</p>
<ul><li><p><a href="https://learn.microsoft.com/ja-jp/dotnet/api/system.environment.getenvironmentvariable" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/dotnet/api/system.environment.getenvironmentvariable</a></p></li><li><p><a href="https://learn.microsoft.com/ja-jp/aspnet/core/fundamentals/configuration/" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/aspnet/core/fundamentals/configuration/</a></p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-40",
    Title: "トランザクションの分離レベルとは",
    CategoryId: "database",
    IntroHtml: `<ul><li><p>トランザクションの分離レベルとは</p>
<ul><li><p>Transaction Isolation Levelと記述する</p></li><li><p>複数のトランザクションが同時に実行される際に、他のトランザクションによるデータの変更などから、どの程度影響を受けないようにするかを定義するもの</p></li><li><p>要は、複数人が同時にDBを操作した場合に、お互いの処理をどこまで独立させるのかを設定する仕組み</p></li><li><p>分離レベルによって、データの整合性や同時実行性能などが変化する</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "そもそもトランザクションとは",
        Html: `<ul><li><p>複数の処理を1つの処理単位として扱うための仕組み</p></li><li><p>例えば、銀行口座間で1万円の送金を行う場合、以下の処理が必要となる</p>
<ul><li><ol><li><p>Aさんの口座から1万円を減らす</p></li></ol></li><li><ol><li><p>Bさんの口座に1万円を加える</p></li></ol></li></ul></li><li><p>1の処理が完了した後、2の処理でエラーが発生してしまうと、1万円が消失してしまう</p></li><li><p>そこで、これらの処理を1つのトランザクションとして扱う</p></li><li><p>すべての処理が正常に完了した場合のみ、変更内容を確定する</p></li><li><p>途中でエラーが発生した場合は、変更内容を取り消す</p></li><li><p>トランザクションに関連する主なSQL文</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">SQL文</th><th scope="col">意味</th></tr></thead><tbody><tr><td>BEGIN TRANSACTION</td><td>トランザクションを開始する</td></tr><tr><td>COMMIT</td><td>変更内容を確定する</td></tr><tr><td>ROLLBACK</td><td>変更内容を取り消す</td></tr></tbody></table></div></li><li><p>SQL Serverにおけるトランザクションの例</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>BEGIN TRANSACTION;

BEGIN TRY

    UPDATE
        Accounts
    SET
        Balance = Balance - 10000
    WHERE
        AccountId = 1;

    UPDATE
        Accounts
    SET
        Balance = Balance + 10000
    WHERE
        AccountId = 2;

    COMMIT TRANSACTION;

END TRY
BEGIN CATCH

    IF XACT_STATE() &lt;&gt; 0
    BEGIN
        ROLLBACK TRANSACTION;
    END;

    THROW;

END CATCH;</code></pre></div></li><li><p>上記はトランザクションを説明するための簡略化した例</p></li><li><p>実際の送金処理では、残高不足や口座の存在確認、同時更新への対策なども必要となる</p></li></ul>`,
      },
      {
        Title: "ACID特性とは",
        Html: `<ul><li><p>トランザクションに求められる4つの特性のこと</p></li><li><p>以下の4つの単語の頭文字を取ってACIDと呼ばれる</p></li><li><p>Atomicity（原子性）</p>
<ul><li><p>トランザクション内の処理がすべて成功するか、すべて取り消されること</p></li><li><p>一部の処理だけが確定してしまう状態を防ぐ</p></li></ul></li><li><p>Consistency（一貫性）</p>
<ul><li><p>トランザクションの実行前後で、データベースの整合性が維持されること</p></li><li><p>主キー制約や外部キー制約、業務上のルールなどに違反しない状態を維持する</p></li></ul></li><li><p>Isolation（独立性・分離性）</p>
<ul><li><p>複数のトランザクションが同時に実行されても、定められた分離レベルに従って互いの影響を制御すること</p></li><li><p>今回説明するトランザクションの分離レベルは、このIsolationに関係する</p></li></ul></li><li><p>Durability（永続性）</p>
<ul><li><p>コミットによって確定されたデータが、障害や再起動などが発生しても失われないこと</p></li><li><p>トランザクションログなどの仕組みによって実現される</p></li><li><p>ただし、DBMSの永続化設定などによって保証される範囲は異なる</p></li></ul></li></ul>`,
      },
      {
        Title: "なぜトランザクションの分離レベルが必要なのか",
        Html: `<ul><li><p>データベースは、複数のユーザーやアプリケーションから同時に操作されることがある</p></li><li><p>この際、あるユーザーが更新しているデータを別のユーザーが参照したり、複数のユーザーが同じデータを更新したりする可能性がある</p></li><li><p>何も制御を行わなければ、データの整合性に関する問題が発生する可能性がある</p></li><li><p>しかし、すべての処理が完全に終了するまで他のユーザーのDB操作を禁止してしまうと、処理効率が悪くなってしまう</p></li><li><p>そこで、トランザクションの分離レベルを設定することで、データの整合性と同時実行性能のバランスを取る</p></li></ul>`,
      },
      {
        Title: "同時実行によって発生する主な問題",
        Html: `<h5>1. ダーティリード（Dirty Read）</h5>
<ul><li><p>他のトランザクションで更新された、まだコミットされていないデータを読み取ってしまうこと</p></li><li><p>例えば、商品価格が1000円で登録されているとする</p>
<ul><li><ol><li><p>トランザクションAが商品価格を2000円に変更する</p></li></ol></li><li><ol><li><p>トランザクションAはまだコミットしていない</p></li></ol></li><li><ol><li><p>トランザクションBが商品価格を取得する</p></li></ol></li><li><ol><li><p>トランザクションBは2000円という値を取得する</p></li></ol></li><li><ol><li><p>トランザクションAでエラーが発生し、ロールバックされる</p></li></ol></li><li><ol><li><p>商品価格は1000円に戻る</p></li></ol></li></ul></li><li><p>トランザクションBは、最終的に確定されなかった2000円という値を取得してしまっている</p></li><li><p>このような現象をダーティリードと呼ぶ</p></li><li><p>業務システムにおいて、確定していない金額などを取得してしまうと問題になる可能性がある</p></li></ul>
<h5>2. ノンリピータブルリード（Non-repeatable Read）</h5>
<ul><li><p>同じトランザクション内で同じデータを複数回取得した際に、他のトランザクションによる更新などによって取得結果が変化してしまうこと</p></li><li><p>例えば、商品価格が1000円で登録されているとする</p>
<ul><li><ol><li><p>トランザクションAが商品価格を取得する</p></li></ol></li><li><ol><li><p>トランザクションAは1000円という値を取得する</p></li></ol></li><li><ol><li><p>トランザクションBが商品価格を2000円に変更する</p></li></ol></li><li><ol><li><p>トランザクションBがコミットする</p></li></ol></li><li><ol><li><p>トランザクションAが再度商品価格を取得する</p></li></ol></li><li><ol><li><p>トランザクションAは2000円という値を取得する</p></li></ol></li></ul></li><li><p>トランザクションAでは、自分自身でデータを変更していないにもかかわらず、同じデータを取得した結果が変化している</p></li><li><p>このような現象をノンリピータブルリードと呼ぶ</p></li><li><p>再現性のない読み取りなどと訳されることもある</p></li></ul>
<h5>3. ファントムリード（Phantom Read）</h5>
<ul><li><p>同じトランザクション内で同じ検索条件を使用してデータを取得した際に、他のトランザクションによる登録・削除などによって、検索結果に含まれるレコードが変化すること</p></li><li><p>例えば、営業部に所属する社員が10人存在するとする</p>
<ul><li><ol><li><p>トランザクションAが営業部の社員一覧を取得する</p></li></ol></li><li><ol><li><p>トランザクションAは10件のデータを取得する</p></li></ol></li><li><ol><li><p>トランザクションBが営業部に新しい社員を登録する</p></li></ol></li><li><ol><li><p>トランザクションBがコミットする</p></li></ol></li><li><ol><li><p>トランザクションAが再度営業部の社員一覧を取得する</p></li></ol></li><li><ol><li><p>トランザクションAは11件のデータを取得する</p></li></ol></li></ul></li><li><p>同じ検索条件を使用しているにもかかわらず、新しいレコードが検索結果に含まれている</p></li><li><p>このような現象をファントムリードと呼ぶ</p></li><li><p>既存レコードの更新によって検索条件を満たすようになった場合などにも発生する</p></li></ul>
<h5>4. ロストアップデート（Lost Update）</h5>
<ul><li><p>複数のトランザクションが同じデータを更新した際に、一方の更新内容が失われてしまうこと</p></li><li><p>例えば、商品の在庫数が10個であるとする</p>
<ul><li><ol><li><p>トランザクションAが在庫数10を取得する</p></li></ol></li><li><ol><li><p>トランザクションBも在庫数10を取得する</p></li></ol></li><li><ol><li><p>トランザクションAが在庫数を1個減らし、9に更新する</p></li></ol></li><li><ol><li><p>トランザクションBも取得済みの10という値から1個減らし、9に更新する</p></li></ol></li></ul></li><li><p>本来であれば在庫数は8になるべきだが、9となってしまう</p></li><li><p>どちらか一方の更新内容が失われている</p></li><li><p>このような現象をロストアップデートと呼ぶ</p></li><li><p>対策として以下のような方法が存在する</p>
<ul><li><p>適切なロックを取得する</p></li><li><p>楽観的排他制御を行う</p></li><li><p>更新処理を1つのSQL文で完結させる</p></li><li><p>適切なトランザクション分離レベルを使用する</p></li></ul></li><li><p>例えば、単純に在庫数を減らす処理であれば、現在の値をアプリケーション側に取得してから更新するのではなく、以下のように記述できる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>UPDATE
    Products
SET
    Stock = Stock - 1
WHERE
    ProductId = @ProductId
    AND Stock &gt; 0;</code></pre></div></li><li><p>在庫数が0より大きい場合にのみ更新する</p></li><li><p>更新件数を確認することで、更新が正常に行われたか判断できる</p></li><li><p>ただし、注文情報の登録なども伴う場合は、関連する処理全体のトランザクション管理が必要となる</p></li></ul>`,
      },
      {
        Title: "トランザクションの分離レベルの種類",
        Html: `<ul><li><p>SQL Serverでは、以下のような分離レベルが存在する</p>
<ul><li><p>READ UNCOMMITTED</p></li><li><p>READ COMMITTED</p></li><li><p>REPEATABLE READ</p></li><li><p>SERIALIZABLE</p></li><li><p>SNAPSHOT</p></li></ul></li></ul>
<h5>READ UNCOMMITTED</h5>
<ul><li><p>コミットされていないデータの読み取りを許可する分離レベル</p></li><li><p>分離性が低い</p></li><li><p>他のトランザクションによるデータ更新を待たずに取得できる場合がある</p></li><li><p>ダーティリードが発生する可能性がある</p></li><li><p>データの重複読み取りや読み取り漏れなどが発生する場合もある</p></li><li><p>データの正確性が重要な業務処理では、安易に使用するべきではない</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;</code></pre></div></li></ul>
<h5>READ COMMITTED</h5>
<ul><li><p>コミットされていないデータの読み取りを禁止する分離レベル</p></li><li><p>ダーティリードを防ぐことができる</p></li><li><p>ノンリピータブルリードやファントムリードは発生する可能性がある</p></li><li><p>SQL Serverにおけるデフォルトの分離レベル</p></li><li><p>データの整合性と同時実行性能のバランスを取るため、一般的なDB操作で使用される</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SET TRANSACTION ISOLATION LEVEL READ COMMITTED;</code></pre></div></li><li><p>SQL ServerではREAD_COMMITTED_SNAPSHOTというデータベース設定によって、読み取り時の内部的な動作が異なる</p>
<ul><li><p>OFFの場合</p>
<ul><li><p>主に共有ロックを使用して、コミットされていないデータの読み取りを防ぐ</p></li></ul></li><li><p>ONの場合</p>
<ul><li><p>行のバージョン管理を使用して、SQL文の開始時点におけるコミット済みデータを読み取る</p></li></ul></li></ul></li></ul>
<h5>REPEATABLE READ</h5>
<ul><li><p>一度読み取ったデータについて、トランザクションが終了するまで他のトランザクションによる変更を制限する分離レベル</p></li><li><p>ダーティリードとノンリピータブルリードを防ぐことができる</p></li><li><p>ただし、新しいレコードの追加などによるファントムリードは発生する可能性がある</p></li><li><p>SQL Serverでは読み取ったデータに対する共有ロックがトランザクションの終了まで維持される</p></li><li><p>READ COMMITTEDと比較して、他のトランザクションの更新処理が待機する可能性が高くなる</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;</code></pre></div></li></ul>
<h5>SERIALIZABLE</h5>
<ul><li><p>複数のトランザクションを実行した結果が、1つずつ順番に実行した場合と同等になるようにする分離レベル</p></li><li><p>SQL標準の4つの分離レベルの中では最も厳格な分離レベル</p></li><li><p>以下の問題を防ぐことができる</p>
<ul><li><p>ダーティリード</p></li><li><p>ノンリピータブルリード</p></li><li><p>ファントムリード</p></li></ul></li><li><p>SQL Serverではキーレンジロックなどを使用し、検索条件に該当する新しいデータの登録なども制限する</p></li><li><p>データの整合性を維持しやすい反面、ロックの待機やデッドロックなどが発生する可能性が高くなる場合がある</p></li><li><p>システムの同時実行性能についても考慮する必要がある</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;</code></pre></div></li></ul>
<h5>SNAPSHOT</h5>
<ul><li><p>行のバージョン管理を使用して、トランザクション開始時点のデータなどを参照する分離レベル</p></li><li><p>要は、トランザクション開始時点のデータの状態を維持して読み取る仕組み</p></li><li><p>他のトランザクションがデータを変更しても、同じトランザクション内では一貫したデータを参照できる</p></li><li><p>自分自身がトランザクション内で行った変更については参照できる</p></li><li><p>以下の問題を防ぐことができる</p>
<ul><li><p>ダーティリード</p></li><li><p>ノンリピータブルリード</p></li><li><p>ファントムリード</p></li></ul></li><li><p>メリット</p>
<ul><li><p>読み取り処理と更新処理の間で発生するロック待機を減らせる場合がある</p></li><li><p>トランザクション内で一貫したデータを参照できる</p></li></ul></li><li><p>デメリット</p>
<ul><li><p>行のバージョン情報を管理するための追加リソースが必要となる</p></li><li><p>他のトランザクションが変更したデータを更新しようとした場合などに、更新競合によるエラーが発生する可能性がある</p></li><li><p>更新競合が発生した場合は、トランザクションの再実行などを検討する必要がある</p></li></ul></li><li><p>SQL Serverで使用する場合は、対象のデータベースでALLOW_SNAPSHOT_ISOLATIONを有効にする必要がある</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SET TRANSACTION ISOLATION LEVEL SNAPSHOT;</code></pre></div></li><li><p>SNAPSHOTはSERIALIZABLEと完全に同じものではない</p></li><li><p>複数のトランザクションが異なるレコードを更新することで、業務上の整合性が崩れるライトスキュー（Write Skew）などが発生する場合がある</p></li><li><p>上記3種類の読み取りに関する問題が発生しないからといって、あらゆる同時実行上の問題を防げるわけではない</p></li></ul>`,
      },
      {
        Title: "各分離レベルの比較",
        Html: `<ul><li><p>SQL Serverを前提とした比較</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">分離レベル</th><th scope="col">ダーティリード</th><th scope="col">ノンリピータブルリード</th><th scope="col">ファントムリード</th></tr></thead><tbody><tr><td>READ UNCOMMITTED</td><td>発生する可能性あり</td><td>発生する可能性あり</td><td>発生する可能性あり</td></tr><tr><td>READ COMMITTED</td><td>防止</td><td>発生する可能性あり</td><td>発生する可能性あり</td></tr><tr><td>REPEATABLE READ</td><td>防止</td><td>防止</td><td>発生する可能性あり</td></tr><tr><td>SERIALIZABLE</td><td>防止</td><td>防止</td><td>防止</td></tr><tr><td>SNAPSHOT</td><td>防止</td><td>防止</td><td>防止</td></tr></tbody></table></div>
<ul><li><p>分離レベルが厳格になるほど、ロックによる待機などが増える場合がある</p></li><li><p>ただし、SNAPSHOTなどの行バージョン管理を使用する方式も存在するため、分離性が高いほど必ず低速になるというわけではない</p></li><li><p>DBMSによって各分離レベルの内部的な動作は異なる</p></li></ul>`,
      },
      {
        Title: "READ COMMITTED SNAPSHOTとSNAPSHOTの違い",
        Html: `<ul><li><p>SQL Serverには、名前が似ているため混同しやすい2つの仕組みが存在する</p></li></ul>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">READ COMMITTED SNAPSHOT（RCSI）</th><th scope="col">SNAPSHOT</th></tr></thead><tbody><tr><td>設定方法</td><td>データベース設定</td><td>DB設定と分離レベルの指定</td></tr><tr><td>データを参照する基準</td><td>SQL文の開始時点</td><td>トランザクションの開始時点</td></tr><tr><td>同じSELECT文の結果</td><td>実行するたびに変化する可能性あり</td><td>他のトランザクションの変更による影響を受けない</td></tr><tr><td>ダーティリード</td><td>防止</td><td>防止</td></tr><tr><td>ノンリピータブルリード</td><td>発生する可能性あり</td><td>防止</td></tr><tr><td>ファントムリード</td><td>発生する可能性あり</td><td>防止</td></tr></tbody></table></div>
<ul><li><p>RCSIはREAD COMMITTEDの読み取り方法を行バージョン管理に変更する設定</p></li><li><p>SNAPSHOTは独立したトランザクション分離レベル</p></li><li><p>要は、SQL文単位でデータの一貫性を維持するのか、トランザクション単位で維持するのかという違い</p></li></ul>`,
      },
      {
        Title: "C#からトランザクションの分離レベルを指定する方法",
        Html: `<ul><li><p>SqlConnectionのBeginTransactionメソッドなどを使用する際に、分離レベルを指定できる</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>using var transaction =
    connection.BeginTransaction(
        IsolationLevel.ReadCommitted
    );

try
{
    using var command = new SqlCommand(
        sql,
        connection,
        transaction
    );

    command.ExecuteNonQuery();

    transaction.Commit();
}
catch
{
    transaction.Rollback();

    throw;
}</code></pre></div></li><li><p>System.Data.IsolationLevelという列挙型を使用して分離レベルを指定する</p></li><li><p>主な設定値</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">設定値</th><th scope="col">対応する分離レベル</th></tr></thead><tbody><tr><td>ReadUncommitted</td><td>READ UNCOMMITTED</td></tr><tr><td>ReadCommitted</td><td>READ COMMITTED</td></tr><tr><td>RepeatableRead</td><td>REPEATABLE READ</td></tr><tr><td>Serializable</td><td>SERIALIZABLE</td></tr><tr><td>Snapshot</td><td>SNAPSHOT</td></tr></tbody></table></div></li><li><p>上記は既にDB接続が確立されていることを前提とした例</p></li><li><p>実際の実装ではロールバック自体が失敗する場合なども考慮すること</p></li></ul>`,
      },
      {
        Title: "WITH (NOLOCK)とは",
        Html: `<ul><li><p>SQL Serverで使用されるテーブルヒントの1つ</p></li><li><p>対象のテーブルについて、READ UNCOMMITTEDと同等の読み取りを行うために使用される</p>
<div class="code-block"><div class="code-language">sql</div><pre><code>SELECT
    CustomerId
    ,CustomerName
FROM
    Customers WITH (NOLOCK);</code></pre></div></li><li><p>他のトランザクションによるデータ更新を待たずに読み取れる場合がある</p></li><li><p>そのため、SQLの処理速度を改善する目的で使用されることがある</p></li><li><p>ただし、以下のような問題が発生する可能性がある</p>
<ul><li><p>コミットされていないデータを取得する</p></li><li><p>同じレコードを複数回取得する</p></li><li><p>存在するはずのレコードを取得できない</p></li><li><p>正確ではない集計結果を取得する</p></li></ul></li><li><p>NOLOCKという名称だが、すべてのロックを取得しなくなるというわけではない</p>
<ul><li><p>スキーマの安定性を維持するためのロックなどは取得される</p></li><li><p>そのため、NOLOCKを使用しても他の処理を待つ場合がある</p></li></ul></li><li><p>SQLの処理が遅いからといって、とりあえずNOLOCKを付ければ良いというわけではない</p></li><li><p>特に金額や在庫、契約情報などの正確性が求められる処理では注意すること</p></li></ul>`,
      },
      {
        Title: "デッドロックとは",
        Html: `<ul><li><p>複数のトランザクションが、お互いの処理が終了するのを待ち続けてしまう状態のこと</p></li><li><p>例えば以下のような状況</p>
<ul><li><ol><li><p>トランザクションAが顧客テーブルの特定のデータをロックする</p></li></ol></li><li><ol><li><p>トランザクションBが契約テーブルの特定のデータをロックする</p></li></ol></li><li><ol><li><p>トランザクションAが契約テーブルのデータを更新しようとする</p></li></ol></li><li><ol><li><p>トランザクションBが顧客テーブルのデータを更新しようとする</p></li></ol></li></ul></li><li><p>AはBが保持しているロックの解放を待っている</p></li><li><p>BはAが保持しているロックの解放を待っている</p></li><li><p>このままではどちらの処理も完了できない</p></li><li><p>SQL Serverではデッドロックを検出すると、一方のトランザクションを犠牲者として選択し、ロールバックする</p></li><li><p>犠牲者となった処理にはエラー番号1205などが返される</p></li><li><p>デッドロックの対策</p>
<ul><li><p>テーブルやレコードへのアクセス順序を可能な範囲で統一する</p></li><li><p>トランザクションを必要以上に長時間維持しない</p></li><li><p>適切なインデックスを使用する</p></li><li><p>必要のないロックを減らす</p></li><li><p>適切な分離レベルを使用する</p></li><li><p>デッドロック発生時のリトライ処理を検討する</p></li></ul></li></ul>`,
      },
      {
        Title: "楽観的排他制御と悲観的排他制御",
        Html: `<ul><li><p>悲観的排他制御</p>
<ul><li><p>他のユーザーとの更新競合が発生することを想定して、事前にロックなどを取得する方式</p></li><li><p>競合が発生する可能性が高い処理などで使用される</p></li><li><p>ロックによる待機時間が増える可能性がある</p></li></ul></li><li><p>楽観的排他制御</p>
<ul><li><p>他のユーザーとの更新競合は頻繁には発生しないという前提で処理を進める方式</p></li><li><p>更新時に、取得したデータが他のユーザーによって変更されていないかを確認する</p></li><li><p>SQL Serverではrowversionなどを使用して実装することができる</p></li></ul></li><li><p>例えば、画面上で顧客情報を編集する場合</p>
<ul><li><ol><li><p>Aさんが顧客情報を取得する</p></li></ol></li><li><ol><li><p>Bさんも同じ顧客情報を取得する</p></li></ol></li><li><ol><li><p>Aさんが顧客情報を更新する</p></li></ol></li><li><ol><li><p>Bさんが古い顧客情報をもとに更新しようとする</p></li></ol></li><li><ol><li><p>更新時にバージョンを確認し、既にAさんによって変更されていることを検知する</p></li></ol></li><li><ol><li><p>Bさんに再取得を促すなどの処理を行う</p></li></ol></li></ul></li><li><p>楽観的排他制御と悲観的排他制御は、トランザクションの分離レベルそのものとは異なる概念</p></li><li><p>ただし、データの同時更新による問題を防ぐという点で関連性がある</p></li></ul>`,
      },
      {
        Title: "結局のところどの分離レベルが良いのか",
        Html: `<ul><li><p>一概にどれが最適であるとは言えない</p></li><li><p>データの整合性や更新頻度、同時にアクセスするユーザー数などによって適切な分離レベルが異なる</p></li><li><p>SQL ServerではREAD COMMITTEDがデフォルトとなっているため、特別な要件がなければまずはこれを前提として考える</p></li><li><p>分離レベルを変更する際に考慮すること</p>
<ul><li><p>コミットされていないデータを参照しても問題ないのか</p></li><li><p>同じトランザクション内で取得結果が変化しても問題ないのか</p></li><li><p>複数のユーザーによる更新競合が発生する可能性があるのか</p></li><li><p>ロックによる待機時間をどの程度許容できるのか</p></li><li><p>行バージョン管理を使用した場合の負荷を許容できるのか</p></li></ul></li><li><p>分離レベルを高く設定するだけですべての業務上の整合性を保証できるわけではない</p></li><li><p>DBの制約や更新処理の実装、トランザクションの範囲なども考慮する必要がある</p></li><li><p>参考サイト</p>
<ul><li><p><a href="https://learn.microsoft.com/ja-jp/sql/t-sql/statements/set-transaction-isolation-level-transact-sql" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/sql/t-sql/statements/set-transaction-isolation-level-transact-sql</a></p></li><li><p><a href="https://learn.microsoft.com/ja-jp/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide</a></p></li><li><p><a href="https://learn.microsoft.com/ja-jp/sql/connect/ado-net/sql/snapshot-isolation-sql-server" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/sql/connect/ado-net/sql/snapshot-isolation-sql-server</a></p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-41",
    Title: "結局のところミドルウェアって何なのか",
    CategoryId: "infra",
    IntroHtml: `<ul><li><p>ミドルウェアとは</p>
<ul><li><p>Middlewareと記述する</p></li><li><p>OSとアプリケーションの間などに位置し、アプリケーションの実行に必要な共通機能などを提供するソフトウェアのこと</p></li><li><p>Middle（中間）とSoftware（ソフトウェア）を組み合わせた名称</p></li><li><p>要は、アプリケーションが必要とする機能を、アプリケーション自身がすべて実装しなくても良いように提供してくれるもの</p></li><li><p>ただし、ミドルウェアという用語の定義は比較的広く、使用される場面によって意味合いが異なる</p></li></ul></li></ul>`,
    Sections: [
      {
        Title: "そもそもソフトウェアの分類について",
        Html: `<ul><li><p>コンピューターで使用されるソフトウェアは、役割などによって以下のように分類されることがある</p></li><li><p>OS（Operating System）</p>
<ul><li><p>コンピューターのハードウェアやリソースなどを管理するためのソフトウェア</p></li><li><p>CPUやメモリ、ストレージ、ネットワークなどを管理する</p></li><li><p>代表例</p>
<ul><li><p>Windows</p></li><li><p>Linux</p></li><li><p>macOS</p></li></ul></li></ul></li><li><p>ミドルウェア</p>
<ul><li><p>アプリケーションの実行に必要となる共通機能などを提供するソフトウェア</p></li><li><p>アプリケーションとOSの間などに位置する</p></li><li><p>代表例</p>
<ul><li><p>Webサーバー</p></li><li><p>データベース管理システム</p></li><li><p>アプリケーションサーバー</p></li></ul></li></ul></li><li><p>アプリケーション</p>
<ul><li><p>ユーザーが必要とする機能を提供するソフトウェア</p></li><li><p>代表例</p>
<ul><li><p>顧客管理システム</p></li><li><p>在庫管理システム</p></li><li><p>会計システム</p></li><li><p>Webブラウザ</p></li><li><p>オフィスアプリケーション</p></li></ul></li></ul></li><li><p>ただし、これらは役割に応じた大まかな分類</p></li><li><p>すべてのソフトウェアを明確に分類できるというわけではない</p></li></ul>`,
      },
      {
        Title: "なぜミドルウェアが必要なのか",
        Html: `<ul><li><p>例えば、顧客管理システムを開発するとする</p></li><li><p>顧客管理システムを開発するためには、以下のような機能が必要となる</p>
<ul><li><p>HTTPリクエストを受け付ける</p></li><li><p>クライアントにレスポンスを返す</p></li><li><p>顧客情報を保存する</p></li><li><p>顧客情報を検索する</p></li><li><p>複数のユーザーからの同時アクセスを処理する</p></li><li><p>データの整合性を維持する</p></li></ul></li><li><p>これらの機能をすべて自分で一から実装するのは非常に大変</p></li><li><p>そこで、WebサーバーやDBMSなどの既存のソフトウェアを利用する</p></li><li><p>開発者は顧客管理システム固有の業務処理などの実装に集中できるようになる</p></li><li><p>要は、様々なアプリケーションで共通して必要となる機能を提供するためにもミドルウェアが存在している</p></li></ul>`,
      },
      {
        Title: "代表的なミドルウェア",
        Html: `<h5>1. Webサーバー</h5>
<ul><li><p>HTTPやHTTPSによる通信を受け付け、コンテンツなどを返却するソフトウェア</p></li><li><p>リバースプロキシなどとして動作することもできる</p></li><li><p>代表的なソフトウェア</p>
<ul><li><p>Apache HTTP Server</p></li><li><p>Nginx</p></li><li><p>IIS</p></li></ul></li></ul>
<h5>2. データベース管理システム（DBMS）</h5>
<ul><li><p>データの保存・検索・更新などを管理するためのソフトウェア</p></li><li><p>アプリケーション側でデータの保存方法や検索方法などを一から実装する必要がなくなる</p></li><li><p>代表的なソフトウェア</p>
<ul><li><p>SQL Server</p></li><li><p>MySQL</p></li><li><p>PostgreSQL</p></li><li><p>Oracle Database</p></li><li><p>MariaDB</p></li></ul></li></ul>
<h5>3. アプリケーションサーバー</h5>
<ul><li><p>アプリケーションの実行環境や、実行に必要な共通機能などを提供するソフトウェア</p></li><li><p>代表的なソフトウェア</p>
<ul><li><p>WildFly</p></li><li><p>WebLogic Server</p></li><li><p>WebSphere Application Server</p></li></ul></li><li><p>Apache TomcatなどのServletコンテナも、広い意味でミドルウェアとして扱われることがある</p></li></ul>
<h5>4. キャッシュ・インメモリデータストア</h5>
<ul><li><p>頻繁に使用するデータなどを高速に取得するための仕組みを提供するソフトウェア</p></li><li><p>DBサーバーへのアクセス回数を減らしたり、セッション情報を共有したりする用途で利用できる</p></li><li><p>代表的なソフトウェア</p>
<ul><li><p>Redis</p></li><li><p>Memcached</p></li><li><p>Valkey</p></li></ul></li></ul>
<h5>5. メッセージングミドルウェア</h5>
<ul><li><p>複数のアプリケーションやシステム間でメッセージなどをやり取りするためのソフトウェア</p></li><li><p>システム同士が直接通信するのではなく、メッセージングミドルウェアを経由して処理を行う</p></li><li><p>例えば、ECサイトで注文を受け付ける処理が存在するとする</p>
<ul><li><p>注文情報の登録</p></li><li><p>注文完了メールの送信</p></li><li><p>在庫情報の更新</p></li><li><p>発送処理</p></li></ul></li><li><p>これらの処理をすべて同期的に実行してしまうと、ユーザーへのレスポンスが遅くなる場合がある</p></li><li><p>そこで、一部の処理をメッセージとして登録しておき、別のプログラムで非同期的に処理する</p></li><li><p>メッセージの保存や受け渡しなどをミドルウェア側に任せることができる</p></li><li><p>代表的なソフトウェア</p>
<ul><li><p>RabbitMQ</p></li><li><p>Apache Kafka</p></li><li><p>Apache ActiveMQ</p></li></ul></li><li><p>AWSではAmazon SQSなど、メッセージング機能を提供するマネージドサービスも存在する</p></li></ul>
<h5>6. ロードバランサー</h5>
<ul><li><p>複数のサーバーなどに通信を分散させるためのソフトウェア</p></li><li><p>特定のサーバーに処理が集中することを防ぐために使用される</p></li><li><p>代表的なソフトウェア</p>
<ul><li><p>HAProxy</p></li><li><p>Nginx</p></li></ul></li><li><p>ハードウェアとして提供されるロードバランサーや、クラウドサービスとして提供されるロードバランサーも存在する</p></li></ul>`,
      },
      {
        Title: "ミドルウェアのまとめ",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">分類</th><th scope="col">主な役割</th><th scope="col">代表例</th></tr></thead><tbody><tr><td>Webサーバー</td><td>HTTP通信の受付・コンテンツ配信</td><td>Nginx、Apache、IIS</td></tr><tr><td>DBMS</td><td>データの保存・検索・更新</td><td>SQL Server、MySQL、PostgreSQL</td></tr><tr><td>APサーバー</td><td>アプリケーションの実行</td><td>WildFly、WebLogic</td></tr><tr><td>キャッシュ</td><td>データの高速な取得</td><td>Redis、Memcached</td></tr><tr><td>メッセージング</td><td>システム間のメッセージの受け渡し</td><td>RabbitMQ、Kafka</td></tr><tr><td>ロードバランサー</td><td>通信の分散</td><td>HAProxy、Nginx</td></tr></tbody></table></div>`,
      },
      {
        Title: "ライブラリ・フレームワーク・ミドルウェアの違い",
        Html: `<ul><li><p>ライブラリ</p>
<ul><li><p>特定の処理や機能をまとめたプログラム</p></li><li><p>開発者が必要に応じて呼び出して使用する</p></li><li><p>代表例</p>
<ul><li><p>Newtonsoft.Json</p></li><li><p>Dapper</p></li></ul></li></ul></li><li><p>フレームワーク</p>
<ul><li><p>アプリケーションを開発するための基本的な構造や機能を提供するもの</p></li><li><p>フレームワークが定めた仕組みに沿ってアプリケーションを開発する</p></li><li><p>代表例</p>
<ul><li><p>Laravel</p></li><li><p>ASP.NET Core</p></li><li><p>Nuxt</p></li></ul></li></ul></li><li><p>ミドルウェア</p>
<ul><li><p>アプリケーションの実行などに必要な共通機能を提供するソフトウェア</p></li><li><p>アプリケーションから接続・利用される独立したサービスなどとして動作する場合も多い</p></li><li><p>代表例</p>
<ul><li><p>Nginx</p></li><li><p>SQL Server</p></li><li><p>Redis</p></li></ul></li></ul></li><li><p>ただし、これらは完全に排他的な分類というわけではない</p></li><li><p>ランタイムやフレームワークなどを広い意味でミドルウェアに含める場合もある</p></li></ul>`,
      },
      {
        Title: "ASP.NET CoreやLaravelにもミドルウェアってあるよね？",
        Html: `<ul><li><p>ある</p></li><li><p>ただし、ここまで説明したインフラ構成におけるミドルウェアとは意味合いが異なる</p></li><li><p>Webフレームワークにおけるミドルウェアとは</p>
<ul><li><p>HTTPリクエストやレスポンスの処理途中に実行されるプログラムやコンポーネントのこと</p></li><li><p>Controllerなどの本来の処理が実行される前後で、共通する処理を実行するために使用される</p></li><li><p>要は、リクエストやレスポンスに対して途中で処理を追加するための仕組み</p></li></ul></li><li><p>主な用途</p>
<ul><li><p>認証処理</p></li><li><p>認可処理</p></li><li><p>CORSに関する処理</p></li><li><p>セッション管理</p></li><li><p>ログ出力</p></li><li><p>例外処理</p></li><li><p>レートリミット</p></li><li><p>リクエストのチェック</p></li><li><p>レスポンスヘッダーの設定</p></li><li><p>処理時間の計測</p></li></ul></li></ul>`,
      },
      {
        Title: "Webフレームワークにおけるミドルウェアの処理の流れ",
        Html: `<ul><li><p>例えば、認証処理とログ出力処理をミドルウェアとして実装しているとする</p></li><li><p>リクエスト時</p>
<ul><li><ol><li><p>クライアントからリクエストが送信される</p></li></ol></li><li><ol><li><p>ログ出力用のミドルウェアが実行される</p></li></ol></li><li><ol><li><p>認証用のミドルウェアが実行される</p></li></ol></li><li><ol><li><p>Controllerなどの本来の処理が実行される</p></li></ol></li></ul></li><li><p>レスポンス時</p>
<ul><li><ol><li><p>Controllerなどの処理が完了する</p></li></ol></li><li><ol><li><p>認証用のミドルウェアの後続処理が実行される</p></li></ol></li><li><ol><li><p>ログ出力用のミドルウェアの後続処理が実行される</p></li></ol></li><li><ol><li><p>クライアントにレスポンスが返される</p></li></ol></li></ul></li><li><p>このように、リクエストやレスポンスが複数の処理を順番に経由していく仕組みをパイプラインと呼ぶ</p></li><li><p>ミドルウェアによっては、後続の処理を呼び出さずに直接レスポンスを返すこともできる</p></li><li><p>例えば、認証されていないユーザーからリクエストが送信された場合</p>
<ul><li><p>ミドルウェア側で401 Unauthorizedなどを返す</p></li><li><p>Controllerなどの本来の処理は実行されない</p></li></ul></li><li><p>このように後続の処理を実行せずにレスポンスを返すことを、ショートサーキットと呼ぶことがある</p></li></ul>`,
      },
      {
        Title: "ASP.NET Coreにおけるミドルウェア",
        Html: `<ul><li><p>ASP.NET CoreではProgram.csなどでミドルウェアを登録する</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// 認証・認可サービスの詳細な登録は省略

var app = builder.Build();

app.UseHttpsRedirection();

app.UseRouting();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();</code></pre></div></li><li><p>主な処理の意味</p>
<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">処理</th><th scope="col">役割</th></tr></thead><tbody><tr><td>UseHttpsRedirection</td><td>HTTPからHTTPSへのリダイレクト</td></tr><tr><td>UseRouting</td><td>リクエストに対応するエンドポイントの選択</td></tr><tr><td>UseAuthentication</td><td>ユーザーの認証</td></tr><tr><td>UseAuthorization</td><td>アクセス権限の確認</td></tr><tr><td>UseCors</td><td>CORSに関する処理</td></tr><tr><td>UseSession</td><td>セッションに関する処理</td></tr><tr><td>UseExceptionHandler</td><td>例外発生時の共通処理</td></tr><tr><td>UseStaticFiles</td><td>静的ファイルの配信</td></tr></tbody></table></div></li><li><p>ミドルウェアを登録する順番は重要</p></li><li><p>例えば認証情報に基づいて認可を行う場合は、認証処理を認可処理よりも先に行う必要がある</p></li><li><p>ミドルウェアによっては事前にサービスの登録や設定を行う必要がある</p></li><li><p>MapControllersはControllerのエンドポイントを登録する処理であり、Use系のミドルウェア登録とは厳密には役割が異なる</p></li></ul>`,
      },
      {
        Title: "ASP.NET Coreで独自のミドルウェアを実装する",
        Html: `<ul><li><p>例えば、HTTPリクエストの処理時間を計測するミドルウェアを作成する</p>
<div class="code-block"><div class="code-language">csharp</div><pre><code>using System.Diagnostics;

app.Use(async (context, next) =&gt;
{
    var stopwatch = Stopwatch.StartNew();

    try
    {
        // 後続のミドルウェアやControllerを実行する
        await next(context);
    }
    finally
    {
        stopwatch.Stop();

        app.Logger.LogInformation(
            &quot;Path: {Path}, Elapsed: {Elapsed}ms&quot;,
            context.Request.Path,
            stopwatch.ElapsedMilliseconds
        );
    }
});</code></pre></div></li><li><p>HttpContextを使用して現在のHTTPリクエストに関する情報を取得できる</p></li><li><p>nextを呼び出すことで後続の処理を実行できる</p></li><li><p>nextの実行前に処理を記述することで、リクエスト時の処理を追加できる</p></li><li><p>nextの実行後に処理を記述することで、後続処理が完了した後の処理を追加できる</p></li><li><p>上記の例ではfinallyを使用しているため、後続処理で例外が発生した場合にも処理時間を記録できる</p></li><li><p>実際に使用する際には、ミドルウェアを登録する位置によって計測対象となる範囲が変わる</p></li></ul>`,
      },
      {
        Title: "Laravelにおけるミドルウェア",
        Html: `<ul><li><p>LaravelでもHTTPリクエストを処理する際にミドルウェアを使用することができる</p></li><li><p>例えば、ログイン済みのユーザーのみがアクセスできるルートを定義する場合などに使用する</p>
<div class="code-block"><div class="code-language">php</div><pre><code>Route::get(&#39;/dashboard&#39;, function () {
    return view(&#39;dashboard&#39;);
})-&gt;middleware(&#39;auth&#39;);</code></pre></div></li><li><p>authミドルウェアによって認証状態が確認される</p></li><li><p>認証されていない場合は、設定やリクエストの種類などに応じてログイン画面へのリダイレクトやエラーレスポンスなどが行われる</p></li><li><p>独自のミドルウェアを作成することもできる</p>
<div class="code-block"><div class="code-language">bash</div><pre><code>php artisan make:middleware RequestLogMiddleware</code></pre></div></li><li><p>作成したミドルウェアではhandleメソッドなどを使用して処理を記述する</p>
<div class="code-block"><div class="code-language">php</div><pre><code>public function handle(
    Request $request,
    Closure $next
): Response
{
    Log::info(&#39;リクエストを受信しました。&#39;, [
        &#39;path&#39; =&gt; $request-&gt;path()
    ]);

    return $next($request);
}</code></pre></div></li><li><p>上記は必要なクラスのインポートなどを省略した例</p></li><li><p>$next($request)を実行することで、後続の処理にリクエストを渡す</p></li></ul>`,
      },
      {
        Title: "なぜControllerではなくミドルウェアに実装するのか",
        Html: `<ul><li><p>例えば、すべてのControllerでログイン状態の確認やログ出力が必要だとする</p></li><li><p>各Controllerに同じ処理を記述すると、同じコードが複数箇所に存在することになる</p></li><li><p>仕様変更が発生した際には、複数箇所を修正する必要がある</p></li><li><p>また、一部のControllerに認証処理を実装し忘れる可能性もある</p></li><li><p>そこで、複数のリクエスト処理に共通する機能をミドルウェアとして分離する</p></li><li><p>Controllerは本来担当するべきリクエスト処理などに集中できるようになる</p></li><li><p>保守性や再利用性の向上にもつながる</p></li><li><p>ただし、すべての業務処理をミドルウェアに実装すれば良いというわけではない</p></li><li><p>顧客情報の登録や金額の計算など、個別の業務ロジックについてはServiceなどで管理した方が適切な場合が多い</p></li></ul>`,
      },
      {
        Title: "インフラのミドルウェアとフレームワークのミドルウェアの違い",
        Html: `<div class="table-scroll" role="region" aria-label="比較表" tabindex="0"><table><thead><tr><th scope="col">比較項目</th><th scope="col">インフラにおけるミドルウェア</th><th scope="col">Webフレームワークにおけるミドルウェア</th></tr></thead><tbody><tr><td>主な役割</td><td>アプリケーションに共通機能を提供する</td><td>リクエストやレスポンスの途中で処理を行う</td></tr><tr><td>主な動作場所</td><td>OS上など</td><td>アプリケーション内部</td></tr><tr><td>代表例</td><td>Nginx、SQL Server、Redis</td><td>認証、認可、CORS、ログ出力処理</td></tr><tr><td>管理方法</td><td>インストールやサービスの設定など</td><td>ソースコードやフレームワークの設定など</td></tr></tbody></table></div>
<ul><li><p>どちらも何らかの処理の中間に位置し、共通する機能を提供するという考え方は共通している</p></li><li><p>ただし、同じミドルウェアという言葉でも、具体的に指しているものは異なる</p></li></ul>`,
      },
      {
        Title: "結局のところミドルウェアって何なのか",
        Html: `<ul><li><p>インフラ構成について話している場合</p>
<ul><li><p>WebサーバーやDBMSなど、アプリケーションの実行に必要な共通機能を提供するソフトウェアを指すことが多い</p></li></ul></li><li><p>ASP.NET CoreやLaravelなどについて話している場合</p>
<ul><li><p>HTTPリクエストやレスポンスの途中で実行される共通処理などを指す</p></li></ul></li><li><p>ミドルウェアという用語自体が比較的広い意味を持っているため、どのような場面で使用されているのかを考慮する必要がある</p></li><li><p>参考サイト</p>
<ul><li><p><a href="https://aws.amazon.com/jp/what-is/middleware/" target="_blank" rel="noopener noreferrer">https://aws.amazon.com/jp/what-is/middleware/</a></p></li><li><p><a href="https://learn.microsoft.com/ja-jp/aspnet/core/fundamentals/middleware/" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/aspnet/core/fundamentals/middleware/</a></p></li><li><p><a href="https://laravel.com/docs/middleware" target="_blank" rel="noopener noreferrer">https://laravel.com/docs/middleware</a></p></li></ul></li></ul>`,
      },
    ],
  },
  {
    Id: "note-43",
    Title: "ポートとは",
    CategoryId: "infra",
    IntroHtml: `<ul>
<li><p>ポートとは</p>
<ul>
<li><p>Portと記述する</p>
</li>
<li><p>ネットワーク通信において、通信先のサービスやプログラムなどを識別するための論理的な出入口のこと</p>
</li>
<li><p>ポート番号という数値を使用して識別する</p>
</li>
<li><p>TCPやUDPなどの通信プロトコルで使用される</p>
</li>
<li><p>USBポートやLANポートのような物理的な接続口ではない</p>
</li>
<li><p>要は、コンピューターに届いた通信を、どのプログラムに渡せば良いのかを判断するために使用されるもの</p>
</li></ul>
</li></ul>`,
    Sections: [
      {
        Title: "そもそもIPアドレスだけでは駄目なの？",
        Html: `<ul>
<li><p>例えば、1台のサーバー上で以下のサービスが動作しているとする</p>
<ul>
<li><p>Nginx</p>
</li>
<li><p>MySQL</p>
</li>
<li><p>OpenSSH</p>
</li>
<li><p>Redis</p>
</li>
<li><p>Node.jsで開発したWebアプリケーション</p>
</li></ul>
</li>
<li><p>これらのサービスは、同じサーバー上で動作しているため、同じIPアドレスを使用することができる</p>
</li>
<li><p>しかし、IPアドレスだけでは、どのサービスに対する通信なのかを判断できない</p>
</li>
<li><p>そこで、ポート番号を使用して通信先を識別する</p>
</li>
<li><p>IPアドレスとポート番号の違い</p>
<ul>
<li><p>IPアドレス</p>
<ul>
<li><p>どのコンピューターやネットワークインターフェースに通信するのかを識別する</p>
</li></ul>
</li>
<li><p>ポート番号</p>
<ul>
<li><p>そのコンピューター上のどのサービスなどに通信するのかを識別する</p>
</li></ul>
</li></ul>
</li>
<li><p>例えば、マンションに例えると以下のようなイメージ</p>
<ul>
<li><p>IPアドレス = マンションの住所</p>
</li>
<li><p>ポート番号 = マンションの部屋番号</p>
</li>
<li><p>通信データ = 配達する荷物</p>
</li></ul>
</li>
<li><p>マンションの住所だけでは、どの部屋に荷物を届ければ良いのか分からない</p>
</li>
<li><p>同様に、ネットワーク通信でもIPアドレスとポート番号などを使用して通信先を識別している</p>
</li></ul>`,
      },
      {
        Title: "ポート番号はいくつ存在するの？",
        Html: `<ul>
<li><p>TCPやUDPでは、ポート番号を16bitの数値で管理している</p>
</li>
<li><p>そのため、0～65535までの65536通りの番号を表現できる</p>
</li>
<li><p>ただし、0番ポートは予約されており、通常のサービスの待ち受けには使用しない</p>
</li>
<li><p>IANAによって、ポート番号は以下のように分類されている</p>
<div class="table-scroll"><table><thead><tr><th>分類</th><th>ポート番号の範囲</th><th>主な用途</th></tr></thead><tbody><tr><td>システムポート</td><td>0～1023</td><td>HTTPやSSHなどの標準的なサービス</td></tr><tr><td>ユーザーポート</td><td>1024～49151</td><td>各種アプリケーションやサービス</td></tr><tr><td>ダイナミックポート</td><td>49152～65535</td><td>一時的な通信など</td></tr></tbody></table></div>
</li>
<li><p>システムポートはウェルノウンポート（Well-Known Port）とも呼ばれる</p>
</li>
<li><p>ユーザーポートは登録済みポート（Registered Port）とも呼ばれる</p>
</li>
<li><p>ダイナミックポートはプライベートポートなどとも呼ばれる</p>
</li>
<li><p>ただし、上記はIANAによるポート番号の分類</p>
</li>
<li><p>OSが一時的な通信に使用するポート番号の範囲は、OSや設定によって異なる</p>
</li></ul>`,
      },
      {
        Title: "IANAとは",
        Html: `<ul>
<li><p>Internet Assigned Numbers Authorityの略称</p>
</li>
<li><p>インターネットで使用される様々な番号や識別情報などを管理している組織・機能</p>
</li>
<li><p>ポート番号とサービス名の対応関係なども管理している</p>
</li>
<li><p>例えば、HTTPでは80番ポート、HTTPSでは443番ポートが標準的に使用されている</p>
</li>
<li><p>このような取り決めが存在することで、異なるコンピューターやソフトウェア同士でも通信を行いやすくなっている</p>
</li></ul>`,
      },
      {
        Title: "代表的なポート番号",
        Html: `<div class="table-scroll"><table><thead><tr><th>ポート番号</th><th>プロトコル</th><th>主な用途</th></tr></thead><tbody><tr><td>20・21</td><td>TCP</td><td>FTP</td></tr><tr><td>22</td><td>TCP</td><td>SSH・SFTP</td></tr><tr><td>23</td><td>TCP</td><td>Telnet</td></tr><tr><td>25</td><td>TCP</td><td>SMTP（メールの転送など）</td></tr><tr><td>53</td><td>TCP・UDP</td><td>DNS</td></tr><tr><td>67・68</td><td>UDP</td><td>DHCP</td></tr><tr><td>80</td><td>TCP</td><td>HTTP</td></tr><tr><td>110</td><td>TCP</td><td>POP3</td></tr><tr><td>123</td><td>UDP</td><td>NTP（時刻同期）</td></tr><tr><td>143</td><td>TCP</td><td>IMAP</td></tr><tr><td>389</td><td>TCP・UDP</td><td>LDAP</td></tr><tr><td>443</td><td>TCP</td><td>HTTPS</td></tr><tr><td>443</td><td>UDP</td><td>HTTP/3など</td></tr><tr><td>445</td><td>TCP</td><td>SMB（ファイル共有など）</td></tr><tr><td>465</td><td>TCP</td><td>暗号化されたSMTPメール送信</td></tr><tr><td>587</td><td>TCP</td><td>SMTP Submission（メール送信）</td></tr><tr><td>636</td><td>TCP</td><td>LDAPS</td></tr><tr><td>993</td><td>TCP</td><td>IMAPS</td></tr><tr><td>995</td><td>TCP</td><td>POP3S</td></tr><tr><td>1433</td><td>TCP</td><td>SQL Server</td></tr><tr><td>1521</td><td>TCP</td><td>Oracle Database</td></tr><tr><td>2049</td><td>TCP・UDP</td><td>NFS</td></tr><tr><td>3306</td><td>TCP</td><td>MySQL・MariaDB</td></tr><tr><td>3389</td><td>TCP・UDP</td><td>リモートデスクトップ</td></tr><tr><td>5432</td><td>TCP</td><td>PostgreSQL</td></tr><tr><td>5672</td><td>TCP</td><td>AMQP</td></tr><tr><td>6379</td><td>TCP</td><td>Redis</td></tr><tr><td>27017</td><td>TCP</td><td>MongoDB</td></tr></tbody></table></div>
<ul>
<li><p>上記は標準的または一般的に使用されているポート番号</p>
</li>
<li><p>ソフトウェアの設定によって変更することもできる</p>
</li>
<li><p>例えば、MySQLは必ず3306番ポートで動作しなければならないというわけではない</p>
</li>
<li><p>また、使用しているポート番号だけで実際の通信内容やサービスを完全に判断できるわけでもない</p>
</li></ul>`,
      },
      {
        Title: "開発時によく見かけるポート番号",
        Html: `<div class="table-scroll"><table><thead><tr><th>ポート番号</th><th>主な使用例</th></tr></thead><tbody><tr><td>3000</td><td>Node.js・Nuxt・Next.jsなど</td></tr><tr><td>4200</td><td>Angularの開発サーバーなど</td></tr><tr><td>5000</td><td>ASP.NET Core・Flaskなど</td></tr><tr><td>5173</td><td>Viteの開発サーバーなど</td></tr><tr><td>8000</td><td>Laravel・Djangoなど</td></tr><tr><td>8080</td><td>Tomcat・各種Webサーバーなど</td></tr></tbody></table></div>
<ul>
<li><p>上記は開発環境などでよく使用される番号</p>
</li>
<li><p>フレームワークのバージョンや設定によって異なる</p>
</li>
<li><p>これらのポート番号が各フレームワーク専用として確保されているわけではない</p>
</li></ul>`,
      },
      {
        Title: "なぜURLにポート番号を記述しなくてもアクセスできるの？",
        Html: `<ul>
<li><p>例えば、ブラウザから以下のURLにアクセスするとする</p>
<p><a href="https://example.com" target="_blank" rel="noopener noreferrer">https://example.com</a></p>
</li>
<li><p>URLにはポート番号が記述されていない</p>
</li>
<li><p>しかし、HTTPSのデフォルトポート番号は443であるため、ブラウザは通常443番ポートに対して通信を行う</p>
</li>
<li><p>以下の2つは基本的に同じ接続先を意味する</p>
<ul>
<li><p><a href="https://example.com" target="_blank" rel="noopener noreferrer">https://example.com</a></p>
</li>
<li><p><a href="https://example.com:443" target="_blank" rel="noopener noreferrer">https://example.com:443</a></p>
</li></ul>
</li>
<li><p>HTTPの場合も同様</p>
<ul>
<li><p><a href="http://example.com" target="_blank" rel="noopener noreferrer">http://example.com</a></p>
</li>
<li><p><a href="http://example.com:80" target="_blank" rel="noopener noreferrer">http://example.com:80</a></p>
</li></ul>
</li>
<li><p>デフォルト以外のポート番号を使用する場合は、明示的にポート番号を指定する必要がある</p>
<p><a href="http://example.com:8080" target="_blank" rel="noopener noreferrer">http://example.com:8080</a></p>
</li>
<li><p>要は、ポート番号が省略されている場合、URLのスキームなどに応じたデフォルトのポート番号が使用されている</p>
</li></ul>`,
      },
      {
        Title: "ポート番号を変更することはできるの？",
        Html: `<ul>
<li><p>できる</p>
</li>
<li><p>ポート番号はソフトウェアの設定などによって変更できる場合が多い</p>
</li>
<li><p>例えば、Nginxを8080番ポートで動作させる場合</p>
<div class="code-block"><div class="code-language">nginx</div><pre><code class="language-nginx">server {
    listen 8080;
    server_name localhost;

    root /var/www/html;
    index index.html;
}</code></pre></div>
</li>
<li><p>上記の設定を行うことで、8080番ポートでHTTPリクエストを受け付けることができる</p>
<p><a href="http://localhost:8080" target="_blank" rel="noopener noreferrer">http://localhost:8080</a></p>
</li>
<li><p>Node.jsの場合も、HTTPサーバーの待ち受けポートを指定できる</p>
<div class="code-block"><div class="code-language">javascript</div><pre><code class="language-javascript">server.listen(3000);</code></pre></div>
</li>
<li><p>ポート番号を変更する際には、以下のような設定についても確認する必要がある</p>
<ul>
<li><p>ファイアウォール</p>
</li>
<li><p>リバースプロキシ</p>
</li>
<li><p>クライアント側の接続先</p>
</li>
<li><p>Dockerのポート設定</p>
</li>
<li><p>他のサービスとのポート番号の競合</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "送信元ポートと宛先ポートとは",
        Html: `<ul>
<li><p>ネットワーク通信では、通信先だけでなく通信元についてもポート番号が使用される</p>
</li>
<li><p>送信元ポート（Source Port）</p>
<ul>
<li><p>通信を行う側のポート番号</p>
</li></ul>
</li>
<li><p>宛先ポート（Destination Port）</p>
<ul>
<li><p>通信先となるポート番号</p>
</li></ul>
</li>
<li><p>例えば、自分のPCからWebサーバーへHTTPS通信を行うとする</p>
<div class="table-scroll"><table><thead><tr><th>項目</th><th>設定例</th></tr></thead><tbody><tr><td>送信元IPアドレス</td><td>192.168.1.10</td></tr><tr><td>送信元ポート</td><td>52001</td></tr><tr><td>宛先IPアドレス</td><td>203.0.113.10</td></tr><tr><td>宛先ポート</td><td>443</td></tr><tr><td>通信プロトコル</td><td>TCP</td></tr></tbody></table></div>
</li>
<li><p>Webサーバー側では443番ポートで通信を受け付ける</p>
</li>
<li><p>PC側では52001番などの一時的なポート番号を使用して通信を行う</p>
</li>
<li><p>Webサーバーからの応答は、PC側の対応するポート番号へ返される</p>
</li>
<li><p>上記のIPアドレスや送信元ポートは説明用の例</p>
</li></ul>`,
      },
      {
        Title: "エフェメラルポートとは",
        Html: `<ul>
<li><p>Ephemeral Portと記述する</p>
</li>
<li><p>クライアントなどが通信を開始する際に、一時的に割り当てられるポート番号のこと</p>
</li>
<li><p>OSによって自動的に割り当てられることが多い</p>
</li>
<li><p>例えばブラウザで複数のWebサイトへ通信する場合</p>
<div class="table-scroll"><table><thead><tr><th>通信元</th><th>通信先</th></tr></thead><tbody><tr><td>PCの52001番ポート</td><td>WebサーバーAの443番ポート</td></tr><tr><td>PCの52002番ポート</td><td>WebサーバーBの443番ポート</td></tr><tr><td>PCの52003番ポート</td><td>WebサーバーCの443番ポート</td></tr></tbody></table></div>
</li>
<li><p>このように通信ごとに一時的なポート番号などを利用することで、複数の通信を管理できる</p>
</li>
<li><p>実際には通信先のIPアドレスやポート番号なども組み合わせて通信を識別するため、すべての通信で異なる送信元ポートが必要というわけではない</p>
</li>
<li><p>HTTP/2などでは、1つの接続で複数のリクエストを扱うこともできる</p>
</li>
<li><p>Linuxで一時的なポート番号の割り当て範囲を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">cat /proc/sys/net/ipv4/ip_local_port_range</code></pre></div>
</li>
<li><p>WindowsでTCPの動的ポート範囲を確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">netsh int ipv4 show dynamicport tcp</code></pre></div>
</li>
<li><p>ポート番号の割り当て範囲はOSや設定によって異なる</p>
</li></ul>`,
      },
      {
        Title: "1つのポート番号で複数のユーザーと通信できるの？",
        Html: `<ul>
<li><p>できる</p>
</li>
<li><p>例えば、Webサーバーが443番ポートで待ち受けているとする</p>
</li>
<li><p>複数のユーザーが同時にアクセスしてきたとしても、それぞれに異なるサーバー側のポート番号を用意する必要はない</p>
</li>
<li><p>TCP通信では、主に以下の情報を組み合わせて接続を識別する</p>
<ul>
<li><p>送信元IPアドレス</p>
</li>
<li><p>送信元ポート番号</p>
</li>
<li><p>宛先IPアドレス</p>
</li>
<li><p>宛先ポート番号</p>
</li></ul>
</li>
<li><p>通信プロトコルも含めた5つの情報の組み合わせを5タプル（5-tuple）と呼ぶことがある</p>
</li>
<li><p>例えば以下のような接続</p>
<div class="table-scroll"><table><thead><tr><th>送信元IP</th><th>送信元ポート</th><th>宛先IP</th><th>宛先ポート</th></tr></thead><tbody><tr><td>192.168.1.10</td><td>52001</td><td>192.168.1.100</td><td>443</td></tr><tr><td>192.168.1.11</td><td>52001</td><td>192.168.1.100</td><td>443</td></tr><tr><td>192.168.1.12</td><td>53002</td><td>192.168.1.100</td><td>443</td></tr></tbody></table></div>
</li>
<li><p>宛先ポートはすべて443だが、それぞれ別の接続として管理できる</p>
</li>
<li><p>ポート番号が65536通りしかないからといって、サーバーに接続できるユーザー数も65536人までというわけではない</p>
</li></ul>`,
      },
      {
        Title: "TCPとUDPで同じポート番号を使用できるの？",
        Html: `<ul>
<li><p>できる</p>
</li>
<li><p>TCPとUDPでは、それぞれ別のポート番号の空間を持っている</p>
</li>
<li><p>例えば以下のような構成</p>
<ul>
<li><p>TCPの53番ポート</p>
</li>
<li><p>UDPの53番ポート</p>
</li></ul>
</li>
<li><p>DNSではTCPとUDPの両方で53番ポートが使用される</p>
</li>
<li><p>TCPの53番ポートを使用しているからといって、UDPの53番ポートが使用できなくなるわけではない</p>
</li>
<li><p>TCPとは</p>
<ul>
<li><p>Transmission Control Protocolの略称</p>
</li>
<li><p>接続を確立し、データの到達や順序などを管理する通信プロトコル</p>
</li></ul>
</li>
<li><p>UDPとは</p>
<ul>
<li><p>User Datagram Protocolの略称</p>
</li>
<li><p>TCPのような接続の確立や到達保証などを行わない通信プロトコル</p>
</li>
<li><p>比較的シンプルな仕組みとなっている</p>
</li></ul>
</li>
<li><p>TCPとUDPのどちらを使用するかは、通信を行うアプリケーションなどによって異なる</p>
</li>
<li><p>UDPを使用するアプリケーション側で、信頼性を確保する仕組みを実装する場合もある</p>
<ul>
<li><p>HTTP/3で使用されるQUICなど</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "ソケットとは",
        Html: `<ul>
<li><p>Socketと記述する</p>
</li>
<li><p>プログラムがネットワーク通信などを行うために使用する通信の端点や、そのための仕組み</p>
</li>
<li><p>アプリケーションはソケットを使用してOSのネットワーク機能を利用することができる</p>
</li>
<li><p>ネットワーク通信におけるソケットには、IPアドレスやポート番号などが関連付けられる</p>
</li>
<li><p>例えば、Webサーバーが以下の設定で動作しているとする</p>
<p>127.0.0.1:3000</p>
</li>
<li><p>IPアドレスは127.0.0.1</p>
</li>
<li><p>ポート番号は3000</p>
</li>
<li><p>アプリケーションは、このようなアドレスとポートの組み合わせにソケットを関連付けて通信を行う</p>
</li>
<li><p>ソケットとポートは同じものではない</p>
<ul>
<li><p>ポートは通信先などを識別するための番号</p>
</li>
<li><p>ソケットはプログラムが通信を行うための端点や仕組み</p>
</li></ul>
</li>
<li><p>ちなみに、ネットワークを経由しないプロセス間通信に使用されるUnixドメインソケットなども存在する</p>
</li>
<li><p>すべてのソケットがIPアドレスやポート番号を使用するわけではない</p>
</li></ul>`,
      },
      {
        Title: "Bind・Listen・Acceptとは",
        Html: `<ul>
<li><p>WebサーバーなどがTCP通信を受け付ける際には、以下のような処理が行われる</p>
</li>
<li><p>Bind（バインド）</p>
<ul>
<li><p>ソケットを特定のIPアドレスやポート番号などに関連付ける処理</p>
</li></ul>
</li>
<li><p>Listen（リッスン）</p>
<ul>
<li><p>クライアントからの接続要求を受け付けられる状態にする処理</p>
</li></ul>
</li>
<li><p>Accept（アクセプト）</p>
<ul>
<li><p>クライアントからの接続を受け付け、通信を行うための接続済みソケットを取得する処理</p>
</li></ul>
</li>
<li><p>例えば、Node.jsのWebサーバーで以下の処理を記述する</p>
<div class="code-block"><div class="code-language">javascript</div><pre><code class="language-javascript">server.listen(3000, &quot;127.0.0.1&quot;);</code></pre></div>
</li>
<li><p>127.0.0.1の3000番ポートで接続を待ち受けるようになる</p>
</li>
<li><p>Node.jsなどの実行環境が内部的に必要なソケット操作を行っている</p>
</li>
<li><p>なお、UDPではTCPと同じ形式のListenやAcceptは使用しない</p>
</li></ul>`,
      },
      {
        Title: "localhostとは",
        Html: `<ul>
<li><p>localhostとは</p>
<ul>
<li><p>自分自身のコンピューターなどを指すために使用される特別なホスト名</p>
</li>
<li><p>一般的には以下のIPアドレスに名前解決される</p>
<ul>
<li><p>127.0.0.1（IPv4）</p>
</li>
<li><p>::1（IPv6）</p>
</li></ul>
</li></ul>
</li>
<li><p>127.0.0.1などはループバックアドレスと呼ばれる</p>
</li>
<li><p>ループバックアドレスへの通信は、通常、外部のネットワークを経由せずに自分自身のコンピューター内で処理される</p>
</li>
<li><p>例えば、開発用のWebサーバーを3000番ポートで起動する</p>
<p><a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">http://localhost:3000</a></p>
</li>
<li><p>自分のPC上で動作しているWebサーバーにアクセスすることができる</p>
</li>
<li><p>インターネットに接続していなくても、ローカル環境のWebサーバーにアクセスできる場合があるのはこのため</p>
</li>
<li><p>localhostは、アクセスしている端末自身を指す</p>
</li>
<li><p>別のPCからlocalhostにアクセスしても、自分の開発用PCに接続されるわけではない</p>
</li>
<li><p>Dockerなどではネットワークの名前空間が分離されているため、コンテナ内のlocalhostは通常、そのコンテナ自身を指す</p>
</li></ul>`,
      },
      {
        Title: "127.0.0.1と0.0.0.0の違い",
        Html: `<ul>
<li><p>Webサーバーなどの待ち受け設定で、以下のようなIPアドレスを見かけることがある</p>
<ul>
<li><p>127.0.0.1</p>
</li>
<li><p>0.0.0.0</p>
</li></ul>
</li>
<li><p>127.0.0.1</p>
<ul>
<li><p>IPv4のループバックアドレス</p>
</li>
<li><p>このアドレスにバインドしたサービスは、基本的に同じネットワーク環境内からのみアクセスできる</p>
</li>
<li><p>開発用サーバーや内部向けのサービスなどに使用される</p>
</li></ul>
</li>
<li><p>0.0.0.0</p>
<ul>
<li><p>待ち受け設定において、利用可能なすべてのローカルIPv4アドレスを対象とする指定</p>
</li>
<li><p>外部のPCなどから接続できるようになる場合がある</p>
</li>
<li><p>実際に外部から接続できるかどうかはファイアウォールやネットワーク構成などにも依存する</p>
</li></ul>
</li>
<li><p>例えばNode.jsの場合</p>
<div class="code-block"><div class="code-language">javascript</div><pre><code class="language-javascript">server.listen(3000, &quot;127.0.0.1&quot;);</code></pre></div>
<ul>
<li><p>基本的に自分自身の環境からのみアクセスできる</p>
</li></ul>
<div class="code-block"><div class="code-language">javascript</div><pre><code class="language-javascript">server.listen(3000, &quot;0.0.0.0&quot;);</code></pre></div>
<ul>
<li><p>利用可能なすべてのIPv4インターフェースで通信を待ち受ける</p>
</li></ul>
</li>
<li><p>Laravelの場合</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">php artisan serve --host=0.0.0.0 --port=8000</code></pre></div>
</li>
<li><p>上記のように指定することで、ネットワーク上の別のPCなどからアクセスできる場合がある</p>
</li>
<li><p>artisan serveは開発用のサーバーであり、不用意にインターネットへ公開しないこと</p>
</li>
<li><p>注意点</p>
<ul>
<li><p>0.0.0.0は主に待ち受け対象を指定するために使用している</p>
</li>
<li><p>別のPCからアクセスする場合は、実際のサーバーのIPアドレスなどを指定する</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "ポート番号が競合するとは",
        Html: `<ul>
<li><p>例えば、既に3000番ポートでWebサーバーが動作している状態で、別のWebサーバーを同じIPアドレスの3000番ポートで起動しようとする</p>
</li>
<li><p>この場合、通常はポート番号の競合が発生する</p>
</li>
<li><p>同じIPアドレス・ポート番号・通信プロトコルの組み合わせに対して、複数の独立したサービスが無条件に待ち受けを行うことはできないため</p>
</li>
<li><p>Node.jsなどでは以下のようなエラーが発生することがある</p>
<div class="code-block"><div class="code-language">text</div><pre><code class="language-text">Error: listen EADDRINUSE: address already in use</code></pre></div>
</li>
<li><p>EADDRINUSEとは</p>
<ul>
<li><p>使用しようとしているアドレスが既に使用されていることを示すエラー</p>
</li>
<li><p>既に別のプログラムが同じポート番号などを使用している場合に発生する</p>
</li></ul>
</li>
<li><p>対応方法</p>
<ul>
<li><p>既にポート番号を使用しているプロセスを確認する</p>
</li>
<li><p>不要なプロセスであれば正常に停止する</p>
</li>
<li><p>起動しようとしているアプリケーションのポート番号を変更する</p>
</li></ul>
</li>
<li><p>注意点</p>
<ul>
<li><p>同じポート番号でも、異なるIPアドレスで待ち受ける構成などは可能</p>
</li>
<li><p>TCPとUDPでも同じポート番号を使用できる</p>
</li>
<li><p>OSやソケットのオプションによっては、複数のソケットで同じ待ち受け先を共有できる場合もある</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "使用中のポート番号を確認する方法",
        Html: `<h4>Linuxの場合</h4>
<ul>
<li><p>待ち受け中のポート番号やプロセスを確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ss -tulpn</code></pre></div>
</li>
<li><p>各オプションの意味</p>
<div class="table-scroll"><table><thead><tr><th>オプション</th><th>意味</th></tr></thead><tbody><tr><td>-t</td><td>TCPの情報を表示する</td></tr><tr><td>-u</td><td>UDPの情報を表示する</td></tr><tr><td>-l</td><td>待ち受け中のソケットを表示する</td></tr><tr><td>-p</td><td>関連するプロセスの情報を表示する</td></tr><tr><td>-n</td><td>IPアドレスやポート番号を数値で表示する</td></tr></tbody></table></div>
</li>
<li><p>特定のポート番号を使用しているプロセスを確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo lsof -i :3000</code></pre></div>
</li>
<li><p>3000番ポートでTCP通信を待ち受けているプロセスの確認に絞る場合</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo lsof -iTCP:3000 -sTCP:LISTEN</code></pre></div>
</li>
<li><p>lsofがインストールされていない場合</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo apt install lsof</code></pre></div>
</li></ul>
<h4>Windowsの場合</h4>
<ul>
<li><p>ネットワーク接続や待ち受け中のポート番号を確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">netstat -ano</code></pre></div>
</li>
<li><p>3000番ポートに関連する情報を確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">netstat -ano | findstr :3000</code></pre></div>
</li>
<li><p>PowerShellでは以下のようなコマンドも使用できる</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">Get-NetTCPConnection -LocalPort 3000</code></pre></div>
</li>
<li><p>TCPの待ち受けに絞って確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">Get-NetTCPConnection -LocalPort 3000 -State Listen</code></pre></div>
</li>
<li><p>ポート番号を使用しているプロセスのPIDを確認し、以下のコマンドなどでプロセスを確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">Get-Process -Id 1234</code></pre></div>
</li>
<li><p>1234は説明用のPID</p>
</li>
<li><p>PIDとはProcess IDの略称で、実行中のプロセスを識別するための番号</p>
</li>
<li><p>不要なプロセスであることを確認したうえで、適切な方法で停止する</p>
</li>
<li><p>使用しているサービスが分からない状態で強制終了しないこと</p>
</li></ul>`,
      },
      {
        Title: "ポートを開放するとは",
        Html: `<ul>
<li><p>特定のポート番号に対する通信を許可すること</p>
</li>
<li><p>ファイアウォールなどで通信を許可することを指す場合が多い</p>
</li>
<li><p>例えばUbuntuでUFWを使用している場合</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw allow 443/tcp</code></pre></div>
</li>
<li><p>TCPの443番ポートに対する通信を許可する</p>
</li>
<li><p>ただし、ポートを開放したからといって、対応するサービスが自動的に起動するわけではない</p>
</li>
<li><p>Webサーバーにアクセスするためには、以下のような条件を満たす必要がある</p>
<ul>
<li><p>Webサーバーが起動している</p>
</li>
<li><p>対象のポート番号で待ち受けている</p>
</li>
<li><p>ファイアウォールなどで通信が許可されている</p>
</li>
<li><p>クライアントからサーバーまで通信経路が存在する</p>
</li></ul>
</li>
<li><p>要は、ポートを開放することと、ポートで通信を待ち受けることは別の話</p>
</li></ul>`,
      },
      {
        Title: "ポートフォワーディングとは",
        Html: `<ul>
<li><p>特定のIPアドレスやポート番号に対する通信を、別のIPアドレスやポート番号へ転送する仕組み</p>
</li>
<li><p>例えば、自宅のネットワーク内にWebサーバーが存在するとする</p>
<ul>
<li><p>ルーターのグローバルIPアドレス : 203.0.113.10</p>
</li>
<li><p>WebサーバーのプライベートIPアドレス : 192.168.1.100</p>
</li>
<li><p>Webサーバーの待ち受けポート : 8080</p>
</li></ul>
</li>
<li><p>ルーターに対して、外部からの80番ポートへの通信を192.168.1.100の8080番ポートへ転送する設定を行う</p>
</li>
<li><p>外部からルーターの80番ポートへ通信することで、内部のWebサーバーに通信が転送される</p>
</li>
<li><p>自宅のルーターなどでポート開放と呼ばれている設定は、このポートフォワーディングを指す場合がある</p>
</li>
<li><p>ファイアウォール</p>
<ul>
<li><p>通信を許可・拒否する</p>
</li></ul>
</li>
<li><p>ポートフォワーディング</p>
<ul>
<li><p>通信を別の接続先へ転送する</p>
</li></ul>
</li>
<li><p>厳密には異なる仕組み</p>
</li>
<li><p>インターネット回線の契約やNATの構成によっては、自宅のルーターだけで設定しても外部からアクセスできない場合がある</p>
</li></ul>`,
      },
      {
        Title: "Dockerにおけるポート番号について",
        Html: `<ul>
<li><p>Dockerでは、ホスト側とコンテナ側で異なるポート番号を使用することができる</p>
</li>
<li><p>例えば以下のコマンドを実行する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">docker run -p 8080:80 nginx</code></pre></div>
</li>
<li><p>各ポート番号の意味</p>
<ul>
<li><p>8080</p>
<ul>
<li><p>ホスト側のポート番号</p>
</li></ul>
</li>
<li><p>80</p>
<ul>
<li><p>コンテナ側のポート番号</p>
</li></ul>
</li></ul>
</li>
<li><p>ホスト側の8080番ポートへの通信が、コンテナ側の80番ポートに転送される</p>
<p><a href="http://localhost:8080" target="_blank" rel="noopener noreferrer">http://localhost:8080</a></p>
</li>
<li><p>上記のURLへアクセスすることで、コンテナ内で動作しているNginxにアクセスできる</p>
</li>
<li><p>Docker Composeの場合</p>
<div class="code-block"><div class="code-language">yaml</div><pre><code class="language-yaml">services:
  web:
    image: nginx
    ports:
      - &quot;8080:80&quot;</code></pre></div>
</li>
<li><p>コンテナ側のポート番号とホスト側のポート番号は、必ずしも一致させる必要はない</p>
</li>
<li><p>ホスト自身からのみアクセスさせたい場合</p>
<div class="code-block"><div class="code-language">yaml</div><pre><code class="language-yaml">services:
  web:
    image: nginx
    ports:
      - &quot;127.0.0.1:8080:80&quot;</code></pre></div>
</li>
<li><p>Dockerfileに記述されるEXPOSEについても注意</p>
<ul>
<li><p>EXPOSEはコンテナが使用する予定のポート番号などを示すための命令</p>
</li>
<li><p>EXPOSEを記述しただけで、ホスト側にポートが公開されるわけではない</p>
</li>
<li><p>外部からのアクセスについては、portsや-pオプション、ネットワーク構成などを考慮する必要がある</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "リバースプロキシとポート番号の関係",
        Html: `<ul>
<li><p>例えば、以下のアプリケーションが同じサーバー上で動作しているとする</p>
<div class="table-scroll"><table><thead><tr><th>アプリケーション</th><th>待ち受けポート</th></tr></thead><tbody><tr><td>Nginx</td><td>80・443</td></tr><tr><td>Nuxt</td><td>3000</td></tr><tr><td>ASP.NET Core</td><td>5000</td></tr><tr><td>MySQL</td><td>3306</td></tr><tr><td>Redis</td><td>6379</td></tr></tbody></table></div>
</li>
<li><p>すべてのポート番号をインターネットへ公開する必要はない</p>
</li>
<li><p>Nginxをリバースプロキシとして使用することで、外部からの通信をNginxに集約することができる</p>
</li>
<li><p>例えば以下のように通信を振り分ける</p>
<div class="table-scroll"><table><thead><tr><th>リクエスト</th><th>内部の転送先</th></tr></thead><tbody><tr><td><a href="https://example.com/" target="_blank" rel="noopener noreferrer">https://example.com/</a></td><td>127.0.0.1:3000</td></tr><tr><td><a href="https://example.com/api/" target="_blank" rel="noopener noreferrer">https://example.com/api/</a></td><td>127.0.0.1:5000</td></tr></tbody></table></div>
</li>
<li><p>ユーザーは内部で使用されているポート番号を意識する必要がない</p>
</li>
<li><p>外部に公開するポート番号を減らすことにもつながる</p>
</li>
<li><p>MySQLやRedisなどについては、必要な内部サービスからのみアクセスできる構成にする</p>
</li></ul>`,
      },
      {
        Title: "ポート番号とCORSの関係",
        Html: `<ul>
<li><p>以前説明したCORSにもポート番号が関係している</p>
</li>
<li><p>Webブラウザにおけるオリジンは、主に以下の3つの組み合わせで決まる</p>
<ul>
<li><p>スキーム</p>
</li>
<li><p>ホスト</p>
</li>
<li><p>ポート番号</p>
</li></ul>
</li>
<li><p>例えば以下の2つのURL</p>
<p><a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">http://localhost:3000</a></p>
<p><a href="http://localhost:8000" target="_blank" rel="noopener noreferrer">http://localhost:8000</a></p>
</li>
<li><p>どちらもlocalhostを使用しているが、ポート番号が異なる</p>
</li>
<li><p>そのため、ブラウザ上では異なるオリジンとして扱われる</p>
</li>
<li><p>例えばNuxtを3000番ポート、Laravelを8000番ポートで起動している場合</p>
<ul>
<li><p>フロントエンドからバックエンドのAPIへ通信する際に、CORSの設定が必要となる場合がある</p>
</li></ul>
</li>
<li><p>リバースプロキシなどを使用して、フロントエンドとバックエンドを同一オリジンから利用できる構成にすることもできる</p>
</li></ul>`,
      },
      {
        Title: "80番ポートでWebサーバーを起動すると権限エラーになるのはなぜ？",
        Html: `<ul>
<li><p>Linuxでは、従来、1024番未満のポート番号を使用して待ち受けるために特別な権限が必要となる</p>
</li>
<li><p>このようなポート番号を特権ポートと呼ぶことがある</p>
</li>
<li><p>一般ユーザーで80番ポートなどを使用しようとすると、権限エラーが発生する場合がある</p>
</li>
<li><p>対応方法の例</p>
<ul>
<li><p>1024番以上のポート番号でアプリケーションを起動する</p>
</li>
<li><p>Nginxなどをリバースプロキシとして使用する</p>
</li>
<li><p>必要に応じてCAP_NET_BIND_SERVICEという権限を使用する</p>
</li></ul>
</li>
<li><p>LinuxのCapabilitiesとは</p>
<ul>
<li><p>従来rootユーザーが持っていた強い権限を、機能単位に分割して管理する仕組み</p>
</li></ul>
</li>
<li><p>CAP_NET_BIND_SERVICE</p>
<ul>
<li><p>特権ポートへのバインドなどを許可するための権限</p>
</li></ul>
</li>
<li><p>Linuxの設定やコンテナ環境などによっては、一般ユーザーでも1024番未満のポート番号を使用できる場合がある</p>
</li>
<li><p>権限エラーを解消するためだけに、アプリケーション全体をrootユーザーで動作させることは避ける</p>
</li></ul>`,
      },
      {
        Title: "ポート番号を変更すればセキュリティ対策になるの？",
        Html: `<ul>
<li><p>例えば、SSHのポート番号を22番から2222番に変更することがある</p>
</li>
<li><p>標準的なポート番号を対象とした機械的な攻撃や、不要な接続試行を減らせる場合がある</p>
</li>
<li><p>ただし、ポート番号を変更しただけで安全になるわけではない</p>
</li>
<li><p>外部に公開されているサービスについては、ポートスキャンなどによって発見される可能性がある</p>
</li>
<li><p>ポートスキャンとは</p>
<ul>
<li><p>対象のコンピューターに対して、どのポート番号で通信が受け付けられているのかなどを調査する行為</p>
</li>
<li><p>サーバーのセキュリティ診断などに使用されることもある</p>
</li>
<li><p>自分が管理している環境や、明示的に許可された環境に対して行うこと</p>
</li></ul>
</li>
<li><p>SSHのセキュリティ対策としては、以下のようなものの方が重要</p>
<ul>
<li><p>公開鍵認証の使用</p>
</li>
<li><p>接続元IPアドレスの制限</p>
</li>
<li><p>不要なユーザーのログイン制限</p>
</li>
<li><p>セキュリティ更新の適用</p>
</li>
<li><p>多要素認証の利用</p>
</li>
<li><p>ログの監視</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "ポートに接続できない場合の確認事項",
        Html: `<ul>
<li><p>1. 接続先のIPアドレスやホスト名が正しいか</p>
</li>
<li><p>2. ポート番号が正しいか</p>
</li>
<li><p>3. 接続先のサービスが起動しているか</p>
</li>
<li><p>4. 対象のポート番号で待ち受けているか</p>
</li>
<li><p>5. 待ち受け対象のIPアドレスが適切に設定されているか</p>
</li>
<li><p>6. ファイアウォールで通信が拒否されていないか</p>
</li>
<li><p>7. AWSなどのセキュリティグループで通信が許可されているか</p>
</li>
<li><p>8. ネットワーク経路に問題がないか</p>
</li>
<li><p>9. Dockerなどのポート公開設定に誤りがないか</p>
</li>
<li><p>10. リバースプロキシなどの設定に誤りがないか</p>
</li>
<li><p>Linuxで特定のTCPポートへの接続を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">nc -vz example.com 443</code></pre></div>
</li>
<li><p>Windowsで特定のTCPポートへの接続を確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">Test-NetConnection example.com -Port 443</code></pre></div>
</li>
<li><p>HTTP通信そのものを確認したい場合</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">curl -v https://example.com</code></pre></div>
</li>
<li><p>TCPポートへの接続に成功したからといって、アプリケーションが正常に動作しているとは限らない</p>
</li>
<li><p>TCP接続の成功と、HTTPリクエストなどに対する正常な応答は別々に確認する必要がある</p>
</li></ul>`,
      },
      {
        Title: "Connection refusedとConnection timed outの違い",
        Html: `<ul>
<li><p>Connection refused</p>
<ul>
<li><p>接続が拒否されたことを示す</p>
</li>
<li><p>対象のポートでサービスが待ち受けていない場合などに発生する</p>
</li>
<li><p>ファイアウォールなどが明示的に接続を拒否した場合にも発生することがある</p>
</li></ul>
</li>
<li><p>Connection timed out</p>
<ul>
<li><p>一定時間内に必要な応答を受け取れなかったことを示す</p>
</li>
<li><p>ファイアウォールなどによって通信が破棄されている場合や、通信経路に問題がある場合などに発生することがある</p>
</li></ul>
</li>
<li><p>エラーメッセージによってある程度原因を絞り込むことができる</p>
</li>
<li><p>ただし、エラーメッセージだけで原因を完全に特定できるとは限らない</p>
</li></ul>`,
      },
      {
        Title: "ポート枯渇とは",
        Html: `<ul>
<li><p>一時的な通信に使用できるポート番号などが不足し、新しい通信を開始できなくなる問題</p>
</li>
<li><p>大量の外部API通信やDB接続などを行うシステムで発生する可能性がある</p>
</li>
<li><p>主な原因</p>
<ul>
<li><p>短時間に大量の接続を確立している</p>
</li>
<li><p>接続を適切に再利用していない</p>
</li>
<li><p>使用済みの接続やリソースの管理に問題がある</p>
</li>
<li><p>NATなどが利用できるポート番号の上限に達している</p>
</li></ul>
</li>
<li><p>例えばC#で外部APIを何度も呼び出す際に、毎回HttpClientを生成・破棄するような実装を行うと、接続の再利用が適切に行われず、問題につながる可能性がある</p>
</li>
<li><p>対策として以下のような方法が存在する</p>
<ul>
<li><p>HTTP接続の再利用</p>
</li>
<li><p>HttpClientの適切なライフタイム管理</p>
</li>
<li><p>IHttpClientFactoryの使用</p>
</li>
<li><p>コネクションプーリング</p>
</li>
<li><p>不要な通信の削減</p>
</li>
<li><p>ネットワーク構成やOSの設定の見直し</p>
</li></ul>
</li>
<li><p>ポート番号が不足しているからといって、単純に利用可能なポート番号の範囲を増やせば根本的に解決するとは限らない</p>
</li>
<li><p>まずは通信を行っているアプリケーションの実装や接続状況を確認すること</p>
</li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul>
<li><p>ポートはネットワーク通信における論理的な出入口</p>
</li>
<li><p>IPアドレスは通信先のコンピューターなどを識別する</p>
</li>
<li><p>ポート番号は通信先のサービスや通信の端点などを識別する</p>
</li>
<li><p>TCPとUDPではそれぞれ別のポート番号を管理している</p>
</li>
<li><p>HTTPやHTTPSなどには標準的なポート番号が定められている</p>
</li>
<li><p>クライアント側では一時的なポート番号が使用されることがある</p>
</li>
<li><p>ポート番号が同じでも複数の通信を区別して管理することができる</p>
</li>
<li><p>ポートで待ち受けることと、ファイアウォールでポートを開放することは別</p>
</li>
<li><p>リバースプロキシを使用することで、外部からの通信を特定のポート番号などに集約できる</p>
</li>
<li><p>ポート番号の違いはCORSなどにも関係する</p>
</li>
<li><p>不要なポート番号をインターネットへ公開しないこと</p>
</li></ul>`,
      },
    ],
  },
  {
    Id: "note-44",
    Title: "「パスワードは別途送らせていただきます」➝ 悪習",
    CategoryId: "web",
    IntroHtml: ``,
    Sections: [
      {
        Title: "そもそもPPAPとは（古坂大魔王）",
        Html: `<ul>
<li><p>PPAPとは</p>
<ul>
<li><p>パスワード付きのZIPファイルをメールで送信し、その後、別のメールでパスワードを送信する方法のこと</p>
</li>
<li><p>日本の企業や行政機関などで広く使用されてきたファイル送信方法</p>
</li>
<li><p>情報漏洩対策やメールの誤送信対策などを目的として使用されてきた</p>
</li>
<li><p>現在ではセキュリティ上の問題や業務効率の観点から、廃止する動きがあるらしい</p>
</li></ul>
</li>
<li><p>PPAPという名称の由来</p>
<ul>
<li><p>P : Password付きZIPファイルを送ります</p>
</li>
<li><p>P : Passwordを送ります</p>
</li>
<li><p>A : Angoka（暗号化）</p>
</li>
<li><p>P : Protocol（プロトコル）</p>
</li>
<li><p>上記の頭文字を取った俗称</p>
</li>
<li><p>正式に標準化された通信プロトコルというわけではない</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "PPAPによるファイル送信の流れ",
        Html: `<ul>
<li><p>1. 相手に送信するファイルをZIP形式に圧縮する</p>
</li>
<li><p>2. ZIPファイルにパスワードを設定する</p>
</li>
<li><p>3. パスワード付きZIPファイルをメールで送信する</p>
</li>
<li><p>4. 別のメールでZIPファイルのパスワードを送信する</p>
</li>
<li><p>5. 受信者がZIPファイルをダウンロードする</p>
</li>
<li><p>6. 別のメールに記載されているパスワードを入力して展開する</p>
</li>
<li><p>メール送信システムによっては、添付ファイルの暗号化からパスワードの別送までを自動的に行うものも存在する</p>
</li></ul>`,
      },
      {
        Title: "なぜこの方法が使用されてきたのか",
        Html: `<ul>
<li><p>メールの誤送信対策</p>
<ul>
<li><p>誤って別の相手にファイルを送信してしまっても、パスワードが分からなければファイルの内容を確認できない</p>
</li>
<li><p>パスワードの送信前に誤送信に気付くことができれば、情報漏洩を防げる可能性がある</p>
</li></ul>
</li>
<li><p>通信経路上での情報漏洩対策</p>
<ul>
<li><p>メールの添付ファイルが第三者に取得された場合でも、パスワードが分からなければ内容を確認できないようにする</p>
</li></ul>
</li>
<li><p>特別なシステムを必要としない</p>
<ul>
<li><p>ZIPファイルの作成・展開ができる環境とメールがあれば利用できる</p>
</li>
<li><p>送信者と受信者が同じファイル共有サービスなどを利用している必要がない</p>
</li></ul>
</li>
<li><p>セキュリティに関する社内規定などへの対応</p>
<ul>
<li><p>機密情報を含むファイルを暗号化して送信するというルールに対応するために使用される場合がある</p>
</li></ul>
</li>
<li><p>これらの目的や導入の容易さなどから普及したと考えられる</p>
</li>
<li><p>ただし、すべての企業が同じ理由で導入したというわけではない</p>
</li></ul>`,
      },
      {
        Title: "PPAPの何が問題なのか",
        Html: `<h4>1. ファイルとパスワードを同じ通信経路で送信している</h4>
<ul>
<li><p>PPAPでは、暗号化されたファイルと、その暗号化を解除するためのパスワードを同じメールアドレスに送信する</p>
</li>
<li><p>メールアカウントが第三者に乗っ取られた場合、ZIPファイルとパスワードの両方を取得される可能性がある</p>
</li>
<li><p>通信経路上で両方のメールが盗み見られた場合も同様</p>
</li>
<li><p>メールを2通に分けているだけで、通信経路や受信先が分離されているわけではない</p>
</li>
<li><p>例えば、鍵のかかった箱と、その箱を開けるための鍵を同じ人物に別々に渡しているようなもの</p>
</li>
<li><p>箱だけを取得された場合には意味があるが、箱と鍵の両方を取得されてしまえば意味がない</p>
</li>
<li><p>特に、ファイル送信直後にパスワードを自動送信する仕組みでは、情報漏洩対策としての効果は限定的となる</p>
</li></ul>
<h4>2. メールの誤送信対策としても不十分</h4>
<ul>
<li><p>誤ったメールアドレスにZIPファイルを送信したとする</p>
</li>
<li><p>パスワードについても同じメールアドレスへ送信してしまえば、誤送信先の相手がファイルを展開できてしまう</p>
</li>
<li><p>パスワードが自動送信される場合</p>
<ul>
<li><p>誤送信に気付く前にパスワードも送信される可能性がある</p>
</li>
<li><p>誤送信対策として期待していた効果が得られない</p>
</li></ul>
</li>
<li><p>また、一度送信した添付ファイルを受信者の端末から確実に削除することは基本的にできない</p>
</li></ul>
<h4>3. ウイルスチェックが困難になる</h4>
<ul>
<li><p>企業のメールシステムなどでは、メールに添付されたファイルにマルウェアが含まれていないかを確認することがある</p>
</li>
<li><p>しかし、パスワード付きZIPファイルの場合、パスワードが分からなければ内部のファイルを確認することができない</p>
</li>
<li><p>メールゲートウェイなどによる添付ファイルの検査を回避される可能性がある</p>
</li>
<li><p>セキュリティ対策のためにファイルを暗号化した結果、別のセキュリティ対策が機能しづらくなるという問題が発生する</p>
</li>
<li><p>ただし、すべてのセキュリティソフトが検査できなくなるというわけではない</p>
<ul>
<li><p>ファイルの展開後に検査するものも存在する</p>
</li>
<li><p>暗号化されたファイル自体を受信拒否するメールシステムも存在する</p>
</li></ul>
</li></ul>
<h4>4. マルウェアの感染経路として悪用される</h4>
<ul>
<li><p>パスワード付きZIPファイルは、マルウェアを送信する際にも悪用されている</p>
</li>
<li><p>代表的な事例としてEmotet（エモテット）が存在する</p>
</li>
<li><p>Emotetとは</p>
<ul>
<li><p>メールなどを経由して感染を拡大するマルウェア</p>
</li>
<li><p>メール情報や認証情報などの窃取、別のマルウェアの感染などにつながる可能性がある</p>
</li>
<li><p>過去のメールのやり取りを悪用し、実在する取引先などから送信されたメールに見せかけることもある</p>
</li></ul>
</li>
<li><p>日常的にパスワード付きZIPファイルを受信することが当たり前になっていると、不審な添付ファイルに対する警戒心が薄れる可能性もある</p>
</li></ul>
<h4>5. 業務効率が悪い</h4>
<ul>
<li><p>送信者側で必要となる作業</p>
<ul>
<li><p>ファイルの圧縮</p>
</li>
<li><p>パスワードの設定</p>
</li>
<li><p>ファイルの送信</p>
</li>
<li><p>パスワードの送信</p>
</li></ul>
</li>
<li><p>受信者側で必要となる作業</p>
<ul>
<li><p>添付ファイルのダウンロード</p>
</li>
<li><p>パスワードが記載されたメールの確認</p>
</li>
<li><p>パスワードのコピー</p>
</li>
<li><p>ZIPファイルの展開</p>
</li></ul>
</li>
<li><p>添付ファイルを1つ確認するだけでも、複数の操作が必要となる</p>
</li>
<li><p>大量のファイルを日常的にやり取りする業務では、こうした作業も積み重なることで無視できない負担となる</p>
</li></ul>
<h4>6. ZIPファイルの暗号化方式によっては安全性が低い</h4>
<ul>
<li><p>ZIPファイルの暗号化には複数の方式が存在する</p>
<ul>
<li><p>ZipCrypto</p>
<ul>
<li><p>従来から使用されている暗号化方式</p>
</li>
<li><p>互換性は比較的高いが、現在のセキュリティ対策としては安全性に問題がある</p>
</li></ul>
</li>
<li><p>AESによる暗号化</p>
<ul>
<li><p>適切な方式やパスワードを使用することで、より強固な暗号化を行うことができる</p>
</li></ul>
</li></ul>
</li>
<li><p>ZIPファイルにパスワードが設定されているからといって、必ず強固な暗号化が行われているとは限らない</p>
</li>
<li><p>短いパスワードや推測しやすいパスワードを使用している場合も、安全性が低下する</p>
</li>
<li><p>なお、強固な暗号化方式を使用していたとしても、パスワードを同じ通信経路で送信するというPPAP自体の問題は解消されない</p>
</li></ul>`,
      },
      {
        Title: "じゃあどうやってファイルを送信すれば良いのか",
        Html: `<h4>1. ファイル共有サービスを使用する</h4>
<ul>
<li><p>ファイルをメールに直接添付するのではなく、ファイル共有サービスなどにアップロードする</p>
</li>
<li><p>相手に対してファイルを参照・ダウンロードするための権限を付与する</p>
</li>
<li><p>代表的なサービス</p>
<ul>
<li><p>Microsoft OneDrive</p>
</li>
<li><p>Microsoft SharePoint</p>
</li>
<li><p>Google Drive</p>
</li>
<li><p>Box</p>
</li>
<li><p>Dropbox</p>
</li></ul>
</li>
<li><p>ファイル共有サービスを利用するメリット</p>
<ul>
<li><p>特定のユーザーのみにアクセスを許可できる</p>
</li>
<li><p>共有後にアクセス権限を取り消せる場合がある</p>
</li>
<li><p>共有リンクに有効期限を設定できる場合がある</p>
</li>
<li><p>アクセス履歴などを確認できる場合がある</p>
</li>
<li><p>大容量のファイルも共有しやすい</p>
</li></ul>
</li>
<li><p>注意点</p>
<ul>
<li><p>URLを知っている人なら誰でもアクセスできる設定では、URLが漏洩した際に第三者からアクセスされる可能性がある</p>
</li>
<li><p>可能であれば特定のユーザーのみアクセスできるように設定する</p>
</li>
<li><p>一度ダウンロードされたファイルまで削除できるとは限らない</p>
</li>
<li><p>使用するサービスによって利用できる機能が異なる</p>
</li>
<li><p>会社が許可しているサービスを利用すること</p>
</li></ul>
</li></ul>
<h4>2. パスワードを別の通信経路で伝える</h4>
<ul>
<li><p>ファイルを暗号化してメールで送信する必要がある場合は、パスワードを別の通信経路で伝える方法がある</p>
</li>
<li><p>例えば以下のような方法</p>
<ul>
<li><p>電話でパスワードを伝える</p>
</li>
<li><p>別の認証済みの通信サービスで伝える</p>
</li>
<li><p>あらかじめ安全な方法で共有しておく</p>
</li></ul>
</li>
<li><p>ファイルとパスワードの両方が同時に漏洩するリスクを軽減できる場合がある</p>
</li>
<li><p>ただし、同じ認証情報で両方の通信サービスにアクセスできるなど、実質的に独立していない場合は注意が必要</p>
</li>
<li><p>ウイルスチェックが困難になるという問題についても、別途考慮する必要がある</p>
</li></ul>
<h4>3. メール自体を暗号化する</h4>
<ul>
<li><p>S/MIMEやOpenPGPなどを使用してメールの内容を暗号化する方法も存在する</p>
</li>
<li><p>S/MIME</p>
<ul>
<li><p>電子証明書などを使用してメールの暗号化や電子署名を行うための規格</p>
</li></ul>
</li>
<li><p>OpenPGP</p>
<ul>
<li><p>公開鍵暗号などを使用してデータの暗号化や電子署名を行うための規格</p>
</li></ul>
</li>
<li><p>メール本文や添付ファイルなどを保護することができる</p>
</li>
<li><p>ただし、送信者と受信者の双方で対応する環境や鍵の管理などが必要となる</p>
</li>
<li><p>暗号化された内容の検査方法についても考慮する必要がある</p>
</li></ul>
<h4>4. 専用のファイル転送システムを使用する</h4>
<ul>
<li><p>企業向けのファイル転送システムなどを使用する方法</p>
</li>
<li><p>以下のような機能を提供しているものが存在する</p>
<ul>
<li><p>ユーザー認証</p>
</li>
<li><p>ダウンロード回数の制限</p>
</li>
<li><p>有効期限の設定</p>
</li>
<li><p>ウイルスチェック</p>
</li>
<li><p>アクセス履歴の記録</p>
</li>
<li><p>ファイル送信時の承認処理</p>
</li></ul>
</li>
<li><p>企業間で機密性の高いデータをやり取りする場合などに利用できる</p>
</li></ul>`,
      },
      {
        Title: "メールはそもそも暗号化されていないのか",
        Html: `<ul>
<li><p>メールの送受信においてもTLSによる通信の暗号化が使用される場合がある</p>
</li>
<li><p>ただし、メールの通信経路を暗号化することと、メールの内容そのものを暗号化することは別</p>
</li>
<li><p>通信経路の暗号化</p>
<ul>
<li><p>メールサーバー間などの通信内容を保護する</p>
</li>
<li><p>メールサーバーや受信者の端末などに保存されたメールまで保護するわけではない</p>
</li>
<li><p>すべての中継経路で暗号化されることが常に保証されるわけでもない</p>
</li></ul>
</li>
<li><p>メール内容の暗号化</p>
<ul>
<li><p>メール本文や添付ファイルなどの情報そのものを暗号化する</p>
</li>
<li><p>適切な鍵を持つ相手のみが内容を確認できるようにする</p>
</li></ul>
</li>
<li><p>HTTPSによる通信の暗号化と、DBに保存するデータの暗号化が別物であることと似ている</p>
</li></ul>`,
      },
      {
        Title: "なぜ問題があると分かっていても使用され続けるのか",
        Html: `<ul>
<li><p>以下のような理由が考えられる</p>
<ul>
<li><p>既存の社内規定にPPAPの使用が記載されている</p>
</li>
<li><p>既存のメール送信システムがPPAPを前提としている</p>
</li>
<li><p>取引先との間でファイル送信方法が決められている</p>
</li>
<li><p>ファイル共有サービスの導入や管理に費用がかかる</p>
</li>
<li><p>外部のクラウドサービスの利用が制限されている</p>
</li>
<li><p>従来の運用方法を変更するための調整が必要となる</p>
</li></ul>
</li>
<li><p>セキュリティ対策の見直しは、技術的な問題だけでなく、組織のルールや運用方法にも関係する</p>
</li></ul>`,
      },
      {
        Title: "結論：PPAPは悪習なのか",
        Html: `<ul>
<li><p>ファイルを暗号化するという考え方自体は間違っていない</p>
</li>
<li><p>ファイルとパスワードを分けて管理するという考え方も間違っていない</p>
</li>
<li><p>問題なのは、暗号化されたファイルとパスワードを同じ通信経路・同じ宛先へ送信すること</p>
</li>
<li><p>特に、ファイル送信直後にパスワードを自動送信する方式では、セキュリティ対策としての効果が限定的</p>
</li>
<li><p>また、以下のような問題も存在する</p>
<ul>
<li><p>ウイルスチェックが困難になる</p>
</li>
<li><p>メールの誤送信対策として不十分</p>
</li>
<li><p>送信者・受信者双方の作業負担が増加する</p>
</li></ul>
</li>
<li><p>ファイルの機密性などに応じて、認証付きのファイル共有サービスや安全なファイル転送システムなどの利用を検討すること</p>
</li>
<li><p>要は、セキュリティ対策を行っているという事実ではなく、その対策によって実際にどのようなリスクを軽減できているのかを考えることが重要</p>
</li></ul>`,
      },
    ],
  },
  {
    Id: "note-45",
    Title: "Linuxのジョークコマンド",
    CategoryId: "trivia",
    IntroHtml: `<ul>
<li><p>Linuxには実務で一切役に立たないようなジョークコマンドが存在する</p>
</li>
<li><p>注意点</p>
<ul>
<li><p>本番サーバーにはインストールしないようにすること</p>
</li>
<li><p>業務で使用するサーバーには、原則として必要なソフトウェアのみをインストールする</p>
</li>
<li><p>不要なパッケージをインストールすると、管理対象やセキュリティ上のリスクが増える可能性がある</p>
</li>
<li><p>自分のPC上に構築したWSLや仮想マシンなどで試すこと</p>
</li></ul>
</li></ul>`,
    Sections: [
      {
        Title: "1. sl",
        Html: `<ul>
<li><p>ターミナル上に蒸気機関車を走らせるコマンド</p>
</li>
<li><p>lsコマンドの入力ミスをネタにしたもの</p>
</li>
<li><p>インストール</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo apt install sl</code></pre></div>
</li>
<li><p>実行</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sl</code></pre></div>
</li>
<li><p>オプション</p>
<div class="table-scroll"><table><thead><tr><th>コマンド</th><th>内容</th></tr></thead><tbody><tr><td>sl</td><td>通常の機関車を表示する</td></tr><tr><td>sl -l</td><td>小さな機関車を表示する</td></tr><tr><td>sl -F</td><td>空を飛ぶ機関車を表示する</td></tr><tr><td>sl -a</td><td>アクシデントが発生する</td></tr><tr><td>sl -e</td><td>Ctrl+Cで途中終了できるようにする</td></tr></tbody></table></div>
</li>
<li><p>小ネタ</p>
<ul>
<li><p>実行ファイルが/usr/games配下に配置される場合がある</p>
</li>
<li><p>PATHに/usr/gamesが含まれていない場合は、以下のように実行する</p>
</li></ul>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">/usr/games/sl</code></pre></div>
</li></ul>`,
      },
      {
        Title: "2. fortune",
        Html: `<ul>
<li><p>ランダムなメッセージや格言などを表示するコマンド</p>
</li>
<li><p>実行するたびに異なる文章が表示されることがある</p>
</li>
<li><p>インストール</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo apt install fortune-mod fortunes-min</code></pre></div>
</li>
<li><p>実行</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">fortune</code></pre></div>
</li></ul>`,
      },
      {
        Title: "3. cowsay",
        Html: `<ul>
<li><p>牛のアスキーアートに任意の文字列を喋らせるコマンド</p>
</li>
<li><p>インストール</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo apt install cowsay</code></pre></div>
</li>
<li><p>実行</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">cowsay &quot;Hello Linux!&quot;</code></pre></div>
</li>
<li><p>牛以外のキャラクターを表示することもできる</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">cowsay -f tux &quot;Hello Linux!&quot;</code></pre></div>
</li>
<li><p>tuxとは</p>
<ul>
<li><p>Linuxのマスコットキャラクターであるペンギンのこと</p>
</li></ul>
</li>
<li><p>使用できるキャラクターの一覧を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">cowsay -l</code></pre></div>
</li></ul>`,
      },
      {
        Title: "4. cmatrix",
        Html: `<ul>
<li><p>ターミナルをそれっぽい画面にすることができるコマンド</p>
</li>
<li><p>めちゃめちゃカッコイイ</p>
</li>
<li><p>インストール</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo apt install cmatrix</code></pre></div>
</li>
<li><p>実行</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">cmatrix</code></pre></div>
</li>
<li><p>Ctrl+Cで終了できる</p>
</li></ul>`,
      },
      {
        Title: "5. rig",
        Html: `<ul>
<li><p>架空の人物プロフィールを生成するコマンド</p>
</li>
<li><p>名前や住所などの情報が生成される</p>
</li>
<li><p>インストール</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo apt install rig</code></pre></div>
</li>
<li><p>実行</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">rig</code></pre></div>
</li>
<li><p>テストデータなどを考える際の参考になるかもしれない</p>
</li>
<li><p>ただし、生成される情報が実在する人物の情報と絶対に一致しないという保証はない</p>
</li></ul>`,
      },
      {
        Title: "6. yes",
        Html: `<ul>
<li><p>指定した文字列を繰り返し出力するコマンド</p>
</li>
<li><p>ジョークコマンドではなく、実際に用途が存在するコマンド</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">yes &quot;Ejima The World&quot;</code></pre></div>
</li>
<li><p>Ctrl+Cで終了するまで文字列が出力され続ける</p>
</li>
<li><p>本来の用途</p>
<ul>
<li><p>標準入力から確認メッセージへの回答を求めるプログラムなどに対して、繰り返し回答を渡すために使用できる</p>
</li></ul>
</li>
<li><p>注意点</p>
<ul>
<li><p>内容を確認せずにyesを使用して、確認処理をすべて自動承認することは危険</p>
</li>
<li><p>大量のデータが出力され続けるため、ファイルへの出力や長時間の実行にも注意すること</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "コマンドを組み合わせてみる",
        Html: `<ul>
<li><p>Linuxでは、パイプ（|）を使用することで、あるコマンドの標準出力を別のコマンドの標準入力に渡すことができる</p>
</li>
<li><p>fortuneとcowsayを組み合わせる</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">fortune | cowsay</code></pre></div>
</li>
<li><p>fortuneが生成した文章をcowsayに渡す</p>
</li>
<li><p>牛がランダムな文章を喋るようになる</p>
</li>
<li><p>echoとfigletを組み合わせる</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">echo &quot;Linux&quot; | figlet</code></pre></div>
</li>
<li><p>echoによって出力された文字列がfigletに渡される</p>
</li>
<li><p>このように、それぞれのコマンドを組み合わせて処理を行えることもLinuxの特徴の1つ</p>
</li></ul>`,
      },
      {
        Title: "標準入力・標準出力・標準エラー出力とは",
        Html: `<ul>
<li><p>Linuxのプログラムでは、以下のような入出力の仕組みが使用される</p>
<div class="table-scroll"><table><thead><tr><th>名称</th><th>ファイルディスクリプタ</th><th>意味</th></tr></thead><tbody><tr><td>標準入力（stdin）</td><td>0</td><td>プログラムへの入力</td></tr><tr><td>標準出力（stdout）</td><td>1</td><td>通常の処理結果の出力</td></tr><tr><td>標準エラー出力（stderr）</td><td>2</td><td>エラー情報などの出力</td></tr></tbody></table></div>
</li>
<li><p>パイプを使用すると、基本的に左側のコマンドの標準出力を右側のコマンドの標準入力に渡すことができる</p>
</li>
<li><p>ジョークコマンドに限らず、ログの検索やファイル操作などでも頻繁に使用される</p>
</li></ul>`,
      },
      {
        Title: "参考サイト",
        Html: `<ul>
<li><p><a href="https://qiita.com/ryuichi1208/items/598cb0571a2576ecd0e1" target="_blank" rel="noopener noreferrer">https://qiita.com/ryuichi1208/items/598cb0571a2576ecd0e1</a></p>
</li></ul>`,
      },
    ],
  },
  {
    Id: "note-46",
    Title: "Node.jsとは",
    CategoryId: "development",
    IntroHtml: `<ul>
<li><p>Node.jsとは</p>
<ul>
<li><p>ノードジェイエスと読む</p>
</li>
<li><p>JavaScriptをブラウザの外部で実行するためのランタイム（実行環境）</p>
</li>
<li><p>Windows、Linux、macOSなどで動作する</p>
</li>
<li><p>Google Chromeなどでも使用されているV8というJavaScriptエンジンを採用している</p>
</li>
<li><p>JavaScriptを使用して、サーバーサイドの処理やコマンドラインツールなどを開発することができる</p>
</li>
<li><p>Node.js自体はプログラミング言語でもフレームワークでもない</p>
</li></ul>
</li></ul>`,
    Sections: [
      {
        Title: "そもそもJavaScriptってブラウザで動くものじゃないの？",
        Html: `<ul>
<li><p>JavaScriptはもともとWebブラウザ上で動作するプログラミング言語として開発された</p>
</li>
<li><p>ブラウザ上では主に以下のような処理に使用される</p>
<ul>
<li><p>DOMの操作</p>
</li>
<li><p>ボタンのクリックイベント</p>
</li>
<li><p>フォームの入力チェック</p>
</li>
<li><p>APIとの通信</p>
</li>
<li><p>動的な画面表示</p>
</li></ul>
</li>
<li><p>Node.jsを使用することで、ブラウザ以外の環境でもJavaScriptを実行できる</p>
</li>
<li><p>例えばNode.jsでは以下のような処理を行うことができる</p>
<ul>
<li><p>ファイルの読み書き</p>
</li>
<li><p>ディレクトリの作成</p>
</li>
<li><p>HTTPサーバーの構築</p>
</li>
<li><p>データベースへの接続</p>
</li>
<li><p>外部APIとの通信</p>
</li>
<li><p>バッチ処理</p>
</li>
<li><p>OSの情報取得</p>
</li></ul>
</li>
<li><p>要は、JavaScriptをサーバーサイドのプログラミング言語としても使用できるようにするための実行環境</p>
</li></ul>`,
      },
      {
        Title: "V8とは",
        Html: `<ul>
<li><p>V8とは</p>
<ul>
<li><p>Googleが開発しているJavaScriptエンジン</p>
</li>
<li><p>JavaScriptのコードを解析し、実行するためのソフトウェア</p>
</li>
<li><p>Google ChromeやMicrosoft Edge、Node.jsなどで使用されている</p>
</li></ul>
</li>
<li><p>JavaScriptエンジンの代表例</p>
<div class="table-scroll"><table><thead><tr><th>エンジン</th><th>主な採用先</th></tr></thead><tbody><tr><td>V8</td><td>Google Chrome、Microsoft Edge、Node.js</td></tr><tr><td>SpiderMonkey</td><td>Firefox</td></tr><tr><td>JavaScriptCore</td><td>Safari、Bun</td></tr></tbody></table></div>
</li>
<li><p>Node.jsはV8だけで構成されているわけではない</p>
</li>
<li><p>ファイル操作やネットワーク通信などを行うための機能も用意されている</p>
</li></ul>`,
      },
      {
        Title: "Node.jsでJavaScriptを実行してみる",
        Html: `<ul>
<li><p>sample.jsというファイルを作成する</p>
<div class="code-block"><div class="code-language">javascript</div><pre><code class="language-javascript">console.log(&quot;Hello Node.js!&quot;);</code></pre></div>
</li>
<li><p>ターミナル上で以下のコマンドを実行する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">node sample.js</code></pre></div>
</li>
<li><p>ブラウザを起動することなくJavaScriptを実行できる</p>
</li></ul>`,
      },
      {
        Title: "ブラウザ上のJavaScriptとNode.jsの違い",
        Html: `<div class="table-scroll"><table><thead><tr><th>比較項目</th><th>ブラウザ</th><th>Node.js</th></tr></thead><tbody><tr><td>主な用途</td><td>画面操作など</td><td>サーバーサイド処理など</td></tr><tr><td>DOM操作</td><td>可能</td><td>標準では不可</td></tr><tr><td>windowオブジェクト</td><td>使用可能</td><td>標準では存在しない</td></tr><tr><td>documentオブジェクト</td><td>使用可能</td><td>標準では存在しない</td></tr><tr><td>OS上のファイル操作</td><td>セキュリティ上の制限がある</td><td>実行ユーザーの権限に応じて可能</td></tr><tr><td>HTTPサーバーの構築</td><td>基本的に不可</td><td>可能</td></tr><tr><td>DBとの直接通信</td><td>基本的にバックエンドを経由する</td><td>DB接続用ライブラリなどで可能</td></tr><tr><td>実行環境</td><td>Webブラウザ</td><td>Node.js</td></tr></tbody></table></div>
<ul>
<li><p>同じJavaScriptであっても、実行環境によって使用できる機能が異なる</p>
</li>
<li><p>SSRなどを使用した開発では、ブラウザ上でしか使用できないwindowやdocumentなどをサーバー側で参照しないように注意すること</p>
</li></ul>`,
      },
      {
        Title: "Node.jsでファイルを操作してみる",
        Html: `<ul>
<li><p>Node.jsにはファイル操作を行うためのfsモジュールなどが用意されている</p>
<div class="code-block"><div class="code-language">javascript</div><pre><code class="language-javascript">const fs = require(&quot;node:fs&quot;);

fs.writeFileSync(&quot;sample.txt&quot;, &quot;Hello Node.js!&quot;);

const content = fs.readFileSync(&quot;sample.txt&quot;, &quot;utf8&quot;);

console.log(content);</code></pre></div>
</li>
<li><p>writeFileSync</p>
<ul>
<li><p>ファイルにデータを書き込む</p>
</li></ul>
</li>
<li><p>readFileSync</p>
<ul>
<li><p>ファイルの内容を読み込む</p>
</li></ul>
</li>
<li><p>上記はCommonJS形式の記述例</p>
</li>
<li><p>使用するモジュール形式によってはimportを使用して記述する</p>
</li></ul>`,
      },
      {
        Title: "Node.jsでWebサーバーを構築してみる",
        Html: `<ul>
<li><p>Node.jsにはHTTP通信を行うためのhttpモジュールが用意されている</p>
<div class="code-block"><div class="code-language">javascript</div><pre><code class="language-javascript">const http = require(&quot;node:http&quot;);

const server = http.createServer((request, response) =&gt; {
    response.writeHead(200, {
        &quot;Content-Type&quot;: &quot;text/plain; charset=utf-8&quot;
    });

    response.end(&quot;Hello Node.js!&quot;);
});

server.listen(3000, &quot;127.0.0.1&quot;, () =&gt; {
    console.log(&quot;Server started.&quot;);
});</code></pre></div>
</li>
<li><p>上記をserver.jsとして保存する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">node server.js</code></pre></div>
</li>
<li><p>ブラウザから以下のURLにアクセスする</p>
<p><a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">http://localhost:3000</a></p>
</li>
<li><p>Hello Node.js!という文字列が表示される</p>
</li>
<li><p>Ctrl+Cでサーバーを停止できる</p>
</li>
<li><p>Node.jsでは外部のWebサーバーソフトウェアを使用しなくても、HTTPリクエストを受け付けるプログラムを実装することができる</p>
</li>
<li><p>本番環境ではNginxなどをリバースプロキシとして配置する構成もよく使用される</p>
</li></ul>`,
      },
      {
        Title: "Node.jsの特徴",
        Html: `<ul>
<li><p>1. イベント駆動型</p>
<ul>
<li><p>特定のイベントが発生した際に、それに対応する処理を実行する方式</p>
</li>
<li><p>HTTPリクエストの受信やファイル読み込みの完了などをきっかけとして処理を行う</p>
</li></ul>
</li>
<li><p>2. ノンブロッキングI/O</p>
<ul>
<li><p>ファイルの読み込みやネットワーク通信などの完了を待っている間にも、別の処理を進めることができる仕組み</p>
</li>
<li><p>I/OはInput / Outputの略称</p>
</li>
<li><p>入出力処理のことを指す</p>
</li></ul>
</li>
<li><p>3. イベントループ</p>
<ul>
<li><p>イベントや非同期処理の完了などに応じて、実行する処理を管理する仕組み</p>
</li>
<li><p>Node.jsが多数のリクエストなどを効率的に処理するために重要な役割を持つ</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "Node.jsはシングルスレッドなの？",
        Html: `<ul>
<li><p>Node.jsでは、通常のJavaScriptコードは基本的にメインスレッド上で実行される</p>
</li>
<li><p>ただし、Node.js全体が1つのスレッドだけで動作しているわけではない</p>
</li>
<li><p>OSの機能や内部のスレッドプールなどを利用して非同期処理を行っている</p>
</li>
<li><p>Worker Threadsという仕組みを使用して、JavaScriptを別のスレッドで実行することもできる</p>
</li>
<li><p>Node.jsが得意とする処理</p>
<ul>
<li><p>Web API</p>
</li>
<li><p>チャットシステム</p>
</li>
<li><p>多数のネットワーク通信を伴う処理</p>
</li>
<li><p>リアルタイム通信</p>
</li>
<li><p>I/O処理が中心となるアプリケーション</p>
</li></ul>
</li>
<li><p>注意が必要な処理</p>
<ul>
<li><p>大量の画像処理</p>
</li>
<li><p>複雑な数値計算</p>
</li>
<li><p>CPUを長時間占有する処理</p>
</li>
<li><p>大規模な同期処理</p>
</li></ul>
</li>
<li><p>メインスレッドを長時間占有すると、他のリクエストの処理も遅延する可能性がある</p>
</li>
<li><p>CPU負荷の高い処理については、Worker Threadsや別プロセスなどの利用を検討する</p>
</li></ul>`,
      },
      {
        Title: "npmとは",
        Html: `<ul>
<li><p>npmとは</p>
<ul>
<li><p>JavaScriptなどの開発で使用されるパッケージ管理ツール</p>
</li>
<li><p>外部ライブラリの取得・追加・更新・削除などを行うことができる</p>
</li>
<li><p>C#におけるNuGetやPHPにおけるComposerに近いもの</p>
</li>
<li><p>一般的なNode.jsの配布物にはnpmも含まれている</p>
</li></ul>
</li>
<li><p>例えば、Expressというパッケージをインストールする</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">npm install express</code></pre></div>
</li>
<li><p>npm以外にも以下のようなパッケージ管理ツールが存在する</p>
<ul>
<li><p>Yarn</p>
</li>
<li><p>pnpm</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "package.jsonとは",
        Html: `<ul>
<li><p>JavaScriptやNode.jsのプロジェクトに関する情報を管理するJSON形式のファイル</p>
</li>
<li><p>主に以下のような情報を記述する</p>
<ul>
<li><p>プロジェクト名</p>
</li>
<li><p>バージョン</p>
</li>
<li><p>使用するパッケージ</p>
</li>
<li><p>パッケージのバージョン条件</p>
</li>
<li><p>実行するコマンド</p>
</li></ul>
</li>
<li><p>package.jsonの記述例</p>
<div class="code-block"><div class="code-language">json</div><pre><code class="language-json">{
    &quot;name&quot;: &quot;sample-project&quot;,
    &quot;version&quot;: &quot;1.0.0&quot;,
    &quot;scripts&quot;: {
        &quot;start&quot;: &quot;node server.js&quot;
    },
    &quot;dependencies&quot;: {
        &quot;express&quot;: &quot;^5.0.0&quot;
    }
}</code></pre></div>
</li>
<li><p>scripts</p>
<ul>
<li><p>プロジェクトで実行するコマンドなどを定義する</p>
</li></ul>
</li>
<li><p>dependencies</p>
<ul>
<li><p>アプリケーションの実行などに必要となるパッケージを定義する</p>
</li></ul>
</li>
<li><p>devDependencies</p>
<ul>
<li><p>テストツールやコードフォーマッターなど、主に開発時に必要となるパッケージを定義する</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "node_modulesとは",
        Html: `<ul>
<li><p>npmなどを使用して取得したパッケージが保存されるディレクトリ</p>
</li>
<li><p>多数のパッケージや、それらが依存しているパッケージが格納される</p>
</li>
<li><p>プロジェクトによっては非常に大きな容量になることがある</p>
</li>
<li><p>基本的にはGitで管理する必要はない</p>
<div class="code-block"><div class="code-language">gitignore</div><pre><code class="language-gitignore">node_modules/</code></pre></div>
</li>
<li><p>package.jsonやpackage-lock.jsonなどをGitで管理し、必要なパッケージを各環境で復元する</p>
</li></ul>`,
      },
      {
        Title: "package-lock.jsonとは",
        Html: `<ul>
<li><p>npmによって解決されたパッケージの具体的なバージョンや依存関係などを記録するファイル</p>
</li>
<li><p>開発者ごとに異なるバージョンのパッケージがインストールされることを防ぎやすくする</p>
</li>
<li><p>一般的なアプリケーション開発ではGitで管理することが望ましい</p>
</li>
<li><p>CI/CDなどではnpm ciを使用することで、ロックファイルに基づいたインストールを行うことができる</p>
</li></ul>`,
      },
      {
        Title: "主なNode.js・npmコマンド",
        Html: `<div class="table-scroll"><table><thead><tr><th>コマンド</th><th>意味</th></tr></thead><tbody><tr><td>node -v</td><td>Node.jsのバージョンを確認する</td></tr><tr><td>npm -v</td><td>npmのバージョンを確認する</td></tr><tr><td>node ファイル名</td><td>JavaScriptを実行する</td></tr><tr><td>npm init</td><td>package.jsonを作成する</td></tr><tr><td>npm init -y</td><td>初期値を使用してpackage.jsonを作成する</td></tr><tr><td>npm install</td><td>必要なパッケージをインストールする</td></tr><tr><td>npm install パッケージ名</td><td>パッケージを追加する</td></tr><tr><td>npm uninstall パッケージ名</td><td>パッケージを削除する</td></tr><tr><td>npm ci</td><td>ロックファイルに基づいて依存パッケージをインストールする</td></tr><tr><td>npm run コマンド名</td><td>package.jsonに定義されたコマンドを実行する</td></tr><tr><td>npm audit</td><td>依存パッケージの既知の脆弱性などを確認する</td></tr><tr><td>npm outdated</td><td>更新可能なパッケージなどを確認する</td></tr></tbody></table></div>
<ul>
<li><p>npm run devやnpm run buildの具体的な処理内容は、package.jsonのscriptsに記述された内容によって異なる</p>
</li>
<li><p>npm run devというコマンド自体に、決まった開発サーバーの起動処理が存在するわけではない</p>
</li></ul>`,
      },
      {
        Title: "なぜフロントエンドの開発でもNode.jsが必要なの？",
        Html: `<ul>
<li><p>Vue.jsやReactなどを使用して開発する際には、以下のような処理が必要になる場合がある</p>
<ul>
<li><p>TypeScriptの変換</p>
</li>
<li><p>JavaScriptファイルのまとめ上げ</p>
</li>
<li><p>CSSの加工</p>
</li>
<li><p>開発用Webサーバーの起動</p>
</li>
<li><p>コードの圧縮</p>
</li>
<li><p>テスト</p>
</li>
<li><p>静的解析</p>
</li></ul>
</li>
<li><p>これらの開発用ツールの多くがNode.js上で動作する</p>
</li>
<li><p>そのため、サーバーサイドの処理をJavaScriptで実装していない場合でも、Node.jsが必要となることがある</p>
</li>
<li><p>例えば以下のような構成</p>
<ul>
<li><p>フロントエンド</p>
<ul>
<li><p>Vue.js</p>
</li>
<li><p>TypeScript</p>
</li>
<li><p>Vite</p>
</li></ul>
</li>
<li><p>バックエンド</p>
<ul>
<li><p>C#</p>
</li>
<li><p>ASP.NET Core</p>
</li></ul>
</li></ul>
</li>
<li><p>バックエンドは.NET上で動作するが、フロントエンドの開発やビルド時にはNode.jsが使用される</p>
</li>
<li><p>ただし、ビルド済みの静的ファイルを配信するだけであれば、本番サーバーにNode.jsをインストールする必要がない場合もある</p>
</li></ul>`,
      },
      {
        Title: "Node.jsに関連する代表的な技術",
        Html: `<div class="table-scroll"><table><thead><tr><th>技術</th><th>分類・用途</th></tr></thead><tbody><tr><td>Node.js</td><td>JavaScriptの実行環境</td></tr><tr><td>npm</td><td>パッケージ管理ツール</td></tr><tr><td>Express</td><td>Webアプリケーション・API開発用フレームワーク</td></tr><tr><td>Fastify</td><td>Webアプリケーション・API開発用フレームワーク</td></tr><tr><td>NestJS</td><td>サーバーサイドアプリケーション開発用フレームワーク</td></tr><tr><td>Vue.js</td><td>UI開発用フレームワーク</td></tr><tr><td>React</td><td>UI開発用ライブラリ</td></tr><tr><td>Nuxt</td><td>Vue.jsをベースとしたWebフレームワーク</td></tr><tr><td>Next.js</td><td>ReactをベースとしたWebフレームワーク</td></tr><tr><td>Vite</td><td>フロントエンドの開発・ビルドツール</td></tr><tr><td>TypeScript</td><td>JavaScriptに型システムなどを追加した言語</td></tr></tbody></table></div>`,
      },
      {
        Title: "Node.js以外のJavaScriptランタイム",
        Html: `<ul>
<li><p>Deno</p>
<ul>
<li><p>JavaScriptやTypeScriptなどを実行するためのランタイム</p>
</li>
<li><p>ファイルやネットワークへのアクセス権限を制御する仕組みなどを備えている</p>
</li></ul>
</li>
<li><p>Bun</p>
<ul>
<li><p>JavaScriptやTypeScriptなどを実行するためのランタイム</p>
</li>
<li><p>パッケージ管理やビルド、テストなどの機能も備えている</p>
</li></ul>
</li>
<li><p>JavaScriptをブラウザ外で実行するための環境はNode.jsだけではない</p>
</li>
<li><p>ただし、対応するライブラリやツール、実行環境などを考慮する必要がある</p>
</li></ul>`,
      },
      {
        Title: "Node.jsのバージョン管理について",
        Html: `<ul>
<li><p>Node.jsにも長期サポートを意味するLTSという区分が存在する</p>
</li>
<li><p>業務システムなどでは、サポートされているLTSバージョンを使用することが多い</p>
</li>
<li><p>プロジェクトによって対応するNode.jsのバージョンが異なる場合がある</p>
</li>
<li><p>nvmとは</p>
<ul>
<li><p>Node Version Managerの略称</p>
</li>
<li><p>複数のNode.jsのバージョンをインストールし、切り替えるためのツール</p>
</li></ul>
</li>
<li><p>主なコマンド</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">nvm install --lts
nvm use --lts
nvm ls</code></pre></div>
</li>
<li><p>上記はLinuxやmacOSなどで使用されるnvmを前提としている</p>
</li>
<li><p>Windows向けのnvm-windowsは別のソフトウェアなので注意</p>
</li>
<li><p>プロジェクトで指定されているバージョンがある場合は、その指定に従うこと</p>
</li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul>
<li><p>Node.jsはJavaScriptをブラウザ外で実行するための環境</p>
</li>
<li><p>JavaScriptという言語そのものとは異なる</p>
</li>
<li><p>npmはパッケージ管理ツール</p>
</li>
<li><p>WebサーバーやAPI、バッチ処理などの開発にも使用できる</p>
</li>
<li><p>フロントエンドの開発ツールを動かすためにも使用される</p>
</li>
<li><p>非同期I/Oを効率的に処理できるという特徴がある</p>
</li>
<li><p>本番環境ではバージョン管理やセキュリティ対策なども必要</p>
</li>
<li><p>参考サイト</p>
<ul>
<li><p><a href="https://nodejs.org/ja" target="_blank" rel="noopener noreferrer">https://nodejs.org/ja</a></p>
</li>
<li><p><a href="https://nodejs.org/learn/getting-started/introduction-to-nodejs" target="_blank" rel="noopener noreferrer">https://nodejs.org/learn/getting-started/introduction-to-nodejs</a></p>
</li>
<li><p><a href="https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick" target="_blank" rel="noopener noreferrer">https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick</a></p>
</li>
<li><p><a href="https://docs.npmjs.com/" target="_blank" rel="noopener noreferrer">https://docs.npmjs.com/</a></p>
</li>
<li><p><a href="https://github.com/nvm-sh/nvm" target="_blank" rel="noopener noreferrer">https://github.com/nvm-sh/nvm</a></p>
</li></ul>
</li></ul>`,
      },
    ],
  },
  {
    Id: "note-47",
    Title: "WSLとは",
    CategoryId: "computer",
    IntroHtml: `<ul>
<li><p>WSLとは</p>
<ul>
<li><p>Windows Subsystem for Linuxの略称</p>
</li>
<li><p>Windows上でLinux環境を使用するための仕組み</p>
</li>
<li><p>Microsoftが提供しているWindowsの機能</p>
</li>
<li><p>Windowsを使用しながらUbuntuなどのLinuxディストリビューションを動かすことができる</p>
</li>
<li><p>WindowsとLinuxを使用するたびにPCを再起動してOSを切り替える必要がない</p>
</li></ul>
</li>
<li><p>WSLで行えること</p>
<ul>
<li><p>Linuxコマンドの実行</p>
</li>
<li><p>Linux向けのソフトウェアのインストール</p>
</li>
<li><p>Webアプリケーションの開発</p>
</li>
<li><p>Webサーバーの構築</p>
</li>
<li><p>データベースの構築</p>
</li>
<li><p>Dockerを利用した開発</p>
</li>
<li><p>Linux環境の学習</p>
</li>
<li><p>シェルスクリプトの実行</p>
</li>
<li><p>対応するLinux向けGUIアプリケーションの実行</p>
</li></ul>
</li></ul>`,
    Sections: [
      {
        Title: "なぜWSLを使用するの？",
        Html: `<ul>
<li><p>Webアプリケーションの本番環境ではLinuxが使用されることが多い</p>
</li>
<li><p>しかし、開発者が使用しているPCはWindowsである場合も多い</p>
</li>
<li><p>WindowsとLinuxでは以下のような違いが存在する</p>
<ul>
<li><p>ファイルシステム</p>
</li>
<li><p>ファイルパスの記述方法</p>
</li>
<li><p>ファイルのアクセス権限</p>
</li>
<li><p>コマンド</p>
</li>
<li><p>パッケージ管理方法</p>
</li>
<li><p>一部のソフトウェアの動作</p>
</li></ul>
</li>
<li><p>WSLを使用することで、Windowsを使用しながらLinuxに近い開発環境を構築できる</p>
</li>
<li><p>本番環境と開発環境の差異を減らすことにもつながる</p>
</li>
<li><p>Linuxを学習するためだけに別のPCを購入する必要もない</p>
</li>
<li><p>ただし、WSLと本番のLinuxサーバーで完全に同じ動作が保証されるわけではない</p>
</li></ul>`,
      },
      {
        Title: "WSLとUbuntuは同じものなの？",
        Html: `<ul>
<li><p>別物</p>
</li>
<li><p>WSL</p>
<ul>
<li><p>Windows上でLinux環境を動作させるための仕組み</p>
</li></ul>
</li>
<li><p>Ubuntu</p>
<ul>
<li><p>Linuxディストリビューションの1つ</p>
</li></ul>
</li>
<li><p>WSLではUbuntu以外にも、以下のようなLinuxディストリビューションを使用できる</p>
<ul>
<li><p>Debian</p>
</li>
<li><p>Kali Linux</p>
</li>
<li><p>openSUSE</p>
</li>
<li><p>その他の対応ディストリビューション</p>
</li></ul>
</li>
<li><p>要は、WSLという仕組みを使用してUbuntuなどをWindows上で動かしているということ</p>
</li></ul>`,
      },
      {
        Title: "WSL1とWSL2の違い",
        Html: `<ul>
<li><p>WSLには主にWSL1とWSL2という2種類の方式が存在する</p>
</li>
<li><p>WSL1</p>
<ul>
<li><p>LinuxのシステムコールをWindows側で処理する方式</p>
</li>
<li><p>実際のLinuxカーネルを使用しているわけではない</p>
</li>
<li><p>Linux向けソフトウェアの互換性に制約が存在する</p>
</li></ul>
</li>
<li><p>WSL2</p>
<ul>
<li><p>軽量な仮想マシン上で実際のLinuxカーネルを動作させる方式</p>
</li>
<li><p>WSL1と比較してLinuxとの互換性が高い</p>
</li>
<li><p>Dockerなどの開発環境とも組み合わせやすい</p>
</li></ul>
</li></ul>
<div class="table-scroll"><table><thead><tr><th>比較項目</th><th>WSL1</th><th>WSL2</th></tr></thead><tbody><tr><td>Linuxカーネル</td><td>使用しない</td><td>使用する</td></tr><tr><td>仮想マシン</td><td>使用しない</td><td>軽量な仮想マシンを使用する</td></tr><tr><td>Linuxとの互換性</td><td>制約がある</td><td>高い</td></tr><tr><td>Linux側のファイル操作</td><td>用途による</td><td>高速になりやすい</td></tr><tr><td>Windows側ファイルへのアクセス</td><td>比較的高速な場合がある</td><td>性能が低下する場合がある</td></tr><tr><td>Dockerとの連携</td><td>制約がある</td><td>利用しやすい</td></tr></tbody></table></div>
<ul>
<li><p>一般的なWebアプリケーション開発などではWSL2が利用されることが多い</p>
</li></ul>`,
      },
      {
        Title: "WSLと一般的な仮想マシンの違い",
        Html: `<ul>
<li><p>一般的な仮想マシン</p>
<ul>
<li><p>VirtualBoxやVMwareなどを使用して、仮想的なコンピューターを構築する</p>
</li>
<li><p>仮想マシンごとにOSなどをインストールして使用する</p>
</li>
<li><p>CPUやメモリ、仮想ディスク、ネットワークなどを細かく設定できる</p>
</li></ul>
</li>
<li><p>WSL2</p>
<ul>
<li><p>WindowsとLinuxを連携させて使用することを重視した仕組み</p>
</li>
<li><p>仮想マシンの管理などが簡略化されている</p>
</li>
<li><p>Windows側のファイルやプログラムにもアクセスできる</p>
</li></ul>
</li>
<li><p>WSL2も内部的には仮想化技術を使用している</p>
</li>
<li><p>WSL2は仮想マシンではないという説明は正確ではない</p>
</li></ul>`,
      },
      {
        Title: "WSLのインストール方法",
        Html: `<ul>
<li><p>対応するWindows環境で、管理者権限のPowerShellなどを起動する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl --install</code></pre></div>
</li>
<li><p>必要に応じてWindowsを再起動する</p>
</li>
<li><p>初回起動時にLinux側で使用するユーザー名とパスワードなどを設定する</p>
</li>
<li><p>インストール可能なディストリビューションを確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl --list --online</code></pre></div>
</li>
<li><p>Ubuntuを指定してインストールする</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl --install -d Ubuntu</code></pre></div>
</li>
<li><p>インストール済みのディストリビューションを確認する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl --list --verbose</code></pre></div>
</li>
<li><p>上記のコマンドでは、各ディストリビューションがWSL1とWSL2のどちらで動作しているのかも確認できる</p>
</li></ul>`,
      },
      {
        Title: "WSLの基本的なコマンド",
        Html: `<div class="table-scroll"><table><thead><tr><th>コマンド</th><th>意味</th></tr></thead><tbody><tr><td>wsl</td><td>デフォルトのディストリビューションを起動する</td></tr><tr><td>wsl -d Ubuntu</td><td>Ubuntuを指定して起動する</td></tr><tr><td>wsl -l -v</td><td>インストール済みのディストリビューションを確認する</td></tr><tr><td>wsl -l -o</td><td>インストール可能なディストリビューションを確認する</td></tr><tr><td>wsl --status</td><td>WSLの状態を確認する</td></tr><tr><td>wsl --version</td><td>WSLのバージョン情報を確認する</td></tr><tr><td>wsl --update</td><td>WSLを更新する</td></tr><tr><td>wsl --shutdown</td><td>実行中のWSL環境などを停止する</td></tr><tr><td>wsl --terminate Ubuntu</td><td>指定したディストリビューションを停止する</td></tr><tr><td>wsl --set-default Ubuntu</td><td>デフォルトのディストリビューションを設定する</td></tr><tr><td>wsl --set-version Ubuntu 2</td><td>UbuntuをWSL2へ変更する</td></tr><tr><td>wsl --unregister Ubuntu</td><td>Ubuntuの登録とデータを削除する</td></tr></tbody></table></div>
<ul>
<li><p>wsl --unregisterについては特に注意すること</p>
</li>
<li><p>ディストリビューション内のファイルや設定などが削除される</p>
</li>
<li><p>必要なデータをバックアップしてから実行すること</p>
</li></ul>`,
      },
      {
        Title: "WindowsとLinuxのファイルを相互に操作する",
        Html: `<ul>
<li><p>WSLからWindows側のファイルにアクセスする場合</p>
<ul>
<li><p>Windowsのドライブは通常/mnt配下からアクセスできる</p>
</li></ul>
<div class="table-scroll"><table><thead><tr><th>Windows側</th><th>WSL側</th></tr></thead><tbody><tr><td>C:\\</td><td>/mnt/c/</td></tr><tr><td>D:\\</td><td>/mnt/d/</td></tr><tr><td>C:\\Projects</td><td>/mnt/c/Projects</td></tr></tbody></table></div>
</li>
<li><p>例えば、WindowsのC:\\Projectsへ移動する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">cd /mnt/c/Projects</code></pre></div>
</li>
<li><p>WindowsからWSL側のファイルにアクセスする場合</p>
<ul>
<li><p>エクスプローラーのアドレスバーに以下を入力する</p>
</li></ul>
<div class="code-block"><div class="code-language">text</div><pre><code class="language-text">\\\\wsl$\\</code></pre></div>
</li>
<li><p>WSL上の現在のディレクトリをエクスプローラーで開く</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">explorer.exe .</code></pre></div>
</li>
<li><p>WSLからWindows側のプログラムを実行することもできる</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">notepad.exe</code></pre></div>
</li></ul>`,
      },
      {
        Title: "WSLで開発する場合、ソースコードはどこに配置するべきなの？",
        Html: `<ul>
<li><p>WSL2上のLinux向け開発ツールを使用する場合は、Linux側のファイルシステムにソースコードを配置することが望ましい</p>
</li>
<li><p>例えば以下のようなディレクトリ</p>
<ul>
<li><p>/home/ユーザー名/projects/</p>
</li>
<li><p>/var/www/project/</p>
</li></ul>
</li>
<li><p>Windows側のファイルシステムにソースコードを配置し、WSL側から操作すると、ファイル操作の速度が低下する場合がある</p>
</li>
<li><p>特に影響を受けやすい処理</p>
<ul>
<li><p>npm install</p>
</li>
<li><p>composer install</p>
</li>
<li><p>Gitの操作</p>
</li>
<li><p>大量のファイルを読み込むビルド処理</p>
</li>
<li><p>ファイルの変更監視</p>
</li>
<li><p>node_modulesなどへのアクセス</p>
</li></ul>
</li>
<li><p>Linuxのツールで開発するのであれば、Linux側にソースコードを配置する</p>
</li>
<li><p>Windowsのツールで開発するのであれば、Windows側に配置する</p>
</li>
<li><p>要は、使用する開発ツールとファイルの配置先を可能な範囲で同じ環境にするということ</p>
</li></ul>`,
      },
      {
        Title: "VS CodeとWSLを連携する",
        Html: `<ul>
<li><p>Visual Studio CodeにはWSL用の拡張機能が存在する</p>
</li>
<li><p>Windows上のVS Codeを使用しながら、WSL側で開発ツールやターミナルなどを動作させることができる</p>
</li>
<li><p>WSL上でプロジェクトのディレクトリに移動する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">cd ~/projects/sample</code></pre></div>
</li>
<li><p>VS Codeで現在のディレクトリを開く</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">code .</code></pre></div>
</li>
<li><p>VS Code本体やWSL拡張機能などが適切に導入されている必要がある</p>
</li>
<li><p>WSL側のNode.jsやPHPなどを使用して開発を行うことができる</p>
</li></ul>`,
      },
      {
        Title: "WSLのバックアップについて",
        Html: `<ul>
<li><p>WSLではディストリビューションをファイルとしてエクスポートすることができる</p>
</li>
<li><p>構築した開発環境を別のPCへ移行する際などに利用できる</p>
</li>
<li><p>例えば、Ubuntuの環境を停止する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl --terminate Ubuntu</code></pre></div>
</li>
<li><p>Ubuntuをtarファイルとしてエクスポートする</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl --export Ubuntu D:\\Backup\\ubuntu.tar</code></pre></div>
</li>
<li><p>上記の保存先ディレクトリが存在することを確認しておくこと</p>
</li>
<li><p>稼働中のDBなどを含む場合は、事前にサービスの正常終了やDB専用のバックアップも検討する</p>
</li></ul>`,
      },
      {
        Title: "WSLのバックアップを復元する",
        Html: `<ul>
<li><p>wsl --importを使用することで、エクスポートしたディストリビューションをインポートできる</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">New-Item -ItemType Directory -Force C:\\WSL\\Ubuntu-Backup</code></pre></div>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl --import Ubuntu-Backup C:\\WSL\\Ubuntu-Backup D:\\Backup\\ubuntu.tar --version 2</code></pre></div>
</li>
<li><p>各引数の意味</p>
<ul>
<li><p>Ubuntu-Backup</p>
<ul>
<li><p>新しく登録するディストリビューションの名称</p>
</li></ul>
</li>
<li><p>C:\\WSL\\Ubuntu-Backup</p>
<ul>
<li><p>ディストリビューションの配置先</p>
</li></ul>
</li>
<li><p>D:\\Backup\\ubuntu.tar</p>
<ul>
<li><p>バックアップファイルのパス</p>
</li></ul>
</li>
<li><p>--version 2</p>
<ul>
<li><p>WSL2として登録する</p>
</li></ul>
</li></ul>
</li>
<li><p>インポートしたディストリビューションを起動する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl -d Ubuntu-Backup</code></pre></div>
</li>
<li><p>インポートした環境では、デフォルトユーザーがrootになっている場合がある</p>
</li>
<li><p>/etc/wsl.confなどを使用してデフォルトユーザーを設定できる</p>
<div class="code-block"><div class="code-language">ini</div><pre><code class="language-ini">[user]
default=developer</code></pre></div>
</li>
<li><p>developerというユーザーが既に存在していることを前提とする</p>
</li>
<li><p>注意点</p>
<ul>
<li><p>/mnt/cなどを経由して参照しているWindows側のファイルまでバックアップされるわけではない</p>
</li>
<li><p>SSHの秘密鍵や.envファイルなどがバックアップに含まれる可能性がある</p>
</li>
<li><p>バックアップファイル自体も適切に管理すること</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "systemdについて",
        Html: `<ul>
<li><p>systemdとは</p>
<ul>
<li><p>Linuxの起動処理やサービスなどを管理するための仕組み</p>
</li>
<li><p>systemctlコマンドなどを使用してサービスを管理できる</p>
</li></ul>
</li>
<li><p>対応するWSL環境ではsystemdを使用することができる</p>
</li>
<li><p>環境によっては最初から有効となっている</p>
</li>
<li><p>必要に応じて/etc/wsl.confに以下の設定を記述する</p>
<div class="code-block"><div class="code-language">ini</div><pre><code class="language-ini">[boot]
systemd=true</code></pre></div>
</li>
<li><p>Windows側からWSLを停止する</p>
<div class="code-block"><div class="code-language">powershell</div><pre><code class="language-powershell">wsl --shutdown</code></pre></div>
</li>
<li><p>WSLを再度起動した後、systemdの動作を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">systemctl status</code></pre></div>
</li>
<li><p>例えばNginxのサービスを起動する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo systemctl start nginx</code></pre></div>
</li></ul>`,
      },
      {
        Title: "WSLとネットワークについて",
        Html: `<ul>
<li><p>WSL上でWebサーバーなどを起動した場合、通常はWindows側のブラウザからlocalhostなどを使用してアクセスできる</p>
</li>
<li><p>ただし、利用しているWSLのバージョンやネットワーク設定などによって動作が異なる場合がある</p>
</li>
<li><p>外部のPCからWSL上のサービスへアクセスする場合は、追加のネットワーク設定やファイアウォールの設定が必要になることもある</p>
</li>
<li><p>開発用サーバーを不用意に外部へ公開しないこと</p>
</li></ul>`,
      },
      {
        Title: "WSLのメリット",
        Html: `<ul>
<li><p>WindowsとLinuxを同時に使用できる</p>
</li>
<li><p>Linux向けの開発環境を構築しやすい</p>
</li>
<li><p>Linuxコマンドなどの学習に利用できる</p>
</li>
<li><p>VS CodeなどのWindows向けソフトウェアと連携できる</p>
</li>
<li><p>ディストリビューション単位でバックアップや移行が行える</p>
</li>
<li><p>Linux用のPCを別途用意する必要がない</p>
</li></ul>`,
      },
      {
        Title: "WSLのデメリット",
        Html: `<ul>
<li><p>WindowsとLinux間でファイル操作を行うと性能が低下する場合がある</p>
</li>
<li><p>メモリやストレージなどのリソースを消費する</p>
</li>
<li><p>Windows側の設定や更新の影響を受ける場合がある</p>
</li>
<li><p>ネットワークの構成が通常のLinuxサーバーと異なる場合がある</p>
</li>
<li><p>すべてのハードウェアやLinux向け機能が利用できるとは限らない</p>
</li></ul>`,
      },
      {
        Title: "WSLを本番サーバーとして使用しても良いの？",
        Html: `<ul>
<li><p>技術的にはWSL上でWebサーバーなどを動かすことはできる</p>
</li>
<li><p>ただし、一般的な業務システムの本番環境として採用する場合は慎重に検討する必要がある</p>
</li>
<li><p>理由</p>
<ul>
<li><p>Windows側の再起動や更新による影響を受ける</p>
</li>
<li><p>サービスの自動起動や稼働状態の管理が必要になる</p>
</li>
<li><p>ネットワーク構成が通常のLinuxサーバーとは異なる場合がある</p>
</li>
<li><p>障害時の復旧方法やサポート体制などを考慮する必要がある</p>
</li></ul>
</li>
<li><p>基本的には開発や学習に使用し、本番環境には用途に応じたLinuxサーバーやクラウドサービスなどを使用する方が管理しやすい場合が多い</p>
</li>
<li><p>参考サイト</p>
<ul>
<li><p><a href="https://learn.microsoft.com/ja-jp/windows/wsl/" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/windows/wsl/</a></p>
</li>
<li><p><a href="https://learn.microsoft.com/ja-jp/windows/wsl/install" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/windows/wsl/install</a></p>
</li>
<li><p><a href="https://learn.microsoft.com/ja-jp/windows/wsl/basic-commands" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/windows/wsl/basic-commands</a></p>
</li>
<li><p><a href="https://learn.microsoft.com/ja-jp/windows/wsl/compare-versions" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/windows/wsl/compare-versions</a></p>
</li>
<li><p><a href="https://learn.microsoft.com/ja-jp/windows/wsl/systemd" target="_blank" rel="noopener noreferrer">https://learn.microsoft.com/ja-jp/windows/wsl/systemd</a></p>
</li></ul>
</li></ul>`,
      },
    ],
  },
  {
    Id: "note-48",
    Title: "ファイアウォールとは",
    CategoryId: "infra",
    IntroHtml: `<ul>
<li><p>ファイアウォールとは</p>
<ul>
<li><p>Firewallと記述する</p>
</li>
<li><p>ネットワーク通信を監視し、設定されたルールに基づいて通信を許可・拒否するための仕組み</p>
</li>
<li><p>日本語にすると防火壁という意味</p>
</li>
<li><p>外部ネットワークなどからの不要な通信を制限するために使用される</p>
</li>
<li><p>インターネットからの不正アクセスなどを防ぐためのセキュリティ対策の1つ</p>
</li>
<li><p>要は、どの通信を通して良いのかを判断する門番のようなもの</p>
</li></ul>
</li></ul>`,
    Sections: [
      {
        Title: "なぜファイアウォールが必要なの？",
        Html: `<ul>
<li><p>例えば、インターネット上にWebサーバーを公開するとする</p>
</li>
<li><p>Webサイトを公開するためには、HTTPやHTTPSによる通信を受け付ける必要がある</p>
</li>
<li><p>しかし、Webサイトの公開とは関係のない通信まで受け付ける必要はない</p>
</li>
<li><p>例えば以下のような通信</p>
<ul>
<li><p>DBサーバーへの接続</p>
</li>
<li><p>SSHによるサーバー操作</p>
</li>
<li><p>リモートデスクトップ接続</p>
</li>
<li><p>その他の内部システム向け通信</p>
</li></ul>
</li>
<li><p>これらの通信を無条件に受け付けていると、不正アクセスなどのリスクが高くなる</p>
</li>
<li><p>そこでファイアウォールを使用し、必要な通信のみを許可する</p>
</li></ul>`,
      },
      {
        Title: "そもそもポート番号とは",
        Html: `<ul>
<li><p>ネットワーク通信において、どのサービスやプログラムなどに対する通信なのかを識別するために使用される番号</p>
</li>
<li><p>IPアドレスが通信先のコンピューターなどを識別するための情報であるのに対し、ポート番号は通信先のサービスなどを識別するための情報</p>
</li>
<li><p>例えば以下のようなポート番号が使用される</p>
<div class="table-scroll"><table><thead><tr><th>ポート番号</th><th>プロトコル</th><th>主な用途</th></tr></thead><tbody><tr><td>22</td><td>TCP</td><td>SSH</td></tr><tr><td>25</td><td>TCP</td><td>SMTP</td></tr><tr><td>53</td><td>TCP・UDP</td><td>DNS</td></tr><tr><td>80</td><td>TCP</td><td>HTTP</td></tr><tr><td>443</td><td>TCP</td><td>HTTPS</td></tr><tr><td>443</td><td>UDP</td><td>HTTP/3など</td></tr><tr><td>1433</td><td>TCP</td><td>SQL Server</td></tr><tr><td>3306</td><td>TCP</td><td>MySQL・MariaDB</td></tr><tr><td>3389</td><td>TCP・UDP</td><td>リモートデスクトップ</td></tr><tr><td>5432</td><td>TCP</td><td>PostgreSQL</td></tr><tr><td>6379</td><td>TCP</td><td>Redis</td></tr></tbody></table></div>
</li>
<li><p>上記は一般的に使用されるポート番号</p>
</li>
<li><p>ソフトウェアの設定によって変更することもできる</p>
</li></ul>`,
      },
      {
        Title: "ポートを開放するとは",
        Html: `<ul>
<li><p>特定のポート番号に対する通信をファイアウォールなどで許可することを、一般的にポート開放と呼ぶ</p>
</li>
<li><p>ただし、ポートを開放しただけでサービスが利用できるようになるわけではない</p>
</li>
<li><p>例えば、80番ポートでWebサイトを公開する場合</p>
<ul>
<li><p>Webサーバーが起動していること</p>
</li>
<li><p>Webサーバーが80番ポートで通信を待ち受けていること</p>
</li>
<li><p>ファイアウォールなどで通信が許可されていること</p>
</li>
<li><p>クライアントからサーバーまで通信できること</p>
</li></ul>
</li>
<li><p>などの条件を満たす必要がある</p>
</li>
<li><p>自宅のルーターなどで使用されるポート開放という言葉は、ポートフォワーディングを指す場合もある</p>
</li>
<li><p>ファイアウォールの許可設定と、通信を別の機器へ転送するポートフォワーディングは厳密には異なる</p>
</li></ul>`,
      },
      {
        Title: "インバウンド・アウトバウンドとは",
        Html: `<ul>
<li><p>インバウンド（Inbound）</p>
<ul>
<li><p>外部から対象のPCやサーバーへ向かう通信</p>
</li></ul>
</li>
<li><p>アウトバウンド（Outbound）</p>
<ul>
<li><p>対象のPCやサーバーから外部へ向かう通信</p>
</li></ul>
</li>
<li><p>例えばWebサーバーの場合</p>
<ul>
<li><p>クライアントからWebサーバーへのアクセスはインバウンド通信</p>
</li>
<li><p>Webサーバーから外部APIへのアクセスはアウトバウンド通信</p>
</li></ul>
</li>
<li><p>ファイアウォールでは、インバウンドとアウトバウンドでそれぞれ異なるルールを設定できる場合がある</p>
</li></ul>`,
      },
      {
        Title: "ファイアウォールで設定できる主な条件",
        Html: `<ul>
<li><p>送信元IPアドレス</p>
</li>
<li><p>宛先IPアドレス</p>
</li>
<li><p>送信元ポート番号</p>
</li>
<li><p>宛先ポート番号</p>
</li>
<li><p>TCPやUDPなどの通信プロトコル</p>
</li>
<li><p>通信の方向</p>
</li>
<li><p>ネットワークインターフェース</p>
</li>
<li><p>接続の状態</p>
</li>
<li><p>使用するアプリケーション</p>
</li>
<li><p>利用できる条件はファイアウォールの種類や製品によって異なる</p>
</li></ul>`,
      },
      {
        Title: "ファイアウォールのルールの例",
        Html: `<div class="table-scroll"><table><thead><tr><th>通信内容</th><th>許可・拒否</th></tr></thead><tbody><tr><td>インターネットからHTTPSへのアクセス</td><td>許可</td></tr><tr><td>管理者ネットワークからSSHへのアクセス</td><td>許可</td></tr><tr><td>一般ユーザーからSSHへのアクセス</td><td>拒否</td></tr><tr><td>APサーバーからDBサーバーへのアクセス</td><td>許可</td></tr><tr><td>インターネットからDBサーバーへの直接アクセス</td><td>拒否</td></tr></tbody></table></div>
<ul>
<li><p>必要な通信のみを許可することで、不正アクセスなどのリスクを軽減する</p>
</li></ul>`,
      },
      {
        Title: "ファイアウォールの主な種類",
        Html: `<ul>
<li><p>1. パケットフィルタリング型</p>
<ul>
<li><p>IPアドレスやポート番号、通信プロトコルなどを確認して通信を許可・拒否する</p>
</li></ul>
</li>
<li><p>2. ステートフルインスペクション型</p>
<ul>
<li><p>通信の接続状態などを管理したうえで、通信を許可・拒否する</p>
</li>
<li><p>例えば、内部から開始した通信に対する正常な応答などを識別できる</p>
</li></ul>
</li>
<li><p>3. アプリケーションレベルのファイアウォール</p>
<ul>
<li><p>HTTPなどのアプリケーション層の通信内容を確認して制御する</p>
</li>
<li><p>プロキシなどの仕組みを利用する場合もある</p>
</li></ul>
</li>
<li><p>4. 次世代ファイアウォール（NGFW）</p>
<ul>
<li><p>Next Generation Firewallの略称</p>
</li>
<li><p>従来のファイアウォールの機能に加えて、アプリケーションの識別や侵入防止などの機能を備えている</p>
</li>
<li><p>具体的な機能は製品によって異なる</p>
</li></ul>
</li></ul>`,
      },
      {
        Title: "ネットワーク型とホスト型の違い",
        Html: `<ul>
<li><p>ネットワーク型ファイアウォール</p>
<ul>
<li><p>ネットワークの境界などに配置される</p>
</li>
<li><p>複数のPCやサーバーなどの通信をまとめて制御する</p>
</li></ul>
</li>
<li><p>ホスト型ファイアウォール</p>
<ul>
<li><p>個々のPCやサーバー上で動作する</p>
</li>
<li><p>対象のPCやサーバーに対する通信を制御する</p>
</li></ul>
</li>
<li><p>Windows Defender FirewallやLinuxのNetfilterなどはホスト側で通信を制御する仕組みとして利用できる</p>
</li>
<li><p>ネットワーク型とホスト型を組み合わせて利用することもある</p>
</li></ul>`,
      },
      {
        Title: "ファイアウォールとWAFの違い",
        Html: `<ul>
<li><p>WAFとは</p>
<ul>
<li><p>Web Application Firewallの略称</p>
</li>
<li><p>Webアプリケーションに対する攻撃などを検知・防止するための仕組み</p>
</li>
<li><p>HTTPリクエストの内容などを確認し、不正な通信を検知する</p>
</li></ul>
</li>
<li><p>WAFが対策する攻撃の例</p>
<ul>
<li><p>SQLインジェクション</p>
</li>
<li><p>XSS</p>
</li>
<li><p>その他のWebアプリケーションに対する攻撃</p>
</li></ul>
</li></ul>
<div class="table-scroll"><table><thead><tr><th>比較項目</th><th>一般的なネットワークファイアウォール</th><th>WAF</th></tr></thead><tbody><tr><td>主な確認対象</td><td>IPアドレス・ポート番号など</td><td>HTTPリクエストの内容など</td></tr><tr><td>主な目的</td><td>不要なネットワーク通信の制限</td><td>Webアプリケーションに対する攻撃の対策</td></tr><tr><td>主な利用場所</td><td>ネットワーク境界・各サーバー</td><td>Webサーバーの手前など</td></tr></tbody></table></div>
<ul>
<li><p>例えばHTTPSの443番ポートをファイアウォールで許可していた場合</p>
<ul>
<li><p>正常なHTTPS通信も、不正なHTTPリクエストを含むHTTPS通信も通過する可能性がある</p>
</li></ul>
</li>
<li><p>WAFはHTTPリクエストの内容などを確認することで、こうした攻撃の検知・防止を行う</p>
</li>
<li><p>HTTPS通信の内容を検査する場合は、WAFが復号後のHTTP通信を確認できる構成などが必要となる</p>
</li>
<li><p>WAFを導入すればアプリケーション側のセキュリティ対策が不要になるというわけではない</p>
</li></ul>`,
      },
      {
        Title: "IDS・IPSとは",
        Html: `<ul>
<li><p>IDS</p>
<ul>
<li><p>Intrusion Detection Systemの略称</p>
</li>
<li><p>不正侵入や不審な通信などを検知するための仕組み</p>
</li></ul>
</li>
<li><p>IPS</p>
<ul>
<li><p>Intrusion Prevention Systemの略称</p>
</li>
<li><p>不正侵入や不審な通信などを検知し、必要に応じて遮断するための仕組み</p>
</li></ul>
</li>
<li><p>ファイアウォール、WAF、IDS、IPSはそれぞれ役割が異なる</p>
</li>
<li><p>製品によっては、複数の機能を1つの製品で提供している場合もある</p>
</li></ul>`,
      },
      {
        Title: "Linuxにおけるファイアウォール",
        Html: `<ul>
<li><p>LinuxカーネルにはNetfilterというネットワーク通信を制御するための仕組みが存在する</p>
</li>
<li><p>以下のようなツールを使用してルールの管理などを行うことができる</p>
<div class="table-scroll"><table><thead><tr><th>ソフトウェア</th><th>役割</th></tr></thead><tbody><tr><td>iptables</td><td>Netfilterのルールなどを管理するツール</td></tr><tr><td>nftables</td><td>パケットフィルタリングなどを管理する仕組み・ツール</td></tr><tr><td>UFW</td><td>ファイアウォールを比較的簡単に設定するためのツール</td></tr><tr><td>firewalld</td><td>ファイアウォールを動的に管理するためのサービス</td></tr></tbody></table></div>
</li>
<li><p>UbuntuではUFWがよく使用される</p>
</li>
<li><p>Red Hat系Linuxではfirewalldが使用されることが多い</p>
</li></ul>`,
      },
      {
        Title: "UFWとは",
        Html: `<ul>
<li><p>Uncomplicated Firewallの略称</p>
</li>
<li><p>Ubuntuなどで使用されるファイアウォール設定ツール</p>
</li>
<li><p>複雑なルールを比較的簡単なコマンドで管理できる</p>
</li>
<li><p>インストールされていない場合は以下のコマンドでインストールできる</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo apt install ufw</code></pre></div>
</li>
<li><p>現在の状態を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw status verbose</code></pre></div>
</li></ul>`,
      },
      {
        Title: "UFWの基本的な設定方法",
        Html: `<ul>
<li><p>以下は新規構築したWebサーバーを想定した設定例</p>
</li>
<li><p>既に稼働しているサーバーへそのまま適用しないこと</p>
</li>
<li><p>1. 外部からの通信を原則拒否する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw default deny incoming</code></pre></div>
</li>
<li><p>2. 外部への通信を原則許可する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw default allow outgoing</code></pre></div>
</li>
<li><p>3. SSH接続を許可する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw allow 22/tcp</code></pre></div>
<ul>
<li><p>SSHで接続している状態でファイアウォールを有効化する場合は、SSHの接続を拒否しないように注意すること</p>
</li>
<li><p>実際にSSHで使用しているポート番号を許可する</p>
</li>
<li><p>可能であれば接続元IPアドレスなども制限する</p>
</li></ul>
</li>
<li><p>4. HTTP通信を許可する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw allow 80/tcp</code></pre></div>
</li>
<li><p>5. HTTPS通信を許可する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw allow 443/tcp</code></pre></div>
</li>
<li><p>6. 設定されているルールを確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw show added</code></pre></div>
</li>
<li><p>7. ファイアウォールを有効にする</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw enable</code></pre></div>
</li>
<li><p>8. 設定内容を確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw status numbered</code></pre></div>
</li>
<li><p>ファイアウォールの設定によってSSH接続ができなくなる可能性がある</p>
</li>
<li><p>設定前に、クラウドの管理コンソールなど別の復旧手段が存在することを確認しておくと良い</p>
</li></ul>`,
      },
      {
        Title: "特定のIPアドレスからの通信のみ許可する",
        Html: `<ul>
<li><p>例えば、管理用PCのIPアドレスが192.168.1.100である場合</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw allow from 192.168.1.100 to any port 22 proto tcp</code></pre></div>
</li>
<li><p>管理用PCからのSSH接続を許可できる</p>
</li>
<li><p>既にすべてのIPアドレスからのSSH接続を許可するルールが存在する場合は、そのルールも適切に見直す必要がある</p>
</li>
<li><p>インターネット経由で接続する場合、実際にサーバーから見える送信元IPアドレスを使用すること</p>
</li></ul>`,
      },
      {
        Title: "UFWの設定を削除する",
        Html: `<ul>
<li><p>ルールの一覧を番号付きで確認する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw status numbered</code></pre></div>
</li>
<li><p>指定した番号のルールを削除する</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ufw delete 3</code></pre></div>
</li>
<li><p>上記は3番目のルールを削除する例</p>
</li>
<li><p>削除後にルールの番号が変わる場合があるので注意</p>
</li></ul>`,
      },
      {
        Title: "サーバーが使用しているポートを確認する",
        Html: `<ul>
<li><p>Linuxではssコマンドなどを使用して、ネットワーク通信の状態を確認できる</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">sudo ss -tulpn</code></pre></div>
</li>
<li><p>各オプションの意味</p>
<div class="table-scroll"><table><thead><tr><th>オプション</th><th>意味</th></tr></thead><tbody><tr><td>-t</td><td>TCPの情報を表示する</td></tr><tr><td>-u</td><td>UDPの情報を表示する</td></tr><tr><td>-l</td><td>待ち受け中のソケットを表示する</td></tr><tr><td>-p</td><td>関連するプロセスの情報を表示する</td></tr><tr><td>-n</td><td>アドレスやポート番号を数値で表示する</td></tr></tbody></table></div>
</li>
<li><p>どのサービスがどのポートで通信を待ち受けているのかを確認できる</p>
</li>
<li><p>ただし、待ち受けているポートがすべて外部からアクセスできるというわけではない</p>
</li></ul>`,
      },
      {
        Title: "AWSにおけるファイアウォール",
        Html: `<ul>
<li><p>AWSではセキュリティグループやネットワークACLなどを使用して通信を制御できる</p>
</li>
<li><p>セキュリティグループ</p>
<ul>
<li><p>EC2などのリソースに関連付けて通信を制御する</p>
</li>
<li><p>ステートフルな仕組み</p>
</li>
<li><p>許可ルールを設定する</p>
</li></ul>
</li>
<li><p>ネットワークACL</p>
<ul>
<li><p>サブネット単位で通信を制御する</p>
</li>
<li><p>ステートレスな仕組み</p>
</li>
<li><p>許可ルールと拒否ルールを設定できる</p>
</li></ul>
</li>
<li><p>AWSのセキュリティグループとLinux側のファイアウォールを組み合わせることもできる</p>
</li>
<li><p>どちらか一方で通信が拒否されていると接続できない場合がある</p>
</li></ul>`,
      },
      {
        Title: "Dockerを使用する際の注意点",
        Html: `<ul>
<li><p>Dockerではコンテナのネットワーク通信を制御するために独自のファイアウォールルールなどが設定される</p>
</li>
<li><p>コンテナのポートを公開した場合、UFWで設定したルールだけでは通信を適切に制限できない場合がある</p>
</li>
<li><p>例えば以下のようにポートを公開した場合</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">docker run -p 8080:80 nginx</code></pre></div>
</li>
<li><p>ホストの8080番ポートからコンテナの80番ポートへ通信できるようになる</p>
</li>
<li><p>Dockerの標準的な構成では、外部から接続できる可能性がある</p>
</li>
<li><p>ホスト自身からのみ利用したい場合は、以下のように待ち受けるIPアドレスを指定する方法もある</p>
<div class="code-block"><div class="code-language">bash</div><pre><code class="language-bash">docker run -p 127.0.0.1:8080:80 nginx</code></pre></div>
</li>
<li><p>Dockerを使用する場合はDocker側のネットワーク設定やファイアウォールの動作についても確認すること</p>
</li></ul>`,
      },
      {
        Title: "ファイアウォールで防げないもの",
        Html: `<ul>
<li><p>許可されている通信経由で行われる攻撃</p>
</li>
<li><p>アプリケーション自体の脆弱性</p>
</li>
<li><p>正規の認証情報を悪用した不正アクセス</p>
</li>
<li><p>内部のユーザーによる不正操作</p>
</li>
<li><p>マルウェアに感染した端末からの操作</p>
</li>
<li><p>通信回線そのものが飽和するような大規模なDDoS攻撃</p>
</li>
<li><p>ファイアウォールを導入しただけですべての攻撃を防げるわけではない</p>
</li>
<li><p>認証・認可、OSの更新、アクセス権限、WAF、ログ監視など、複数の対策を組み合わせることが重要</p>
</li></ul>`,
      },
      {
        Title: "まとめ",
        Html: `<ul>
<li><p>ファイアウォールはネットワーク通信を許可・拒否するための仕組み</p>
</li>
<li><p>IPアドレスやポート番号などを使用して通信を制御できる</p>
</li>
<li><p>原則として不要な通信は許可しない</p>
</li>
<li><p>DBサーバーなどを不用意にインターネットへ公開しない</p>
</li>
<li><p>ファイアウォールとWAFは異なる役割を持つ</p>
</li>
<li><p>ファイアウォールの設定変更によって自分自身がサーバーへ接続できなくなる場合もあるため注意すること</p>
</li>
<li><p>参考サイト</p>
<ul>
<li><p><a href="https://ubuntu.com/server/docs/how-to/security/firewalls/" target="_blank" rel="noopener noreferrer">https://ubuntu.com/server/docs/how-to/security/firewalls/</a></p>
</li>
<li><p><a href="https://docs.docker.com/engine/network/packet-filtering-firewalls/" target="_blank" rel="noopener noreferrer">https://docs.docker.com/engine/network/packet-filtering-firewalls/</a></p>
</li>
<li><p><a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html" target="_blank" rel="noopener noreferrer">https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html</a></p>
</li>
<li><p><a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html" target="_blank" rel="noopener noreferrer">https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html</a></p>
</li></ul>
</li></ul>`,
      },
    ],
  },
];
