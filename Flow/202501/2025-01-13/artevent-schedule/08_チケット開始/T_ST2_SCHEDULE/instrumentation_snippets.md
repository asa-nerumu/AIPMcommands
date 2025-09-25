# Console観測ログ用スニペット

## スケジュール生成
```js
// スケジュール生成開始
console.log('[schedule] generation started', { 
  availableTime: availableTime, 
  events: events.length 
});

// スケジュール生成完了
console.log('[schedule] generation completed', { 
  proposals: proposals.length,
  totalDuration: totalDuration 
});
```

## ルート最適化
```js
// ルート計算開始
console.log('[route] optimization started', { 
  venues: venues.map(v => v.name),
  startLocation: startLocation 
});

// ルート計算完了
console.log('[route] optimization completed', { 
  route: optimizedRoute,
  totalTravelTime: totalTravelTime 
});
```

## スケジュール採用・カスタマイズ
```js
// スケジュール採用
adoptBtn.addEventListener('click', () => {
  console.log('[click] adopt schedule', { 
    scheduleId: scheduleId,
    events: schedule.events 
  });
});

// スケジュールカスタマイズ
customizeBtn.addEventListener('click', () => {
  console.log('[click] customize schedule', { 
    scheduleId: scheduleId,
    customizations: customizations 
  });
});
```

## 時間計算・検証
```js
// 時間計算
console.log('[time] calculation', { 
  eventDuration: eventDuration,
  travelTime: travelTime,
  totalTime: totalTime 
});

// スケジュール検証
console.log('[validation] schedule check', { 
  isValid: isValid,
  conflicts: conflicts,
  warnings: warnings 
});
```

## 状態管理
```js
// スケジュール状態更新
console.log('[state] schedule updated', { 
  status: schedule.status,
  events: schedule.events.length,
  lastModified: new Date().toISOString()
});

// 提案状態管理
console.log('[state] proposals updated', { 
  count: proposals.length,
  active: activeProposal?.id 
});
```

## 例外の捕捉
```js
try { 
  // スケジュール生成処理
} catch (err) {
  console.error('[error] schedule generation failed', { 
    error: err.message,
    stack: err.stack 
  });
}
```

