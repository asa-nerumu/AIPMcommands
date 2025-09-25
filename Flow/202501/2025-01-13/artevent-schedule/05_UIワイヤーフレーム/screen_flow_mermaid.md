```mermaid
%%{init: {'flowchart': {'nodeSpacing': 80, 'rankSpacing': 80}}}%%
flowchart LR
  %% MVP
  SC1["SC1<br/>メイン画面<br/>イベント一覧・スケジュール提案"] -->|スケジュール選択| SC2["SC2<br/>詳細/設定画面<br/>リマインド設定"]
  SC2 -->|戻る| SC1
  
  %% Release1
  SC1 -->|設定| SC2
  SC2 -->|完了| SC1
  
  classDef screen fill:#e3f2fd,stroke:#333,stroke-width:3px
  classDef action fill:#fff3e0,stroke:#333,stroke-width:2px
  class SC1,SC2 screen
```

