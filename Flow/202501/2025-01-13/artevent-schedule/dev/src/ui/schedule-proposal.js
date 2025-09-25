// Artevent Schedule App - スケジュール提案UI
class ScheduleProposal {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.schedules = [];
        this.activeSchedule = null;
        this.onAdoptSchedule = null;
        this.onCustomizeSchedule = null;
    }

    // スケジュール提案表示
    render(schedules = []) {
        console.log('[schedule] proposals updated', { 
            count: schedules.length,
            active: this.activeSchedule?.id 
        });

        this.schedules = schedules;
        
        if (!this.container) {
            console.error('[error] schedule container not found', { containerId: this.containerId });
            return;
        }

        if (schedules.length === 0) {
            this.container.innerHTML = `
                <div class="no-schedule">
                    <p>スケジュール提案を生成中...</p>
                    <div class="loading-spinner"></div>
                </div>
            `;
            return;
        }

        // 最初の提案をアクティブに設定
        this.activeSchedule = schedules[0];
        
        this.container.innerHTML = schedules.map(schedule => this.createScheduleCard(schedule)).join('');
        
        // イベントリスナーを追加
        this.attachEventListeners();
    }

    // スケジュールカード作成
    createScheduleCard(schedule) {
        const isActive = schedule.id === this.activeSchedule?.id;
        const eventsList = schedule.events.map(event => 
            `<span class="event-item">${event.title}</span>`
        ).join(' → ');

        const timeInfo = this.formatTimeInfo(schedule);
        const routeInfo = this.formatRouteInfo(schedule);

        return `
            <div class="schedule-card ${isActive ? 'active' : ''}" data-schedule-id="${schedule.id}" role="region">
                <div class="schedule-header">
                    <div class="schedule-icon">📅</div>
                    <div class="schedule-title">AI提案スケジュール</div>
                    <div class="schedule-status">${this.getStatusText(schedule.status)}</div>
                </div>
                
                <div class="schedule-content">
                    <div class="schedule-time">
                        <span class="time-icon">⏰</span>
                        <span class="time-text">${timeInfo}</span>
                    </div>
                    
                    <div class="schedule-route">
                        <span class="route-icon">🗺️</span>
                        <span class="route-text">${routeInfo}</span>
                    </div>
                    
                    <div class="schedule-events">
                        <span class="events-icon">🎨</span>
                        <span class="events-text">${eventsList}</span>
                    </div>
                    
                    <div class="schedule-details">
                        <div class="detail-item">
                            <span class="detail-label">総時間:</span>
                            <span class="detail-value">${this.formatDuration(schedule.totalDuration)}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">移動時間:</span>
                            <span class="detail-value">${schedule.travelTime}分</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">効率性:</span>
                            <span class="detail-value">${Math.round(schedule.efficiency * 100)}%</span>
                        </div>
                    </div>
                </div>
                
                <div class="schedule-actions">
                    <button class="btn btn-primary adopt-btn" data-schedule-id="${schedule.id}">
                        このスケジュールを採用
                    </button>
                    <button class="btn btn-secondary customize-btn" data-schedule-id="${schedule.id}">
                        カスタマイズ
                    </button>
                </div>
            </div>
        `;
    }

    // 時間情報をフォーマット
    formatTimeInfo(schedule) {
        if (schedule.slot) {
            return `${schedule.slot.start} - ${schedule.slot.end}`;
        }
        return '時間未設定';
    }

    // ルート情報をフォーマット
    formatRouteInfo(schedule) {
        if (schedule.events && schedule.events.length > 1) {
            const venues = schedule.events.map(event => event.venue);
            return venues.join(' → ');
        }
        return schedule.events[0]?.venue || '会場未設定';
    }

    // 期間をフォーマット
    formatDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours}時間${mins > 0 ? mins + '分' : ''}`;
    }

    // ステータステキスト取得
    getStatusText(status) {
        const statusMap = {
            'proposed': '提案中',
            'adopted': '採用済み',
            'customized': 'カスタマイズ済み'
        };
        return statusMap[status] || '不明';
    }

    // イベントリスナー追加
    attachEventListeners() {
        // 採用ボタンクリック
        this.container.addEventListener('click', (e) => {
            if (e.target.classList.contains('adopt-btn')) {
                const scheduleId = e.target.dataset.scheduleId;
                const schedule = this.schedules.find(s => s.id === scheduleId);
                
                console.log('[click] adopt schedule', { 
                    scheduleId: scheduleId,
                    events: schedule?.events?.length || 0
                });
                
                if (this.onAdoptSchedule) {
                    this.onAdoptSchedule(schedule);
                }
            }
        });

        // カスタマイズボタンクリック
        this.container.addEventListener('click', (e) => {
            if (e.target.classList.contains('customize-btn')) {
                const scheduleId = e.target.dataset.scheduleId;
                const schedule = this.schedules.find(s => s.id === scheduleId);
                
                console.log('[click] customize schedule', { 
                    scheduleId: scheduleId,
                    events: schedule?.events?.length || 0
                });
                
                if (this.onCustomizeSchedule) {
                    this.onCustomizeSchedule(schedule);
                }
            }
        });

        // カードクリック（アクティブ切り替え）
        this.container.addEventListener('click', (e) => {
            const scheduleCard = e.target.closest('.schedule-card');
            if (scheduleCard && !e.target.classList.contains('btn')) {
                const scheduleId = scheduleCard.dataset.scheduleId;
                this.setActiveSchedule(scheduleId);
            }
        });
    }

    // アクティブスケジュール設定
    setActiveSchedule(scheduleId) {
        const prevActive = this.container.querySelector('.schedule-card.active');
        if (prevActive) {
            prevActive.classList.remove('active');
        }

        const newActive = this.container.querySelector(`[data-schedule-id="${scheduleId}"]`);
        if (newActive) {
            newActive.classList.add('active');
            this.activeSchedule = this.schedules.find(s => s.id === scheduleId);
            
            console.log('[state] active schedule changed', { 
                scheduleId: scheduleId,
                events: this.activeSchedule?.events?.length || 0
            });
        }
    }

    // スケジュール更新
    updateSchedule(scheduleId, updates) {
        const schedule = this.schedules.find(s => s.id === scheduleId);
        if (schedule) {
            Object.assign(schedule, updates);
            
            const scheduleCard = this.container.querySelector(`[data-schedule-id="${scheduleId}"]`);
            if (scheduleCard) {
                scheduleCard.outerHTML = this.createScheduleCard(schedule);
                this.attachEventListeners();
            }
            
            console.log('[schedule] card updated', { scheduleId, updates });
        }
    }

    // スケジュール削除
    removeSchedule(scheduleId) {
        const scheduleCard = this.container.querySelector(`[data-schedule-id="${scheduleId}"]`);
        if (scheduleCard) {
            scheduleCard.remove();
            this.schedules = this.schedules.filter(s => s.id !== scheduleId);
            
            console.log('[schedule] card removed', { scheduleId });
        }
    }

    // ローディング表示
    showLoading() {
        this.container.innerHTML = `
            <div class="loading">
                <p>スケジュールを生成中...</p>
                <div class="loading-spinner"></div>
            </div>
        `;
    }

    // エラー表示
    showError(message) {
        this.container.innerHTML = `
            <div class="error">
                <p>エラーが発生しました: ${message}</p>
                <button class="btn btn-primary" onclick="app.generateSchedule()">
                    再試行
                </button>
            </div>
        `;
    }

    // コールバック設定
    setOnAdoptSchedule(callback) {
        this.onAdoptSchedule = callback;
    }

    setOnCustomizeSchedule(callback) {
        this.onCustomizeSchedule = callback;
    }

    // スケジュール提案生成
    async generateProposals(events, availableTime) {
        console.log('[schedule] generating proposals', { 
            events: events.length,
            availableTime: availableTime 
        });

        this.showLoading();

        try {
            if (typeof generateSchedule === 'function') {
                const proposals = await generateSchedule(events, availableTime);
                this.render(proposals);
                return proposals;
            } else {
                throw new Error('generateSchedule function not available');
            }
        } catch (error) {
            console.error('[error] proposal generation failed', error);
            this.showError('スケジュール生成に失敗しました');
            return [];
        }
    }
}

// グローバルインスタンス
let scheduleProposal;

// 初期化関数
window.initScheduleProposal = (containerId) => {
    scheduleProposal = new ScheduleProposal(containerId);
    return scheduleProposal;
};

// グローバル関数
window.renderScheduleProposals = (schedules) => scheduleProposal.render(schedules);
window.updateScheduleCard = (scheduleId, updates) => scheduleProposal.updateSchedule(scheduleId, updates);
window.removeScheduleCard = (scheduleId) => scheduleProposal.removeSchedule(scheduleId);
window.showScheduleLoading = () => scheduleProposal.showLoading();
window.showScheduleError = (message) => scheduleProposal.showError(message);
window.generateScheduleProposals = (events, availableTime) => scheduleProposal.generateProposals(events, availableTime);

