# 作業メモ T_ST2_SCHEDULE

## 目的
AIスケジュール提案機能（ST2）

## 受け入れ基準（AC）
- 空き時間に基づいてスケジュール案を自動生成できる
- 会場間の移動時間を考慮したルート提案ができる
- 複数の展覧会の最適な組み合わせを提案できる
- スケジュール案を採用・カスタマイズできる

## 実装方針（HTML/CSS/JS, localStorage）
- HTML: スケジュール提案セクションの詳細化、採用・カスタマイズボタン追加
- CSS: スケジュール提案カードのスタイル、ルート表示、時間表示の改善
- JS: スケジュール生成ロジック、ルート最適化アルゴリズム、時間計算機能

## インストルメンテーション（Console出力）
- スニペット: `./instrumentation_snippets.md` を参照して貼り付け
- 最低限の観測ログ:
  - `[schedule] generation started/completed`
  - `[route] optimization started/completed`
  - `[click] adopt schedule`
  - `[state] schedule updated`
  - `[error] schedule generation failed`（例外時のみ）

## 参照（設計）
- **トータル開発仕様書**: `../../07_開発タスク分解/total_development_spec.md`（必読・全体コンテキスト）
- 設計バンドル: `./work_T_ST2_SCHEDULE__design.md`
- Story/Screen対応: `../../05_UIワイヤーフレーム/screen_map.yaml`
- スクリーンフロー: `../../05_UIワイヤーフレーム/screen_flow.yaml` / `screen_flow_mermaid.md`
- Draw.io: `../../05_UIワイヤーフレーム/drawio/SC1.drawio`（該当がある場合）

## タスク分解（小さく）
- [ ] dev/src/schedule.js にスケジュール生成ロジックを実装
- [ ] dev/src/ui/schedule-proposal.js にスケジュール提案UIを実装
- [ ] dev/src/utils/route-optimizer.js にルート最適化アルゴリズムを実装
- [ ] dev/src/app.js にスケジュール機能を統合
- [ ] 観測ログを追加（上記スニペット）
- [ ] 動作確認（手動）

## 動作確認観点（最低限）
- スケジュール提案が表示される
- ルート提案が適切に計算される
- 採用・カスタマイズボタンが動作する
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

2) 表示確認（スケジュール提案・ルート表示・時間表示）
3) 操作確認（採用・カスタマイズ・エラー無し）
4) 期待ログの確認
- `[schedule] generation started/completed` が出力される
- `[route] optimization started/completed` が出力される
- `[click] adopt schedule` がクリック時に出力される
- 必要に応じ `[state] schedule updated` などの状態ログ
5) ACをYes/Noで判定

