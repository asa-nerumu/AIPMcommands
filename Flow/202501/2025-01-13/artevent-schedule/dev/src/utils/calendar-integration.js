// Artevent Schedule App - カレンダー連携機能
class CalendarIntegration {
    constructor() {
        this.calendarEvents = [];
        this.syncStatus = 'idle';
        this.lastSyncTime = null;
    }

    // カレンダー追加
    addEventToCalendar(eventId, eventData) {
        console.log('[calendar] add event', { 
            eventId: eventId,
            title: eventData.title,
            startDate: eventData.period.split('-')[0],
            endDate: eventData.period.split('-')[1]
        });

        try {
            const calendarEvent = {
                id: `cal-${eventId}-${Date.now()}`,
                eventId: eventId,
                title: eventData.title,
                startDate: eventData.period.split('-')[0],
                endDate: eventData.period.split('-')[1],
                venue: eventData.venue,
                description: eventData.description || '',
                url: eventData.url || '',
                status: 'active',
                createdAt: new Date().toISOString(),
                lastModified: new Date().toISOString()
            };

            this.calendarEvents.push(calendarEvent);
            this.saveToStorage();

            // 外部カレンダーアプリに追加（簡易実装）
            this.exportToExternalCalendar(calendarEvent);

            console.log('[calendar] event added successfully', { 
                calendarEventId: calendarEvent.id,
                title: calendarEvent.title
            });

            return calendarEvent;
        } catch (error) {
            console.error('[error] calendar add event failed', { 
                error: error.message,
                eventId: eventId 
            });
            return null;
        }
    }

    // 外部カレンダーアプリにエクスポート
    exportToExternalCalendar(calendarEvent) {
        try {
            // iCal形式でエクスポート
            const icalData = this.generateICalData(calendarEvent);
            this.downloadICalFile(icalData, `${calendarEvent.title}.ics`);

            console.log('[calendar] exported to external calendar', { 
                format: 'iCal',
                eventId: calendarEvent.eventId
            });
        } catch (error) {
            console.error('[error] external calendar export failed', { 
                error: error.message,
                eventId: calendarEvent.eventId
            });
        }
    }

