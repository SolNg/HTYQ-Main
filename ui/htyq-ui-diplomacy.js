// Module kết xuất sự kiện ngoại giao
window.HTYQ_UI_DIPLOMACY = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.diplomaticEvents.length) {
            container.innerHTML = '<div class="htyq-card">Không có sự kiện ngoại giao trong vòng này</div>';
            return;
        }
        container.innerHTML = s.diplomaticEvents.map(e => `
            <div class="htyq-card">
                <h3>${escapeHtml(e.name || 'Sự kiện ngoại giao')}</h3>
                <div>${escapeHtml(e.description || '')}</div>
            </div>
        `).join('');
    }

    return { render };
})();
