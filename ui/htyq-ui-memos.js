// Trang bản ghi nhớ (Sự kiện chờ bùng nổ, phục bút chờ thu hồi, giá trị quan trọng, huyết thù, v.v.)
window.HTYQ_UI_MEMOS = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        container.innerHTML = `
            <div class="htyq-card"><h3>⏳ Chuỗi sự kiện chờ bùng nổ</h3><ul>${s.pendingEvents.map(e => `<li>${escapeHtml(e)}</li>`).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>📌 Phục bút chờ thu hồi</h3><ul>${s.pendingForeshadowing.map(f => `<li>${escapeHtml(f)}</li>`).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>🔢 Bản ghi nhớ giá trị quan trọng</h3><div>${escapeHtml(s.keyValuesMemo || 'Không có')}</div></div>
            <div class="htyq-card"><h3>🩸 Bản ghi nhớ huyết thù</h3><div>${escapeHtml(s.bloodFeudMemo || 'Không có')}</div></div>
            <div class="htyq-card"><h3>🌍 Bản ghi nhớ nhân vật liên khu vực</h3><div>${escapeHtml(s.crossRegionMemo || 'Không có')}</div></div>
        `;
    }

    return { render };
})();
