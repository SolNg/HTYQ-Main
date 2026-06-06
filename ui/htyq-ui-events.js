// Module kết xuất chuỗi sự kiện
window.HTYQ_UI_EVENTS = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.events.length) {
            container.innerHTML = '<div class="htyq-card">Chưa có chuỗi sự kiện</div>';
            return;
        }
        container.innerHTML = s.events.map(e => {
            const remaining = (e.totalRounds && e.currentRound) ? (e.totalRounds - e.currentRound) : '?';
            return `
                <div class="htyq-event-item">
                    <strong>${escapeHtml(e.name)}</strong> (Lv.${e.level || '?'})<br>
                    Giai đoạn: ${escapeHtml(e.stage || 'Nảy mầm')} (${e.currentRound || 0}/${e.totalRounds || '?'})<br>
                    <span style="color: #fbbf24;">Số vòng truyền dẫn còn lại: ${remaining}</span><br>
                    Điều kiện kích hoạt: ${escapeHtml(e.trigger || 'Chưa rõ')}<br>
                    Mô tả: ${escapeHtml(e.desc || '')}
                </div>
            `;
        }).join('');
    }

    return { render };
})();
