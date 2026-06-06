// Module kết xuất thế lực
window.HTYQ_UI_FACTIONS = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        if (!s.factions.length) {
            container.innerHTML = '<div class="htyq-card">Chưa có thế lực</div>';
            return;
        }
        container.innerHTML = s.factions.map(f => `
            <div class="htyq-faction-item">
                <strong>${escapeHtml(f.name)}</strong> (Khu vực: ${escapeHtml(f.region || 'Không rõ')})<br>
                Mục tiêu: ${escapeHtml(f.current_goal || 'Không có')}<br>
                Tiến độ: ${escapeHtml(f.progress || 'Không rõ')}<br>
                Gắn kết: ${escapeHtml(f.cohesion || 'Không rõ')} | Tài nguyên: ${escapeHtml(f.resources || 'Không rõ')}<br>
                Quan tâm đến người chơi: ${escapeHtml(f.attention_to_user || 'Không có')}<br>
                Nhân vật cốt lõi: ${escapeHtml(f.core_character || 'Không có')}
            </div>
        `).join('');
    }

    return { render };
})();
