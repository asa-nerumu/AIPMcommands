// Artevent Schedule App - 状態管理基盤（更新版）
class ArteventApp {
    constructor() {
        this.state = {
            currentScreen: 'main',
            events: [],
            scheduleProposals: [],
            userPreferences: {},
            isLoading: false
        };
        
        this.eventBus = new EventTarget();
        this.init();
    }
    
    init() {
        console.log('[init] Artevent Schedule app started');
        console.log('[init] localStorage available:', typeof Storage !== 'undefined');
        
        this.setupEventListeners();
        this.loadData();
        this.initializeEventComponents();
        
        console.log('[init] App initialization completed, render will be called externally');
    }
    
    // イベントコンポーネント初期化
    initializeEventComponents() {
        // イベントカードコンポーネント初期化
        if (typeof initEventCards === 'function') {
            this.eventCards = initEventCards('event-list');
            this.eventCards.setOnCardClick((event) => this.showEventDetail(event.id));
            this.eventCards.setOnAddToSchedule((event) => this.addToSchedule(event.id));
        }
        
        // フィルターコンポーネント初期化
        if (typeof initEventFilters === 'function') {
            this.eventFilters = initEventFilters('filters-container');
            this.eventFilters.setOnFilterChange((filters) => this.handleFilterChange(filters));
        }
        
        // スケジュール提案コンポーネント初期化
        if (typeof initScheduleProposal === 'function') {
            this.scheduleProposal = initScheduleProposal('schedule-proposal');
            this.scheduleProposal.setOnAdoptSchedule((schedule) => this.adoptSchedule(schedule.id));
            this.scheduleProposal.setOnCustomizeSchedule((schedule) => this.customizeSchedule(schedule.id));
        }
        
        // リマインド設定コンポーネント初期化
        if (typeof initReminderSettings === 'function') {
            this.reminderSettings = initReminderSettings('reminder-settings');
            this.reminderSettings.setOnSettingsChange((settings) => this.handleReminderSettingsChange(settings));
            this.reminderSettings.setOnSaveSettings((settings) => this.saveReminderSettings(settings));
        }
    }
    
