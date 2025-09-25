# LLM実装Runbook（MVP）

## 実装手順

### 1. 共通タスク（T_COMMON_ENV → T_COMMON_STORAGE）を先に完了
- 基盤環境の構築
- 状態管理の設定
- データ保存の実装

### 2. 各STのタスクを依存順で着手
- T_ST1_EVENTS（イベント一覧表示）
- T_ST2_SCHEDULE（AIスケジュール提案）
- T_ST3_REMINDER（リマインド機能）

### 3. 各タスク完了後、受け入れ基準の自己テストを実施
- 機能の動作確認
- エラーの確認
- パフォーマンスの確認

### 4. spec_mvp.yaml と整合性チェック
- 仕様書との照合
- 要件の充足確認

### 5. すべて完了後に成果物リストを確認
- 全ファイルの存在確認
- 動作確認
- 最終テスト

## 実装時の注意事項

### ファイル構成
```
dev/src/
├── index.html          # メインHTML
├── styles.css          # スタイルシート
├── app.js             # アプリケーションロジック
├── data.js            # サンプルデータ・APIモック
├── events.js          # イベントデータ管理
├── schedule.js        # スケジュール生成ロジック
├── reminder.js        # リマインド管理ロジック
├── accessibility.js   # アクセシビリティ機能
├── performance.js     # パフォーマンス最適化
└── ui/                # UIコンポーネント
    ├── event-cards.js
    ├── filters.js
    ├── schedule-proposal.js
    └── reminder-settings.js
```

### 実装のポイント
- **レスポンシブデザイン**: モバイル・デスクトップ両対応
- **アクセシビリティ**: VoiceOver・キーボード操作対応
- **パフォーマンス**: 300ms以内のレスポンス
- **エラーハンドリング**: 適切なエラー表示・処理

### テスト方法
1. ブラウザでindex.htmlを開く
2. 開発者ツール（F12）でConsoleを確認
3. 各機能の動作を確認
4. エラーがないことを確認

