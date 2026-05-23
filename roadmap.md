# 未経験からバックエンドエンジニア転職へ
## 6週間 詳細ロードマップ（150時間プラン）／ 無料教材版

---

## 全体方針

- 期間：6週間（1ヶ月半）
- 学習時間：週25時間（週4〜5日 × 6時間）
- 合計：約150時間
- スタイル：8割自分で書く／2割AI補助（Claude Code併用）
- 教材：基本は無料オンライン教材＋Kindle Unlimited対象書籍
- ゴール：未経験から「バックエンド寄り or インフラ寄り」の転職活動を開始する
- 方針：完璧を目指さず「動く成果物 ＋ 学習継続の証拠 ＋ 熱量」で勝負する

---

## 学習の核：Claude Code を最大活用する

これは「教材リスト」のトップに置くべき最重要事項。初学者にとって、Claude Code は最強の無料家庭教師として機能する。

### Claude Code で日常的にやること

- 概念説明：「Pythonの for ループを初学者向けに説明して、簡単な練習問題3つ出して」
- エラー解決：エラーメッセージを貼って「なぜこのエラーが出るか、初学者向けに解説して」
- コードレビュー：「このコード、初学者として書いたんだけど、改善点を初学者向けに教えて」
- 概念の言い換え：「JOINを料理に例えて説明して」「DBスキーマを物理的なファイル箱に例えて」
- 教材作成：「SQLの練習問題10問、解答付きで作って」

注意：答えだけもらって満足しない。必ず「なぜそうなるか」を続けて聞く。理解の蓄積が転職後の実力になる。

---

## 6週間 概要

| 週 | テーマ | 想定時間 | 習得難易度 | フェーズ |
|---|---|---|---|---|
| W1 | 環境構築＋Python基礎＋Git入門 | 22h | 25% | 立ち上げ |
| W2 | Python応用＋Linux＋実用ツール作成 | 28h | 35% | 集中投下 |
| W3 | HTTP/REST＋SQL基礎 | 26h | 45% | 最初の壁 |
| W4 | FastAPI でCRUDアプリ作成 | 28h | 60% | 山場前半 |
| W5 | デプロイ or Docker＋AWS入門 | 26h | 65% | 山場後半・分岐 |
| W6 | 転職活動準備＋ポートフォリオ仕上げ | 20h | 30% | 活動シフト |

---

## Week 1：環境構築 ＋ Python基礎 ＋ Git入門

- 想定時間：22h
- 習得難易度：25%
- 完成度目安：簡単なPythonスクリプトをGitHubに公開できる

### 学習内容（時間配分目安）

1. 開発環境セットアップ（4h）
   - VS Code、Python、Git、GitHubアカウント作成
2. Python基礎文法（10h）
   - 変数、データ型、リスト、辞書、制御構文（if/for/while）、関数
3. Git/GitHub入門（5h）
   - init、add、commit、push、リポジトリ作成、README記法
4. 初公開（3h）
   - 簡単なスクリプトをGitHubに公開、READMEを書く

### 教材（すべて無料）

Python
- Python公式チュートリアル（https://docs.python.org/ja/3/tutorial/)
- Python-izm（入門サイト、https://www.python-izm.com/)
- キノコード「Python超入門コース」（YouTube)
- paizaラーニング「Python3入門編」（無料部分)
- Claude Code（質問しながら進める)
- Kindle Unlimited検索キーワード：「Python 入門」「Python 初心者」

Git
- サル先生のGit入門（https://backlog.com/ja/git-tutorial/)
- Pro Git book 日本語版（https://git-scm.com/book/ja/v2、完全無料)

ツール
- VS Code（無料、https://code.visualstudio.com/)
- Python 3.12（https://www.python.org/)
- Git（https://git-scm.com/)

### 成果物

- GitHubに learning-log リポジトリを作成
- 自己紹介スクリプト or 簡単な計算ツールを公開
- READMEに学習開始日と目標を記載

### つまずきポイント

- 環境変数（PATH）の設定 → Claude Codeに「Windows/Macの PATH 設定を初学者向けに」と聞く
- Python複数バージョンの共存問題
- Git config の初期設定（ユーザー名・メール）
- 改行コード（CRLF/LF）の違い