    setupEventListeners() {
        // 設定ボタン
        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => {
                console.log('[click] settings button');
                this.navigateToScreen('detail');
            });
        }
        
        // 戻るボタン
        const backBtn = document.getElementById('back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                console.log('[click] back button');
                this.navigateToScreen('main');
            });
        }
        
        // 保存ボタン
        const saveBtn = document.getElementById('save-btn');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                console.log('[click] save button');
                this.saveUserPreferences();
            });
        }
        
        // イベントカードクリック
        this.eventBus.addEventListener('event-card-click', (e) => {
            console.log('[click] event card', e.detail);
            this.showEventDetail(e.detail.eventId);
        });
        
        // スケジュール採用
        this.eventBus.addEventListener('schedule-adopt', (e) => {
            console.log('[click] schedule adopt', e.detail);
            this.adoptSchedule(e.detail.scheduleId);
        });
    }
    
    loadData() {
        try {
            // イベントデータの読み込み
            if (typeof loadEventData === 'function') {
                loadEventData();
            }
            
            this.state.events = typeof getEvents === 'function' ? getEvents() : [];
            console.log('[data] events loaded:', this.state.events.length);
            
        // スケジュール提案の読み込み
        if (typeof loadScheduleData === 'function') {
            loadScheduleData();
        }
        this.state.scheduleProposals = typeof getSchedules === 'function' ? getSchedules() : [];
        console.log('[data] schedule proposals loaded:', this.state.scheduleProposals.length);
        
        // リマインドデータの読み込み
        if (typeof loadReminderData === 'function') {
            loadReminderData();
        }
        this.state.reminders = typeof getReminders === 'function' ? getReminders() : [];
        console.log('[data] reminders loaded:', this.state.reminders.length);
        
        // カレンダーデータの読み込み
        if (typeof loadCalendarData === 'function') {
            loadCalendarData();
        }
        this.state.calendarEvents = typeof getCalendarEvents === 'function' ? getCalendarEvents() : [];
        console.log('[data] calendar events loaded:', this.state.calendarEvents.length);
            
            // ユーザー設定の読み込み
            this.state.userPreferences = this.loadFromStorage('userPreferences') || {};
            console.log('[data] user preferences loaded:', this.state.userPreferences);
            
        } catch (error) {
            console.error('[error] data loading failed:', error);
        }
    }
    
    saveData() {
        try {
            if (typeof saveEventData === 'function') {
                saveEventData();
            }
            
        if (typeof saveScheduleData === 'function') {
            saveScheduleData();
        }
        
        if (typeof saveReminderData === 'function') {
            saveReminderData();
        }
        
        if (typeof saveCalendarData === 'function') {
            saveCalendarData();
        }
        
        this.saveToStorage('userPreferences', this.state.userPreferences);
        console.log('[data] data saved successfully');
        } catch (error) {
            console.error('[error] data saving failed:', error);
        }
    }
    
    loadFromStorage(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('[error] localStorage read failed:', error);
            return null;
        }
    }
    
    saveToStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('[error] localStorage write failed:', error);
            return false;
        }
    }
    
    navigateToScreen(screenName) {
        console.log('[state] screen navigation:', this.state.currentScreen, '->', screenName);
        
        // 現在のスクリーンを非表示
        const currentScreen = document.querySelector('.screen.active');
        if (currentScreen) {
            currentScreen.classList.remove('active');
            currentScreen.setAttribute('aria-hidden', 'true');
        }
        
        // 新しいスクリーンを表示
        const newScreen = document.getElementById(screenName === 'main' ? 'main-screen' : 'detail-screen');
        if (newScreen) {
            newScreen.classList.add('active');
            newScreen.setAttribute('aria-hidden', 'false');
            this.state.currentScreen = screenName;
        }
    }
    
    showEventDetail(eventId) {
        console.log('[state] showing event detail:', eventId);
        this.navigateToScreen('detail');
        // 詳細画面の実装は後続タスクで
    }
    
    adoptSchedule(scheduleId) {
        console.log('[state] adopting schedule:', scheduleId);
        // スケジュール採用の実装は後続タスクで
    }
    
    saveUserPreferences() {
        console.log('[state] saving user preferences');
        this.saveData();
        // 設定保存の実装は後続タスクで
    }
    
    // イベント検索機能
    async searchEvents() {
        console.log('[search] starting event search');
        
        try {
            this.state.isLoading = true;
            
            // WEB検索実行
            if (typeof searchWebEvents === 'function') {
                await searchWebEvents('展覧会 東京 2025');
            }
            
            // SNS検索実行
            if (typeof searchSNSEvents === 'function') {
                await searchSNSEvents(['#展覧会', '#アート', '#美術館']);
            }
            
            // イベント一覧更新
            this.state.events = typeof getEvents === 'function' ? getEvents() : [];
            
            // スケジュール提案生成
            await this.generateScheduleProposals();
            
            this.render();
            
            console.log('[search] event search completed', { count: this.state.events.length });
            
        } catch (error) {
            console.error('[error] event search failed:', error);
        } finally {
            this.state.isLoading = false;
        }
    }
    
    // スケジュール提案生成
    async generateScheduleProposals() {
        console.log('[schedule] generating proposals');
        
        try {
            if (typeof generateSchedule === 'function') {
                const availableTime = {
                    slots: [
                        { start: '09:00', end: '11:00', duration: 120 },
                        { start: '11:00', end: '13:00', duration: 120 },
                        { start: '14:00', end: '16:00', duration: 120 },
                        { start: '16:00', end: '18:00', duration: 120 },
                        { start: '18:00', end: '20:00', duration: 120 }
                    ]
                };
                
                const proposals = await generateSchedule(this.state.events, availableTime);
                this.state.scheduleProposals = proposals;
                
                console.log('[schedule] proposals generated', { count: proposals.length });
            }
        } catch (error) {
            console.error('[error] schedule generation failed:', error);
        }
    }
    
    // フィルター変更処理
    handleFilterChange(filters) {
        console.log('[filter] handling filter change', filters);
        
        if (typeof applyEventFilters === 'function') {
            const filteredEvents = applyEventFilters(filters);
            this.state.events = filteredEvents;
            this.render();
        }
    }
    
    render() {
        console.log('[render] starting render process');
        this.renderEventList();
        this.renderScheduleProposal();
        this.renderEventDetail();
        this.renderReminderSettings();
        console.log('[render] render process completed');
    }
    
    // リマインド設定表示
    renderReminderSettings() {
        console.log('[render] rendering reminder settings');
        const reminderSettings = document.getElementById('reminder-settings');
        if (!reminderSettings) {
            console.error('[render] reminder-settings element not found');
            return;
        }
        
        if (typeof renderReminderSettings === 'function') {
            const settings = typeof getReminderSettings === 'function' ? getReminderSettings() : {};
            renderReminderSettings(settings);
        } else {
            // フォールバック実装
            console.log('[render] using fallback for reminder settings');
            reminderSettings.innerHTML = `
                <div class="reminder-settings-card">
                    <div class="settings-header">
                        <h3 class="settings-title">リマインド設定</h3>
                        <div class="settings-status">
                            <span class="status-indicator enabled"></span>
                            <span class="status-text">有効</span>
                        </div>
                    </div>
                    
                    <div class="settings-content">
                        <div class="setting-group">
                            <label class="setting-item">
                                <input type="checkbox" id="day-before" checked class="setting-checkbox">
                                <span class="setting-label">開催1日前に通知</span>
                            </label>
                            
                            <label class="setting-item">
                                <input type="checkbox" id="two-hours-before" checked class="setting-checkbox">
                                <span class="setting-label">当日の2時間前に通知</span>
                            </label>
                            
                            <label class="setting-item">
                                <input type="checkbox" id="three-days-before-end" checked class="setting-checkbox">
                                <span class="setting-label">開催終了3日前にアラート</span>
                            </label>
                        </div>
                        
                        <div class="setting-group">
                            <label for="notification-time" class="setting-label">通知時間</label>
                            <select id="notification-time" class="setting-select">
                                <option value="08:00">08:00</option>
                                <option value="09:00" selected>09:00</option>
                                <option value="10:00">10:00</option>
                                <option value="11:00">11:00</option>
                                <option value="12:00">12:00</option>
                            </select>
                        </div>
                        
                        <div class="setting-group">
                            <label class="setting-item">
                                <input type="checkbox" id="enable-notifications" checked class="setting-checkbox">
                                <span class="setting-label">通知を有効にする</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="settings-actions">
                        <button id="save-reminder-settings" class="btn btn-primary">
                            設定を保存
                        </button>
                        <button id="test-notification" class="btn btn-secondary">
                            テスト通知
                        </button>
                    </div>
                </div>
            `;
            
            // イベントリスナーを追加
            this.attachReminderEventListeners();
            console.log('[render] reminder settings HTML set');
        }
    }
    
    // リマインド設定のイベントリスナー追加
    attachReminderEventListeners() {
        const reminderSettings = document.getElementById('reminder-settings');
        if (!reminderSettings) return;
        
        // 設定変更
        const checkboxes = reminderSettings.querySelectorAll('.setting-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                console.log('[reminder] setting changed', { 
                    setting: e.target.id,
                    enabled: e.target.checked
                });
            });
        });
        
        // 通知時間変更
        const timeSelect = reminderSettings.querySelector('#notification-time');
        if (timeSelect) {
            timeSelect.addEventListener('change', (e) => {
                console.log('[reminder] notification time changed', e.target.value);
            });
        }
        
        // 保存ボタン
        const saveBtn = reminderSettings.querySelector('#save-reminder-settings');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                console.log('[reminder] settings saved');
                this.showSuccessMessage('設定が保存されました');
            });
        }
        
        // テスト通知ボタン
        const testBtn = reminderSettings.querySelector('#test-notification');
        if (testBtn) {
            testBtn.addEventListener('click', () => {
                console.log('[notification] test notification requested');
                this.showTestNotification();
            });
        }
    }
    
    // テスト通知表示
    showTestNotification() {
        const notification = {
            id: 'test-notification',
            type: 'test',
            eventId: 'test',
            message: 'テスト通知です。設定が正しく動作しています。',
            status: 'scheduled'
        };
        
        if (typeof sendNotification === 'function') {
            sendNotification(notification);
        } else {
            // フォールバック: アプリ内通知
            this.showInAppNotification(notification.message);
        }
    }
    
    // アプリ内通知表示
    showInAppNotification(message) {
        const notificationElement = document.createElement('div');
        notificationElement.className = 'in-app-notification';
        notificationElement.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">🔔</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        document.body.appendChild(notificationElement);
        
        // 5秒後に自動削除
        setTimeout(() => {
            if (notificationElement.parentElement) {
                notificationElement.remove();
            }
        }, 5000);
    }
    
    // 成功メッセージ表示
    showSuccessMessage(message) {
        const reminderSettings = document.getElementById('reminder-settings');
        if (!reminderSettings) return;
        
        const messageElement = document.createElement('div');
        messageElement.className = 'reminder-message reminder-message-success';
        messageElement.textContent = message;
        
        reminderSettings.appendChild(messageElement);
        
        // 3秒後に自動削除
        setTimeout(() => {
            if (messageElement.parentElement) {
                messageElement.remove();
            }
        }, 3000);
    }
    
    // リマインド設定変更処理
    handleReminderSettingsChange(settings) {
        console.log('[reminder] settings changed', settings);
        
        if (typeof updateReminderSettings === 'function') {
            updateReminderSettings(settings);
        }
    }
    
    // リマインド設定保存
    saveReminderSettings(settings) {
        console.log('[reminder] settings saved', settings);
        
        if (typeof updateReminderSettings === 'function') {
            updateReminderSettings(settings);
        }
        
        this.saveData();
    }
    
    // イベントをカレンダーに追加
    addEventToCalendar(eventId) {
        console.log('[calendar] adding event to calendar', eventId);
        
        const event = this.state.events.find(e => e.id === eventId);
        if (!event) {
            console.warn('[calendar] event not found', eventId);
            return false;
        }
        
        if (typeof addEventToCalendar === 'function') {
            const calendarEvent = addEventToCalendar(eventId, event);
            if (calendarEvent) {
                this.state.calendarEvents.push(calendarEvent);
                this.saveData();
                return true;
            }
        }
        
        return false;
    }
    
    // 参加記録追加
    addParticipationRecord(eventId, participationData) {
        console.log('[record] adding participation record', eventId, participationData);
        
        if (typeof addParticipationRecord === 'function') {
            const record = addParticipationRecord(eventId, participationData);
            if (record) {
                this.saveData();
                return record;
            }
        }
        
        return null;
    }
    
    renderEventList() {
        const eventList = document.getElementById('event-list');
        if (!eventList) return;
        
        if (typeof renderEventCards === 'function') {
            renderEventCards(this.state.events);
        } else {
            // フォールバック実装 - サンプルイベントを表示
            const sampleEvents = [
                {
                    id: 'event-001',
                    title: 'ルーブル美術館展',
                    period: '2025/1/15-1/20',
                    venue: '東京都美術館',
                    icon: '🎨',
                    description: 'ルーブル美術館の名作を集めた特別展',
                    price: '一般 1,800円',
                    category: '西洋美術'
                },
                {
                    id: 'event-002',
                    title: '印象派の巨匠たち',
                    period: '2025/1/18-1/25',
                    venue: '国立西洋美術館',
                    icon: '🖼️',
                    description: 'モネ、ルノワール、ドガなどの印象派作品展',
                    price: '一般 1,600円',
                    category: '印象派'
                },
                {
                    id: 'event-003',
                    title: '現代アート展',
                    period: '2025/1/20-1/27',
                    venue: '森美術館',
                    icon: '🎭',
                    description: '現代アーティストによる最新作品展',
                    price: '一般 2,000円',
                    category: '現代アート'
                }
            ];
            
            eventList.innerHTML = sampleEvents.map(event => `
                <div class="event-card" role="listitem">
                    <div class="event-card-header">
                        <span class="event-icon">${event.icon}</span>
                        <h3 class="event-title">${event.title}</h3>
                        <span class="event-source">web</span>
                    </div>
                    <div class="event-details">
                        <div class="event-period">📅 ${event.period}</div>
                        <div class="event-venue">📍 ${event.venue}</div>
                        <div class="event-category">🏷️ ${event.category}</div>
                        <div class="event-price">💰 ${event.price}</div>
                    </div>
                    <div class="event-description">
                        <p>${event.description}</p>
                    </div>
                    <div class="event-actions">
                        <button class="btn btn-sm btn-secondary" onclick="app.showEventDetail('${event.id}')">
                            詳細を見る
                        </button>
                        <button class="btn btn-sm btn-primary" onclick="app.addToSchedule('${event.id}')">
                            スケジュールに追加
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    renderScheduleProposal() {
        console.log('[render] rendering schedule proposal');
        const scheduleProposal = document.getElementById('schedule-proposal');
        if (!scheduleProposal) {
            console.error('[render] schedule-proposal element not found');
            return;
        }
        
        if (typeof renderScheduleProposals === 'function') {
            renderScheduleProposals(this.state.scheduleProposals);
        } else {
            // フォールバック実装 - サンプルスケジュール提案を表示
            console.log('[render] using fallback for schedule proposal');
            const sampleProposal = {
                id: 'schedule-001',
                date: '1/18(土)',
                time: '14:00-16:00',
                events: [
                    { title: '印象派の巨匠たち', venue: '国立西洋美術館' },
                    { title: 'ルーブル美術館展', venue: '東京都美術館' }
                ],
                transportation: '徒歩 15分',
                status: 'proposed'
            };
            
            scheduleProposal.innerHTML = `
                <div class="schedule-card active">
                    <div class="schedule-header">
                        <span class="schedule-icon">📅</span>
                        <h3 class="schedule-title">${sampleProposal.date} ${sampleProposal.time}</h3>
                        <span class="schedule-status">${sampleProposal.status}</span>
                    </div>
                    <div class="schedule-content">
                        <div class="schedule-time">
                            <span class="time-icon">⏰</span>
                            <span class="time-text">${sampleProposal.time}</span>
                        </div>
                        <div class="schedule-route">
                            <span class="route-icon">🚶</span>
                            <span class="route-text">${sampleProposal.transportation}</span>
                        </div>
                        <div class="schedule-events">
                            <span class="events-icon">🎨</span>
                            <span class="events-text">${sampleProposal.events.map(e => e.title).join(' → ')}</span>
                        </div>
                    </div>
                    <div class="schedule-details">
                        <div class="detail-item">
                            <span class="detail-label">所要時間</span>
                            <span class="detail-value">2時間</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">移動時間</span>
                            <span class="detail-value">15分</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">イベント数</span>
                            <span class="detail-value">2件</span>
                        </div>
                    </div>
                    <div class="schedule-actions">
                        <button class="btn btn-primary" onclick="app.adoptSchedule('${sampleProposal.id}')">
                            このスケジュールを採用
                        </button>
                        <button class="btn btn-secondary" onclick="app.customizeSchedule('${sampleProposal.id}')">
                            カスタマイズ
                        </button>
                    </div>
                </div>
            `;
            console.log('[render] schedule proposal HTML set');
        }
    }
    
    renderEventDetail() {
        const eventDetail = document.getElementById('event-detail');
        if (!eventDetail) return;
        
        // サンプルイベント詳細を表示
        const sampleEvent = {
            title: 'ルーブル美術館展',
            period: '2025/1/15-1/20',
            venue: '東京都美術館',
            hours: '9:30-17:30',
            price: '一般 1,800円',
            description: 'ルーブル美術館の名作を集めた特別展。モナリザ、ミロのヴィーナスなど、世界で最も有名な美術作品を一堂に展示します。'
        };
        
        eventDetail.innerHTML = `
            <div class="event-detail-content">
                <div class="event-detail-card">
                    <div class="event-detail-header">
                        <span class="event-icon">🎨</span>
                        <h4 class="event-title">${sampleEvent.title}</h4>
                    </div>
                    <div class="event-detail-info">
                        <div class="detail-item">
                            <span class="detail-label">開催期間</span>
                            <span class="detail-value">${sampleEvent.period}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">会場</span>
                            <span class="detail-value">${sampleEvent.venue}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">開館時間</span>
                            <span class="detail-value">${sampleEvent.hours}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">料金</span>
                            <span class="detail-value">${sampleEvent.price}</span>
                        </div>
                    </div>
                    <div class="event-description">
                        <p>${sampleEvent.description}</p>
                    </div>
                    <div class="event-actions">
                        <button class="btn btn-primary" onclick="app.addEventToCalendar('event-001')">
                            カレンダーに追加
                        </button>
                        <button class="btn btn-secondary" onclick="app.shareEvent('event-001')">
                            共有
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderReminderSettings() {
        const reminderSettings = document.getElementById('reminder-settings');
        if (!reminderSettings) return;
        
        reminderSettings.innerHTML = `
            <div class="reminder-settings-content">
                <h4>リマインド設定</h4>
                <p>設定を読み込み中...</p>
            </div>
        `;
    }
    
    // スケジュール採用
    adoptSchedule(scheduleId) {
        console.log('[action] adopt schedule:', scheduleId);
        
        if (typeof adoptSchedule === 'function') {
            const success = adoptSchedule(scheduleId);
            if (success) {
                // スケジュール提案を更新
                this.state.scheduleProposals = typeof getSchedules === 'function' ? getSchedules() : [];
                this.render();
            }
        }
    }
    
    // スケジュールカスタマイズ
    customizeSchedule(scheduleId) {
        console.log('[action] customize schedule:', scheduleId);
        
        if (typeof customizeSchedule === 'function') {
            const customizations = {
                status: 'customized',
                lastModified: new Date().toISOString()
            };
            
            const success = customizeSchedule(scheduleId, customizations);
            if (success) {
                // スケジュール提案を更新
                this.state.scheduleProposals = typeof getSchedules === 'function' ? getSchedules() : [];
                this.render();
            }
        }
    }
    
    // 公開メソッド（グローバルから呼び出し可能）
    addToSchedule(eventId) {
        console.log('[action] add to schedule:', eventId);
        // 実装は後続タスクで
    }
}

// アプリ初期化
let app;

// 即座にアプリを初期化し、DOM読み込み完了後にレンダリング
console.log('[main] Initializing app immediately');
app = new ArteventApp();

// グローバル変数として設定
window.app = app;

// DOM読み込み完了後にレンダリングを実行
document.addEventListener('DOMContentLoaded', () => {
    console.log('[main] DOM loaded, forcing render');
    if (app) {
        app.render();
    }
});

// さらに安全のため、少し遅延してレンダリング
setTimeout(() => {
    console.log('[main] Delayed render');
    if (app) {
        app.render();
    }
}, 100);

// グローバルエラーハンドリング
window.addEventListener('error', (event) => {
    console.error('[error] global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('[error] unhandled promise rejection:', event.reason);
});
