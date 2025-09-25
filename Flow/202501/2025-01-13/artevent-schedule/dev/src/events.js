// Artevent Schedule App - イベント管理・検索機能
class EventManager {
    constructor() {
        this.events = [];
        this.filteredEvents = [];
        this.searchSources = {
            web: ['tokyoartbeat.com', 'artscape.jp', 'bijutsutecho.com'],
            sns: ['twitter', 'instagram', 'facebook']
        };
        this.filters = {
            category: 'all',
            dateRange: 'all',
            venue: 'all'
        };
        this.isSearching = false;
    }

    // WEB検索機能
    async searchWebEvents(query = '展覧会 東京 2025') {
        console.log('[search] web search started', { query, sources: this.searchSources.web });
        
        try {
            this.isSearching = true;
            
            // モックAPI - 実際の実装では外部APIを呼び出し
            const mockWebResults = [
                {
                    id: 'web-001',
                    title: 'ルーブル美術館展',
                    period: '2025/1/15-1/20',
                    venue: '東京都美術館',
                    icon: '🎨',
                    description: 'ルーブル美術館の名作を集めた特別展',
                    hours: '9:30-17:30',
                    price: '一般 1,800円',
                    category: '西洋美術',
                    status: 'active',
                    source: 'tokyoartbeat.com',
                    searchDate: new Date().toISOString()
                },
                {
                    id: 'web-002',
                    title: '印象派の巨匠たち',
                    period: '2025/1/18-1/25',
                    venue: '国立西洋美術館',
                    icon: '🖼️',
                    description: 'モネ、ルノワール、ドガなどの印象派作品展',
                    hours: '9:30-17:30',
                    price: '一般 1,600円',
                    category: '印象派',
                    status: 'active',
                    source: 'artscape.jp',
                    searchDate: new Date().toISOString()
                },
                {
                    id: 'web-003',
                    title: '現代アート展',
                    period: '2025/1/20-1/27',
                    venue: '森美術館',
                    icon: '🎭',
                    description: '現代アーティストによる最新作品展',
                    hours: '10:00-22:00',
                    price: '一般 2,000円',
                    category: '現代アート',
                    status: 'active',
                    source: 'bijutsutecho.com',
                    searchDate: new Date().toISOString()
                }
            ];

            // 検索結果をイベントリストに追加
            this.events = [...this.events, ...mockWebResults];
            this.filteredEvents = [...this.events];
            
            console.log('[search] web results found', { 
                count: mockWebResults.length, 
                sources: mockWebResults.map(r => r.source) 
            });
            
            return mockWebResults;
            
        } catch (error) {
            console.error('[error] web search failed', { source: 'web', error: error.message });
            return [];
        } finally {
            this.isSearching = false;
        }
    }

    // SNS検索機能
    async searchSNSEvents(hashtags = ['#展覧会', '#アート', '#美術館']) {
        console.log('[search] sns search started', { platforms: this.searchSources.sns, hashtags });
        
        try {
            this.isSearching = true;
            
            // モックAPI - 実際の実装ではSNS APIを呼び出し
            const mockSNSResults = [
                {
                    id: 'sns-001',
                    title: '特別展「浮世絵の世界」',
                    period: '2025/1/22-1/28',
                    venue: '江戸東京博物館',
                    icon: '🎌',
                    description: '浮世絵の名作を集めた特別展',
                    hours: '9:30-17:30',
                    price: '一般 1,400円',
                    category: '日本美術',
                    status: 'active',
                    source: 'twitter',
                    hashtags: ['#浮世絵', '#江戸東京博物館'],
                    searchDate: new Date().toISOString()
                },
                {
                    id: 'sns-002',
                    title: '写真展「東京の風景」',
                    period: '2025/1/25-1/30',
                    venue: '東京都写真美術館',
                    icon: '📸',
                    description: '東京の美しい風景を捉えた写真展',
                    hours: '10:00-18:00',
                    price: '一般 1,200円',
                    category: '写真',
                    status: 'active',
                    source: 'instagram',
                    hashtags: ['#写真展', '#東京'],
                    searchDate: new Date().toISOString()
                }
            ];

            // 検索結果をイベントリストに追加
            this.events = [...this.events, ...mockSNSResults];
            this.filteredEvents = [...this.events];
            
            console.log('[search] sns results found', { 
                count: mockSNSResults.length, 
                platforms: mockSNSResults.map(r => r.platform) 
            });
            
            return mockSNSResults;
            
        } catch (error) {
            console.error('[error] sns search failed', { source: 'sns', error: error.message });
            return [];
        } finally {
            this.isSearching = false;
        }
    }

