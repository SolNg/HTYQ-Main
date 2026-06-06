// Module kết xuất biên niên sử
window.HTYQ_UI_CHRONICLE = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.chronicles.length) {
            container.innerHTML = '<div class="htyq-card">Chưa có ghi chép biên niên sử</div>';
            return;
        }
        container.innerHTML = `<div class="htyq-chronicle-list">${s.chronicles.map(c => `
            <div class="htyq-chronicle-item">
                <div class="htyq-chronicle-title">${escapeHtml(c.title)}</div>
                <div class="htyq-chronicle-content">${escapeHtml(c.content)}</div>
                <div class="htyq-chronicle-date">Vòng thứ ${c.round} · ${new Date(c.timestamp).toLocaleString()}</div>
            </div>
        `).join('')}</div>`;
    }

    return { render };
})();
