# ユーザー受け入れ確認ガイド（T_ST3_REMINDER）

推奨実行順に留意してください: Common → Stories → Non-Functional。
まずCommon（`T_COMMON_ENV` → `T_ST1_EVENTS` → `T_ST2_SCHEDULE`）を完了してから本タスクを実行してください。

以降はブラウザ確認手順：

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

