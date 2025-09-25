# Console観測ログ用スニペット

## クリック/入力
```js
addBtn.addEventListener('click', () => {
  console.log('[click] add', { text: input.value });
});
list.addEventListener('click', (e) => {
  console.log('[click] list', { targetRole: e.target?.role || e.target?.tagName });
});
```

## モード切替（aria-pressed）
```js
function toggleMode(btn){
  const next = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', String(next));
  console.log('[state] mode.ariaPressed =', next);
}
modeBtn.addEventListener('click', () => toggleMode(modeBtn));
```

## 候補/状態の可視化
```js
console.log('[state] candidates =', candidates.slice(0, 3));
console.log('[state] storage.size =', (JSON.parse(localStorage.getItem('tasks')||'[]')).length);
```

## 例外の捕捉
```js
try { /* 処理 */ } catch (err) {
  console.error('[error] exception', err);
}
```

## アプリ初期化ログ
```js
console.log('[init] Artevent Schedule app started');
console.log('[init] localStorage available:', typeof Storage !== 'undefined');
console.log('[init] current theme:', document.documentElement.getAttribute('data-theme') || 'light');
```

## データ読み込みログ
```js
console.log('[data] events loaded:', events.length);
console.log('[data] schedule proposals:', scheduleProposals.length);
console.log('[data] user preferences:', userPreferences);
```

