```mermaid
%%{init: {'flowchart': {'nodeSpacing': 80, 'rankSpacing': 80}}}%%
flowchart TD
  T_COMMON_ENV["T_COMMON_ENV<br/>環境準備・基盤構築<br/>1時間"] --> T_ST1_EVENTS["T_ST1_EVENTS<br/>イベント一覧表示機能<br/>2時間"]
  T_ST1_EVENTS --> T_ST2_SCHEDULE["T_ST2_SCHEDULE<br/>AIスケジュール提案機能<br/>2時間"]
  T_ST2_SCHEDULE --> T_ST3_REMINDER["T_ST3_REMINDER<br/>リマインド機能<br/>1時間"]
  T_ST3_REMINDER --> T_NFR_ACCESSIBILITY["T_NFR_ACCESSIBILITY<br/>アクセシビリティ・最終調整<br/>1時間"]
  
  classDef common fill:#e3f2fd,stroke:#333,stroke-width:3px
  classDef story fill:#e8f5e8,stroke:#333,stroke-width:3px
  classDef nfr fill:#fff3e0,stroke:#333,stroke-width:3px
  
  class T_COMMON_ENV common
  class T_ST1_EVENTS,T_ST2_SCHEDULE,T_ST3_REMINDER story
  class T_NFR_ACCESSIBILITY nfr
```

