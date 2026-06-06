// Module kết xuất tin đồn
window.HTYQ_UI_RUMORS = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.rumors.length) {
            container.innerHTML = '<div class="htyq-card">Chưa có tin đồn</div>';
            return;
        }
        container.innerHTML = s.rumors.map(r => `
            <div class="htyq-rumor-item">
                <strong>${escapeHtml(r.type || 'Tin đồn')}</strong><br>
                ${escapeHtml(r.content || r.text || '')}<br>
                <small>Phạm vi: ${escapeHtml(r.scope || 'Không rõ')} | Độ tin cậy: ${escapeHtml(r.credibility || 'Không rõ')} | Nguồn gốc: ${escapeHtml(r.source || 'Không rõ')} | Độ nóng: ${escapeHtml(r.heat || 'Trung bình')}</small>
            </div>
        `).join('');
    }

    return { render };
})();