### W1終了時チェック

- [ ] python --version でバージョン表示できる
- [ ] VS Code でPythonファイル実行できる
- [ ] GitHub に最低1リポジトリを公開
- [ ] 7日連続コミット（毎日草を生やす）
- [ ] 簡単な for ループ・関数を自力で書ける（Claude Code補助OK）

---

## Week 2：Python応用 ＋ Linux ＋ 実用ツール作成

- 想定時間：28h
- 習得難易度：35%
- 完成度目安：身近な作業を自動化する実用ツールが完成・公開

### 学習内容

1. Python応用（12h）
   - クラス、オブジェクト指向の基礎
   - ファイル操作（読み書き）
   - エラーハンドリング（try/except）
   - 外部ライブラリの使い方（pip install）
2. Linuxコマンド基礎（8h）
   - cd / ls / cp / mv / rm / cat / grep
   - パイプ・リダイレクト
   - SSH 基礎
3. 実用ツール作成（8h）
   - Claude Codeと一緒に、自分の生活で便利になるものを1本作る

### 実用ツールの題材アイデア

「便利になる」と感じる題材を1つ選ぶ。例：
- CSVファイルを読み込んで集計するスクリプト（簡易家計簿）
- 指定フォルダ内のファイル一覧をCSV出力するスクリプト
- 複数の画像ファイルを一括リネームするスクリプト
- Webスクレイピングで天気情報を取得・表示するスクリプト（requests + BeautifulSoup）
- ジムの記録（重量・回数）を記録・グラフ化するスクリプト

Claude Codeに「Python初学者として、こういう機能を作りたい。コードを書いて、各行の意味も初学者向けに解説して」と頼みつつ、自分でも書く。

### 教材（すべて無料）

Python応用
- Python公式チュートリアル（クラス、ファイル操作、例外処理の章）
- Python-izm（応用編）
- キノコード Python応用シリーズ（YouTube）

Linux
- LPI-Japan「Linux標準教科書」（無料PDF、https://linuc.org/textbooks/linux/)
- ドットインストール「UNIXコマンド入門」（無料部分）
- WSL2（Windows）or ターミナル（Mac）

Kindle Unlimited検索キーワード
- 「Python 自動化」「Python 業務効率化」「Linux 入門」

### 成果物

- 実用ツール（GitHub公開）
- READMEに「何が解決できるか」「使い方」「実行例」を明記
- ツールの説明動画 or スクリーンショットがあるとなお良い

### つまずきポイント

- オブジェクト指向の概念（クラスとインスタンス）
- ファイルパスの扱い（絶対パス・相対パス）
- Linux と Windows のパス区切り文字違い
- 文字コード（UTF-8）の理解

### W2終了時チェック

- [ ] クラスを使ったスクリプトが書ける
- [ ] Linux基本コマンドが見ずに使える
- [ ] 実用ツールをGitHubに公開
- [ ] READMEに使い方が書いてある
- [ ] 14日連続コミット達成

---

## Week 3：HTTP/REST ＋ SQL基礎

- 想定時間：26h
- 習得難易度：45%（新概念が多い)
- 完成度目安：DBから複数テーブルをJOINでデータ取得・更新できる

### 学習内容

1. Webの仕組み（4h）
   - HTTP/HTTPS、リクエスト/レスポンス、ステータスコード
   - REST API の設計思想
2. SQL基礎（14h）
   - SELECT、WHERE、ORDER BY、LIMIT
   - INSERT、UPDATE、DELETE
   - JOIN（INNER、LEFT）、GROUP BY、サブクエリ
3. データベース操作（8h）
   - SQLite or PostgreSQL のセットアップ
   - Python から DB を操作（sqlite3 ライブラリ)

### 教材（すべて無料）

HTTP / Web
- MDN Web Docs「HTTP の概要」（https://developer.mozilla.org/ja/docs/Web/HTTP/Overview)
- 「HTTP通信入門」Qiita / Zenn記事

SQL
- SQLBolt（英語だが図解が分かりやすい、https://sqlbolt.com/)
- SQLZoo（英語、ブラウザ上で練習できる、https://sqlzoo.net/)
- paizaラーニング「SQL入門編」（無料部分）
- ドットインストール「SQL入門」（無料部分）
- Claude Codeに「SQLの JOIN を初学者向けに、図つきで説明して」と聞く

