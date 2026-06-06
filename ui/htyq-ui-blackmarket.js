// Module kết xuất chợ đen
window.HTYQ_UI_BLACKMARKET = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.blackMarket.length) {
            container.innerHTML = '<div class="htyq-card">Chưa có giao dịch chợ đen</div>';
            return;
        }
        container.innerHTML = s.blackMarket.map(item => `
            <div class="htyq-blackmarket-item">
                <strong>${escapeHtml(item.type)}</strong><br>
                ${escapeHtml(item.description)}<br>
                Giá cả: ${escapeHtml(item.price)} | Rủi ro: ${escapeHtml(item.risk)}
            </div>
        `).join('');
    }

    return { render };
})();
