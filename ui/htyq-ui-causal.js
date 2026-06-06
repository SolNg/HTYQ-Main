// Module kết xuất chuỗi nhân quả
window.HTYQ_UI_CAUSAL = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.causalChain.length) {
            container.innerHTML = '<div class="htyq-card">Chưa có theo dõi chuỗi nhân quả</div>';
            return;
        }
        container.innerHTML = s.causalChain.map(c => `
            <div class="htyq-card">
                <h3>🔗 ${escapeHtml(c.rumorOrEvent)}</h3>
                <div><strong>Tiến triển:</strong> ${escapeHtml(c.progress)}</div>
                <div><strong>Biểu hiện vòng này:</strong> ${escapeHtml(c.manifestation)}</div>
            </div>
        `).join('');
    }

    return { render };
})();
