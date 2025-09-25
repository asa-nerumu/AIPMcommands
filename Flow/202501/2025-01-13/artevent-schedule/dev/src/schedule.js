// Artevent Schedule App - スケジュール生成・管理機能
class ScheduleManager {
    constructor() {
        this.schedules = [];
        this.activeSchedule = null;
        this.userPreferences = {
            maxEventsPerDay: 3,
            preferredTimeSlots: ['14:00-16:00', '16:00-18:00'],
            transportationMode: 'walking',
            breakTime: 30 // 分
        };
    }

    // スケジュール生成開始
    async generateSchedule(events = [], availableTime = {}) {
        console.log('[schedule] generation started', { 
            events: events.length, 
            availableTime: availableTime 
        });

        try {
            // 利用可能なイベントをフィルタリング
            const availableEvents = this.filterAvailableEvents(events);
            
            // 時間スロットを生成
            const timeSlots = this.generateTimeSlots(availableTime);
            
            // 最適なスケジュールを生成
            const proposals = this.optimizeSchedule(availableEvents, timeSlots);
            
            this.schedules = proposals;
            this.activeSchedule = proposals[0] || null;

            console.log('[schedule] generation completed', { 
                proposals: proposals.length,
                activeSchedule: this.activeSchedule?.id 
            });

            return proposals;

        } catch (error) {
            console.error('[error] schedule generation failed', { 
                error: error.message,
                stack: error.stack 
            });
            return [];
        }
    }

    // 利用可能なイベントをフィルタリング
    filterAvailableEvents(events) {
        const now = new Date();
        const oneWeekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

        return events.filter(event => {
            const eventStart = new Date(event.period.split('-')[0]);
            return eventStart >= now && eventStart <= oneWeekFromNow;
        });
    }

    // 時間スロットを生成
    generateTimeSlots(availableTime = {}) {
        const defaultSlots = [
            { start: '09:00', end: '11:00', duration: 120 },
            { start: '11:00', end: '13:00', duration: 120 },
            { start: '14:00', end: '16:00', duration: 120 },
            { start: '16:00', end: '18:00', duration: 120 },
            { start: '18:00', end: '20:00', duration: 120 }
        ];

        return availableTime.slots || defaultSlots;
    }

    // スケジュール最適化
    optimizeSchedule(events, timeSlots) {
        console.log('[schedule] optimization started', { 
            events: events.length, 
            timeSlots: timeSlots.length 
        });

        const proposals = [];
        
        // 各時間スロットに対して最適なイベント組み合わせを計算
        timeSlots.forEach((slot, index) => {
            const slotProposals = this.calculateSlotProposals(events, slot);
            proposals.push(...slotProposals);
        });

        // 提案を評価・ソート
        const rankedProposals = this.rankProposals(proposals);
        
        console.log('[schedule] optimization completed', { 
            totalProposals: rankedProposals.length,
            topProposal: rankedProposals[0]?.id 
        });

        return rankedProposals.slice(0, 3); // 上位3件を返す
    }

    // スロット別提案計算
    calculateSlotProposals(events, slot) {
        const proposals = [];
        const maxEvents = this.userPreferences.maxEventsPerDay;

        // 単一イベント提案
        events.forEach(event => {
            if (this.canFitInSlot(event, slot)) {
                proposals.push({
                    id: `schedule-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    slot: slot,
                    events: [event],
                    totalDuration: this.calculateEventDuration(event),
                    travelTime: 0,
                    efficiency: this.calculateEfficiency([event], slot),
                    status: 'proposed',
                    createdAt: new Date().toISOString()
                });
            }
        });

        // 複数イベント組み合わせ提案（最大3つまで）
        for (let i = 0; i < events.length && i < maxEvents; i++) {
            for (let j = i + 1; j < events.length && j < maxEvents; j++) {
                const eventPair = [events[i], events[j]];
                if (this.canFitMultipleEvents(eventPair, slot)) {
                    const travelTime = this.calculateTravelTime(events[i], events[j]);
                    proposals.push({
                        id: `schedule-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                        slot: slot,
                        events: eventPair,
                        totalDuration: this.calculateTotalDuration(eventPair),
                        travelTime: travelTime,
                        efficiency: this.calculateEfficiency(eventPair, slot),
                        status: 'proposed',
                        createdAt: new Date().toISOString()
                    });
                }
            }
        }

        return proposals;
    }

    // イベントがスロットに収まるかチェック
    canFitInSlot(event, slot) {
        const eventDuration = this.calculateEventDuration(event);
        return eventDuration <= slot.duration;
    }

    // 複数イベントがスロットに収まるかチェック
    canFitMultipleEvents(events, slot) {
        const totalDuration = this.calculateTotalDuration(events);
        const travelTime = this.calculateTotalTravelTime(events);
        return (totalDuration + travelTime) <= slot.duration;
    }

    // イベント時間を計算
    calculateEventDuration(event) {
        // デフォルト2時間、設定があればそれを使用
        return event.duration || 120; // 分
    }

    // 複数イベントの総時間を計算
    calculateTotalDuration(events) {
        return events.reduce((total, event) => total + this.calculateEventDuration(event), 0);
    }

