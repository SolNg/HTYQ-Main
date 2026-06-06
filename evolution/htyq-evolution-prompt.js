// Xây dựng Prompt suy luận (Tăng cường trọng số lịch sử trò chuyện + Quy luật lan truyền thông tin + Ràng buộc thái độ nhân vật)
window.HTYQ_EVOLUTION_PROMPT = (function() {
    const STATE = window.HTYQ_STATE;
    const RULES = window.HTYQ_RULES;
    const utils = window.HTYQ_UTILS;

    // 获取最近对话历史
    function getRecentChatHistory(maxMessages = 12) {
        try {
            let ctx = null;
            if (typeof SillyTavern !== 'undefined' && SillyTavern.getContext) {
                ctx = SillyTavern.getContext();
            } else if (typeof getContext === 'function') {
                ctx = getContext();
            }
            if (!ctx || !ctx.chat) {
                console.warn('[HTYQ] Không thể lấy ngữ cảnh trò chuyện');
                return '';
            }
            const chat = ctx.chat;
            if (!chat.length) return '';
            const recent = chat.slice(-maxMessages);
            let historyText = '\n【Đoạn trò chuyện gần đây (Theo thứ tự thời gian, mới nhất ở cuối) —— Bạn phải suy luận trạng thái thế giới hoàn toàn dựa trên nội dung này】\n';
            for (const msg of recent) {
                const role = msg.is_user ? '{{user}}' : (msg.name || 'Trợ lý');
                let content = msg.mes || msg.content || '';
                content = content.replace(/<[^>]+>/g, '').substring(0, 800);
                if (content.trim()) {
                    historyText += `${role}: ${content.trim()}\n`;
                }
            }
            if (historyText.length < 50) console.warn('[HTYQ] Lịch sử trò chuyện quá ngắn');
            return historyText;
        } catch(e) {
            console.error('[HTYQ] Lấy lịch sử trò chuyện thất bại', e);
            return '';
        }
    }

    async function getCharacterCardInfo() {
        try {
            const ctx = (typeof SillyTavern !== 'undefined' && SillyTavern.getContext) ? SillyTavern.getContext() : getContext();
            const charId = ctx.characterId;
            if (!charId) return '';
            let characters = ctx.characters || [];
            if (!characters.length && window.parent && window.parent.characters) {
                characters = window.parent.characters;
            }
            const char = characters.find(c => c.avatar === charId || c.id === charId);
            if (!char || !char.data) return '';
            const desc = char.data.description || '';
            const personality = char.data.personality || '';
            const scenario = char.data.scenario || '';
            return `\n【Thiết lập thẻ nhân vật hiện tại (Chỉ để tham khảo, ưu tiên nội dung trò chuyện)】\nMô tả nhân vật: ${desc.substring(0, 1500)}\nTính cách: ${personality.substring(0, 800)}\nBối cảnh ban đầu: ${scenario.substring(0, 800)}\n`;
        } catch(e) {
            console.warn('[HTYQ] Lấy thông tin thẻ nhân vật thất bại', e);
            return '';
        }
    }

    function getManualWorldsContent(manualWorlds, maxChars) {
        if (!manualWorlds || !manualWorlds.length) return '';
        let combined = '';
        for (const world of manualWorlds) {
            if (!world.enabled) continue;
            if (world.content && world.content.trim()) {
                combined += `\n【Tham khảo bối cảnh - Không bắt buộc】Thế giới thư: ${world.name}\n${world.content}\n`;
            }
        }
        if (combined.length > maxChars) combined = combined.substring(0, maxChars) + '\n…(Nội dung quá dài, đã bị cắt bớt)';
        return combined;
    }

    async function getBaseContext() {
        let worldContext = '';
        worldContext += await getCharacterCardInfo();
        const manualWorlds = STATE.worldState.manualWorlds || [];
        if (manualWorlds.length) {
            const maxChars = STATE.globalApiSettings.worldInfoMaxChars || 2000;
            const worldContent = getManualWorldsContent(manualWorlds, maxChars);
            if (worldContent) worldContext += `\n${worldContent}\n`;
        }
        if (STATE.globalApiSettings.customWorldInfo && STATE.globalApiSettings.customWorldInfo.trim()) {
            worldContext += `\n【Bối cảnh thế giới bổ sung】\n${STATE.globalApiSettings.customWorldInfo.substring(0, 2000)}\n`;
        }
        const chatHistory = getRecentChatHistory(12);
        const priorityRule = `
【Nguyên tắc cốt lõi - Nội dung trò chuyện làm gốc (Độ ưu tiên cao nhất)】
1. Nội dung cốt truyện thực sự xảy ra trong đoạn trò chuyện hiện tại là nguồn thông tin thực tế duy nhất. Mọi cập nhật trạng thái thế giới phải dựa hoàn toàn vào các sự kiện rõ ràng xuất hiện trong văn bản trò chuyện.
2. Mô tả trong Thế giới thư và Thẻ nhân vật chỉ mang tính chất tham khảo bối cảnh. Nếu có mâu thuẫn với nội dung trò chuyện, hoàn toàn tuân theo nội dung trò chuyện.
3. Nghiêm cấm trích xuất trực tiếp sự kiện cốt truyện từ Thế giới thư hoặc tự động tạo cốt truyện.
4. Trong lần suy luận đầu tiên, tự động thiết lập tên tiền tệ và số lượng sở hữu ban đầu hợp lý dựa trên bối cảnh thế giới.
5. Đọc kỹ 【Đoạn trò chuyện gần đây】, tất cả các suy luận phải dựa trên những nội dung trò chuyện này, không được đi ngược lại.

【Quy luật truyền bá thông tin - Ràng buộc bắt buộc khi tạo tin đồn】
Tin đồn chỉ được tạo ra dựa trên những hành vi hoặc sự kiện có thể nhìn thấy trong nội dung trò chuyện. Nghiêm cấm tạo ra các tin đồn sau:
- Hành động bí mật của người dùng (không có người chứng kiến) bị truyền bá.
- Sự kiện xảy ra trong không gian riêng tư, không có người chứng kiến.
- Việc truyền bá thông tin cần có chuỗi truyền đạt rõ ràng (Ai nhìn thấy -> Nói với ai -> Truyền đến đâu).
Nếu không thể xây dựng chuỗi thông tin hoàn chỉnh, tin đồn đó không được tạo ra.
Trường "nguồn gốc" (source) trong tin đồn phải ghi rõ chuỗi thông tin, ví dụ: "Nguyễn Văn A chứng kiến -> Báo cho Trần Văn B -> Trần Văn B truyền bá".

【Ràng buộc thái độ nhân vật】
Trong character_states, bạn phải cập nhật trường attitudeToUser dựa trên sự tương tác giữa nhân vật và nhân vật chính trong nội dung trò chuyện (các giá trị tùy chọn: thân thiện, thù địch, trung lập, sợ hãi, ái mộ, v.v.).
Trong các lần suy luận tiếp theo, hành vi và phong cách đối thoại của NPC phải nhất quán với attitudeToUser của họ.
`;
        const rules = RULES.getFullSystemRules(STATE.globalApiSettings.enabledDlcs);
        return { priorityRule, rules, worldContext, chatHistory };
    }

    // Xây dựng Prompt cốt lõi
    async function buildCorePrompt() {
        const { priorityRule, rules, worldContext, chatHistory } = await getBaseContext();
        const s = STATE.worldState;
        const currencyName = s.economy.currencyName || 'Chưa định nghĩa tiền tệ';
        const currencyAmount = s.economy.currencyAmount !== null ? s.economy.currencyAmount : 'Chưa định nghĩa';
        
        const prompt = `${priorityRule}\n${rules}\n${worldContext}\n${chatHistory}\nTrạng thái thế giới hiện tại:\nVòng: ${s.round}\nThời gian: ${s.worldTime || 'Chưa biết'}\nTóm tắt thế giới: ${s.worldDigest}\nBầu không khí chung: ${s.overallAtmosphere}\nSự kiện thúc đẩy: ${s.drivingEvent}\nChiêm tinh: ${s.astrology}\nTình hình an ninh: ${s.securityStatus}\nTâm trạng người dân: ${s.citizenMood}\nTầng tiếp xúc trực tiếp: ${s.directLayer}\nTầng khoảng cách gần: ${s.nearLayer}\nTầng khoảng cách xa: ${s.farLayer}\nChuỗi sự kiện: ${JSON.stringify(s.events.slice(0,5))}\nTin đồn: ${JSON.stringify(s.rumors.slice(0,5))}\nDanh tiếng: ${JSON.stringify(s.reputation)}\nTiền tệ của người chơi: ${currencyAmount} ${currencyName}\nLịch trình sắp tới: ${JSON.stringify(s.upcomingSchedules)}\nVui lòng dựa vào thiết lập nhân vật và Thế giới thư ở trên (chỉ để tham khảo), lấy nội dung trò chuyện hiện tại làm chuẩn, suy luận trạng thái mới của thế giới. Chỉ trả về JSON, bắt buộc phải bao gồm các trường cốt lõi sau:\nworld_time, world_digest, overall_atmosphere, driving_event, citizen_mood, security_status, astrology, direct_layer, near_layer, far_layer, upcoming_schedules(mảng, mỗi phần tử gồm time,event,involved,potentialImpact), reputation(bốn khía cạnh), reputation_change(chuỗi), rumors(mảng, mỗi đối tượng gồm content,type,scope,credibility,source,impact,heat), events(mảng, mỗi đối tượng gồm name,level,stage,currentRound,totalRounds,desc,trigger), economy(gồm currencyAmount, marketTrend, fundsStatus), character_states(mảng, mỗi đối tượng gồm name,attitudeToUser v.v.).\nChỉ trả về JSON, không kèm văn bản nào khác.`;
        return prompt;
    }

    async function buildPromptForGroup(groupName) {
        const strategy = window.HTYQ_EVOLUTION_STRATEGY;
        if (!strategy || !strategy.FIELD_GROUPS) {
            console.warn('Mô-đun chiến lược chưa được tải, hạ cấp xuống suy luận cốt lõi');
            return buildCorePrompt();
        }
        const groupConfig = strategy.FIELD_GROUPS[groupName];
        if (!groupConfig) return null;
        const fields = groupConfig.fields;
        const { priorityRule, rules, worldContext, chatHistory } = await getBaseContext();
        const s = STATE.worldState;
        const fieldList = fields.join(', ');
        const prompt = `${priorityRule}\n${rules}\n${worldContext}\n${chatHistory}\nTrạng thái thế giới hiện tại (Rút gọn):\nVòng: ${s.round}\nTóm tắt thế giới: ${s.worldDigest}\nBầu không khí chung: ${s.overallAtmosphere}\nVui lòng dựa vào thông tin trên, chỉ cập nhật các trường sau: ${fieldList}.\nChỉ trả về JSON, không kèm văn bản nào khác. Định dạng mẫu: {"${fields[0]}": ...}\nLưu ý: Chỉ xuất ra các trường này, không xuất các trường cốt lõi.`;
        return prompt;
    }

    async function buildExtendedPromptForGroups(groups) {
        const strategy = window.HTYQ_EVOLUTION_STRATEGY;
        if (!strategy || !strategy.FIELD_GROUPS) return null;
        let allFields = [];
        for (const g of groups) {
            const cfg = strategy.FIELD_GROUPS[g];
            if (cfg) allFields.push(...cfg.fields);
        }
        if (allFields.length === 0) return null;
        const { priorityRule, rules, worldContext, chatHistory } = await getBaseContext();
        const s = STATE.worldState;
        const prompt = `${priorityRule}\n${rules}\n${worldContext}\n${chatHistory}\nTrạng thái thế giới hiện tại (Rút gọn):\nVòng: ${s.round}\nTóm tắt thế giới: ${s.worldDigest}\nBầu không khí chung: ${s.overallAtmosphere}\nVui lòng chỉ cập nhật các trường sau: ${allFields.join(', ')}.\nChỉ trả về JSON, không kèm văn bản nào khác.`;
        return prompt;
    }

    async function buildEvolutionPrompt() {
        const { priorityRule, rules, worldContext, chatHistory } = await getBaseContext();
        const s = STATE.worldState;
        const currencyName = s.economy.currencyName || 'Chưa định nghĩa tiền tệ';
        const currencyAmount = s.economy.currencyAmount !== null ? s.economy.currencyAmount : 'Chưa định nghĩa';
        
        const prompt = `${priorityRule}\n${rules}\n${worldContext}\n${chatHistory}\nTrạng thái thế giới hiện tại:\nVòng: ${s.round}\nThời gian: ${s.worldTime || 'Chưa biết'}\nTóm tắt thế giới: ${s.worldDigest}\nBầu không khí chung: ${s.overallAtmosphere}\nSự kiện thúc đẩy: ${s.drivingEvent}\nChiêm tinh: ${s.astrology}\nTình hình an ninh: ${s.securityStatus}\nTâm trạng người dân: ${s.citizenMood}\nTầng tiếp xúc trực tiếp: ${s.directLayer}\nTầng khoảng cách gần: ${s.nearLayer}\nTầng khoảng cách xa: ${s.farLayer}\nChuỗi sự kiện: ${JSON.stringify(s.events.slice(0,5))}\nThế lực: ${JSON.stringify(s.factions.slice(0,5))}\nTin đồn: ${JSON.stringify(s.rumors.slice(0,5))}\nDanh tiếng: ${JSON.stringify(s.reputation)}\nTiền tệ của người chơi: ${currencyAmount} ${currencyName}\nLịch trình sắp tới: ${JSON.stringify(s.upcomingSchedules)}\nSự kiện ngẫu nhiên: ${JSON.stringify(s.randomEvents)}\nVui lòng dựa vào thiết lập nhân vật và Thế giới thư ở trên (chỉ để tham khảo), lấy nội dung trò chuyện hiện tại làm chuẩn, suy luận trạng thái mới của thế giới, trả về định dạng JSON, bắt buộc phải bao gồm các trường sau:\nworld_time, world_digest, overall_atmosphere, driving_event, citizen_mood, security_status, astrology, direct_layer, near_layer, far_layer, upcoming_schedules(mảng, mỗi phần tử gồm time,event,involved,potentialImpact), reputation(bốn khía cạnh), reputation_change(chuỗi), rumors(mảng, mỗi đối tượng gồm content,type,scope,credibility,source,impact,heat), events(mảng, mỗi đối tượng gồm name,level,stage,currentRound,totalRounds,desc,trigger), factions(mảng, mỗi đối tượng gồm name,region,current_goal,progress,cohesion,resources,attention_to_user,core_character), faction_relations(mảng, mỗi đối tượng gồm factionA,factionB,relation,level,trend), economy(gồm currencyName, currencyAmount(số, tổng số dư), marketTrend, mảng keyResources(mỗi cái gồm name,status), fundsStatus(ngôn ngữ tự nhiên), đối tượng economyVisibility(behavior,visible,witnesses,rumorGenerated)), blackMarket(mảng, mỗi đối tượng gồm type,description,price,method,risk), accidents(mảng), active_contact(tùy chọn), recent_actions(mảng, mỗi đối tượng gồm action,noticedBy,consequence), memory_summary(chuỗi), causal_chain(mảng, mỗi đối tượng gồm rumorOrEvent,progress,manifestation), random_events(mảng, mỗi đối tượng gồm description,impact), power_peaks(mảng, mỗi đối tượng gồm name,group,title,personalGoal,pillars), internal_messages(mảng, mỗi đối tượng gồm source,group,relation,content,leadRounds), secret_box(đối tượng, gồm mảng actions, mảng assets), character_states(mảng, mỗi đối tượng gồm name,importance,status,emotion,attitudeToUser,relationshipMap), diplomatic_events(mảng), pending_foreshadowing(mảng), key_values_memo(chuỗi), round_focus(chuỗi), cross_region_memo(chuỗi), blood_feud_memo(chuỗi).\nChỉ trả về JSON, không kèm văn bản nào khác.`;
        return prompt;
    }

    return {
        getRecentChatHistory,
        buildCorePrompt,
        buildPromptForGroup,
        buildExtendedPromptForGroups,
        buildEvolutionPrompt
    };
})();
