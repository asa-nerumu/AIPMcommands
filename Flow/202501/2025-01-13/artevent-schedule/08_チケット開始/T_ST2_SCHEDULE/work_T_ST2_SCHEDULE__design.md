# 設計バンドル T_ST2_SCHEDULE

## 関連ストーリー/スクリーン
- Story: ST2
- Screens: [SC1]

## スクリーン設計（YAML 抜粋）
### SC1
```yaml
screen: SC1
title: メイン画面
tokens:
  color_primary: "#3b82f6"
  color_secondary: "#8b5cf6"
  color_bg: "#f8fafc"
  color_text: "#1e293b"
  spacing: 16
  radius: 12
  font_size_title: 24
  font_size_body: 16
layout:
  header: 
    x: 24
    y: 16
    w: 512
    h: 32
    text: "Artevent Schedule"
  event_list:
    x: 24
    y: 64
    w: 464
    h: 200
    title: "今週の展覧会"
  schedule_proposal:
    x: 24
    y: 280
    w: 464
    h: 120
    title: "AI提案スケジュール"
  settings_btn:
    x: 24
    y: 416
    w: 120
    h: 40
    text: "設定"
links_stories: [ST1, ST2]
accessibility:
  focus_order: [event_list, schedule_proposal, settings_btn]
  aria:
    - element: event_list
      role: list
      aria-label: "今週の展覧会一覧"
    - element: schedule_proposal
      role: region
      aria-label: "AI提案スケジュール"
    - element: settings_btn
      role: button
      aria-label: "設定画面を開く"
```

## AAワイヤー
### SC1
```
+--------------------------------------------------+
| Artevent Schedule                                |
+--------------------------------------------------+
| 今週の展覧会                                     |
| +----------------------------------------------+ |
| | 🎨 ルーブル美術館展                          | |
| |   2025/1/15-1/20 東京都美術館               | |
| |   [詳細を見る] [スケジュールに追加]          | |
| +----------------------------------------------+ |
| | 🖼️ 印象派の巨匠たち                          | |
| |   2025/1/18-1/25 国立西洋美術館             | |
| |   [詳細を見る] [スケジュールに追加]          | |
| +----------------------------------------------+ |
| | 🎭 現代アート展                              | |
| |   2025/1/20-1/27 森美術館                   | |
| |   [詳細を見る] [スケジュールに追加]          | |
| +----------------------------------------------+ |
+--------------------------------------------------+
| AI提案スケジュール                               |
| +----------------------------------------------+ |
| | 📅 1/18(土) 14:00-16:00                     | |
| |   印象派の巨匠たち → ルーブル美術館展        | |
| |   [このスケジュールを採用]                   | |
| +----------------------------------------------+ |
+--------------------------------------------------+
| [設定]                                           |
+--------------------------------------------------+
```

## Draw.io
- 図面: `../../05_UIワイヤーフレーム/drawio/SC1.drawio`（存在する場合）
- 出力先（任意）: `drawio/exports/SC1.png`

## 反映メモ
- コンポーネントIDとDOMの紐付け: `schedule-proposal` セクション
- アクセシビリティ（focus順/ARIA）の確認: `role="region"`, `aria-label="AI提案スケジュール"`
- スクリーンフロー整合性（`../../05_UIワイヤーフレーム/screen_flow.yaml`）

