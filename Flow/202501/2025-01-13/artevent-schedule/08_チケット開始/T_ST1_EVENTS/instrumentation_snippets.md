# Console観測ログ用スニペット

## イベント検索・収集
```js
// WEB検索実行
console.log('[search] web search started', { query: searchQuery, sources: webSources });
console.log('[search] web results found', { count: results.length, sources: results.map(r => r.source) });

// SNS検索実行
console.log('[search] sns search started', { platforms: snsPlatforms, hashtags: hashtags });
console.log('[search] sns results found', { count: results.length, platforms: results.map(r => r.platform) });
```

## イベント一覧表示
```js
// イベント一覧更新
console.log('[events] list updated', { count: events.length, filtered: filteredEvents.length });
console.log('[events] card clicked', { eventId: eventId, eventTitle: eventTitle });

// フィルタリング
console.log('[filter] applied', { category: category, dateRange: dateRange, venue: venue });
console.log('[filter] results', { before: allEvents.length, after: filteredEvents.length });
```

## データ管理
```js
// イベントデータ読み込み
console.log('[data] events loaded', { count: events.length, sources: sources });
console.log('[data] cache updated', { key: 'events', size: events.length });

// エラーハンドリング
console.error('[error] search failed', { source: source, error: error.message });
console.error('[error] data loading failed', { operation: operation, error: error.message });
```

## 状態管理
```js
// 検索状態
console.log('[state] search in progress', { active: true, sources: activeSources });
console.log('[state] search completed', { duration: duration, results: results.length });

// UI状態
console.log('[state] filter active', { category: category, dateRange: dateRange });
console.log('[state] view mode', { mode: viewMode, cardCount: visibleCards.length });
```

## パフォーマンス
```js
// 検索パフォーマンス
console.log('[perf] search duration', { source: source, duration: duration + 'ms' });
console.log('[perf] render time', { eventCount: eventCount, renderTime: renderTime + 'ms' });

// メモリ使用量
console.log('[perf] memory usage', { events: events.length, cache: cacheSize });
```

