```mermaid
%%{init: {'flowchart': {'nodeSpacing': 80, 'rankSpacing': 80}}}%%
flowchart LR
  A101["A101<br/>情報収集"] --> PR1["PR1<br/>情報整理が大変<br/>スケジューリング困難<br/>見逃しが多い"] --> SL1["SL1<br/>AI情報収集・一覧化機能"] --> ST1["ST1<br/>AI自動情報収集・一覧化"]
  A201["A201<br/>組み合わせ検討"] --> PR2["PR2<br/>会場がバラバラ<br/>ルート計画困難<br/>時間と手間がかかる"] --> SL2["SL2<br/>AIスケジュール作成・提案機能"] --> ST2["ST2<br/>AI最適スケジュール提案"]
  A301["A301<br/>リマインド確認"] --> PR3["PR3<br/>一覧作成していない<br/>記憶のみで判断<br/>開催期間を勘違い"] --> SL3["SL3<br/>リマインド機能"] --> ST3["ST3<br/>リマインド機能で見落とし防止"]
  
  classDef action fill:#fff3e0,stroke:#333,stroke-width:2px
  classDef problem fill:#ffebee,stroke:#333,stroke-width:3px
  classDef solution fill:#e8f5e8,stroke:#333,stroke-width:3px
  classDef story fill:#e3f2fd,stroke:#333,stroke-width:3px
  class A101,A201,A301 action
  class PR1,PR2,PR3 problem
  class SL1,SL2,SL3 solution
  class ST1,ST2,ST3 story
```

