// Artevent Schedule App - リマインド管理機能
class ReminderManager {
    constructor() {
        this.reminders = [];
        this.notifications = [];
        this.participationHistory = [];
        this.settings = {
            dayBefore: true,
            twoHoursBefore: true,
            threeDaysBeforeEnd: true,
            notificationTime: '09:00',
            enabled: true
        };
    }

    // リマインド設定変更
    updateReminderSettings(eventId, settings) {
        console.log('[reminder] settings changed', { 
            eventId: eventId,
            dayBefore: settings.dayBefore,
            twoHoursBefore: settings.twoHoursBefore,
            threeDaysBeforeEnd: settings.threeDaysBeforeEnd,
            notificationTime: settings.notificationTime
        });

        try {
            const reminder = this.getOrCreateReminder(eventId);
            reminder.settings = { ...reminder.settings, ...settings };
            reminder.lastModified = new Date().toISOString();

            this.saveToStorage();

            console.log('[reminder] settings saved', { 
                settings: reminder.settings,
                eventId: eventId 
            });

            return true;
        } catch (error) {
            console.error('[error] reminder settings update failed', { 
                error: error.message,
                eventId: eventId 
            });
            return false;
        }
    }

    // リマインド取得または作成
    getOrCreateReminder(eventId) {
        let reminder = this.reminders.find(r => r.eventId === eventId);
        if (!reminder) {
            reminder = {
                id: `reminder-${eventId}-${Date.now()}`,
                eventId: eventId,
                settings: { ...this.settings },
                status: 'active',
                createdAt: new Date().toISOString(),
                lastModified: new Date().toISOString()
            };
            this.reminders.push(reminder);
        }
        return reminder;
    }

    // イベントリマインド設定
    setEventReminder(eventId, eventData) {
        console.log('[reminder] setting event reminder', { 
            eventId: eventId,
            eventTitle: eventData.title 
        });

        try {
            const reminder = this.getOrCreateReminder(eventId);
            reminder.eventData = eventData;
            reminder.scheduledNotifications = this.scheduleNotifications(eventId, eventData, reminder.settings);
            
            this.saveToStorage();

            console.log('[state] reminder updated', { 
                status: reminder.status,
                nextReminder: reminder.scheduledNotifications[0]?.scheduledTime,
                lastModified: new Date().toISOString()
            });

            return reminder;
        } catch (error) {
            console.error('[error] reminder setting failed', { 
                error: error.message,
                eventId: eventId 
            });
            return null;
        }
    }

    // 通知スケジュール作成
    scheduleNotifications(eventId, eventData, settings) {
        const notifications = [];
        const eventStart = new Date(eventData.period.split('-')[0]);
        const eventEnd = new Date(eventData.period.split('-')[1]);

        // 開催1日前通知
        if (settings.dayBefore) {
            const dayBeforeTime = new Date(eventStart);
            dayBeforeTime.setDate(dayBeforeTime.getDate() - 1);
            dayBeforeTime.setHours(parseInt(settings.notificationTime.split(':')[0]), parseInt(settings.notificationTime.split(':')[1]), 0, 0);

            notifications.push({
                id: `notif-${eventId}-day-before`,
                type: 'day_before',
                eventId: eventId,
                scheduledTime: dayBeforeTime.toISOString(),
                message: `明日「${eventData.title}」が開催されます`,
                status: 'scheduled'
            });
        }

        // 当日2時間前通知
        if (settings.twoHoursBefore) {
            const twoHoursBeforeTime = new Date(eventStart);
            twoHoursBeforeTime.setHours(twoHoursBeforeTime.getHours() - 2);

            notifications.push({
                id: `notif-${eventId}-two-hours`,
                type: 'two_hours_before',
                eventId: eventId,
                scheduledTime: twoHoursBeforeTime.toISOString(),
                message: `2時間後に「${eventData.title}」が開催されます`,
                status: 'scheduled'
            });
        }

        // 開催終了3日前アラート
        if (settings.threeDaysBeforeEnd) {
            const threeDaysBeforeEndTime = new Date(eventEnd);
            threeDaysBeforeEndTime.setDate(threeDaysBeforeEndTime.getDate() - 3);
            threeDaysBeforeEndTime.setHours(parseInt(settings.notificationTime.split(':')[0]), parseInt(settings.notificationTime.split(':')[1]), 0, 0);

            notifications.push({
                id: `notif-${eventId}-end-alert`,
                type: 'end_alert',
                eventId: eventId,
                scheduledTime: threeDaysBeforeEndTime.toISOString(),
                message: `「${eventData.title}」の開催終了まで3日です`,
                status: 'scheduled'
            });
        }

        return notifications;
    }

