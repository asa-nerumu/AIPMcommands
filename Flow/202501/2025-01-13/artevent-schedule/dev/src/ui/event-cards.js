// Artevent Schedule App - イベントカード表示コンポーネント
class EventCards {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.events = [];
        this.onCardClick = null;
        this.onAddToSchedule = null;
    }

    // イベントカード表示
    render(events = []) {
        console.log('[events] list updated', { count: events.length, filtered: events.length });
        
        this.events = events;
        
        if (!this.container) {
            console.error('[error] container not found', { containerId: this.containerId });
            return;
        }

        if (events.length === 0) {
            this.container.innerHTML = `
                <div class="no-events">
                    <p>展覧会情報が見つかりませんでした</p>
                    <button class="btn btn-primary" onclick="app.searchEvents()">
                        検索を実行
                    </button>
                </div>
            `;
            return;
        }

        this.container.innerHTML = events.map(event => this.createEventCard(event)).join('');
        
        // イベントリスナーを追加
        this.attachEventListeners();
    }

    // イベントカード作成
    createEventCard(event) {
        return `
            <div class="event-card" data-event-id="${event.id}" role="listitem">
                <div class="event-card-header">
                    <span class="event-icon">${event.icon || '🎨'}</span>
                    <h3 class="event-title">${event.title}</h3>
                    <span class="event-source">${event.source || 'web'}</span>
                </div>
                <div class="event-details">
                    <div class="event-period">📅 ${event.period}</div>
                    <div class="event-venue">🏛️ ${event.venue}</div>
                    <div class="event-category">🎨️ ${event.category}</div>
                    ${event.price ? `<div class="event-price">💰 ${event.price}</div>` : ''}
                </div>
                <div class="event-description">
                    <p>${event.description || ''}</p>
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
        `;
    }

    // イベントリスナー追加
    attachEventListeners() {
        // カードクリック
        this.container.addEventListener('click', (e) => {
            const eventCard = e.target.closest('.event-card');
            if (eventCard) {
                const eventId = eventCard.dataset.eventId;
                const event = this.events.find(e => e.id === eventId);
                
                if (event) {
                    console.log('[events] card clicked', { eventId, eventTitle: event.title });
                    
                    if (this.onCardClick) {
                        this.onCardClick(event);
                    }
                }
            }
        });

        // 詳細ボタンクリック
        this.container.addEventListener('click', (e) => {
            if (e.target.textContent === '詳細を見る') {
                const eventCard = e.target.closest('.event-card');
                const eventId = eventCard.dataset.eventId;
                
                console.log('[events] detail button clicked', { eventId });
                
                if (this.onCardClick) {
                    const event = this.events.find(e => e.id === eventId);
                    this.onCardClick(event);
                }
            }
        });

        // スケジュール追加ボタンクリック
        this.container.addEventListener('click', (e) => {
            if (e.target.textContent === 'スケジュールに追加') {
                const eventCard = e.target.closest('.event-card');
                const eventId = eventCard.dataset.eventId;
                
                console.log('[events] add to schedule clicked', { eventId });
                
                if (this.onAddToSchedule) {
                    const event = this.events.find(e => e.id === eventId);
                    this.onAddToSchedule(event);
                }
            }
        });
    }

    // カード更新
    updateCard(eventId, updates) {
        const eventCard = this.container.querySelector(`[data-event-id="${eventId}"]`);
        if (eventCard) {
            const event = this.events.find(e => e.id === eventId);
            if (event) {
                Object.assign(event, updates);
                eventCard.outerHTML = this.createEventCard(event);
                this.attachEventListeners();
                
                console.log('[events] card updated', { eventId, updates });
            }
        }
    }

    // カード削除
    removeCard(eventId) {
        const eventCard = this.container.querySelector(`[data-event-id="${eventId}"]`);
        if (eventCard) {
            eventCard.remove();
            this.events = this.events.filter(e => e.id !== eventId);
            
            console.log('[events] card removed', { eventId });
        }
    }

    // ローディング表示
    showLoading() {
        this.container.innerHTML = `
            <div class="loading">
                <p>展覧会情報を検索中...</p>
                <div class="loading-spinner"></div>
            </div>
        `;
    }

    // エラー表示
    showError(message) {
        this.container.innerHTML = `
            <div class="error">
                <p>エラーが発生しました: ${message}</p>
                <button class="btn btn-primary" onclick="app.searchEvents()">
                    再試行
                </button>
            </div>
        `;
    }

    // コールバック設定
    setOnCardClick(callback) {
        this.onCardClick = callback;
    }

    setOnAddToSchedule(callback) {
        this.onAddToSchedule = callback;
    }
}

// グローバルインスタンス
let eventCards;

// 初期化関数
window.initEventCards = (containerId) => {
    eventCards = new EventCards(containerId);
    return eventCards;
};

// グローバル関数
window.renderEventCards = (events) => eventCards.render(events);
window.updateEventCard = (eventId, updates) => eventCards.updateCard(eventId, updates);
window.removeEventCard = (eventId) => eventCards.removeCard(eventId);
window.showEventLoading = () => eventCards.showLoading();
window.showEventError = (message) => eventCards.showError(message);

