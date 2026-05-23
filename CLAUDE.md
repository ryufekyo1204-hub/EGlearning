# EGlearning — 学習進捗管理アプリ

未経験バックエンドエンジニア転職ロードマップ（6週間・150時間）の学習進捗を記録・可視化するPWAアプリ。

---

## コンセプト

- ユーザーは1人（本人のみ使用）
- iPhone（Safari）と Windows（Chrome/Edge）の両方で使う
- クラウド同期必須（Supabase）
- GitHub コミット実績を自動取得
- 完璧を目指さず「動く・シンプル・毎日使える」を最優先

---

## UIデザイン方針（Studyplus ベース）

Studyplus（スタディプラス）のUXを参考にしつつ、余計な機能を省いたシンプル版として設計する。

### Studyplus から継承するパターン

| 要素 | 内容 |
|---|---|
| カラー | ベースは白背景 + アクセントカラー1色（グリーン系 `#4CAF50` or ティール `#00BCD4`）|
| 学習時間入力 | 大きな「＋記録する」ボタン → モーダルで時間をスライダー or タップ入力 |
| 進捗表示 | 円グラフ（Progress Ring）で今日・今週の達成率を直感的に表示 |
| カード | 白カード + ドロップシャドウ（軽め）、角丸 `rounded-2xl` |
| タイポグラフィ | 数字は大きく・太く表示（時間数・日数がひと目でわかる） |
| ストリーク | 草カレンダー or 日付ドットで連続日数をビジュアル化 |
| ボトムナビ | アイコン + ラベルのタブバー、アクティブは色付き |
| フィード感 | ログ一覧はタイムライン形式（日付 + 時間 + 学んだこと） |

### Studyplus と異なる点（シンプル化）

- SNS機能なし（フォロー・コメント・ランキング不要）
- 科目管理なし（ロードマップが固定なので単一トラック）
- タイマー機能なし（手動入力のみ）
- 余計なポップアップ・バッジ通知なし

### コンポーネントの見た目メモ

```
TodayCard:
  - 画面上部に大きく「今日 X.X 時間」
  - 下に週累計バーと目標との比較
  - 右下に「＋ 記録」ボタン（Primary Color、丸みあり）

StreakCard:
  - 「🔥 XX日連続」を大きなテキストで
  - 直近14日分をドットで表示（コミット済み = 塗りつぶし）

PaceMeter:
  - ◎○△⚠ のバッジ1つを中央に大きく
  - 「あと X.X h で今週の目標達成」テキスト付き
```

---

## 技術スタック

| レイヤー | 技術 | 理由 |
|---|---|---|
| フロントエンド | React 18 + TypeScript + Vite | 高速ビルド、型安全 |
| スタイリング | Tailwind CSS v3 | ユーティリティファースト、モバイル対応が楽 |
| 状態管理 | Zustand | 軽量、localStorage永続化も簡単 |
| PWA | vite-plugin-pwa | オフラインキャッシュ、ホーム画面追加 |
| バックエンド/DB | Supabase（無料枠） | PostgreSQL・Auth・Realtime 内蔵、無料枠十分 |
| 認証 | Supabase Auth（メール/パスワード） | シンプルで十分 |
| GitHub連携 | GitHub REST API（Public） | トークン不要でpush履歴を取得 |
| デプロイ | Vercel（無料枠） | GitHub連携で自動デプロイ、カスタムドメイン不要 |

---

## ディレクトリ構成

```
EGlearning/
├── CLAUDE.md
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── public/
│   ├── manifest.json          # PWA マニフェスト
│   └── icons/                 # アプリアイコン
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── lib/
    │   ├── supabase.ts        # Supabase クライアント
    │   └── github.ts          # GitHub API ラッパー
    ├── store/
    │   └── useAppStore.ts     # Zustand グローバルストア
    ├── types/
    │   └── index.ts           # 共通型定義
    ├── hooks/
    │   ├── useAuth.ts         # 認証状態管理
    │   ├── useDailyLog.ts     # 日次ログ CRUD
    │   ├── useChecklist.ts    # チェックリスト CRUD
    │   └── useGithub.ts       # GitHub コミット取得
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx
    │   │   └── BottomNav.tsx  # モバイル用タブバー
    │   ├── dashboard/
    │   │   ├── TodayCard.tsx       # 今日の学習時間入力
    │   │   ├── StreakCard.tsx      # 連続コミット日数
    │   │   ├── PaceMeter.tsx       # ペース判定（◎○△⚠）
    │   │   ├── WeekProgress.tsx    # 週別進捗バー
    │   │   └── TotalProgress.tsx   # 全体 150h 進捗
    │   ├── roadmap/
    │   │   ├── WeekCard.tsx        # 週カード（折りたたみ）
    │   │   └── ChecklistItem.tsx   # チェックリスト項目
    │   ├── log/
    │   │   ├── DailyLogForm.tsx    # 今日学んだこと3つ + 学習時間
    │   │   └── LogHistory.tsx      # 過去ログ一覧
    │   └── github/
    │       └── CommitGraph.tsx     # GitHub草グラフ（簡易版）
    └── pages/
        ├── DashboardPage.tsx   # メインダッシュボード
        ├── RoadmapPage.tsx     # 6週間ロードマップ + チェックリスト
        ├── LogPage.tsx         # 学習ログ入力・履歴
        └── SettingsPage.tsx    # GitHub ユーザー名・開始日設定
```

---

## データモデル（Supabase / PostgreSQL）

