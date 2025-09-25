// Artevent Schedule App - ルート最適化アルゴリズム
class RouteOptimizer {
    constructor() {
        this.venues = new Map();
        this.transportationModes = {
            walking: { speed: 4, baseTime: 0 }, // km/h, 基本時間(分)
            cycling: { speed: 15, baseTime: 5 },
            driving: { speed: 30, baseTime: 10 },
            public: { speed: 20, baseTime: 15 }
        };
    }

    // 会場情報を登録
    registerVenue(venueId, venueData) {
        this.venues.set(venueId, {
            id: venueId,
            name: venueData.name,
            address: venueData.address,
            coordinates: venueData.coordinates || this.estimateCoordinates(venueData.name),
            ...venueData
        });
    }

    // 会場名から座標を推定（簡易実装）
    estimateCoordinates(venueName) {
        // 東京の主要美術館の座標（簡易データ）
        const venueCoordinates = {
            '東京都美術館': { lat: 35.7156, lng: 139.7756 },
            '国立西洋美術館': { lat: 35.7156, lng: 139.7756 },
            '森美術館': { lat: 35.6601, lng: 139.7303 },
            '江戸東京博物館': { lat: 35.6961, lng: 139.7964 },
            '東京都写真美術館': { lat: 35.6601, lng: 139.7303 }
        };

        return venueCoordinates[venueName] || { lat: 35.6762, lng: 139.6503 }; // デフォルト: 東京駅
    }

    // ルート最適化開始
    optimizeRoute(events, startLocation = null, transportationMode = 'walking') {
        console.log('[route] optimization started', { 
            events: events.length,
            startLocation: startLocation,
            transportationMode: transportationMode
        });

        try {
            // 会場情報を登録
            events.forEach(event => {
                this.registerVenue(event.id, {
                    name: event.venue,
                    address: event.address || event.venue
                });
            });

            // 最適ルートを計算
            const optimizedRoute = this.calculateOptimalRoute(events, startLocation, transportationMode);
            
            console.log('[route] optimization completed', { 
                route: optimizedRoute,
                totalTravelTime: optimizedRoute.totalTravelTime,
                totalDistance: optimizedRoute.totalDistance
            });

            return optimizedRoute;

        } catch (error) {
            console.error('[error] route optimization failed', { 
                error: error.message,
                stack: error.stack 
            });
            return null;
        }
    }

    // 最適ルート計算
    calculateOptimalRoute(events, startLocation, transportationMode) {
        if (events.length === 0) {
            return { events: [], totalTravelTime: 0, totalDistance: 0 };
        }

        if (events.length === 1) {
            return {
                events: events,
                totalTravelTime: 0,
                totalDistance: 0,
                route: [events[0]]
            };
        }

        // 全順列を生成して最適解を探索
        const permutations = this.generatePermutations(events);
        let bestRoute = null;
        let minTravelTime = Infinity;

        permutations.forEach(permutation => {
            const route = this.calculateRouteForSequence(permutation, startLocation, transportationMode);
            if (route.totalTravelTime < minTravelTime) {
                minTravelTime = route.totalTravelTime;
                bestRoute = route;
            }
        });

        return bestRoute || {
            events: events,
            totalTravelTime: 0,
            totalDistance: 0,
            route: events
        };
    }

    // 順列生成（簡易実装）
    generatePermutations(events) {
        if (events.length <= 2) {
            return [events, [...events].reverse()];
        }

        // 効率化のため、最大5つのイベントまで
        const limitedEvents = events.slice(0, 5);
        const permutations = [];

        // 簡易実装：最初のイベントを固定して残りを並び替え
        const firstEvent = limitedEvents[0];
        const remainingEvents = limitedEvents.slice(1);

        // 残りのイベントの順列を生成
        const remainingPermutations = this.permute(remainingEvents);
        
        remainingPermutations.forEach(perm => {
            permutations.push([firstEvent, ...perm]);
        });

        return permutations;
    }

    // 再帰的順列生成
    permute(arr) {
        if (arr.length <= 1) return [arr];
        
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            const current = arr[i];
            const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];
            const perms = this.permute(remaining);
            