Kindle Unlimited検索キーワード
- 「SQL 入門」「データベース 入門」「Web技術 入門」

### 成果物

- SQL練習問題を解いたノート（GitHubにmdで残す）
- Pythonで SQLite を操作するスクリプト

### つまずきポイント

- JOIN の方向感覚（INNER と LEFT の違い）
- HTTP メソッド（GET/POST/PUT/DELETE）の使い分け
- ステータスコード（特に 4xx 系の使い分け）
- DBスキーマ設計の感覚（テーブル分け）

### W3終了時チェック

- [ ] HTTPの仕組みを自分の言葉で説明できる
- [ ] SQLで JOIN を使ったクエリを書ける
- [ ] Python から SQLite にデータを保存・取得できる
- [ ] REST API の概念を理解している
- [ ] 21日連続コミット達成

### この週のサバイバル

W3は新概念が一気に増えて、最初の壁になりやすい。座学比率を上げて、書籍より動画・図解で脳に入りやすくするのも手。詰まったら Claude Code に「なぜこの SQL は動かないか、初学者向けに解説」と聞くのが効率的。

---

## Week 4：FastAPI で CRUD アプリ作成

- 想定時間：28h
- 習得難易度：60%（応用、複数技術の統合)
- 完成度目安：Todo アプリの API が動き、GitHub に公開・動作確認できる

### 学習内容

1. FastAPI 基礎（10h）
   - エンドポイント定義、Path / Query / Body パラメータ
   - レスポンスモデル、バリデーション（Pydantic)
2. DB連携（10h）
   - SQLAlchemy 基礎
   - DBスキーマ設計、CRUD操作
3. アプリ実装（8h）
   - Todoアプリの API 完成
   - Swagger UI で動作確認

### 教材（すべて無料）

メイン
- FastAPI 公式チュートリアル 日本語版（https://fastapi.tiangolo.com/ja/tutorial/)
- Zenn の FastAPI 入門記事（https://zenn.dev/topics/fastapi)

サブ
- YouTube「【Python】FastAPI入門」系（複数チャンネル）
- Claude Code に「FastAPI で Todo API を作りたい。初学者向けに段階的にコードを書いて、各部分を解説して」と頼む

Kindle Unlimited検索キーワード
- 「FastAPI 入門」「Python Web API」

### 成果物

- Todo API アプリを GitHub に公開
   - 機能：タスクの追加・取得・更新・削除
   - DB：SQLite
   - ドキュメント：Swagger UI で確認できる状態
- README に技術スタック、起動方法、API仕様を記載

### つまずきポイント

- 非同期処理（async / await）の概念
- Pydantic モデルの書き方
- SQLAlchemy のセッション管理
- リレーション（1対多）の扱い

### W4終了時チェック

- [ ] curl or Postman で API を叩ける
- [ ] CRUD 全機能が動く
- [ ] エラーハンドリングが入っている
- [ ] GitHub の README が説明として成立している
- [ ] 28日連続コミット達成

### この週のサバイバル

複数技術の統合フェーズ。詰まる場所が多くなるが、ここで Claude Code 活用の本領発揮。「動かす経験が先、理解は後追いで埋める」スタンスでOK。動かした後に「なぜこのコードか」を1つずつ Claude に聞いて振り返ること。

---

## Week 5：デプロイ or Docker ＋ AWS入門（方向選択）

- 想定時間：26h
- 習得難易度：65%（実務寄りの新分野）
- 完成度目安：公開URLで動く or AWS EC2でアプリが稼働

### 方向A：バックエンドエンジニア寄り

1. アプリ拡張（10h）
   - ユーザー認証（JWT）追加
   - フロントエンド最低限（HTML+CSS or 簡易React）
2. デプロイ（10h）
   - Render or Railway にデプロイ（どちらも無料プランあり)
   - 環境変数管理
3. 仕上げ（6h）
   - README完成、デモGIF撮影

教材（無料）
- Render 公式ドキュメント
- Railway 公式ドキュメント
- Zenn の「FastAPI Render デプロイ」記事

### 方向B：インフラ・クラウド寄り（推奨）

