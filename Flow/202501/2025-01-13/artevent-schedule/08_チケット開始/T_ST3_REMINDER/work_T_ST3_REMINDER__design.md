# 設計バンドル T_ST3_REMINDER

## 関連ストーリー/スクリーン
- Story: ST3
- Screens: [SC2]

## スクリーン設計（YAML 抜粋）
### SC2
```yaml
screen: SC2
title: 詳細/設定画面
tokens:
  color_primary: "#3b82f6"
  color_secondary: "#8b5cf6"
  color_bg: "#ffffff"
  color_text: "#1e293b"
  spacing: 16
  radius: 12
  font_size_title: 20
  font_size_body: 16
layout:
  header:
    x: 24
    y: 16
    w: 512
    h: 28
    text: "詳細・設定"
  back_btn:
    x: 24
    y: 56
    w: 80
    h: 32
    text: "← 戻る"
  event_detail:
    x: 24
    y: 104
    w: 464
    h: 150
    title: "展覧会詳細"
  reminder_settings:
    x: 24
    y: 272
    w: 464
    h: 100
    title: "リマインド設定"
  save_btn:
    x: 24
    y: 388
    w: 120
    h: 40
    text: "保存"
links_stories: [ST3]
accessibility:
  focus_order: [back_btn, event_detail, reminder_settings, save_btn]
  aria:
    - element: back_btn
      role: button
      aria-label: "前の画面に戻る"
    - element: event_detail
      role: region
      aria-label: "展覧会詳細情報"
    - element: reminder_settings
      role: region
      aria-label: "リマインド設定"
    - element: save_btn
      role: button
      aria-label: "設定を保存"
```

## AAワイヤー
### SC2
```
+--------------------------------------------------+
| 詳細・設定                                       |
+--------------------------------------------------+
| [← 戻る]                                        |
+--------------------------------------------------+
| 展覧会詳細                                       |
| +----------------------------------------------+ |
| | 🎨 ルーブル美術館展                          | |
| | 開催期間: 2025/1/15-1/20                    | |
| | 会場: 東京都美術館                           | |
| | 開館時間: 9:30-17:30                         | |
| | 料金: 一般 1,800円                           | |
| | [カレンダーに追加] [共有]                    | |
| +----------------------------------------------+ |
+--------------------------------------------------+
| リマインド設定                                   |
| +----------------------------------------------+ |
| | ☑️ 開催1日前に通知                           | |
| | ☑️ 当日の2時間前に通知                       | |
| | ☑️ 開催終了3日前にアラート                   | |
| | 通知時間: [09:00] ▼                          | |
| +----------------------------------------------+ |
+--------------------------------------------------+
| [保存]                                           |
+--------------------------------------------------+
```

## Draw.io
- 図面: `../../05_UIワイヤーフレーム/drawio/SC2.drawio`（存在する場合）
- 出力先（任意）: `drawio/exports/SC2.png`

## 反映メモ
- コンポーネントIDとDOMの紐付け: `reminder-settings` セクション
- アクセシビリティ（focus順/ARIA）の確認: `role="region"`, `aria-label="リマインド設定"`
- スクリーンフロー整合性（`../../05_UIワイヤーフレーム/screen_flow.yaml`）

