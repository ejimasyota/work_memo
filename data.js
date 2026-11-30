// 1. フォルダーの識別子と表示名を定義
const Categories = [
  { Id: "web", Name: "Web・認証" },
  { Id: "database", Name: "データベース" },
  { Id: "infra", Name: "ネットワーク・インフラ" },
  { Id: "development", Name: "開発・設計" },
  { Id: "computer", Name: "PC・OS" },
];

// 2. 学習ノートの表示データを定義
const LearningEntries = [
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
];
