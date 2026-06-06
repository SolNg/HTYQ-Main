// Module Quản Lý Trạng Thái - Thêm lưu trữ độc lập theo ID trò chuyện
window.HTYQ_STATE = (function() {
    const DEFAULT_DLCS = {
        world_engine: true,
        group_dynamics: true,
        active_contact: true,
        revenge: true,
        blackmarket: true,
        economy: true,
        accident: true,
        reputation: true,
        power_peak: true,
        group_relation: true,
        secret_asset: true
    };

    const DEFAULT_API_SETTINGS = {
        apiMode: 'tavern',
        customUrl: '',
        customKey: '',
        customModel: '',
        autoInject: true,
        autoPollMode: 'auto',
        autoPollInterval: 1,
        enabledDlcs: { ...DEFAULT_DLCS },
        injectWorldInfo: true,
        worldInfoMaxChars: 2000,
        customWorldInfo: '',
        evolutionStrategy: 'single',
        customSteps: 3
    };

    function getDefaultWorldState() {
        return {
            round: 0,
            worldDigest: 'Thế giới đang thức tỉnh, mọi thứ vẫn chưa rõ.',
            astrology: 'Bình ổn',
            chronicles: [],
            events: [],
            factions: [],
            factionRelations: [],
            rumors: [],
            reputation: { jianghu: 'Vô danh', official: 'Vô danh', folk: 'Vô danh', underworld: 'Vô danh' },
            economy: { 
                currencyName: null,
                currencyAmount: null,
                marketTrend: 'Bình ổn',
                keyResources: [],
                fundsStatus: 'Chưa xác định',
                economyVisibility: { behavior: '', visible: false, witnesses: [], rumorGenerated: false }
            },
            blackMarket: [],
            secretBox: { actions: [], assets: [] },
            accidentCooldown: 0,
            noContactCounter: 0,
            breaker: 0,
            manualWorlds: [],
            worldTime: '',
            overallAtmosphere: '',
            drivingEvent: '',
            citizenMood: '',
            securityStatus: '',
            directLayer: '',
            nearLayer: '',
            farLayer: '',
            upcomingSchedules: [],
            recentActions: [],
            memorySummary: '',
            causalChain: [],
            randomEvents: [],
            powerPeaks: [],
            internalMessages: [],
            characterStates: [],
            diplomaticEvents: [],
            pendingEvents: [],
            pendingForeshadowing: [],
            keyValuesMemo: '',
            roundFocus: '',
            crossRegionMemo: '',
            bloodFeudMemo: '',
            reputationChange: '',
            lastUpdated: {}
        };
    }

    let globalApiSettings = { ...DEFAULT_API_SETTINGS };
    let worldState = getDefaultWorldState();

    function getContext() {
        if (typeof SillyTavern !== 'undefined' && SillyTavern.getContext) return SillyTavern.getContext();
        if (typeof getContext === 'function') return getContext();
        return null;
    }

    // Cải tiến lấy ID trò chuyện (từ nhiều nguồn)
    function getCurrentChatId() {
        const ctx = getContext();
        if (ctx?.chatId && ctx.chatId !== 'default') return ctx.chatId;
        if (typeof chat_id !== 'undefined' && chat_id) return chat_id;
        const urlParams = new URLSearchParams(window.location.search);
        const chatParam = urlParams.get('chat');
        if (chatParam) return chatParam;
        return 'default';
    }

    function saveWorldState() {
        const chatId = getCurrentChatId();
        if (chatId && chatId !== 'default') {
            localStorage.setItem(`htyq_world_${chatId}`, JSON.stringify(worldState));
        } else {
            localStorage.setItem('htyq_world_global', JSON.stringify(worldState));
        }
    }

    // Sửa lỗi lõi: Không còn chuyển về global, cuộc trò chuyện mới trả về trạng thái mặc định
    function loadWorldState(chatId) {
        const targetChatId = chatId || getCurrentChatId();
        let stored = null;
        if (targetChatId && targetChatId !== 'default') {
            stored = localStorage.getItem(`htyq_world_${targetChatId}`);
        }
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                worldState = { ...getDefaultWorldState(), ...parsed };
                const defaults = getDefaultWorldState();
                for (let key in defaults) if (worldState[key] === undefined) worldState[key] = defaults[key];
                if (!worldState.manualWorlds) worldState.manualWorlds = [];
                worldState.manualWorlds = worldState.manualWorlds.map(w => ({ source: 'manual', ...w }));
                if (!worldState.lastUpdated) worldState.lastUpdated = {};
            } catch(e) {
                console.error('[HTYQ] Phân tích lưu trữ thất bại, sử dụng trạng thái mặc định', e);
                worldState = getDefaultWorldState();
            }
        } else {
            worldState = getDefaultWorldState();
            console.log('[HTYQ] Trò chuyện mới, khởi tạo trạng thái thế giới mặc định');
        }
        return worldState;
    }

    function resetCurrentWorld() {
        worldState = getDefaultWorldState();
        saveWorldState();
        return worldState;
    }

    function saveGlobalSettings() {
        const ctx = getContext();
        if (ctx && ctx.extensionSettings) {
            ctx.extensionSettings.htyq = { apiSettings: globalApiSettings };
            if (typeof ctx.saveSettingsDebounced === 'function') ctx.saveSettingsDebounced();
            else if (typeof ctx.saveSettings === 'function') ctx.saveSettings();
            else localStorage.setItem('htyq_global_settings', JSON.stringify(globalApiSettings));
        } else {
            localStorage.setItem('htyq_global_settings', JSON.stringify(globalApiSettings));
        }
    }

    function loadGlobalSettings() {
        const ctx = getContext();
        let loaded = false;
        if (ctx && ctx.extensionSettings && ctx.extensionSettings.htyq) {
            const saved = ctx.extensionSettings.htyq.apiSettings;
            if (saved) {
                globalApiSettings = { ...DEFAULT_API_SETTINGS, ...saved };
                loaded = true;
            }
        }
        if (!loaded) {
            const stored = localStorage.getItem('htyq_global_settings');
            if (stored) {
                try {
                    const parsed = JSON.parse(stored);
                    globalApiSettings = { ...DEFAULT_API_SETTINGS, ...parsed };
                    loaded = true;
                } catch(e) {}
            }
        }
        if (!loaded) globalApiSettings = { ...DEFAULT_API_SETTINGS };
        if (!globalApiSettings.enabledDlcs) globalApiSettings.enabledDlcs = { ...DEFAULT_DLCS };
        else globalApiSettings.enabledDlcs = { ...DEFAULT_DLCS, ...globalApiSettings.enabledDlcs };
        if (globalApiSettings.evolutionStrategy === undefined) globalApiSettings.evolutionStrategy = 'single';
        if (globalApiSettings.customSteps === undefined) globalApiSettings.customSteps = 3;
    }

    function addChronicle(type, title, content) {
        worldState.chronicles.unshift({
            round: worldState.round,
            timestamp: Date.now(),
            type: type,
            title: title,
            content: content
        });
        if (worldState.chronicles.length > 100) worldState.chronicles.pop();
        saveWorldState();
    }

    function clearWorldsBySource(sources) {
        const before = worldState.manualWorlds.length;
        worldState.manualWorlds = worldState.manualWorlds.filter(w => !sources.includes(w.source));
        if (before !== worldState.manualWorlds.length) saveWorldState();
        return before - worldState.manualWorlds.length;
    }

    function addWorldbookWithSource(name, content, source = 'manual', enabled = true) {
        const existing = worldState.manualWorlds.find(w => w.name === name);
        if (existing) {
            existing.content = content;
            existing.enabled = enabled;
            existing.source = source;
        } else {
            worldState.manualWorlds.push({ name, enabled, content, source });
        }
        saveWorldState();
    }

    return {
        DEFAULT_DLCS,
        getDefaultWorldState,
        get globalApiSettings() { return globalApiSettings; },
        get worldState() { return worldState; },
        getCurrentChatId,
        saveWorldState,
        loadWorldState,
        resetCurrentWorld,
        saveGlobalSettings,
        loadGlobalSettings,
        addChronicle,
        clearWorldsBySource,
        addWorldbookWithSource
    };
})();