    // フィルタリング機能
    applyFilters(filters = {}) {
        console.log('[filter] applied', filters);
        
        this.filters = { ...this.filters, ...filters };
        
        let filtered = [...this.events];
        
        // カテゴリフィルタ
        if (this.filters.category !== 'all') {
            filtered = filtered.filter(event => event.category === this.filters.category);
        }
        
        // 日付範囲フィルタ
        if (this.filters.dateRange !== 'all') {
            const now = new Date();
            const oneWeekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
            
            filtered = filtered.filter(event => {
                const eventStart = new Date(event.period.split('-')[0]);
                return eventStart >= now && eventStart <= oneWeekFromNow;
            });
        }
        
        // 会場フィルタ
        if (this.filters.venue !== 'all') {
            filtered = filtered.filter(event => 
                event.venue.toLowerCase().includes(this.filters.venue.toLowerCase())
            );
        }
        
        this.filteredEvents = filtered;
        
        console.log('[filter] results', { 
            before: this.events.length, 
            after: this.filteredEvents.length 
        });
        
        return this.filteredEvents;
    }

    // イベント一覧取得
    getEvents() {
        return this.filteredEvents;
    }

    // 全イベント取得
    getAllEvents() {
        return this.events;
    }

    // イベント詳細取得
    getEventDetail(eventId) {
        return this.events.find(event => event.id === eventId);
    }

    // イベント追加
    addEvent(event) {
        const newEvent = {
            ...event,
            id: `event-${Date.now()}`,
            searchDate: new Date().toISOString()
        };
        
        this.events.push(newEvent);
        this.filteredEvents = [...this.events];
        
        console.log('[events] event added', { eventId: newEvent.id, title: newEvent.title });
        
        return newEvent;
    }

    // イベント更新
    updateEvent(eventId, updates) {
        const index = this.events.findIndex(event => event.id === eventId);
        if (index !== -1) {
            this.events[index] = { ...this.events[index], ...updates };
            this.filteredEvents = [...this.events];
            
            console.log('[events] event updated', { eventId, updates });
            
            return this.events[index];
        }
        return null;
    }

    // イベント削除
    removeEvent(eventId) {
        const index = this.events.findIndex(event => event.id === eventId);
        if (index !== -1) {
            const removedEvent = this.events.splice(index, 1)[0];
            this.filteredEvents = [...this.events];
            
            console.log('[events] event removed', { eventId, title: removedEvent.title });
            
            return removedEvent;
        }
        return null;
    }

    // 検索状態取得
    getSearchStatus() {
        return {
            isSearching: this.isSearching,
            totalEvents: this.events.length,
            filteredEvents: this.filteredEvents.length,
            filters: this.filters
        };
    }

    // データ保存
    saveToStorage() {
        try {
            localStorage.setItem('artevent_events', JSON.stringify(this.events));
            localStorage.setItem('artevent_filters', JSON.stringify(this.filters));
            console.log('[data] events saved to storage', { count: this.events.length });
        } catch (error) {
            console.error('[error] save to storage failed', error);
        }
    }

    // データ読み込み
    loadFromStorage() {
        try {
            const savedEvents = localStorage.getItem('artevent_events');
            const savedFilters = localStorage.getItem('artevent_filters');
            
            if (savedEvents) {
                this.events = JSON.parse(savedEvents);
                this.filteredEvents = [...this.events];
            }
            
            if (savedFilters) {
                this.filters = JSON.parse(savedFilters);
            }
            
            console.log('[data] events loaded from storage', { count: this.events.length });
        } catch (error) {
            console.error('[error] load from storage failed', error);
        }
    }
}

// グローバルインスタンス
const eventManager = new EventManager();

// グローバル関数（app.jsから呼び出し可能）
window.searchWebEvents = (query) => eventManager.searchWebEvents(query);
window.searchSNSEvents = (hashtags) => eventManager.searchSNSEvents(hashtags);
window.applyEventFilters = (filters) => eventManager.applyFilters(filters);
window.getEvents = () => eventManager.getEvents();
window.getAllEvents = () => eventManager.getAllEvents();
window.getEventDetail = (eventId) => eventManager.getEventDetail(eventId);
window.addEvent = (event) => eventManager.addEvent(event);
window.updateEvent = (eventId, updates) => eventManager.updateEvent(eventId, updates);
window.removeEvent = (eventId) => eventManager.removeEvent(eventId);
window.getSearchStatus = () => eventManager.getSearchStatus();
window.saveEventData = () => eventManager.saveToStorage();
window.loadEventData = () => eventManager.loadFromStorage();