1. Docker 入門（10h）
   - Docker の概念、Dockerfile、docker-compose
   - 自作アプリのコンテナ化
2. AWS 基礎（10h）
   - EC2、S3、IAM、VPC の概念
   - EC2 でアプリを動かす（無料利用枠）
3. AWS Cloud Practitioner 学習開始（6h）
   - 試験範囲を一通り見る（試験は転職後でもOK)

教材（無料）
- Docker 公式チュートリアル
- 「Docker入門」Qiita / Zenn 記事多数
- YouTube：とらゼミ、KENTA、Daichi 等の Docker 解説
- AWS Skill Builder 無料コンテンツ（https://skillbuilder.aws/)
- AWS Cloud Practitioner Essentials（無料コース）
- AWS Black Belt Online Seminar（無料、PDF/動画、https://aws.amazon.com/jp/aws-jp-introduction/aws-jp-webinar-service-cut/)
- Kindle Unlimited検索キーワード：「Docker 入門」「AWS 入門」「クラウドプラクティショナー」

### 両方軽く触る場合の配分

3：2 で気になる方を多めに。両方触っておくと、面接で「両方興味あります」というカードが切れる。

### 成果物

- 公開URL（方向A） or AWS EC2で稼働するアプリ（方向B）
- Docker化されたアプリ（方向B）
- README に環境構成図 or デプロイ手順を記載

### W5終了時チェック

- [ ] 自作アプリが外部からアクセスできる状態
- [ ] Docker か AWS のどちらかは基礎を理解
- [ ] ポートフォリオとして見せられる状態
- [ ] 35日連続コミット達成

---

## Week 6：転職活動準備 ＋ ポートフォリオ仕上げ

- 想定時間：20h
- 習得難易度：30%（学習というより準備作業)
- 完成度目安：エージェント登録完了、3社以上応募開始

### 内容

1. ポートフォリオ整備（6h）
   - 全GitHubリポジトリのREADMEを見直す
   - 学習ログ・ポートフォリオサイト（任意）
2. 履歴書・職務経歴書作成（4h）
   - 過去職歴を整理（VTuberマネ研修、携帯ショップ、漫才経験）
   - 「なぜエンジニア」の言語化
3. 転職エージェント登録（2h）
   - マイナビIT、レバテックルーキー、ワークポートなど（すべて無料）
4. 求人検索・選別（4h）
   - 「未経験OK」「研修あり」「自社/受託寄り」をキーワードに
5. 面接練習（4h）
   - 想定問答リスト作成
   - 1人模擬面接 or Claude Code に面接官役を頼む

### この時期の細かい注意

SES企業の見極めライン
- 「研修3ヶ月以上」明記
- OpenWorkで「研修」検索 → 実態確認
- 50〜数百規模で自社/受託混在の会社優先
- 「自社開発100%」が理想だが、未経験では狙いにくい

熱量アピールの2点
- 「Claude Code を実際に使って学習を進めている、活用法を体感している」
- GitHubのcontribution graph（42日連続草）

ストーリーの組み立て
- 「Claude Code を使う中で『自分でも仕組みを作れるようになりたい』と強く感じ、本格的にエンジニアを目指すことに」
- 「無職期間を全力で学習に充てて、6週間でPythonの基礎から FastAPI でのAPI開発、AWS（or Docker）まで一通り触れた」
- 元接客（携帯ショップ）の経験は「お客さんと直接話してきた」「現場の業務を知っている」として武器
- 元漫才の経験は「人前で話せる」「観察眼がある」として武器

### W6終了時チェック

- [ ] ポートフォリオ（GitHubリポジトリ群）整備完了
- [ ] 履歴書・職務経歴書完成
- [ ] エージェント1社以上登録
- [ ] 求人3社以上応募
- [ ] 42日連続コミット達成

---

## 進捗管理：ペース判定表

その週の途中で、自分の状態を判定するための目安（週28h目標の場合）。

| 経過日数 | 達成すべき累積時間 | 状態 |
|---|---|---|
| 2日経過 | 8h以上 | ◎ 余裕 |
| 3日経過 | 12h以上 | ○ 順調 |
| 4日経過 | 16h以上 | △ 巻き返し可能 |
| 5日経過 | 20h以上 | ⚠ 残り全日詰める必要 |

