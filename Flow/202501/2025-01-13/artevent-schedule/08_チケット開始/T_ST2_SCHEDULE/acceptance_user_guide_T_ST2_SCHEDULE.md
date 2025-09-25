# ユーザー受け入れ確認ガイド（T_ST2_SCHEDULE）

推奨実行順に留意してください: Common → Stories → Non-Functional。
まずCommon（`T_COMMON_ENV` → `T_ST1_EVENTS`）を完了してから本タスクを実行してください。

以降はブラウザ確認手順：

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

