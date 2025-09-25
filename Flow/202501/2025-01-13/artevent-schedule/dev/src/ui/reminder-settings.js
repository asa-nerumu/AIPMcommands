// Artevent Schedule App - リマインド設定UI
class ReminderSettings {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.settings = {
            dayBefore: true,
            twoHoursBefore: true,
            threeDaysBeforeEnd: true,
            notificationTime: '09:00',
            enabled: true
        };
        this.onSettingsChange = null;
        this.onSaveSettings = null;
    }

    // リマインド設定UI表示
    render(settings = {}) {
        console.log('[reminder] settings UI rendered', { 
            settings: settings 
        });

        this.settings = { ...this.settings, ...settings };
        
        if (!this.container) {
            console.error('[error] reminder settings container not found', { containerId: this.containerId });
            return;
        }

        this.container.innerHTML = this.createSettingsHTML();
        this.attachEventListeners();
    }

    // 設定HTML作成
    createSettingsHTML() {
        return `
            <div class="reminder-settings-card">
                <div class="settings-header">
                    <h3 class="settings-title">リマインド設定</h3>
                    <div class="settings-status">
                        <span class="status-indicator ${this.settings.enabled ? 'enabled' : 'disabled'}"></span>
                        <span class="status-text">${this.settings.enabled ? '有効' : '無効'}</span>
                    </div>
                </div>
                
                <div class="settings-content">
                    <div class="setting-group">
                        <label class="setting-item">
                            <input type="checkbox" 
                                   id="day-before" 
                                   ${this.settings.dayBefore ? 'checked' : ''}
                                   class="setting-checkbox">
                            <span class="setting-label">開催1日前に通知</span>
                        </label>
                        
                        <label class="setting-item">
                            <input type="checkbox" 
                                   id="two-hours-before" 
                                   ${this.settings.twoHoursBefore ? 'checked' : ''}
                                   class="setting-checkbox">
                            <span class="setting-label">当日の2時間前に通知</span>
                        </label>
                        
                        <label class="setting-item">
                            <input type="checkbox" 
                                   id="three-days-before-end" 
                                   ${this.settings.threeDaysBeforeEnd ? 'checked' : ''}
                                   class="setting-checkbox">
                            <span class="setting-label">開催終了3日前にアラート</span>
                        </label>
                    </div>
                    
                    <div class="setting-group">
                        <label for="notification-time" class="setting-label">通知時間</label>
                        <select id="notification-time" class="setting-select">
                            <option value="08:00" ${this.settings.notificationTime === '08:00' ? 'selected' : ''}>08:00</option>
                            <option value="09:00" ${this.settings.notificationTime === '09:00' ? 'selected' : ''}>09:00</option>
                            <option value="10:00" ${this.settings.notificationTime === '10:00' ? 'selected' : ''}>10:00</option>
                            <option value="11:00" ${this.settings.notificationTime === '11:00' ? 'selected' : ''}>11:00</option>
                            <option value="12:00" ${this.settings.notificationTime === '12:00' ? 'selected' : ''}>12:00</option>
                        </select>
                    </div>
                    
                    <div class="setting-group">
                        <label class="setting-item">
                            <input type="checkbox" 
                                   id="enable-notifications" 
                                   ${this.settings.enabled ? 'checked' : ''}
                                   class="setting-checkbox">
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
    }

    // イベントリスナー追加
    attachEventListeners() {
        // 設定変更
        const checkboxes = this.container.querySelectorAll('.setting-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.handleSettingChange(e.target);
            });
        });

        // 通知時間変更
        const timeSelect = this.container.querySelector('#notification-time');
        if (timeSelect) {
            timeSelect.addEventListener('change', (e) => {
                this.settings.notificationTime = e.target.value;
                this.handleSettingsChange();
            });
        }

        // 保存ボタン
        const saveBtn = this.container.querySelector('#save-reminder-settings');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                this.saveSettings();
            });
        }

        // テスト通知ボタン
        const testBtn = this.container.querySelector('#test-notification');
        if (testBtn) {
            testBtn.addEventListener('click', () => {
                this.testNotification();
            });
        }
    }

    // 設定変更処理
    handleSettingChange(checkbox) {
        const settingId = checkbox.id;
        const isChecked = checkbox.checked;

        console.log('[reminder] setting changed', { 
            setting: settingId,
            enabled: isChecked
        });

        switch (settingId) {
            case 'day-before':
                this.settings.dayBefore = isChecked;
                break;
            case 'two-hours-before':
                this.settings.twoHoursBefore = isChecked;
                break;
            case 'three-days-before-end':
                this.settings.threeDaysBeforeEnd = isChecked;
                break;
            case 'enable-notifications':
                this.settings.enabled = isChecked;
                this.updateStatusDisplay();
                break;
        }

        this.handleSettingsChange();
    }

    // 設定変更通知
    handleSettingsChange() {
        console.log('[reminder] settings changed', { 
            dayBefore: this.settings.dayBefore,
            twoHoursBefore: this.settings.twoHoursBefore,
            threeDaysBeforeEnd: this.settings.threeDaysBeforeEnd,
            notificationTime: this.settings.notificationTime,
            enabled: this.settings.enabled
        });

        if (this.onSettingsChange) {
            this.onSettingsChange(this.settings);
        }
    }

    // 設定保存
    saveSettings() {
        console.log('[reminder] settings saved', { 
            settings: this.settings
        });

        try {
            if (this.onSaveSettings) {
                this.onSaveSettings(this.settings);
            }

            // 成功メッセージ表示
            this.showSuccessMessage('設定が保存されました');
        } catch (error) {
            console.error('[error] settings save failed', error);
            this.showErrorMessage('設定の保存に失敗しました');
        }
    }

    // テスト通知
    async testNotification() {
        console.log('[notification] test notification requested');

        try {
            // 通知権限確認
            if (typeof requestNotificationPermission === 'function') {
                const hasPermission = await requestNotificationPermission();
                if (!hasPermission) {
                    this.showErrorMessage('通知権限が許可されていません');
                    return;
                }
            }

            // テスト通知送信
            const testNotification = {
                id: 'test-notification',
                type: 'test',
                eventId: 'test',
                message: 'テスト通知です。設定が正しく動作しています。',
                status: 'scheduled'
            };

            if (typeof sendNotification === 'function') {
                sendNotification(testNotification);
                this.showSuccessMessage('テスト通知を送信しました');
            } else {
                this.showSuccessMessage('テスト通知機能は利用できません');
            }
        } catch (error) {
            console.error('[error] test notification failed', error);
            this.showErrorMessage('テスト通知の送信に失敗しました');
        }
    }

    // ステータス表示更新
    updateStatusDisplay() {
        const statusIndicator = this.container.querySelector('.status-indicator');
        const statusText = this.container.querySelector('.status-text');
        
        if (statusIndicator && statusText) {
            statusIndicator.className = `status-indicator ${this.settings.enabled ? 'enabled' : 'disabled'}`;
            statusText.textContent = this.settings.enabled ? '有効' : '無効';
        }
    }

    // 成功メッセージ表示
    showSuccessMessage(message) {
        this.showMessage(message, 'success');
    }

    // エラーメッセージ表示
    showErrorMessage(message) {
        this.showMessage(message, 'error');
    }

    // メッセージ表示
    showMessage(message, type) {
        const messageElement = document.createElement('div');
        messageElement.className = `reminder-message reminder-message-${type}`;
        messageElement.textContent = message;

        this.container.appendChild(messageElement);

        // 3秒後に自動削除
        setTimeout(() => {
            if (messageElement.parentElement) {
                messageElement.remove();
            }
        }, 3000);
    }

    // 設定取得
    getSettings() {
        return { ...this.settings };
    }

    // 設定設定
    setSettings(settings) {
        this.settings = { ...this.settings, ...settings };
        this.render();
    }

    // コールバック設定
    setOnSettingsChange(callback) {
        this.onSettingsChange = callback;
    }

    setOnSaveSettings(callback) {
        this.onSaveSettings = callback;
    }
}

// グローバルインスタンス
let reminderSettings;

// 初期化関数
window.initReminderSettings = (containerId) => {
    reminderSettings = new ReminderSettings(containerId);
    return reminderSettings;
};

// グローバル関数
window.renderReminderSettings = (settings) => reminderSettings.render(settings);
window.getReminderSettings = () => reminderSettings.getSettings();
window.setReminderSettings = (settings) => reminderSettings.setSettings(settings);

