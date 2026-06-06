// Module Lõi UI: Xây dựng giao diện, chuyển đổi tab, tổng hợp các trình kết xuất phụ (Giao diện hoàn toàn bằng tiếng Việt)
window.HTYQ_UI = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;

    // 引用所有子渲染模块
    const dashboard = window.HTYQ_UI_DASHBOARD;
    const chronicle = window.HTYQ_UI_CHRONICLE;
    const events = window.HTYQ_UI_EVENTS;
    const factions = window.HTYQ_UI_FACTIONS;
    const relations = window.HTYQ_UI_RELATIONS;
    const rumors = window.HTYQ_UI_RUMORS;
    const economy = window.HTYQ_UI_ECONOMY;
    const blackmarket = window.HTYQ_UI_BLACKMARKET;
    const reputation = window.HTYQ_UI_REPUTATION;
    const characters = window.HTYQ_UI_CHARACTERS;
    const causal = window.HTYQ_UI_CAUSAL;
    const diplomacy = window.HTYQ_UI_DIPLOMACY;
    const memos = window.HTYQ_UI_MEMOS;
    const settings = window.HTYQ_UI_SETTINGS;

    let currentTab = 'dashboard';
    let isEditing = false;

    function renderCurrentTab() {
        const viewDiv = document.getElementById(`htyq-view-${currentTab}`);
        if (!viewDiv) return;
        switch (currentTab) {
            case 'dashboard': dashboard.render(viewDiv); break;
            case 'chronicle': chronicle.render(viewDiv); break;
            case 'events': events.render(viewDiv); break;
            case 'factions': factions.render(viewDiv); break;
            case 'relations': relations.render(viewDiv); break;
            case 'rumors': rumors.render(viewDiv); break;
            case 'economy': economy.render(viewDiv); break;
            case 'blackmarket': blackmarket.render(viewDiv); break;
            case 'reputation': reputation.render(viewDiv); break;
            case 'characters': characters.render(viewDiv); break;
            case 'causal': causal.render(viewDiv); break;
            case 'diplomacy': diplomacy.render(viewDiv); break;
            case 'memos': memos.render(viewDiv); break;
            case 'settings': settings.render(viewDiv); break;
            default: break;
        }
        const roundSpan = document.getElementById('htyq-round');
        const currencySpan = document.getElementById('htyq-currency');
        if (roundSpan) roundSpan.textContent = STATE.worldState.round;
        if (currencySpan) {
            const eco = STATE.worldState.economy;
            const name = eco.currencyName || 'Tiền tệ';
            const amount = (eco.currencyAmount !== null && eco.currencyAmount !== undefined) ? eco.currencyAmount : '?';
            currencySpan.textContent = `${amount} ${name}`;
        }
    }

    function buildUI() {
        const container = document.getElementById('htyq-panel-content');
        if (!container) return;
        container.innerHTML = `
            <div class="htyq-tabs">
                <select id="htyq-tab-select" class="htyq-mobile-select" style="display:none;"></select>
                <div class="htyq-tab-buttons">
                    <button data-tab="dashboard" class="htyq-tab-btn active">📊 Bảng Điều Khiển</button>
                    <button data-tab="chronicle" class="htyq-tab-btn">📜 Biên Niên Sử</button>
                    <button data-tab="events" class="htyq-tab-btn">⚡ Chuỗi Sự Kiện</button>
                    <button data-tab="factions" class="htyq-tab-btn">🏛️ Thế Lực</button>
                    <button data-tab="relations" class="htyq-tab-btn">🔗 Quan Hệ</button>
                    <button data-tab="rumors" class="htyq-tab-btn">🗣️ Tin Đồn</button>
                    <button data-tab="economy" class="htyq-tab-btn">💰 Kinh Tế</button>
                    <button data-tab="blackmarket" class="htyq-tab-btn">🕶️ Chợ Đen</button>
                    <button data-tab="reputation" class="htyq-tab-btn">⭐ Danh Tiếng</button>
                    <button data-tab="characters" class="htyq-tab-btn">👥 Trạng Thái Nhân Vật</button>
                    <button data-tab="causal" class="htyq-tab-btn">🔗 Chuỗi Nhân Quả</button>
                    <button data-tab="diplomacy" class="htyq-tab-btn">🤝 Sự Kiện Ngoại Giao</button>
                    <button data-tab="memos" class="htyq-tab-btn">📋 Bản Ghi Nhớ</button>
                    <button data-tab="settings" class="htyq-tab-btn">⚙️ Cài Đặt</button>
                </div>
            </div>
            <div class="htyq-view active" id="htyq-view-dashboard"></div>
            <div class="htyq-view" id="htyq-view-chronicle"></div>
            <div class="htyq-view" id="htyq-view-events"></div>
            <div class="htyq-view" id="htyq-view-factions"></div>
            <div class="htyq-view" id="htyq-view-relations"></div>
            <div class="htyq-view" id="htyq-view-rumors"></div>
            <div class="htyq-view" id="htyq-view-economy"></div>
            <div class="htyq-view" id="htyq-view-blackmarket"></div>
            <div class="htyq-view" id="htyq-view-reputation"></div>
            <div class="htyq-view" id="htyq-view-characters"></div>
            <div class="htyq-view" id="htyq-view-causal"></div>
            <div class="htyq-view" id="htyq-view-diplomacy"></div>
            <div class="htyq-view" id="htyq-view-memos"></div>
            <div class="htyq-view" id="htyq-view-settings"></div>
            <div class="htyq-footer">
                <button id="htyq-evolve-btn" class="htyq-evolve-btn">🌀 Suy Luận Thủ Công Một Vòng</button>
                <button id="htyq-refresh-btn" class="htyq-small-btn" style="background:#3b82f6;">🔄 Làm Mới Bảng Điều Khiển</button>
                <div class="htyq-stats">Vòng: <span id="htyq-round">0</span> | Tiền: <span id="htyq-currency">0 Chưa xác định</span></div>
            </div>
        `;

        const evolveBtn = document.getElementById('htyq-evolve-btn');
        if (evolveBtn) evolveBtn.addEventListener('click', () => {
            if (window.HTYQ_EVOLUTION && window.HTYQ_EVOLUTION.runEvolution) window.HTYQ_EVOLUTION.runEvolution(true);
            else utils.showFloatingWarning('Module suy luận chưa sẵn sàng, vui lòng làm mới trang', true);
        });

        // 手动刷新按钮
        const refreshBtn = document.getElementById('htyq-refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                STATE.loadWorldState();
                refresh();
                utils.showFloatingWarning('Đã tải lại trạng thái thế giới của cuộc trò chuyện hiện tại', false);
            });
        }

        const tabBtns = container.querySelectorAll('.htyq-tab-btn');
        const views = container.querySelectorAll('.htyq-view');
        const mobileSelect = container.querySelector('#htyq-tab-select');
        function switchTab(tabId) {
            currentTab = tabId;
            tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabId));
            views.forEach(view => view.classList.toggle('active', view.id === `htyq-view-${tabId}`));
            if (mobileSelect) mobileSelect.value = tabId;
            renderCurrentTab();
        }
        tabBtns.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
        if (mobileSelect) mobileSelect.addEventListener('change', (e) => switchTab(e.target.value));

        function adjustForMobile() {
            const isM = window.innerWidth < 768;
            const btnDiv = container.querySelector('.htyq-tab-buttons');
            if (isM) {
                if (btnDiv) btnDiv.style.display = 'none';
                if (mobileSelect) {
                    mobileSelect.style.display = 'block';
                    mobileSelect.innerHTML = '';
                    const tabs = ['dashboard','chronicle','events','factions','relations','rumors','economy','blackmarket','reputation','characters','causal','diplomacy','memos','settings'];
                    const labelMap = {
                        dashboard: 'Bảng Điều Khiển',
                        chronicle: 'Biên Niên Sử',
                        events: 'Chuỗi Sự Kiện',
                        factions: 'Thế Lực',
                        relations: 'Quan Hệ',
                        rumors: 'Tin Đồn',
                        economy: 'Kinh Tế',
                        blackmarket: 'Chợ Đen',
                        reputation: 'Danh Tiếng',
                        characters: 'Trạng Thái Nhân Vật',
                        causal: 'Chuỗi Nhân Quả',
                        diplomacy: 'Sự Kiện Ngoại Giao',
                        memos: 'Bản Ghi Nhớ',
                        settings: 'Cài Đặt'
                    };
                    tabs.forEach(t => {
                        const opt = document.createElement('option');
                        opt.value = t;
                        opt.textContent = labelMap[t] || t;
                        if (t === currentTab) opt.selected = true;
                        mobileSelect.appendChild(opt);
                    });
                }
            } else {
                if (btnDiv) btnDiv.style.display = 'flex';
                if (mobileSelect) mobileSelect.style.display = 'none';
            }
        }
        window.addEventListener('resize', adjustForMobile);
        adjustForMobile();
        renderCurrentTab();
    }

    function refresh() { renderCurrentTab(); }
    function setEditingMode(editing) { isEditing = editing; refresh(); }
    function getEditingMode() { return isEditing; }

    return { buildUI, refresh, setEditingMode, getEditingMode };
})();
