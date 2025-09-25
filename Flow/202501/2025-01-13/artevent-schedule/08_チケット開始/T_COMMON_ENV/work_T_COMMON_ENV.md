# 作業メモ T_COMMON_ENV

## 目的
環境準備・基盤構築 - HTML/CSS/JSの基盤環境構築、localStorage設定、状態管理基盤

## 受け入れ基準（AC）
- ブラウザでindex.htmlが正常に表示される
- レスポンシブデザインが動作する（モバイル・デスクトップ）
- コンソールエラーが発生しない
- localStorageの読み書きが正常に動作する

## 実装方針（HTML/CSS/JS, localStorage）
- **HTML**: メイン画面の基本構造、セマンティックなマークアップ、アクセシビリティ対応
- **CSS**: デザインシステム、レスポンシブ対応、カラーパレット適用
- **JS**: 状態管理基盤、イベントハンドリング、localStorage操作

## インストルメンテーション（Console出力）
- スニペット: `./instrumentation_snippets.md` を参照して貼り付け
- 最低限の観測ログ:
  - `[init] Artevent Schedule app started`
  - `[init] localStorage available: true/false`
  - `[data] events loaded: X`
  - `[error] exception ...`（例外時のみ）

## 参照（設計）
- **トータル開発仕様書**: `../../07_開発タスク分解/total_development_spec.md`（必読・全体コンテキスト）
- 設計バンドル: `./work_T_COMMON_ENV__design.md`
- Story/Screen対応: `../../05_UIワイヤーフレーム/screen_map.yaml`
- スクリーンフロー: `../../05_UIワイヤーフレーム/screen_flow.yaml` / `screen_flow_mermaid.md`
- Draw.io: `../../05_UIワイヤーフレーム/drawio/SC1.drawio`, `SC2.drawio`（該当がある場合）

## タスク分解（小さく）
- [ ] dev/src/index.html にメイン画面の基本構造を追加
- [ ] dev/src/styles.css にデザインシステム・レスポンシブ対応を追加
- [ ] dev/src/app.js に状態管理・イベントハンドリング基盤を追加
- [ ] dev/src/data.js にサンプルデータ・APIモックを追加
- [ ] 観測ログを追加（上記スニペット）
- [ ] 動作確認（手動）

## 動作確認観点（最低限）
- ブラウザでindex.htmlが正常に表示される
- レスポンシブデザインが動作する（モバイル・デスクトップ）
- コンソールエラーが発生しない
- localStorageの読み書きが正常に動作する

## 実装先
- **メインディレクトリ**: `../../dev/src/`
- **動作確認**: `../../dev/src/index.html` をブラウザで開く

---

## ユーザー受け入れ確認ガイド（ブラウザ手順）
以下を順にご確認ください（Chrome推奨）。

1) ファイルを開く（Cursor からの開き方）
- エクスプローラで `../../dev/src/index.html` を右クリック → 「Open in Browser」 または Live Server で起動
- ブラウザが起動したら、開発者ツールを開く（Chrome: F12）→ Console タブを選択

2) 表示確認（タイトル/見出し/入力+追加/CSS）
3) 操作確認（追加/チェック/エラー無し）
4) 期待ログの確認
- `[init] Artevent Schedule app started` が出力される
- `[init] localStorage available: true` が表示される
- `[data] events loaded: X` が表示される
5) ACをYes/Noで判定