    // 移動時間を計算
    calculateTravelTime(event1, event2) {
        // 簡易実装：会場間の距離に基づく移動時間
        const venues = [event1.venue, event2.venue];
        const baseTime = 15; // 基本15分
        
        // 同じ会場なら移動時間0
        if (event1.venue === event2.venue) {
            return 0;
        }
        
        // 会場が異なる場合の移動時間（簡易計算）
        return baseTime + (venues[0].length % 10); // 会場名の長さで簡易計算
    }

    // 複数イベントの総移動時間を計算
    calculateTotalTravelTime(events) {
        if (events.length <= 1) return 0;
        
        let totalTravelTime = 0;
        for (let i = 0; i < events.length - 1; i++) {
            totalTravelTime += this.calculateTravelTime(events[i], events[i + 1]);
        }
        return totalTravelTime;
    }

    // 効率性を計算
    calculateEfficiency(events, slot) {
        const totalDuration = this.calculateTotalDuration(events);
        const travelTime = this.calculateTotalTravelTime(events);
        const usedTime = totalDuration + travelTime;
        const availableTime = slot.duration;
        
        // 時間利用率とイベント数のバランス
        const timeUtilization = usedTime / availableTime;
        const eventCount = events.length;
        
        return (timeUtilization * 0.7) + (eventCount * 0.3);
    }

    // 提案を評価・ランキング
    rankProposals(proposals) {
        return proposals.sort((a, b) => {
            // 効率性でソート
            if (b.efficiency !== a.efficiency) {
                return b.efficiency - a.efficiency;
            }
            // イベント数でソート
            if (b.events.length !== a.events.length) {
                return b.events.length - a.events.length;
            }
            // 作成日時でソート
            return new Date(b.createdAt) - new Date(a.createdAt);
        });
    }

    // スケジュール採用
    adoptSchedule(scheduleId) {
        console.log('[click] adopt schedule', { 
            scheduleId: scheduleId 
        });

        const schedule = this.schedules.find(s => s.id === scheduleId);
        if (!schedule) {
            console.warn('[schedule] schedule not found:', scheduleId);
            return false;
        }

        schedule.status = 'adopted';
        this.activeSchedule = schedule;

        console.log('[state] schedule updated', { 
            status: schedule.status,
            events: schedule.events.length,
            lastModified: new Date().toISOString()
        });

        return true;
    }

    // スケジュールカスタマイズ
    customizeSchedule(scheduleId, customizations) {
        console.log('[click] customize schedule', { 
            scheduleId: scheduleId,
            customizations: customizations 
        });

        const schedule = this.schedules.find(s => s.id === scheduleId);
        if (!schedule) {
            console.warn('[schedule] schedule not found:', scheduleId);
            return false;
        }

        // カスタマイズを適用
        Object.assign(schedule, customizations);
        schedule.status = 'customized';
        schedule.lastModified = new Date().toISOString();

        console.log('[state] schedule customized', { 
            scheduleId: scheduleId,
            customizations: customizations 
        });

        return true;
    }

    // スケジュール一覧取得
    getSchedules() {
        return this.schedules;
    }

    // アクティブスケジュール取得
    getActiveSchedule() {
        return this.activeSchedule;
    }

    // ユーザー設定更新
    updateUserPreferences(preferences) {
        this.userPreferences = { ...this.userPreferences, ...preferences };
        console.log('[state] user preferences updated', this.userPreferences);
    }

    // データ保存
    saveToStorage() {
        try {
            localStorage.setItem('artevent_schedules', JSON.stringify(this.schedules));
            localStorage.setItem('artevent_active_schedule', JSON.stringify(this.activeSchedule));
            localStorage.setItem('artevent_schedule_preferences', JSON.stringify(this.userPreferences));
            console.log('[data] schedules saved to storage', { count: this.schedules.length });
        } catch (error) {
            console.error('[error] save to storage failed', error);
        }
    }

    // データ読み込み
    loadFromStorage() {
        try {
            const savedSchedules = localStorage.getItem('artevent_schedules');
            const savedActiveSchedule = localStorage.getItem('artevent_active_schedule');
            const savedPreferences = localStorage.getItem('artevent_schedule_preferences');

            if (savedSchedules) {
                this.schedules = JSON.parse(savedSchedules);
            }
            if (savedActiveSchedule) {
                this.activeSchedule = JSON.parse(savedActiveSchedule);
            }
            if (savedPreferences) {
                this.userPreferences = JSON.parse(savedPreferences);
            }

            console.log('[data] schedules loaded from storage', { 
                count: this.schedules.length,
                activeSchedule: this.activeSchedule?.id 
            });
        } catch (error) {
            console.error('[error] load from storage failed', error);
        }
    }
}

// グローバルインスタンス
const scheduleManager = new ScheduleManager();

// グローバル関数（app.jsから呼び出し可能）
window.generateSchedule = (events, availableTime) => scheduleManager.generateSchedule(events, availableTime);
window.adoptSchedule = (scheduleId) => scheduleManager.adoptSchedule(scheduleId);
window.customizeSchedule = (scheduleId, customizations) => scheduleManager.customizeSchedule(scheduleId, customizations);
window.getSchedules = () => scheduleManager.getSchedules();
window.getActiveSchedule = () => scheduleManager.getActiveSchedule();
window.updateSchedulePreferences = (preferences) => scheduleManager.updateUserPreferences(preferences);
window.saveScheduleData = () => scheduleManager.saveToStorage();
window.loadScheduleData = () => scheduleManager.loadFromStorage();

