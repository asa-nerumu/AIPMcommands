// Artevent Schedule App - フィルタリングUI
class EventFilters {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.filters = {
            category: 'all',
            dateRange: 'all',
            venue: 'all'
        };
        this.onFilterChange = null;
    }

    // フィルタリングUI表示
    render() {
        if (!this.container) {
            console.error('[error] filter container not found', { containerId: this.containerId });
            return;
        }

        this.container.innerHTML = `
            <div class="filters-container">
                <h3 class="filters-title">フィルター</h3>
                <div class="filters-grid">
                    <div class="filter-group">
                        <label for="category-filter">ジャンル</label>
                        <select id="category-filter" class="filter-select">
                            <option value="all">すべて</option>
                            <option value="西洋美術">西洋美術</option>
                            <option value="印象派">印象派</option>
                            <option value="現代アート">現代アート</option>
                            <option value="日本美術">日本美術</option>
                            <option value="写真">写真</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label for="date-filter">期間</label>
                        <select id="date-filter" class="filter-select">
                            <option value="all">すべて</option>
                            <option value="this-week">今週</option>
                            <option value="next-week">来週</option>
                            <option value="this-month">今月</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label for="venue-filter">会場</label>
                        <input type="text" id="venue-filter" class="filter-input" placeholder="会場名で検索">
                    </div>
                </div>
                <div class="filter-actions">
                    <button id="apply-filters" class="btn btn-primary">フィルター適用</button>
                    <button id="clear-filters" class="btn btn-secondary">クリア</button>
                </div>
            </div>
        `;

        this.attachEventListeners();
    }

    // イベントリスナー追加
    attachEventListeners() {
        const applyBtn = document.getElementById('apply-filters');
        const clearBtn = document.getElementById('clear-filters');
        const categoryFilter = document.getElementById('category-filter');
        const dateFilter = document.getElementById('date-filter');
        const venueFilter = document.getElementById('venue-filter');

        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                this.applyFilters();
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearFilters();
            });
        }

        // リアルタイムフィルタリング（入力時）
        if (venueFilter) {
            venueFilter.addEventListener('input', (e) => {
                this.filters.venue = e.target.value;
                this.debounce(() => this.applyFilters(), 300)();
            });
        }

        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.filters.category = e.target.value;
                this.applyFilters();
            });
        }

        if (dateFilter) {
            dateFilter.addEventListener('change', (e) => {
                this.filters.dateRange = e.target.value;
                this.applyFilters();
            });
        }
    }

    // フィルター適用
    applyFilters() {
        const categoryFilter = document.getElementById('category-filter');
        const dateFilter = document.getElementById('date-filter');
        const venueFilter = document.getElementById('venue-filter');

        this.filters = {
            category: categoryFilter ? categoryFilter.value : 'all',
            dateRange: dateFilter ? dateFilter.value : 'all',
            venue: venueFilter ? venueFilter.value : 'all'
        };

        console.log('[filter] applied', this.filters);

        if (this.onFilterChange) {
            this.onFilterChange(this.filters);
        }
    }

    // フィルタークリア
    clearFilters() {
        const categoryFilter = document.getElementById('category-filter');
        const dateFilter = document.getElementById('date-filter');
        const venueFilter = document.getElementById('venue-filter');

        if (categoryFilter) categoryFilter.value = 'all';
        if (dateFilter) dateFilter.value = 'all';
        if (venueFilter) venueFilter.value = '';

        this.filters = {
            category: 'all',
            dateRange: 'all',
            venue: 'all'
        };

        console.log('[filter] cleared');

        if (this.onFilterChange) {
            this.onFilterChange(this.filters);
        }
    }

    // 現在のフィルター取得
    getFilters() {
        return { ...this.filters };
    }

    // フィルター設定
    setFilters(filters) {
        this.filters = { ...this.filters, ...filters };
        
        const categoryFilter = document.getElementById('category-filter');
        const dateFilter = document.getElementById('date-filter');
        const venueFilter = document.getElementById('venue-filter');

        if (categoryFilter) categoryFilter.value = this.filters.category;
        if (dateFilter) dateFilter.value = this.filters.dateRange;
        if (venueFilter) venueFilter.value = this.filters.venue;
    }

    // コールバック設定
    setOnFilterChange(callback) {
        this.onFilterChange = callback;
    }

    // デバウンス関数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // フィルター状態表示
    showFilterStatus() {
        const activeFilters = Object.entries(this.filters)
            .filter(([key, value]) => value !== 'all' && value !== '')
            .map(([key, value]) => `${key}: ${value}`)
            .join(', ');

        console.log('[filter] active filters', { activeFilters });
        
        return activeFilters;
    }
}

// グローバルインスタンス
let eventFilters;

// 初期化関数
window.initEventFilters = (containerId) => {
    eventFilters = new EventFilters(containerId);
    return eventFilters;
};

// グローバル関数
window.renderEventFilters = () => eventFilters.render();
window.getEventFilters = () => eventFilters.getFilters();
window.setEventFilters = (filters) => eventFilters.setFilters(filters);
window.clearEventFilters = () => eventFilters.clearFilters();

