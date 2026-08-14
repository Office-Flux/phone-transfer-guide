# 乗り換えガイド（機種変更チェックリスト）

スマホの機種変更で起きやすい「引き継ぎ忘れ・データ消滅」を防ぐ、モバイルファーストな Web アプリです。会員登録なしで、ブラウザの localStorage に進捗を保存します。

## 技術スタック

- Next.js (App Router) + TypeScript
- Tailwind CSS
- localStorage（`useSyncExternalStore`）

## 起動方法

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

本番ビルド:

```bash
npm run build
npm start
```

## 主な機能

1. **プリセット付きサービス選択 → タスク自動生成**  
   LINE / モバイルSuica / PayPay / 銀行・証券 / ゲーム / 二段階認証アプリは最初から選択済みです。
2. **手順・公式リンク**  
   各タスクの「手順・注意点を見る」で注意点・やり方テキストと、公式の引き継ぎ案内へのリンクを表示します（`data/services.ts` の `instructions` / `officialUrl`）。
3. **カスタムタスク追加**  
   チェックリスト画面の「追加」から、任意のアプリ名・タスク・タイミング・手順メモ・参考URLを追加できます（localStorage に保存）。
4. **スケジュール逆算**  
   機種変更予定日から各タスクの期限を計算し、ホームに「今日やること」「期限超過」を表示します。
5. **アフィリエイト枠**  
   `AffiliateSlot` に placement ID を渡すだけで CTA を配置できます。

## ディレクトリ構成

```
app/                  # 画面（ホーム / setup / checklist / accessories）
components/           # UI・アフィリエイトコンポーネント
data/                 # サービス・タスクテンプレート・アフィ定義
hooks/                # localStorage 連携
lib/                  # 生成・スケジュール・ストレージ
types/                # 共有型
```

## アフィリエイトリンクの差し替え

編集するのは主に [`data/affiliates.ts`](data/affiliates.ts) の `href` です。

```ts
{
  id: "acc-case",
  placement: "accessories_case",
  title: "おすすめスマホケース",
  description: "...",
  ctaLabel: "ケース一覧へ",
  href: "https://your-asp.example/click?sid=XXXX", // ← ここを差し替え
  active: true,
}
```

画面側は placement だけ指定します。

```tsx
<AffiliateSlot placement="accessories_case" />
```

| placement | 用途 |
|---|---|
| `home_hero` | ホームの買取など |
| `setup_carrier` | セットアップ時の乗り換え比較 |
| `checklist_before_done` | 「変更前」タスク完了時 |
| `accessories_case` / `accessories_film` | 周辺機器 |
| `trade_in` / `insurance` | 買取・保険 |

`active: false` にするとその枠は非表示になります。

## タスクテンプレートの追加

[`data/task-templates.ts`](data/task-templates.ts) にオブジェクトを追加し、必要なら [`data/services.ts`](data/services.ts) にサービスを追加してください。`daysBefore` は機種変更日からの逆算日数です（負数は変更後）。

## ライセンス

Private / 個人利用向けの初期実装です。
