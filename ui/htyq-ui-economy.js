// Module kết xuất tóm tắt kinh tế (Sửa lỗi witnesses không phải mảng)
window.HTYQ_UI_ECONOMY = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        const eco = s.economy;
        const vis = eco.economyVisibility || {};
        
        // 安全处理 witnesses
        let witnessesText = 'Không có';
        if (vis.witnesses) {
            if (Array.isArray(vis.witnesses)) {
                witnessesText = vis.witnesses.join(', ') || 'Không có';
            } else if (typeof vis.witnesses === 'string') {
                witnessesText = vis.witnesses;
            } else {
                witnessesText = String(vis.witnesses);
            }
        }
        
        const currencyDisplay = (eco.currencyName && eco.currencyAmount !== null) 
            ? `${eco.currencyAmount} ${eco.currencyName}` 
            : (eco.currencyName ? `0 ${eco.currencyName}` : 'Tiền tệ chưa xác định');

        container.innerHTML = `
            <div class="htyq-card"><h3>💰 Tiền của người chơi</h3><div>${escapeHtml(currencyDisplay)}</div><div>Tình hình tài chính: ${escapeHtml(eco.fundsStatus)}</div></div>
            <div class="htyq-card"><h3>📈 Xu hướng thị trường</h3><div>${escapeHtml(eco.marketTrend)}</div></div>
            <div class="htyq-card"><h3>📦 Vật tư quan trọng</h3><ul>${(eco.keyResources || []).map(k => `<li>${escapeHtml(k.name)}: ${escapeHtml(k.status)}</li>`).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>👁️ Khả năng hiển thị sự kiện kinh tế</h3><div>Hành vi: ${escapeHtml(vis.behavior || 'Không có')}</div><div>Có thể thấy: ${vis.visible ? 'Có' : 'Không'}</div><div>Người chứng kiến: ${escapeHtml(witnessesText)}</div><div>Đã tạo tin đồn: ${vis.rumorGenerated ? 'Có' : 'Không'}</div></div>
        `;
    }

    return { render };
})();
