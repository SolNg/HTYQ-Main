// Module kết xuất quan hệ nhóm
window.HTYQ_UI_RELATIONS = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.factionRelations.length) {
            container.innerHTML = '<div class="htyq-card">Chưa có quan hệ nhóm</div>';
            return;
        }
        container.innerHTML = s.factionRelations.map(r => `
            <div class="htyq-relation-item">
                ${escapeHtml(r.factionA)} ↔ ${escapeHtml(r.factionB)}<br>
                Quan hệ: ${escapeHtml(r.relation)} (${r.level || '?'}/8) | Xu hướng: ${escapeHtml(r.trend || 'Ổn định')}
            </div>
        `).join('');
    }

    return { render };
})();
