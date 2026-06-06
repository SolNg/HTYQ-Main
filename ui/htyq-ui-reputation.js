// Module kết xuất hệ thống danh tiếng
window.HTYQ_UI_REPUTATION = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        container.innerHTML = `
            <div class="htyq-card">
                <h3>⭐ Danh tiếng bốn chiều</h3>
                <div class="htyq-reputation-grid">
                    <div>Danh tiếng giang hồ: ${s.reputation.jianghu}</div>
                    <div>Đánh giá của chính quyền: ${s.reputation.official}</div>
                    <div>Lời đồn trong dân gian: ${s.reputation.folk}</div>
                    <div>Vị thế hắc đạo: ${s.reputation.underworld}</div>
                </div>
                <div>Thay đổi trong vòng này: ${escapeHtml(s.reputationChange || 'Không có')}</div>
            </div>
        `;
    }

    return { render };
})();