### `profiles` テーブル

```sql
create table profiles (
  id uuid references auth.users primary key,
  github_username text,
  start_date date not null default current_date,
  created_at timestamptz default now()
);
```

### `daily_logs` テーブル

```sql
create table daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  log_date date not null,
  hours_studied numeric(4,1) not null check (hours_studied >= 0 and hours_studied <= 24),
  thing1 text,
  thing2 text,
  thing3 text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (user_id, log_date)
);
```

### `week_checklists` テーブル

```sql
create table week_checklists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  week_number smallint not null check (week_number between 1 and 6),
  item_key text not null,   -- 例: 'w1_python_version', 'w1_github_push'
  checked boolean not null default false,
  updated_at timestamptz default now(),
  unique (user_id, week_number, item_key)
);
```

RLS（Row Level Security）は全テーブルで有効にし、`user_id = auth.uid()` のみアクセス可能にする。

---

## 機能仕様

### 1. ダッシュボード（メイン画面）

- **今日のカード**：学習時間入力ボタン（タップ → モーダルで入力）
- **ペース判定**：現在の経過日数と累積時間から ◎○△⚠ を自動計算
  - 週ごとの目標時間（W1:22h, W2:28h, W3:26h, W4:28h, W5:26h, W6:20h）
  - 経過日数に比例して「この時点での達成すべき時間」を算出
- **連続コミット日数**：GitHub API から取得（5分キャッシュ）
- **全体進捗**：累積学習時間 / 150h のプログレスバー
- **現在の週**：今何週目かを開始日から自動計算

### 2. ロードマップページ

- 6週分のカードを縦に並べる
- タップで展開 → その週の内容・教材・チェックリストを表示
- チェックリストはタップでオン/オフ、Supabase に即時保存
- 現在の週はハイライト表示

### 3. ログページ

- 「今日学んだこと」3項目の入力フォーム
- 学習時間（0.5h 単位で選択 or 数値入力）
- 過去のログ一覧（日付降順、最大30件）

### 4. 設定ページ

- GitHubユーザー名の設定
- 学習開始日の設定
- ログアウトボタン

### 5. GitHub 連携

- エンドポイント：`https://api.github.com/users/{username}/events?per_page=100`
- PushEvent のうち、`created_at` が当日の件数で「今日コミット済み」判定
- 過去90日分のコミット日一覧から連続日数を計算
- レート制限対策：localStorage に5分キャッシュ

---

## ページ遷移・ナビゲーション

モバイルファースト設計。画面下部にタブバー（Bottom Navigation）を配置。

```
[ホーム] [ロードマップ] [ログ] [設定]
```

PC（Windows）では左サイドバーに変換（メディアクエリで分岐）。

---

## 環境変数

`.env.local` に以下を設定（Vercel にも同じ値を設定）：

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxxx...
```

GitHub API はトークン不要（Public API）。レート制限：60req/h（未認証）。

---

## 開発コマンド

```bash
# 依存インストール
npm install

# 開発サーバー起動（http://localhost:5173）
npm run dev

# ビルド
npm run build

# プレビュー（ビルド後の確認）
npm run preview

# 型チェック
npm run typecheck
```

---

## デプロイ手順

1. Supabase プロジェクト作成 → SQLでテーブル作成 → RLS有効化
2. GitHub リポジトリ作成 → コードプッシュ
3. Vercel に GitHub リポジトリを接続
4. Vercel の Environment Variables に `VITE_SUPABASE_URL` と `VITE_SUPABASE_ANON_KEY` を設定
5. 自動デプロイ完了 → HTTPS URL が生成される（iPhone Safari でアクセス可能）
6. iPhone Safari → 共有ボタン → 「ホーム画面に追加」でアプリ化

---

## 実装の優先順位

### Phase 1（必須・最初に動かす）
1. Supabase セットアップ・テーブル作成
2. Vite + React + Tailwind の初期構築
3. 認証（メール/パスワード）
4. 今日の学習時間入力 + Supabase 保存
5. ダッシュボードの基本表示（時間・日数）

### Phase 2（コア機能）
6. ロードマップ表示 + チェックリスト
7. ペース判定ロジック
8. 過去ログ一覧

### Phase 3（強化）
9. GitHub API 連携（コミット取得）
10. PWA 設定（manifest + service worker）
11. Vercel デプロイ

---

## 注意事項・制約

- Supabase 無料枠：500MB DB・月50,000 MAU・帯域 5GB → 個人利用では上限に達しない
- Vercel 無料枠：帯域 100GB/月 → 問題なし
- GitHub API 未認証：60req/h → 5分キャッシュで十分
- RLS 必須：`week_checklists` と `daily_logs` は必ず `auth.uid()` チェックを入れる
- PWA の iOS 制約：バックグラウンド同期・プッシュ通知は iOS 16.4 以降のみ（今回は使わない）
- Tailwind v3 を使用（v4 はまだ不安定なプラグインがある）

---

## このアプリが解決する課題

| 課題 | 解決策 |
|---|---|
| 学習時間の記録が続かない | 毎日タップ1回で入力できるシンプルなUI |
| ペースが分からない | 経過日数から自動でペース判定（◎○△⚠） |
| GitHub草を意識できない | コミット連続日数をダッシュボードに大きく表示 |
| チェックリストの進捗が見えない | 週別に折りたたみ表示、達成率をパーセント表示 |
| スマホとPCで同じデータを見たい | Supabase リアルタイム同期 |
