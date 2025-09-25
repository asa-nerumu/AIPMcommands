```mermaid
%%{init: {'flowchart': {'nodeSpacing': 80, 'rankSpacing': 80}}}%%
flowchart LR
  A101["A101<br/>情報収集"] --> PR1["PR1<br/>情報整理が大変<br/>スケジューリング困難<br/>見逃しが多い"]
  A102["A102<br/>メモ管理"] --> PR1
  A201["A201<br/>組み合わせ検討"] --> PR2["PR2<br/>会場がバラバラ<br/>ルート計画困難<br/>時間と手間がかかる"]
  A202["A202<br/>時間調整"] --> PR2
  A301["A301<br/>リマインド確認"] --> PR3["PR3<br/>一覧作成していない<br/>記憶のみで判断<br/>開催期間を勘違い"]
  A302["A302<br/>記録・評価"] --> PR3
  
  PR1 --> SL1["SL1<br/>AI情報収集・一覧化機能"]
  PR2 --> SL2["SL2<br/>AIスケジュール作成・提案機能"]
  PR3 --> SL3["SL3<br/>リマインド機能"]
  
  classDef problem fill:#ffebee,stroke:#333,stroke-width:3px
  classDef solution fill:#e8f5e8,stroke:#333,stroke-width:3px
  classDef action fill:#fff3e0,stroke:#333,stroke-width:2px
  class PR1,PR2,PR3 problem
  class SL1,SL2,SL3 solution
  class A101,A102,A201,A202,A301,A302 action
```



