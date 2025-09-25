# Console観測ログ用スニペット

## リマインド設定
```js
// リマインド設定変更
console.log('[reminder] settings changed', { 
  dayBefore: dayBeforeChecked,
  twoHoursBefore: twoHoursBeforeChecked,
  threeDaysBeforeEnd: threeDaysBeforeEndChecked,
  notificationTime: notificationTime
});

// リマインド設定保存
console.log('[reminder] settings saved', { 
  settings: reminderSettings,
  eventId: eventId 
});
```

## カレンダー連携
```js
// カレンダー追加
console.log('[calendar] add event', { 
  eventId: eventId,
  title: eventTitle,
  startDate: startDate,
  endDate: endDate
});

// カレンダー同期
console.log('[calendar] sync completed', { 
  addedEvents: addedCount,
  updatedEvents: updatedCount,
  errors: errorCount
});
```

## 通知管理
```js
// 通知送信
console.log('[notification] sent', { 
  type: notificationType,
  eventId: eventId,
  scheduledTime: scheduledTime
});

// 通知設定
console.log('[notification] configured', { 
  enabled: isEnabled,
  time: notificationTime,
  types: notificationTypes
});
```

## アラート表示
```js
// アラート表示
console.log('[alert] shown', { 
  type: alertType,
  message: alertMessage,
  eventId: eventId
});

// アラート確認
console.log('[alert] acknowledged', { 
  alertId: alertId,
  action: userAction
});
```

## 参加記録管理
```js
// 参加記録追加
console.log('[record] participation added', { 
  eventId: eventId,
  participationDate: participationDate,
  rating: rating
});

// 次回イベント提案
console.log('[recommendation] next events suggested', { 
  basedOn: participationHistory,
  suggestions: suggestedEvents.length
});
```

## 状態管理
```js
// リマインド状態更新
console.log('[state] reminder updated', { 
  status: reminderStatus,
  nextReminder: nextReminderTime,
  lastModified: new Date().toISOString()
});

// 設定状態管理
console.log('[state] settings updated', { 
  reminderSettings: reminderSettings,
  calendarSettings: calendarSettings
});
```

## 例外の捕捉
```js
try { 
  // リマインド処理
} catch (err) {
  console.error('[error] reminder processing failed', { 
    error: err.message,
    eventId: eventId,
    stack: err.stack 
  });
}
```

