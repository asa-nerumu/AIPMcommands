# ユーザー受け入れ確認ガイド（T_COMMON_ENV）

推奨実行順に留意してください: Common → Stories → Non-Functional。
まずCommon（`T_COMMON_ENV`）を完了してから次のタスクを実行してください。

以降はブラウザ確認手順：

1) ファイルを開く（Cursor からの開き方）
- エクスプローラで `../../dev/src/index.html` を右クリック → 「Open in Browser」 または Live Server で起動
- ブラウザが起動したら、開発者ツールを開く（Chrome: F12）→ Console タブを選択

2) 表示確認（タイトル/見出し/入力+追加/CSS）
- アプリタイトル「Artevent Schedule」が表示される
- メイン画面の基本構造が表示される
- レスポンシブデザインが動作する（モバイル・デスクトップ）

3) 操作確認（追加/チェック/エラー無し）
- コンソールエラーが発生しない
- 基本的なUI操作が可能

4) 期待ログの確認
- `[init] Artevent Schedule app started` が出力される
- `[init] localStorage available: true` が表示される
- `[data] events loaded: X` が表示される

5) ACをYes/Noで判定

## 受け入れ基準チェックリスト
- [ ] ブラウザでindex.htmlが正常に表示される
- [ ] レスポンシブデザインが動作する（モバイル・デスクトップ）
- [ ] コンソールエラーが発生しない
- [ ] localStorageの読み書きが正常に動作する

