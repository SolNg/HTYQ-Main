// 设置页面核心渲染与事件绑定
window.__HTYQ_UI_SETTINGS_CORE = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const worldbook = window.__HTYQ_UI_SETTINGS_WORLDBOOK;
    const escapeHtml = utils.escapeHtml;

    async function render(container) {
        const set = STATE.globalApiSettings;
        const worldState = STATE.worldState;
        if (!worldState.manualWorlds) worldState.manualWorlds = [];

        container.innerHTML = `
            <!-- Cài đặt API -->
            <div class="htyq-settings-section">
                <h3>🔌 Cài đặt API</h3>
                <div class="htyq-option-row"><label><input type="radio" name="apiMode" value="tavern" ${set.apiMode === 'tavern' ? 'checked' : ''}> Sử dụng mô hình có sẵn của Tavern</label></div>
                <div class="htyq-option-row"><label><input type="radio" name="apiMode" value="custom" ${set.apiMode === 'custom' ? 'checked' : ''}> Sử dụng API tùy chỉnh</label></div>
                <div id="htyq-custom-settings" style="display: ${set.apiMode === 'custom' ? 'block' : 'none'}; margin-left:20px;">
                    <input type="text" id="htyq-custom-url" placeholder="API Base URL" value="${escapeHtml(set.customUrl)}" style="width:100%; margin-bottom:5px;">
                    <input type="password" id="htyq-custom-key" placeholder="API Key" value="${escapeHtml(set.customKey)}" style="width:100%; margin-bottom:5px;">
                    <input type="text" id="htyq-custom-model" placeholder="Tên mô hình" value="${escapeHtml(set.customModel)}" style="width:100%; margin-bottom:5px;">
                    <button id="htyq-fetch-models" class="htyq-small-btn">Lấy danh sách mô hình</button>
                    <select id="htyq-model-list" style="display:none; width:100%; margin-top:5px;"></select>
                </div>
                <button id="htyq-save-api" class="htyq-small-btn">Lưu cài đặt API</button>
            </div>

            <!-- Cài đặt Engine -->
            <div class="htyq-settings-section">
                <h3>⚙️ Cài đặt Engine</h3>
                <div class="htyq-option-row"><label><input type="checkbox" id="htyq-auto-inject" ${set.autoInject ? 'checked' : ''}> Tự động chèn tóm tắt thế giới cho AI</label></div>
                <div class="htyq-option-row"><label><input type="checkbox" id="htyq-auto-poll" ${set.autoPollMode === 'auto' ? 'checked' : ''}> Tự động suy luận (sau mỗi vòng trò chuyện)</label></div>
                <div id="htyq-poll-interval-group" style="display: ${set.autoPollMode === 'auto' ? 'block' : 'none'}; margin-left:20px;">
                    Suy luận mỗi <input type="number" id="htyq-poll-interval" value="${set.autoPollInterval}" min="1" style="width:70px;"> vòng
                </div>
                <!-- Tùy chọn chiến lược gọi suy luận - Mới -->
                <div class="htyq-option-row" style="margin-top:12px;">
                    <label style="margin-right: 8px;">📞 Chiến lược gọi suy luận：</label>
                    <select id="htyq-evo-strategy" style="background:#0f172a; color:#e2e8f0; border:1px solid #334155; border-radius:6px; padding:4px 8px;">
                        <option value="single">Gọi một lần (Tiết kiệm token, chế độ tương thích)</option>
                        <option value="two_pass">Gọi hai lần (Cốt lõi + Mở rộng)</option>
                        <option value="custom">Tùy chỉnh số lần gọi</option>
                    </select>
                </div>
                <div id="htyq-custom-steps-group" style="display: none; margin-left: 24px; margin-top: 8px;">
                    Mỗi vòng gọi tối đa <input type="number" id="htyq-custom-steps" value="${set.customSteps || 3}" min="1" max="10" style="width:70px; background:#0f172a; color:white; border:1px solid #334155; border-radius:4px; padding:4px;"> lần API (Theo thứ tự nhóm)
                </div>
                <button id="htyq-save-engine" class="htyq-small-btn" style="margin-top:12px;">Lưu cài đặt Engine</button>
            </div>

            <!-- Trình quản lý nhập Thế giới thư -->
            <div class="htyq-settings-section">
                <h3>📚 Trình quản lý nhập Thế giới thư</h3>
                <div style="margin-bottom:12px; display:flex; gap:8px; flex-wrap:wrap;">
                    <button id="htyq-auto-import-btn" class="htyq-small-btn" style="background:#10b981;">🚀 Tự động nhập Thế giới thư đã kích hoạt</button>
                    <button id="htyq-manual-import-btn" class="htyq-small-btn" style="background:#8b5cf6;">📖 Chọn Thế giới thư thủ công</button>
                </div>
                <div id="htyq-worlds-list" style="max-height:300px; overflow-y:auto;"></div>
                <div id="htyq-world-preview" style="margin-top:16px; border-top:1px solid #334155; padding-top:12px;">
                    <div style="color:#94a3b8; text-align:center; font-size:12px;">Nhấp vào nút 「Kiểm tra」, nội dung đầy đủ của Thế giới thư sẽ được hiển thị tại đây</div>
                </div>
                <div style="margin-top:12px; font-size:12px; color:#fbbf24;">
                    💡 Mẹo:<br>
                    - 「Tự động nhập Thế giới thư đã kích hoạt」: Tự động phát hiện và nhập Thế giới thư được liên kết với nhân vật hiện tại và được bật toàn cầu (đánh dấu là tự động).<br>
                    - 「Chọn Thế giới thư thủ công」: Chọn từ tất cả các Thế giới thư, có thể nhập toàn bộ hoặc chọn các mục nhập cụ thể (đánh dấu là thủ công).<br>
                    - Khi chuyển đổi nhân vật/trò chuyện, Thế giới thư cũ sẽ được dọn dẹp và nhập lại cái mới.<br>
                    - Hỗ trợ chọn nhiều Thế giới thư rồi nhấp vào 「Xóa mục đã chọn」 để xóa hàng loạt.<br>
                    - Sau khi đánh dấu vào 「Bật」, nội dung của Thế giới thư sẽ được AI đọc trong quá trình suy luận.<br>
                    - Nhấp vào 「Kiểm tra」 để xem trước toàn bộ nội dung.
                </div>
            </div>

            <!-- Cài đặt DLC -->
            <div class="htyq-settings-section">
                <h3>🎲 Cài đặt DLC</h3>
                <div id="htyq-dlcs-container" style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;"></div>
                <button id="htyq-save-dlcs" class="htyq-small-btn">Lưu cài đặt DLC</button>
            </div>

            <!-- Quản lý Dữ liệu -->
            <div class="htyq-settings-section">
                <h3>📁 Quản lý Dữ liệu</h3>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button id="htyq-reset-world" class="htyq-small-btn" style="background:#ef4444;">Thiết lập lại thế giới trò chuyện hiện tại</button>
                    <button id="htyq-export-world" class="htyq-small-btn" style="background:#3b82f6;">Xuất trạng thái thế giới hiện tại</button>
                    <button id="htyq-import-world" class="htyq-small-btn" style="background:#3b82f6;">Nhập trạng thái thế giới hiện tại</button>
                </div>
            </div>
        `;

        // 渲染 DLC 列表
        const dlcMap = { 
            world_engine: 'Động cơ thế giới sống', 
            group_dynamics: 'Quy luật quần thể xã hội', 
            active_contact: 'Phán đoán tiếp xúc chủ động', 
            revenge: 'Ân oán lục', 
            blackmarket: 'Chợ đen', 
            economy: 'Nhịp đập kinh tế', 
            accident: 'Sự kiện bất ngờ', 
            reputation: 'Hệ thống danh tiếng', 
            power_peak: 'Đỉnh cao quyền lực', 
            group_relation: 'Quan hệ nhóm', 
            secret_asset: 'Hộp đen thông tin' 
        };
        const dlcContainer = container.querySelector('#htyq-dlcs-container');
        if (dlcContainer) {
            dlcContainer.innerHTML = '';
            for (const [key, label] of Object.entries(dlcMap)) {
                const checked = set.enabledDlcs[key] !== false;
                dlcContainer.innerHTML += `<label class="htyq-checkbox-label"><input type="checkbox" data-dlc="${key}" ${checked ? 'checked' : ''}> ${label}</label>`;
            }
        }

        // ========== 事件绑定 ==========
        // API 模式切换
        document.querySelectorAll('input[name="apiMode"]').forEach(r => r.addEventListener('change', (e) => {
            const customDiv = container.querySelector('#htyq-custom-settings');
            if (customDiv) customDiv.style.display = e.target.value === 'custom' ? 'block' : 'none';
        }));
        const autoPollCb = container.querySelector('#htyq-auto-poll');
        if (autoPollCb) {
            autoPollCb.addEventListener('change', (e) => {
                const intervalGroup = container.querySelector('#htyq-poll-interval-group');
                if (intervalGroup) intervalGroup.style.display = e.target.checked ? 'block' : 'none';
            });
        }
        // 获取模型列表
        const fetchModelsBtn = container.querySelector('#htyq-fetch-models');
        if (fetchModelsBtn) {
            fetchModelsBtn.addEventListener('click', async () => {
                const url = container.querySelector('#htyq-custom-url')?.value.trim();
                const key = container.querySelector('#htyq-custom-key')?.value.trim();
                if (!url) { utils.showFloatingWarning('Vui lòng điền API URL', true); return; }
                const fetchUrl = url.replace(/\/$/, '') + (url.endsWith('/v1') ? '/models' : '/v1/models');
                try {
                    const resp = await fetch(fetchUrl, { headers: { 'Authorization': `Bearer ${key}` } });
                    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
                    const data = await resp.json();
                    if (data.data && Array.isArray(data.data)) {
                        const select = container.querySelector('#htyq-model-list');
                        select.innerHTML = '<option value="">-- Chọn mô hình --</option>';
                        data.data.forEach(m => { const opt = document.createElement('option'); opt.value = m.id; opt.textContent = m.id; select.appendChild(opt); });
                        select.style.display = 'block';
                        select.onchange = () => { const modelInput = container.querySelector('#htyq-custom-model'); if (modelInput) modelInput.value = select.value; };
                        utils.showFloatingWarning(`Đã lấy ${data.data.length} mô hình`, false);
                    } else utils.showFloatingWarning('Không thể phân tích danh sách mô hình', true);
                } catch(e) { utils.showFloatingWarning('Lấy mô hình thất bại: ' + e.message, true); }
            });
        }
        // 保存API设置
        const saveApiBtn = container.querySelector('#htyq-save-api');
        if (saveApiBtn) {
            saveApiBtn.addEventListener('click', () => {
                const selected = container.querySelector('input[name="apiMode"]:checked');
                if (selected) set.apiMode = selected.value;
                set.customUrl = container.querySelector('#htyq-custom-url')?.value || '';
                set.customKey = container.querySelector('#htyq-custom-key')?.value || '';
                set.customModel = container.querySelector('#htyq-custom-model')?.value || '';
                STATE.saveGlobalSettings();
                utils.showFloatingWarning('Đã lưu cài đặt API', false);
            });
        }
        // 保存引擎设置（包含新增的策略）
        const saveEngineBtn = container.querySelector('#htyq-save-engine');
        if (saveEngineBtn) {
            saveEngineBtn.addEventListener('click', () => {
                set.autoInject = container.querySelector('#htyq-auto-inject')?.checked || false;
                set.autoPollMode = container.querySelector('#htyq-auto-poll')?.checked ? 'auto' : 'manual';
                const interval = container.querySelector('#htyq-poll-interval');
                if (interval) set.autoPollInterval = parseInt(interval.value) || 1;
                // 新增策略
                const strategySelect = container.querySelector('#htyq-evo-strategy');
                if (strategySelect) set.evolutionStrategy = strategySelect.value;
                const customStepsInput = container.querySelector('#htyq-custom-steps');
                if (customStepsInput) set.customSteps = parseInt(customStepsInput.value) || 3;
                STATE.saveGlobalSettings();
                utils.showFloatingWarning('Đã lưu cài đặt Engine', false);
            });
        }
        // 保存 DLC
        const saveDlcsBtn = container.querySelector('#htyq-save-dlcs');
        if (saveDlcsBtn) {
            saveDlcsBtn.addEventListener('click', () => {
                document.querySelectorAll('#htyq-dlcs-container input[type="checkbox"]').forEach(cb => {
                    set.enabledDlcs[cb.dataset.dlc] = cb.checked;
                });
                STATE.saveGlobalSettings();
                utils.showFloatingWarning('Đã lưu cài đặt DLC', false);
            });
        }
        // 重置当前聊天世界
        const resetWorldBtn = container.querySelector('#htyq-reset-world');
        if (resetWorldBtn) {
            resetWorldBtn.addEventListener('click', () => {
                if (confirm('Thiết lập lại thế giới trò chuyện hiện tại? Điều này sẽ xóa toàn bộ tiến trình và không thể khôi phục!')) { 
                    STATE.resetCurrentWorld();
                    if (window.HTYQ_UI && window.HTYQ_UI.refresh) window.HTYQ_UI.refresh();
                    utils.showFloatingWarning('Đã thiết lập lại thế giới trò chuyện hiện tại', false);
                }
            });
        }
        // 导出当前世界状态
        const exportBtn = container.querySelector('#htyq-export-world');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                const dataStr = JSON.stringify(STATE.worldState, null, 2);
                const blob = new Blob([dataStr], {type:'application/json'});
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `htyq_world_${STATE.getCurrentChatId()}.json`;
                a.click();
                URL.revokeObjectURL(url);
            });
        }
        // 导入当前世界状态
        const importBtn = container.querySelector('#htyq-import-world');
        if (importBtn) {
            importBtn.addEventListener('click', () => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'application/json';
                input.onchange = (e) => {
                    const file = e.target.files[0];
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                        try {
                            const imported = JSON.parse(ev.target.result);
                            Object.assign(STATE.worldState, imported);
                            STATE.saveWorldState();
                            if (window.HTYQ_UI && window.HTYQ_UI.refresh) window.HTYQ_UI.refresh();
                            utils.showFloatingWarning('Nhập trạng thái thế giới thành công', false);
                        } catch(err) { utils.showFloatingWarning('Nhập thất bại: JSON không hợp lệ', true); }
                    };
                    reader.readAsText(file);
                };
                input.click();
            });
        }

        // 世界书导入按钮事件
        const autoImportBtn = container.querySelector('#htyq-auto-import-btn');
        if (autoImportBtn) {
            autoImportBtn.addEventListener('click', async () => {
                autoImportBtn.disabled = true;
                autoImportBtn.textContent = '⏳ Đang kiểm tra...';
                await worldbook.autoImportActiveWorldbooks();
                autoImportBtn.disabled = false;
                autoImportBtn.textContent = '🚀 Tự động nhập Thế giới thư đã kích hoạt';
                const listContainer = container.querySelector('#htyq-worlds-list');
                if (listContainer) worldbook.renderWorldList(listContainer, STATE.worldState, () => {});
            });
        }

        const manualImportBtn = container.querySelector('#htyq-manual-import-btn');
        if (manualImportBtn) {
            manualImportBtn.addEventListener('click', async () => {
                manualImportBtn.disabled = true;
                manualImportBtn.textContent = '⏳ Đang tải...';
                await worldbook.manualImportFromST();
                manualImportBtn.disabled = false;
                manualImportBtn.textContent = '📖 Chọn Thế giới thư thủ công';
                const listContainer = container.querySelector('#htyq-worlds-list');
                if (listContainer) worldbook.renderWorldList(listContainer, STATE.worldState, () => {});
            });
        }

        // 初始化世界书列表
        const listContainer = container.querySelector('#htyq-worlds-list');
        if (listContainer) worldbook.renderWorldList(listContainer, STATE.worldState, () => {});

        // ========== 新增：策略下拉框初始化与联动 ==========
        const strategySelect = container.querySelector('#htyq-evo-strategy');
        const customStepsGroup = container.querySelector('#htyq-custom-steps-group');
        if (strategySelect && customStepsGroup) {
            // 设置当前值
            strategySelect.value = set.evolutionStrategy || 'single';
            const toggleCustom = () => {
                customStepsGroup.style.display = strategySelect.value === 'custom' ? 'block' : 'none';
            };
            strategySelect.addEventListener('change', toggleCustom);
            toggleCustom();
        }
        const customStepsInput = container.querySelector('#htyq-custom-steps');
        if (customStepsInput) customStepsInput.value = set.customSteps || 3;
    }

    return { render };
})();
