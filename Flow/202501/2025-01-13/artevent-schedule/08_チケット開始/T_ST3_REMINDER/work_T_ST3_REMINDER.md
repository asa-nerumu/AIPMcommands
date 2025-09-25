# 作業メモ T_ST3_REMINDER

## 目的
リマインド機能（ST3）

## 受け入れ基準（AC）
- イベント当日のリマインド通知が届く
- 開催期間終了前のアラートが表示される
- 過去の参加記録を基にした次回イベント提案ができる
- カレンダーに自動で反映される

## 実装方針（HTML/CSS/JS, localStorage）
- HTML: リマインド設定セクションの詳細化、チェックボックス・時間選択UI追加
- CSS: リマインド設定カードのスタイル、通知設定UI、アラート表示の改善
- JS: リマインド管理ロジック、カレンダー連携機能、通知システム、参加記録管理

## インストルメンテーション（Console出力）
- スニペット: `./instrumentation_snippets.md` を参照して貼り付け
- 最低限の観測ログ:
  - `[reminder] settings changed/saved`
  - `[calendar] add event/sync completed`
  - `[notification] sent/configured`
  - `[alert] shown/acknowledged`
  - `[error] reminder processing failed`（例外時のみ）

## 参照（設計）
- **トータル開発仕様書**: `../../07_開発タスク分解/total_development_spec.md`（必読・全体コンテキスト）
- 設計バンドル: `./work_T_ST3_REMINDER__design.md`
- Story/Screen対応: `../../05_UIワイヤーフレーム/screen_map.yaml`
- スクリーンフロー: `../../05_UIワイヤーフレーム/screen_flow.yaml` / `screen_flow_mermaid.md`
- Draw.io: `../../05_UIワイヤーフレーム/drawio/SC2.drawio`（該当がある場合）

## タスク分解（小さく）
- [ ] dev/src/reminder.js にリマインド管理ロジックを実装
- [ ] dev/src/ui/reminder-settings.js にリマインド設定UIを実装
- [ ] dev/src/utils/calendar-integration.js にカレンダー連携機能を実装
- [ ] dev/src/app.js にリマインド機能を統合
- [ ] 観測ログを追加（上記スニペット）
- [ ] 動作確認（手動）

## 動作確認観点（最低限）
- リマインド設定が表示される
- カレンダー連携が動作する
- 通知・アラート機能が動作する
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

2) 表示確認（リマインド設定・カレンダー連携・通知設定）
3) 操作確認（設定変更・保存・エラー無し）
4) 期待ログの確認
- `[reminder] settings changed/saved` が出力される
- `[calendar] add event/sync completed` が出力される
- `[notification] sent/configured` が出力される
- 必要に応じ `[alert] shown/acknowledged` などの状態ログ
5) ACをYes/Noで判定

