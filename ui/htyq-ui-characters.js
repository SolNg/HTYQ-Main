// Module kết xuất trạng thái nhân vật đã xuất hiện
window.HTYQ_UI_CHARACTERS = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.characterStates.length) {
            container.innerHTML = '<div class="htyq-card">Chưa có trạng thái nhân vật</div>';
            return;
        }
        container.innerHTML = s.characterStates.map(c => `
            <div class="htyq-card">
                <h3>${escapeHtml(c.name)} <span style="color:#fbbf24;">(${escapeHtml(c.importance || 'Bình thường')})</span></h3>
                <div><strong>Trạng thái:</strong> ${escapeHtml(c.status || 'Không rõ')}</div>
                <div><strong>Cảm xúc:</strong> ${escapeHtml(c.emotion || 'Bình tĩnh')}</div>
                <div><strong>Thái độ với người chơi:</strong> ${escapeHtml(c.attitudeToUser || 'Trung lập')}</div>
                <div><strong>Mạng lưới quan hệ:</strong> ${escapeHtml(c.relationshipMap || 'Không có')}</div>
            </div>
        `).join('');
    }

    return { render };
})();