使い方の例：W4（28h目標）で3日経って10h時点 → 残り4日で18h、1日4.5h必要、まだ余裕アリ。

---

## 詰まった時の対処（ADHD気質対策）

無職フル時間あるのは強みだが、集中切れた日に無理しても効率が落ちる。

- 30分以上同じバグで詰まったら：Claude Codeに丸投げ、解決後に「なぜ詰まったか」だけメモ
- 頭が回らない日：座学やめて、過去に書いたコードのリファクタや、技術記事を読むだけにする（時間にカウントOK）
- 3日連続でやる気出ない：1日完全に休む。フィットネスでリセット。罪悪感は持たない
- テーマが面白くない週（W3が候補）：教材を変える。書籍→動画、動画→書籍、Claude Codeに質問しまくる学習法。脳の入り口を変える

---

## モチベ維持の3点セット

- GitHub草：毎日1コミット最低ライン
- 学習ログ：Notion or 紙のノートで毎日「今日学んだこと3つ」
- SNS発信（任意）：「#100DaysOfCode」「#駆け出しエンジニアと繋がりたい」

---

## 全教材リスト（無料 / Kindle Unlimited対応）

### Python（無料）
- Python公式チュートリアル日本語版（docs.python.org/ja/3/tutorial/）
- Python-izm（python-izm.com）
- キノコード（YouTube）
- paizaラーニング Python入門編（無料部分）
- ドットインストール Python入門（無料部分）
- Claude Code（質問しながら学習)

### Python（Kindle Unlimited検索）
- 「Python 入門」「Python 初心者」「Python 自動化」「Python 業務効率化」

### Git / GitHub（無料）
- サル先生のGit入門（backlog.com/ja/git-tutorial/）
- Pro Git book 日本語版（git-scm.com/book/ja/v2)

### Linux（無料）
- LPI-Japan「Linux標準教科書」（無料PDF）
- ドットインストール UNIXコマンド入門（無料部分)

### Linux（Kindle Unlimited検索）
- 「Linux 入門」「Linuxコマンド」

### Web / HTTP（無料）
- MDN Web Docs（developer.mozilla.org/ja/）
- Qiita / Zenn のHTTP・REST関連記事

### Web（Kindle Unlimited検索）
- 「Web技術 入門」「HTTP 入門」「REST API」

### SQL / Database（無料）
- SQLBolt（sqlbolt.com、英語だが図解豊富）
- SQLZoo（sqlzoo.net、英語、ブラウザで練習可）
- paizaラーニング SQL入門編（無料部分）
- ドットインストール SQL入門（無料部分)

### SQL（Kindle Unlimited検索）
- 「SQL 入門」「データベース 入門」

### FastAPI（無料）
- 公式チュートリアル日本語版（fastapi.tiangolo.com/ja/）
- Zenn の FastAPI 関連記事
- YouTube FastAPI入門系

### FastAPI（Kindle Unlimited検索）
- 「FastAPI 入門」「Python Web API」

### Docker（無料）
- 公式チュートリアル
- Qiita / Zenn の Docker入門記事
- YouTube：とらゼミ、KENTA、Daichi 等の解説

### Docker（Kindle Unlimited検索）
- 「Docker 入門」「コンテナ」

### AWS（無料）
- AWS Skill Builder 無料コンテンツ（skillbuilder.aws）
- AWS Cloud Practitioner Essentials（無料コース）
- AWS Black Belt Online Seminar（無料）
- AWS 公式ドキュメント日本語版

### AWS（Kindle Unlimited検索）
- 「AWS 入門」「クラウドプラクティショナー」

### 開発環境（無料）
- VS Code
- Claude Code（既に使用中）
- Python 3.12
- Git

---

## 最終リマインド

- 完璧主義は捨てる。「動く」「公開する」「次に進む」の3点を優先
- 1日のサボりは2日で取り返す。連続停滞は1日リセットで切る
- W3、W4が山場。ここを越えれば景色が変わる
- 6週目の終わりに「エージェント登録＋3社応募」を達成すれば成功
- Claude Code を「家庭教師」として最大限に使い倒すこと。これが最強の無料教材
