// Trình điều khiển chính suy luận - Khắc phục ô nhiễm chéo trò chuyện + Đảm bảo suy luận tự động khởi chạy
window.HTYQ_EVOLUTION = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const api = window.HTYQ_EVOLUTION_API;

    let currentChatId = null;
    let isEvolving = false;
    let hasFirstResponse = false;      // 是否已在当前聊天收到过AI回复
    let autoPollCounter = 0;
    let eventsBound = false;

    function getCurrentChatId() {
        const ctx = SillyTavern.getContext();
        return ctx?.chatId || (STATE.getCurrentChatId ? STATE.getCurrentChatId() : 'default');
    }

    async function ensureStrategy() {
        if (!window.HTYQ_EVOLUTION_STRATEGY) {
            console.log('[HTYQ] Đang chờ tải mô-đun chiến lược...');
            await new Promise(resolve => {
                const check = setInterval(() => {
                    if (window.HTYQ_EVOLUTION_STRATEGY) {
                        clearInterval(check);
                        resolve();
                    }
                }, 100);
                setTimeout(() => { clearInterval(check); resolve(); }, 5000);
            });
        }
        if (!window.HTYQ_EVOLUTION_STRATEGY) throw new Error('Tải mô-đun chiến lược thất bại');
        return window.HTYQ_EVOLUTION_STRATEGY;
    }

    async function runEvolution(manual = false) {
        if (isEvolving) {
            utils.showFloatingWarning('Suy luận đang diễn ra, vui lòng đợi', true);
            return;
        }
        if (!manual && !hasFirstResponse) {
            console.log('[HTYQ] Vòng trò chuyện đầu tiên chưa hoàn thành, bỏ qua suy luận tự động');
            return;
        }
        isEvolving = true;
        api.showPersistentToast('🌍 Thế giới đang tiến hóa...', false);
        try {
            const strategy = await ensureStrategy();
            await strategy.runWithStrategy(manual);
        } catch (err) {
            console.error('Suy luận hoàn toàn thất bại:', err);
            utils.showFloatingWarning(`Suy luận hoàn toàn thất bại: ${err.message}, vui lòng kiểm tra bảng điều khiển hoặc thử lại thủ công`, true);
        } finally {
            isEvolving = false;
            api.hidePersistentToast();
        }
    }

    async function syncWorldbooks() {
        console.log('[HTYQ] Bắt đầu đồng bộ Thế giới thư...');
        const deletedCount = STATE.clearWorldsBySource(['character', 'global']);
        if (deletedCount > 0) console.log(`[HTYQ] Đã dọn dẹp ${deletedCount} Thế giới thư cũ`);

        const ctx = SillyTavern.getContext();
        const activeWorlds = [];

        try {
            const char = ctx.characters?.[ctx.characterId];
            const charWorld = char?.data?.extensions?.world;
            if (charWorld) {
                const book = await ctx.loadWorldInfo(charWorld);
                if (book && book.entries) {
                    activeWorlds.push({
                        source: 'character',
                        name: charWorld,
                        entries: Object.values(book.entries).filter(e => !e.disable)
                    });
                }
            }
        } catch(e) { console.warn('Đọc Thế giới thư của nhân vật thất bại', e); }

        try {
            const headers = ctx.getRequestHeaders ? ctx.getRequestHeaders() : {};
            const resp = await fetch('/api/settings/get', {
                method: 'POST',
                headers: { ...headers, 'Content-Type': 'application/json' },
                body: '{}'
            });
            if (resp.ok) {
                const settings = await resp.json();
                const real = JSON.parse(settings.settings);
                const globals = real?.world_info_settings?.world_info?.globalSelect || [];
                for (const name of globals) {
                    const book = await ctx.loadWorldInfo(name);
                    if (book && book.entries) {
                        activeWorlds.push({
                            source: 'global',
                            name: name,
                            entries: Object.values(book.entries).filter(e => !e.disable)
                        });
                    }
                }
            }
        } catch(e) { console.warn('Đọc Thế giới thư toàn cục thất bại', e); }

        function entriesToText(entries) {
            let text = '';
            for (const entry of entries) {
                const title = entry.comment || entry.key?.join(', ') || 'Mục nhập';
                const content = entry.content || '';
                text += `### ${title}\n${content}\n\n`;
            }
            return text.trim();
        }

        for (const w of activeWorlds) {
            const textContent = entriesToText(w.entries);
            STATE.addWorldbookWithSource(w.name, textContent, w.source, true);
        }
        console.log(`[HTYQ] Đồng bộ hoàn tất, đã nhập ${activeWorlds.length} Thế giới thư`);
        if (window.HTYQ_UI && window.HTYQ_UI.refresh) window.HTYQ_UI.refresh();
    }

    // 通用系统消息注入（带聊天ID校验）
    function addSystemMessageToChat(message) {
        const chatId = getCurrentChatId();
        if (currentChatId && currentChatId !== chatId) {
            console.warn('[HTYQ] ID trò chuyện không khớp, bỏ qua chèn', { expected: currentChatId, actual: chatId });
            return false;
        }
        try {
            const ctx = SillyTavern.getContext();
            if (ctx && typeof ctx.addOneMessage === 'function') {
                ctx.addOneMessage({
                    mes: message,
                    name: 'Hệ thống',
                    is_system: true,
                    send_date: new Date().toISOString()
                });
                return true;
            } else if (ctx && typeof ctx.sendSystemMessage === 'function') {
                ctx.sendSystemMessage(message);
                return true;
            } else {
                console.warn('[HTYQ] Không thể chèn tin nhắn hệ thống: Không có phương thức khả dụng');
                return false;
            }
        } catch(e) {
            console.error('[HTYQ] Chèn tin nhắn hệ thống thất bại', e);
            return false;
        }
    }

    function injectWorldSummaryToChat() {
        const currentId = getCurrentChatId();
        if (currentChatId && currentChatId !== currentId) {
            console.warn('[HTYQ] injectWorldSummaryToChat được gọi khi trò chuyện đã chuyển đổi, bỏ qua');
            return;
        }
        const s = STATE.worldState;
        const attitudeSummary = (s.characterStates || [])
            .filter(c => c.attitudeToUser && c.attitudeToUser !== 'Trung lập')
            .map(c => `${c.name} - Thái độ đối với nhân vật chính: ${c.attitudeToUser}`)
            .join('；');
        const rep = s.reputation;
        const repText = `Danh vọng giang hồ:${rep.jianghu} Đánh giá quan phủ:${rep.official} Tiếng tăm dân gian:${rep.folk} Vị thế hắc đạo:${rep.underworld}`;
        const pendingText = s.pendingEvents && s.pendingEvents.length ? `\n【Sự kiện chờ bùng phát】\n${s.pendingEvents.join('\n')}` : '';
        const injectContent = `【Bối cảnh thế giới】\nĐại thế thế giới: ${s.worldDigest}\nDanh tiếng: ${repText}\n${attitudeSummary ? `Thái độ nhân vật: ${attitudeSummary}\n` : ''}${pendingText}`;
        const success = addSystemMessageToChat(injectContent);
        if (success) console.log('[HTYQ] Tóm tắt thế giới đã được chèn');
        else console.warn('[HTYQ] Chèn tóm tắt thế giới thất bại');
    }

    async function injectPendingEventToChat() {
        const s = STATE.worldState;
        if (!s.pendingEvents || s.pendingEvents.length === 0) return false;
        const eventDesc = s.pendingEvents[0];
        const message = `⚠️ **Sự kiện thế giới bùng phát**\n${eventDesc}`;
        const success = addSystemMessageToChat(message);
        if (success) {
            s.pendingEvents.shift();
            STATE.saveWorldState();
            console.log('[HTYQ] Đã chèn sự kiện chờ bùng phát');
            return true;
        }
        return false;
    }

    async function injectUpcomingSchedules() {
        const s = STATE.worldState;
        if (!s.upcomingSchedules || s.upcomingSchedules.length === 0) return false;
        const nextEvent = s.upcomingSchedules[0];
        if (nextEvent && nextEvent.time && nextEvent.event) {
            const message = `📅 **Nhắc nhở lịch trình**: ${nextEvent.time}，${nextEvent.event}, liên quan đến ${nextEvent.involved || 'Người liên quan'}. Ảnh hưởng tiềm năng: ${nextEvent.potentialImpact || 'Chưa biết'}`;
            const success = addSystemMessageToChat(message);
            if (success) {
                s.upcomingSchedules.shift();
                STATE.saveWorldState();
                console.log('[HTYQ] Đã chèn nhắc nhở lịch trình');
                return true;
            }
        }
        return false;
    }

    async function injectCausalManifestation() {
        const s = STATE.worldState;
        if (!s.causalChain || s.causalChain.length === 0) return false;
        const causal = s.causalChain[0];
        if (causal && causal.manifestation && causal.manifestation !== 'Không có') {
            const message = `🔗 **Nhân quả hiển hiện**: ${causal.manifestation}`;
            const success = addSystemMessageToChat(message);
            if (success) {
                s.causalChain.shift();
                STATE.saveWorldState();
                console.log('[HTYQ] Đã chèn nhân quả hiển hiện');
                return true;
            }
        }
        return false;
    }

    async function checkActiveContact() {
        const s = STATE.worldState;
        if (!s.noContactCounter) s.noContactCounter = 0;
        if (!s.isHiding) s.isHiding = false;
        if (s.noContactCounter >= 5 && !s.isHiding) {
            addSystemMessageToChat(`🌫️ **Bầu không khí**: Bạn cảm thấy hơi bị phớt lờ, mọi người trên đường vội vã, không ai chú ý đến bạn.`);
            s.noContactCounter = 0;
            STATE.saveWorldState();
            return;
        }
        if (s.bloodFeudMemo && s.bloodFeudMemo.length > 0 && Math.random() < 0.2) {
            const msg = "Mặc dù bạn đã trốn đi, nhưng tai mắt của kẻ thù vẫn tìm thấy dấu vết của bạn!";
            await utils.insertActiveContactMessage(msg);
            s.isHiding = false;
            STATE.saveWorldState();
        }
    }

    // 监听消息回复
    function onMessageReceived() {
        const settings = STATE.globalApiSettings;
        // ★ 重要：只要收到AI回复，就标记为已首轮响应
        if (!hasFirstResponse) {
            hasFirstResponse = true;
            console.log('[HTYQ] Phản hồi AI vòng đầu tiên hoàn tất, suy luận tự động sẽ được kích hoạt sau đó');
        }
        // 注入各类系统消息
        injectCausalManifestation().catch(console.warn);
        injectPendingEventToChat().catch(console.warn);
        injectUpcomingSchedules().catch(console.warn);
        checkActiveContact().catch(console.warn);
        
        const s = STATE.worldState;
        s.noContactCounter = (s.noContactCounter || 0) + 1;
        STATE.saveWorldState();
        
        if (settings.autoPollMode === 'auto') {
            autoPollCounter++;
            if (autoPollCounter >= settings.autoPollInterval) {
                autoPollCounter = 0;
                if (STATE.worldState.breaker <= 0) runEvolution(false).catch(console.warn);
                else { STATE.worldState.breaker--; STATE.saveWorldState(); }
            }
        }
    }

    // 聊天加载时的初始化
    function onChatLoaded() {
        // 重置所有会话相关状态
        currentChatId = getCurrentChatId();
        hasFirstResponse = false;
        autoPollCounter = 0;
        STATE.loadWorldState();
        syncWorldbooks().catch(console.warn);
        if (window.HTYQ_UI && window.HTYQ_UI.refresh) window.HTYQ_UI.refresh();
        
        // ★ 世界摘要注入改为在用户发送第一条消息后触发，避免空聊天污染
        // 不再在 onChatLoaded 中注入，而是等待 onUserMessage 或首轮回复后再注入
        console.log('[HTYQ] Trò chuyện đã tải, chờ người dùng tương tác');
    }

    // 可选：监听用户发送消息事件
    function onUserMessage() {
        // 用户发送消息后，如果还没有注入过世界摘要，可以注入一次（但避免重复）
        if (STATE.globalApiSettings.autoInject && !hasFirstResponse) {
            // 延迟一小段时间，确保消息已进入聊天记录
            setTimeout(() => {
                if (currentChatId === getCurrentChatId()) {
                    injectWorldSummaryToChat();
                }
            }, 300);
        }
    }

    function onCharacterSwitched() {
        console.log('[HTYQ] Thẻ nhân vật đã chuyển đổi, đồng bộ Thế giới thư...');
        syncWorldbooks().catch(console.warn);
    }

    function bindEvents() {
        if (eventsBound) return;
        try {
            const ctx = (typeof SillyTavern !== 'undefined' && SillyTavern.getContext) ? SillyTavern.getContext() : getContext();
            if (ctx && ctx.eventSource) {
                ctx.eventSource.on('message_received', onMessageReceived);
                ctx.eventSource.on('chat_loaded', onChatLoaded);
                ctx.eventSource.on('character_switched', onCharacterSwitched);
                // 尝试监听用户发送消息事件（如果存在）
                if (ctx.eventSource.on && typeof ctx.eventSource.on === 'function') {
                    try { ctx.eventSource.on('message_sent', onUserMessage); } catch(e) {}
                }
                console.log('Sự kiện Động cơ thế giới sống đã được liên kết với eventSource');
                eventsBound = true;
                return;
            }
        } catch(e) {}
        if (typeof eventOn === 'function') {
            eventOn('message_received', onMessageReceived);
            eventOn('chat_loaded', onChatLoaded);
            eventOn('character_switched', onCharacterSwitched);
            console.log('Sự kiện Động cơ thế giới sống đã được liên kết với eventOn');
            eventsBound = true;
            return;
        }
        console.warn('Không thể liên kết sự kiện suy luận tự động, suy luận tự động không khả dụng');
    }

    function start() {
        STATE.loadGlobalSettings();
        STATE.loadWorldState();
        bindEvents();
        syncWorldbooks().catch(console.warn);
        // 注意：不再在 start 时立即注入世界摘要，避免污染新聊天
        console.log('Mô-đun suy luận Động cơ thế giới sống đã khởi chạy');
    }

    // 导出内部状态供调试（可选）
    return { runEvolution, start, injectWorldSummaryToChat, injectPendingEventToChat, injectUpcomingSchedules, injectCausalManifestation, checkActiveContact, _hasFirstResponse: () => hasFirstResponse };
})();
