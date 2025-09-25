```mermaid
%%{init: {'flowchart': {'nodeSpacing': 80, 'rankSpacing': 80}}}%%
flowchart TD
  subgraph PH1["フェーズ1: イベント情報収集"]
    A101["A101<br/>情報収集"]
    A102["A102<br/>メモ管理"]
    PR1["PR1<br/>情報整理が大変<br/>スケジューリング困難<br/>見逃しが多い"]
    A101 --> PR1
    A102 --> PR1
  end
  
  subgraph PH2["フェーズ2: プランニング"]
    A201["A201<br/>組み合わせ検討"]
    A202["A202<br/>時間調整"]
    PR2["PR2<br/>会場がバラバラ<br/>ルート計画困難<br/>時間と手間がかかる"]
    A201 --> PR2
    A202 --> PR2
  end
  
  subgraph PH3["フェーズ3: 実行・振り返り"]
    A301["A301<br/>リマインド確認"]
    A302["A302<br/>記録・評価"]
    PR3["PR3<br/>一覧作成していない<br/>記憶のみで判断<br/>開催期間を勘違い"]
    A301 --> PR3
    A302 --> PR3
  end
  
  PH1 --> PH2
  PH2 --> PH3
  
  classDef phase fill:#f9d71c,stroke:#333,stroke-width:4px
  classDef action fill:#fff9c4,stroke:#333,stroke-width:3px
  classDef problem fill:#5fb3d4,stroke:#333,stroke-width:3px
  class PH1,PH2,PH3 phase
  class A101,A102,A201,A202,A301,A302 action
  class PR1,PR2,PR3 problem
```