    // 通知送信
    sendNotification(notification) {
        console.log('[notification] sent', { 
            type: notification.type,
            eventId: notification.eventId,
            scheduledTime: notification.scheduledTime
        });

        try {
            // ブラウザ通知APIを使用
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification(notification.message, {
                    icon: '/favicon.ico',
                    tag: notification.id
                });
            }

            // アプリ内通知としても表示
            this.showInAppNotification(notification);

            notification.status = 'sent';
            notification.sentAt = new Date().toISOString();

            this.saveToStorage();

            return true;
        } catch (error) {
            console.error('[error] notification sending failed', { 
                error: error.message,
                notificationId: notification.id 
            });
            return false;
        }
    }

    // アプリ内通知表示
    showInAppNotification(notification) {
        const notificationElement = document.createElement('div');
        notificationElement.className = 'in-app-notification';
        notificationElement.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">🔔</span>
                <span class="notification-message">${notification.message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

        // 通知を画面に表示
        document.body.appendChild(notificationElement);

        // 5秒後に自動削除
        setTimeout(() => {
            if (notificationElement.parentElement) {
                notificationElement.remove();
            }
        }, 5000);
    }

    // 通知権限要求
    async requestNotificationPermission() {
        if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            console.log('[notification] permission requested', { 
                permission: permission 
            });
            return permission === 'granted';
        }
        return false;
    }

    // 参加記録追加
    addParticipationRecord(eventId, participationData) {
        console.log('[record] participation added', { 
            eventId: eventId,
            participationDate: participationData.participationDate,
            rating: participationData.rating
        });

        try {
            const record = {
                id: `participation-${eventId}-${Date.now()}`,
                eventId: eventId,
                participationDate: participationData.participationDate,
                rating: participationData.rating || 0,
                notes: participationData.notes || '',
                createdAt: new Date().toISOString()
            };

            this.participationHistory.push(record);
            this.saveToStorage();

            // 次回イベント提案を生成
            this.generateNextEventRecommendations();

            return record;
        } catch (error) {
            console.error('[error] participation record failed', { 
                error: error.message,
                eventId: eventId 
            });
            return null;
        }
    }

    // 次回イベント提案生成
    generateNextEventRecommendations() {
        console.log('[recommendation] next events suggested', { 
            basedOn: this.participationHistory.length,
            suggestions: 0
        });

        try {
            // 参加記録を基にした提案ロジック（簡易実装）
            const recentParticipations = this.participationHistory
                .filter(record => {
                    const participationDate = new Date(record.participationDate);
                    const thirtyDaysAgo = new Date();
                    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
                    return participationDate > thirtyDaysAgo;
                })
                .sort((a, b) => new Date(b.participationDate) - new Date(a.participationDate));

            const suggestions = recentParticipations.map(record => ({
                id: `suggestion-${record.eventId}-${Date.now()}`,
                basedOn: record.eventId,
                reason: '過去の参加記録に基づく提案',
                confidence: record.rating / 5,
                createdAt: new Date().toISOString()
            }));

            console.log('[recommendation] suggestions generated', { 
                count: suggestions.length,
                basedOn: recentParticipations.length
            });

            return suggestions;
        } catch (error) {
            console.error('[error] recommendation generation failed', { 
                error: error.message 
            });
            return [];
        }
    }

    // アラート表示
    showAlert(alertType, message, eventId) {
        console.log('[alert] shown', { 
            type: alertType,
            message: message,
            eventId: eventId
        });

        const alertElement = document.createElement('div');
        alertElement.className = `alert alert-${alertType}`;
        alertElement.innerHTML = `
            <div class="alert-content">
                <span class="alert-icon">⚠️</span>
                <span class="alert-message">${message}</span>
                <button class="alert-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

        document.body.appendChild(alertElement);

        // 10秒後に自動削除
        setTimeout(() => {
            if (alertElement.parentElement) {
                alertElement.remove();
            }
        }, 10000);
    }

    // アラート確認
    acknowledgeAlert(alertId, userAction) {
        console.log('[alert] acknowledged', { 
            alertId: alertId,
            action: userAction
        });

        // アラートの確認処理
        const alertElement = document.querySelector(`[data-alert-id="${alertId}"]`);
        if (alertElement) {
            alertElement.remove();
        }
    }

    // リマインド一覧取得
    getReminders() {
        return this.reminders;
    }

    // 参加記録一覧取得
    getParticipationHistory() {
        return this.participationHistory;
    }

    // 設定取得
    getSettings() {
        return this.settings;
    }

    // 設定更新
    updateSettings(newSettings) {
        this.settings = { ...this.settings, ...newSettings };
        console.log('[state] settings updated', { 
            reminderSettings: this.settings
        });
        this.saveToStorage();
    }

    // データ保存
    saveToStorage() {
        try {
            localStorage.setItem('artevent_reminders', JSON.stringify(this.reminders));
            localStorage.setItem('artevent_participation_history', JSON.stringify(this.participationHistory));
            localStorage.setItem('artevent_reminder_settings', JSON.stringify(this.settings));
            console.log('[data] reminder data saved to storage', { 
                reminders: this.reminders.length,
                participations: this.participationHistory.length
            });
        } catch (error) {
            console.error('[error] save to storage failed', error);
        }
    }

    // データ読み込み
    loadFromStorage() {
        try {
            const savedReminders = localStorage.getItem('artevent_reminders');
            const savedParticipationHistory = localStorage.getItem('artevent_participation_history');
            const savedSettings = localStorage.getItem('artevent_reminder_settings');

            if (savedReminders) {
                this.reminders = JSON.parse(savedReminders);
            }
            if (savedParticipationHistory) {
                this.participationHistory = JSON.parse(savedParticipationHistory);
            }
            if (savedSettings) {
                this.settings = JSON.parse(savedSettings);
            }

            console.log('[data] reminder data loaded from storage', { 
                reminders: this.reminders.length,
                participations: this.participationHistory.length
            });
        } catch (error) {
            console.error('[error] load from storage failed', error);
        }
    }
}

// グローバルインスタンス
const reminderManager = new ReminderManager();

// グローバル関数（app.jsから呼び出し可能）
window.updateReminderSettings = (eventId, settings) => reminderManager.updateReminderSettings(eventId, settings);
window.setEventReminder = (eventId, eventData) => reminderManager.setEventReminder(eventId, eventData);
window.sendNotification = (notification) => reminderManager.sendNotification(notification);
window.requestNotificationPermission = () => reminderManager.requestNotificationPermission();
window.addParticipationRecord = (eventId, participationData) => reminderManager.addParticipationRecord(eventId, participationData);
window.showAlert = (alertType, message, eventId) => reminderManager.showAlert(alertType, message, eventId);
window.getReminders = () => reminderManager.getReminders();
window.getParticipationHistory = () => reminderManager.getParticipationHistory();
window.getReminderSettings = () => reminderManager.getSettings();
window.updateReminderSettings = (newSettings) => reminderManager.updateSettings(newSettings);
window.saveReminderData = () => reminderManager.saveToStorage();
window.loadReminderData = () => reminderManager.loadFromStorage();