            perms.forEach(perm => {
                result.push([current, ...perm]);
            });
        }
        
        return result;
    }

    // 特定の順序でのルート計算
    calculateRouteForSequence(events, startLocation, transportationMode) {
        let totalTravelTime = 0;
        let totalDistance = 0;
        const route = [];

        for (let i = 0; i < events.length; i++) {
            const currentEvent = events[i];
            route.push(currentEvent);

            if (i === 0 && startLocation) {
                // スタート地点からの移動時間
                const travelTime = this.calculateTravelTime(startLocation, currentEvent.venue, transportationMode);
                totalTravelTime += travelTime;
                totalDistance += this.calculateDistance(startLocation, currentEvent.venue);
            } else if (i > 0) {
                // 前のイベントからの移動時間
                const prevEvent = events[i - 1];
                const travelTime = this.calculateTravelTime(prevEvent.venue, currentEvent.venue, transportationMode);
                totalTravelTime += travelTime;
                totalDistance += this.calculateDistance(prevEvent.venue, currentEvent.venue);
            }
        }

        return {
            events: events,
            route: route,
            totalTravelTime: totalTravelTime,
            totalDistance: totalDistance,
            transportationMode: transportationMode
        };
    }

    // 移動時間計算
    calculateTravelTime(fromVenue, toVenue, transportationMode) {
        const mode = this.transportationModes[transportationMode] || this.transportationModes.walking;
        
        // 同じ会場なら移動時間0
        if (fromVenue === toVenue) {
            return 0;
        }

        const distance = this.calculateDistance(fromVenue, toVenue);
        const travelTime = (distance / mode.speed) * 60 + mode.baseTime; // 分

        console.log('[time] calculation', { 
            from: fromVenue,
            to: toVenue,
            distance: distance,
            travelTime: travelTime,
            mode: transportationMode
        });

        return Math.round(travelTime);
    }

    // 距離計算（簡易実装）
    calculateDistance(fromVenue, toVenue) {
        const fromCoords = this.getVenueCoordinates(fromVenue);
        const toCoords = this.getVenueCoordinates(toVenue);

        // ハヴァサイン公式を使用した距離計算
        const distance = this.haversineDistance(fromCoords, toCoords);
        
        return Math.round(distance * 100) / 100; // km
    }

    // 会場座標取得
    getVenueCoordinates(venueName) {
        const venue = this.venues.get(venueName);
        if (venue && venue.coordinates) {
            return venue.coordinates;
        }
        
        // 会場が見つからない場合は推定座標を使用
        return this.estimateCoordinates(venueName);
    }

    // ハヴァサイン公式による距離計算
    haversineDistance(coord1, coord2) {
        const R = 6371; // 地球の半径 (km)
        const dLat = this.toRadians(coord2.lat - coord1.lat);
        const dLng = this.toRadians(coord2.lng - coord1.lng);
        
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(this.toRadians(coord1.lat)) * Math.cos(this.toRadians(coord2.lat)) *
                  Math.sin(dLng / 2) * Math.sin(dLng / 2);
        
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        
        return R * c;
    }

    // 度からラジアンに変換
    toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    // ルート検証
    validateRoute(route) {
        const validation = {
            isValid: true,
            warnings: [],
            errors: []
        };

        if (!route || !route.events || route.events.length === 0) {
            validation.isValid = false;
            validation.errors.push('ルートにイベントが含まれていません');
            return validation;
        }

        // 移動時間の妥当性チェック
        if (route.totalTravelTime > 180) { // 3時間以上
            validation.warnings.push('移動時間が長すぎます（3時間以上）');
        }

        // イベント数の妥当性チェック
        if (route.events.length > 5) {
            validation.warnings.push('イベント数が多すぎます（5個以上）');
        }

        console.log('[validation] route check', { 
            isValid: validation.isValid,
            warnings: validation.warnings,
            errors: validation.errors
        });

        return validation;
    }

    // ルート提案生成
    generateRouteProposals(events, maxProposals = 3) {
        const proposals = [];
        const transportationModes = ['walking', 'cycling', 'driving', 'public'];

        transportationModes.forEach(mode => {
            const route = this.optimizeRoute(events, null, mode);
            if (route) {
                proposals.push({
                    ...route,
                    transportationMode: mode,
                    efficiency: this.calculateRouteEfficiency(route)
                });
            }
        });

        // 効率性でソート
        proposals.sort((a, b) => b.efficiency - a.efficiency);

        return proposals.slice(0, maxProposals);
    }

    // ルート効率性計算
    calculateRouteEfficiency(route) {
        const eventCount = route.events.length;
        const travelTime = route.totalTravelTime;
        const totalTime = travelTime + (eventCount * 120); // 各イベント2時間と仮定

        // イベント数と移動時間のバランス
        const eventScore = eventCount * 0.4;
        const timeScore = Math.max(0, 1 - (travelTime / 180)) * 0.6; // 3時間以内で満点

        return eventScore + timeScore;
    }
}

// グローバルインスタンス
const routeOptimizer = new RouteOptimizer();

// グローバル関数（app.jsから呼び出し可能）
window.optimizeRoute = (events, startLocation, transportationMode) => 
    routeOptimizer.optimizeRoute(events, startLocation, transportationMode);
window.validateRoute = (route) => routeOptimizer.validateRoute(route);
window.generateRouteProposals = (events, maxProposals) => 
    routeOptimizer.generateRouteProposals(events, maxProposals);
window.registerVenue = (venueId, venueData) => 
    routeOptimizer.registerVenue(venueId, venueData);

