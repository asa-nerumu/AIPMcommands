# 作業メモ T_ST1_EVENTS

## 目的
イベント一覧表示機能（ST1） - 展覧会情報の一覧表示、カード形式UI、フィルタリング機能、WEB検索・SNS検索機能

## 受け入れ基準（AC）
- 複数の展覧会情報が一覧で表示される
- 各イベントカードにタイトル・期間・会場が表示される
- 日付・会場・ジャンルでフィルタリングできる
- カードクリックで詳細表示に遷移する
- WEB検索・SNS検索機能でイベント情報を自動収集できる

## 実装方針（HTML/CSS/JS, localStorage）
- **HTML**: イベント一覧表示エリア、フィルタリングUI、検索機能UI
- **CSS**: イベントカードスタイル、フィルタリングUI、レスポンシブ対応
- **JS**: WEB検索・SNS検索機能、イベントデータ管理、フィルタリングロジック、カード表示コンポーネント

## インストルメンテーション（Console出力）
- スニペット: `./instrumentation_snippets.md` を参照して貼り付け
- 最低限の観測ログ:
  - `[search] web search started` / `[search] sns search started`
  - `[events] list updated` / `[events] card clicked`
  - `[filter] applied` / `[filter] results`
  - `[error] search failed` / `[error] data loading failed`（例外時のみ）

## 参照（設計）
- **トータル開発仕様書**: `../../07_開発タスク分解/total_development_spec.md`（必読・全体コンテキスト）
- 設計バンドル: `./work_T_ST1_EVENTS__design.md`
- Story/Screen対応: `../../05_UIワイヤーフレーム/screen_map.yaml`
- スクリーンフロー: `../../05_UIワイヤーフレーム/screen_flow.yaml` / `screen_flow_mermaid.md`
- Draw.io: `../../05_UIワイヤーフレーム/drawio/SC1.drawio`（該当がある場合）

## タスク分解（小さく）
- [ ] dev/src/events.js にWEB検索・SNS検索機能を追加
- [ ] dev/src/ui/event-cards.js にイベントカード表示コンポーネントを追加
- [ ] dev/src/ui/filters.js にフィルタリングUIを追加
- [ ] dev/src/app.js にイベント一覧表示機能を統合
- [ ] 観測ログを追加（上記スニペット）
- [ ] 動作確認（手動）

## 動作確認観点（最低限）
- イベント一覧が正しく表示される
- フィルタリング機能が動作する
- カードクリックで詳細表示に遷移する
- WEB検索・SNS検索機能が動作する
- Consoleにエラーが出ていない

## 実装先
- **メインディレクトリ**: `../../dev/src/`
- **動作確認**: `../../dev/src/index.html` をブラウザで開く

---

## ユーザー受け入れ確認ガイド（ブラウザ手順）
以下を順にご確認ください（Chrome推奨）。

1) ファイルを開く（Cursor からの開き方）
- エクスプローラで `../../dev/src/index.html` を右クリック → 「Open in Browser」 または Live Server で起動
- ブラウザが起動したら、開発者ツールを開く（Chrome: F12）→ Console タブを選択

2) 表示確認（イベント一覧/フィルタリングUI/検索機能）
3) 操作確認（フィルタリング/カードクリック/検索実行/エラー無し）
4) 期待ログの確認
- `[search] web search started` が出力される
- `[events] list updated` が表示される
- `[filter] applied` がフィルタリング時に出力される
- `[events] card clicked` がカードクリック時に出力される
5) ACをYes/Noで判定

