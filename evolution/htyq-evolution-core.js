// Lõi suy luận: Áp dụng dữ liệu suy luận vào trạng thái thế giới, hiệu ứng môi trường, tự động tạo pendingEvents, kích hoạt chợ đen
window.HTYQ_EVOLUTION_CORE = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;

    function applyEvolution(data) {
        if (!data || typeof data !== 'object') {
            console.error('Dữ liệu suy luận không hợp lệ:', data);
            utils.showFloatingWarning('Dữ liệu trả về suy luận không hợp lệ, vui lòng kiểm tra đầu ra của mô hình', true);
            return false;
        }

        // Ánh xạ trường
        if (data.groups && !data.factions) data.factions = data.groups;
        if (data.characters && !data.character_states) data.character_states = data.characters;

        const s = STATE.worldState;
        let changed = false;

        // Các trường cơ bản
        if (data.world_digest && typeof data.world_digest === 'string') { s.worldDigest = data.world_digest; changed = true; }
        if (data.astrology && typeof data.astrology === 'string') { s.astrology = data.astrology; changed = true; }
        if (data.reputation && typeof data.reputation === 'object') { s.reputation = { ...s.reputation, ...data.reputation }; changed = true; }
        if (data.reputation_change) { s.reputationChange = data.reputation_change; changed = true; }
        if (data.world_time) { s.worldTime = data.world_time; changed = true; }
        if (data.overall_atmosphere) { s.overallAtmosphere = data.overall_atmosphere; changed = true; }
        if (data.driving_event) { s.drivingEvent = data.driving_event; changed = true; }
        if (data.citizen_mood) { s.citizenMood = data.citizen_mood; changed = true; }
        if (data.security_status) { s.securityStatus = data.security_status; changed = true; }
        if (data.direct_layer) { s.directLayer = data.direct_layer; changed = true; }
        if (data.near_layer) { s.nearLayer = data.near_layer; changed = true; }
        if (data.far_layer) { s.farLayer = data.far_layer; changed = true; }
        if (Array.isArray(data.upcoming_schedules)) { s.upcomingSchedules = data.upcoming_schedules; changed = true; }
        if (Array.isArray(data.recent_actions)) { s.recentActions = data.recent_actions; changed = true; }
        if (data.memory_summary) { s.memorySummary = data.memory_summary; changed = true; }
        if (Array.isArray(data.causal_chain)) { s.causalChain = data.causal_chain; changed = true; }
        if (Array.isArray(data.random_events)) { s.randomEvents = data.random_events; changed = true; }
        if (Array.isArray(data.power_peaks)) { s.powerPeaks = data.power_peaks; changed = true; }
        if (Array.isArray(data.internal_messages)) { s.internalMessages = data.internal_messages; changed = true; }
        if (data.secret_box) { s.secretBox = { ...s.secretBox, ...data.secret_box }; changed = true; }
        if (Array.isArray(data.character_states)) { s.characterStates = data.character_states; changed = true; }
        if (Array.isArray(data.diplomatic_events)) { s.diplomaticEvents = data.diplomatic_events; changed = true; }
        if (Array.isArray(data.pending_foreshadowing)) { s.pendingForeshadowing = data.pending_foreshadowing; changed = true; }
        if (data.key_values_memo) { s.keyValuesMemo = data.key_values_memo; changed = true; }
        if (data.round_focus) { s.roundFocus = data.round_focus; changed = true; }
        if (data.cross_region_memo) { s.crossRegionMemo = data.cross_region_memo; changed = true; }
        if (data.blood_feud_memo) { s.bloodFeudMemo = data.blood_feud_memo; changed = true; }

        // Hợp nhất và lọc mảng
        if (Array.isArray(data.rumors) && data.rumors.length) {
            const validRumors = data.rumors.filter(r => {
                if (!r.source || r.source === 'Chưa biết' || r.source === '未知') return false;
                if (r.content && (r.content.includes('không ai biết') || r.content.includes('rò rỉ bí mật') || r.content.includes('无人知晓') || r.content.includes('秘密泄露'))) return false;
                return true;
            });
            s.rumors = [...validRumors, ...s.rumors].slice(0, 30);
            changed = true;
        }
        if (Array.isArray(data.events)) {
            for (const e of data.events) {
                if (!e.name) continue;
                const existing = s.events.find(ev => ev.name === e.name);
                if (existing) Object.assign(existing, e);
                else s.events.unshift(e);
            }
            s.events = s.events.slice(0, 20);
            changed = true;
        }
        if (Array.isArray(data.factions)) {
            for (const f of data.factions) {
                if (!f.name) continue;
                const existing = s.factions.find(fa => fa.name === f.name);
                if (existing) Object.assign(existing, f);
                else s.factions.unshift(f);
            }
            s.factions = s.factions.slice(0, 15);
            changed = true;
        }
        if (Array.isArray(data.faction_relations)) {
            for (const r of data.faction_relations) {
                if (!r.factionA || !r.factionB) continue;
                const existing = s.factionRelations.find(rel => rel.factionA === r.factionA && rel.factionB === r.factionB);
                if (existing) Object.assign(existing, r);
                else s.factionRelations.unshift(r);
            }
            s.factionRelations = s.factionRelations.slice(0, 30);
            changed = true;
        }

        // Mô-đun kinh tế: Ghi đè trực tiếp (Sửa lỗi nhân đôi tiền vàng)
        let prevAmount = s.economy.currencyAmount;
        if (data.economy) {
            if (typeof data.economy.currencyName === 'string') { s.economy.currencyName = data.economy.currencyName; changed = true; }
            if (typeof data.economy.currencyAmount === 'number') { s.economy.currencyAmount = data.economy.currencyAmount; changed = true; }
            if (data.economy.marketTrend) { s.economy.marketTrend = data.economy.marketTrend; changed = true; }
            if (Array.isArray(data.economy.keyResources)) { s.economy.keyResources = data.economy.keyResources; changed = true; }
            if (data.economy.fundsStatus) { s.economy.fundsStatus = data.economy.fundsStatus; changed = true; }
            if (data.economy.economyVisibility) { s.economy.economyVisibility = { ...s.economy.economyVisibility, ...data.economy.economyVisibility }; changed = true; }
        }

        // Kích hoạt chợ đen cướp bóc (nếu có thể nhìn thấy và thu nhập tăng đột biến)
        if (data.economy && data.economy.economyVisibility && data.economy.economyVisibility.visible === true) {
            const current = s.economy.currencyAmount;
            if (prevAmount !== null && current > prevAmount + 500) {
                const existingEvent = s.events.find(e => e.name === "Để lộ tài sản bị nhắm đến" || e.name === "露财被盯上");
                if (!existingEvent) {
                    s.events.unshift({
                        name: "Để lộ tài sản bị nhắm đến",
                        level: 1,
                        stage: "Mới nhú",
                        currentRound: 0,
                        totalRounds: 2,
                        desc: "Nhân vật chính để lộ một lượng lớn tài sản ở nơi công cộng, bị bọn côn đồ địa phương nhắm tới.",
                        trigger: "Hành vi kinh tế có thể nhìn thấy"
                    });
                    changed = true;
                }
            }
        }

        if (Array.isArray(data.blackMarket)) { s.blackMarket = [...s.blackMarket, ...data.blackMarket].slice(0, 15); changed = true; }
        if (Array.isArray(data.accidents)) {
            for (const acc of data.accidents) {
                if (acc.level === 'Nghiêm trọng' || acc.level === 'Trung bình' || acc.level === '重度' || acc.level === '中度') {
                    utils.triggerEnvironmentVFX(acc.level);
                    utils.showFloatingWarning(`⚠️ Sự kiện bất ngờ: ${acc.desc} (${acc.level})`, true);
                }
            }
            changed = true;
        }
        if (data.active_contact) changed = true;

        // Tự động tạo pendingEvents
        const pending = s.events.filter(e => {
            const remaining = (e.totalRounds && e.currentRound) ? (e.totalRounds - e.currentRound) : -1;
            return remaining >= 0 && remaining <= 3;
        }).map(e => `${e.name}（Còn ${e.totalRounds - e.currentRound} vòng）`);
        if (pending.length) {
            s.pendingEvents = pending;
            changed = true;
        }

        // Dọn dẹp dữ liệu lỗi thời, tránh tích tụ
        if (s.rumors && s.rumors.length > 30) s.rumors = s.rumors.slice(0, 30);
        if (s.events && s.events.length > 20) s.events = s.events.slice(0, 20);
        if (s.characterStates && s.characterStates.length > 15) s.characterStates = s.characterStates.slice(0, 15);
        if (s.recentActions && s.recentActions.length > 20) s.recentActions = s.recentActions.slice(0, 20);
        if (s.causalChain && s.causalChain.length > 20) s.causalChain = s.causalChain.slice(0, 20);
        if (s.pendingEvents && s.pendingEvents.length > 10) s.pendingEvents = s.pendingEvents.slice(0, 10);
        if (s.factions && s.factions.length > 15) s.factions = s.factions.slice(0, 15);
        if (s.factionRelations && s.factionRelations.length > 30) s.factionRelations = s.factionRelations.slice(0, 30);
        if (s.blackMarket && s.blackMarket.length > 15) s.blackMarket = s.blackMarket.slice(0, 15);
        if (s.upcomingSchedules && s.upcomingSchedules.length > 20) s.upcomingSchedules = s.upcomingSchedules.slice(0, 20);

        // Ghi lại vòng cập nhật
        const round = s.round;
        if (!s.lastUpdated) s.lastUpdated = {};
        for (let key in data) {
            if (data[key] !== undefined && key !== 'active_contact') {
                s.lastUpdated[key] = round;
            }
        }

        if (!changed) {
            console.warn('Suy luận không tạo ra bất kỳ cập nhật dữ liệu hợp lệ nào', data);
            utils.showFloatingWarning('Dữ liệu trả về suy luận không có thay đổi hợp lệ, vui lòng kiểm tra đầu ra của mô hình', true);
            return false;
        }
        STATE.addChronicle('world_summary', `Vòng suy luận thứ ${s.round + 1}`, s.worldDigest.substring(0, 200));
        STATE.saveWorldState();
        return true;
    }

    return { applyEvolution };
})();