    // iCal形式データ生成
    generateICalData(calendarEvent) {
        const startDate = new Date(calendarEvent.startDate);
        const endDate = new Date(calendarEvent.endDate);
        
        const formatDate = (date) => {
            return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        };

        return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Artevent Schedule//Event Calendar//EN
BEGIN:VEVENT
UID:${calendarEvent.id}@artevent-schedule.com
DTSTART:${formatDate(startDate)}
DTEND:${formatDate(endDate)}
SUMMARY:${calendarEvent.title}
DESCRIPTION:${calendarEvent.description}
LOCATION:${calendarEvent.venue}
URL:${calendarEvent.url}
STATUS:CONFIRMED
TRANSP:OPAQUE
END:VEVENT
END:VCALENDAR`;
    }

    // iCalファイルダウンロード
    downloadICalFile(icalData, filename) {
        const blob = new Blob([icalData], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }

    // カレンダー同期
    async syncCalendar() {
        console.log('[calendar] sync started');

        try {
            this.syncStatus = 'syncing';
            const addedCount = 0;
            const updatedCount = 0;
            const errorCount = 0;

            // 同期処理（簡易実装）
            // 実際の実装では、Google Calendar APIやOutlook APIなどを使用
            await this.simulateSyncProcess();

            this.lastSyncTime = new Date().toISOString();
            this.syncStatus = 'completed';

            console.log('[calendar] sync completed', { 
                addedEvents: addedCount,
                updatedEvents: updatedCount,
                errors: errorCount
            });

            return {
                success: true,
                addedEvents: addedCount,
                updatedEvents: updatedCount,
                errors: errorCount
            };
        } catch (error) {
            this.syncStatus = 'error';
            console.error('[error] calendar sync failed', { 
                error: error.message 
            });
            return {
                success: false,
                error: error.message
            };
        }
    }

    // 同期処理シミュレーション
    async simulateSyncProcess() {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('[calendar] sync process completed');
                resolve();
            }, 1000);
        });
    }

    // カレンダーイベント更新
    updateCalendarEvent(eventId, updates) {
        console.log('[calendar] update event', { 
            eventId: eventId,
            updates: updates
        });

        try {
            const calendarEvent = this.calendarEvents.find(e => e.eventId === eventId);
            if (!calendarEvent) {
                console.warn('[calendar] event not found for update', { eventId });
                return false;
            }

            Object.assign(calendarEvent, updates);
            calendarEvent.lastModified = new Date().toISOString();

            this.saveToStorage();

            console.log('[calendar] event updated successfully', { 
                eventId: eventId,
                lastModified: calendarEvent.lastModified
            });

            return true;
        } catch (error) {
            console.error('[error] calendar update failed', { 
                error: error.message,
                eventId: eventId
            });
            return false;
        }
    }

    // カレンダーイベント削除
    removeCalendarEvent(eventId) {
        console.log('[calendar] remove event', { eventId: eventId });

        try {
            const index = this.calendarEvents.findIndex(e => e.eventId === eventId);
            if (index === -1) {
                console.warn('[calendar] event not found for removal', { eventId });
                return false;
            }

            const removedEvent = this.calendarEvents.splice(index, 1)[0];
            this.saveToStorage();

            console.log('[calendar] event removed successfully', { 
                eventId: eventId,
                title: removedEvent.title
            });

            return true;
        } catch (error) {
            console.error('[error] calendar removal failed', { 
                error: error.message,
                eventId: eventId
            });
            return false;
        }
    }

    // カレンダーイベント一覧取得
    getCalendarEvents() {
        return this.calendarEvents;
    }

    // 特定のイベントのカレンダー情報取得
    getCalendarEvent(eventId) {
        return this.calendarEvents.find(e => e.eventId === eventId);
    }

    // 同期状態取得
    getSyncStatus() {
        return {
            status: this.syncStatus,
            lastSyncTime: this.lastSyncTime,
            eventCount: this.calendarEvents.length
        };
    }

    // カレンダー共有
    shareCalendar(eventId) {
        console.log('[calendar] share event', { eventId: eventId });

        try {
            const calendarEvent = this.calendarEvents.find(e => e.eventId === eventId);
            if (!calendarEvent) {
                console.warn('[calendar] event not found for sharing', { eventId });
                return false;
            }

            // 共有用URL生成（簡易実装）
            const shareUrl = this.generateShareUrl(calendarEvent);
            
            // クリップボードにコピー
            if (navigator.clipboard) {
                navigator.clipboard.writeText(shareUrl).then(() => {
                    console.log('[calendar] share URL copied to clipboard', { 
                        eventId: eventId,
                        shareUrl: shareUrl
                    });
                });
            }

            return shareUrl;
        } catch (error) {
            console.error('[error] calendar sharing failed', { 
                error: error.message,
                eventId: eventId
            });
            return null;
        }
    }

    // 共有URL生成
    generateShareUrl(calendarEvent) {
        const baseUrl = window.location.origin;
        const eventData = encodeURIComponent(JSON.stringify({
            title: calendarEvent.title,
            startDate: calendarEvent.startDate,
            endDate: calendarEvent.endDate,
            venue: calendarEvent.venue,
            description: calendarEvent.description
        }));
        
        return `${baseUrl}/share?event=${eventData}`;
    }

    // データ保存
    saveToStorage() {
        try {
            localStorage.setItem('artevent_calendar_events', JSON.stringify(this.calendarEvents));
            localStorage.setItem('artevent_calendar_sync_status', JSON.stringify({
                status: this.syncStatus,
                lastSyncTime: this.lastSyncTime
            }));
            console.log('[data] calendar data saved to storage', { 
                count: this.calendarEvents.length
            });
        } catch (error) {
            console.error('[error] save to storage failed', error);
        }
    }

    // データ読み込み
    loadFromStorage() {
        try {
            const savedEvents = localStorage.getItem('artevent_calendar_events');
            const savedSyncStatus = localStorage.getItem('artevent_calendar_sync_status');

            if (savedEvents) {
                this.calendarEvents = JSON.parse(savedEvents);
            }
            if (savedSyncStatus) {
                const syncData = JSON.parse(savedSyncStatus);
                this.syncStatus = syncData.status;
                this.lastSyncTime = syncData.lastSyncTime;
            }

            console.log('[data] calendar data loaded from storage', { 
                count: this.calendarEvents.length,
                syncStatus: this.syncStatus
            });
        } catch (error) {
            console.error('[error] load from storage failed', error);
        }
    }
}

// グローバルインスタンス
const calendarIntegration = new CalendarIntegration();

// グローバル関数（app.jsから呼び出し可能）
window.addEventToCalendar = (eventId, eventData) => calendarIntegration.addEventToCalendar(eventId, eventData);
window.syncCalendar = () => calendarIntegration.syncCalendar();
window.updateCalendarEvent = (eventId, updates) => calendarIntegration.updateCalendarEvent(eventId, updates);
window.removeCalendarEvent = (eventId) => calendarIntegration.removeCalendarEvent(eventId);
window.getCalendarEvents = () => calendarIntegration.getCalendarEvents();
window.getCalendarEvent = (eventId) => calendarIntegration.getCalendarEvent(eventId);
window.getSyncStatus = () => calendarIntegration.getSyncStatus();
window.shareCalendar = (eventId) => calendarIntegration.shareCalendar(eventId);
window.saveCalendarData = () => calendarIntegration.saveToStorage();
window.loadCalendarData = () => calendarIntegration.loadFromStorage();

