// Artevent Schedule App - サンプルデータ・APIモック
class DataService {
    constructor() {
        this.events = [
            {
                id: 'event-001',
                title: 'ルーブル美術館展',
                period: '2025/1/15-1/20',
                venue: '東京都美術館',
                icon: '🎨',
                description: 'ルーブル美術館の名作を集めた特別展',
                hours: '9:30-17:30',
                price: '一般 1,800円',
                category: '西洋美術',
                status: 'active'
            },
            {
                id: 'event-002',
                title: '印象派の巨匠たち',
                period: '2025/1/18-1/25',
                venue: '国立西洋美術館',
                icon: '🖼️',
                description: 'モネ、ルノワール、ドガなどの印象派作品展',
                hours: '9:30-17:30',
                price: '一般 1,600円',
                category: '印象派',
                status: 'active'
            },
            {
                id: 'event-003',
                title: '現代アート展',
                period: '2025/1/20-1/27',
                venue: '森美術館',
                icon: '🎭',
                description: '現代アーティストによる最新作品展',
                hours: '10:00-22:00',
                price: '一般 2,000円',
                category: '現代アート',
                status: 'active'
            }
        ];
        
        this.scheduleProposals = [
            {
                id: 'schedule-001',
                date: '1/18(土)',
                time: '14:00-16:00',
                route: '印象派の巨匠たち → ルーブル美術館展',
                events: ['event-002', 'event-001'],
                estimatedDuration: 120,
                transportation: '徒歩 15分',
                status: 'proposed'
            }
        ];
        
        this.userPreferences = {
            reminderSettings: {
                dayBefore: true,
                twoHoursBefore: true,
                threeDaysBeforeEnd: true,
                notificationTime: '09:00'
            },
            displaySettings: {
                theme: 'light',
                language: 'ja',
                dateFormat: 'YYYY/MM/DD'
            },
            scheduleSettings: {
                maxEventsPerDay: 3,
                preferredTimeSlots: ['14:00-16:00', '16:00-18:00'],
                transportationMode: 'walking'
            }
        };
    }
    
    // イベントデータ取得
    getEvents(filters = {}) {
        console.log('[data] getting events with filters:', filters);
        
        let filteredEvents = [...this.events];
        
        if (filters.category) {
            filteredEvents = filteredEvents.filter(event => 
                event.category === filters.category
            );
        }
        
        if (filters.status) {
            filteredEvents = filteredEvents.filter(event => 
                event.status === filters.status
            );
        }
        
        if (filters.dateRange) {
            // 日付範囲フィルタリングの実装
            // 簡易実装として全件返す
        }
        
        console.log('[data] filtered events count:', filteredEvents.length);
        return filteredEvents;
    }
    
    // スケジュール提案取得
    getScheduleProposals(userId = 'default') {
        console.log('[data] getting schedule proposals for user:', userId);
        return [...this.scheduleProposals];
    }
    
    // ユーザー設定取得
    getUserPreferences(userId = 'default') {
        console.log('[data] getting user preferences for user:', userId);
        return { ...this.userPreferences };
    }
    
    // ユーザー設定保存
    saveUserPreferences(userId = 'default', preferences) {
        console.log('[data] saving user preferences:', preferences);
        this.userPreferences = { ...this.userPreferences, ...preferences };
        return true;
    }
    
    // イベント詳細取得
    getEventDetail(eventId) {
        console.log('[data] getting event detail for:', eventId);
        const event = this.events.find(e => e.id === eventId);
        if (!event) {
            console.warn('[data] event not found:', eventId);
            return null;
        }
        return { ...event };
    }
    
    // スケジュール採用
    adoptSchedule(scheduleId) {
        console.log('[data] adopting schedule:', scheduleId);
        const schedule = this.scheduleProposals.find(s => s.id === scheduleId);
        if (!schedule) {
            console.warn('[data] schedule not found:', scheduleId);
            return false;
        }
        
        schedule.status = 'adopted';
        console.log('[data] schedule adopted successfully');
        return true;
    }
    
    // イベントをスケジュールに追加
    addEventToSchedule(eventId, scheduleDate) {
        console.log('[data] adding event to schedule:', eventId, scheduleDate);
        // 実装は後続タスクで
        return true;
    }
    
    // リマインド設定更新
    updateReminderSettings(settings) {
        console.log('[data] updating reminder settings:', settings);
        this.userPreferences.reminderSettings = {
            ...this.userPreferences.reminderSettings,
            ...settings
        };
        return true;
    }
}

// グローバルインスタンス
const dataService = new DataService();

// グローバル関数（app.jsから呼び出し可能）
window.getEvents = (filters) => dataService.getEvents(filters);
window.getScheduleProposals = (userId) => dataService.getScheduleProposals(userId);
window.getUserPreferences = (userId) => dataService.getUserPreferences(userId);
window.saveUserPreferences = (userId, preferences) => dataService.saveUserPreferences(userId, preferences);
window.getEventDetail = (eventId) => dataService.getEventDetail(eventId);
window.adoptSchedule = (scheduleId) => dataService.adoptSchedule(scheduleId);
window.addEventToSchedule = (eventId, scheduleDate) => dataService.addEventToSchedule(eventId, scheduleDate);
window.updateReminderSettings = (settings) => dataService.updateReminderSettings(settings);

