// Module kết xuất bảng điều khiển
window.HTYQ_UI_DASHBOARD = (function() {
    const STATE = window.HTYQ_STATE;
    const utils = window.HTYQ_UTILS;
    const escapeHtml = utils.escapeHtml;

    function render(container) {
        const s = STATE.worldState;
        const eco = s.economy;
        const currencyDisplay = (eco.currencyName && eco.currencyAmount !== null) 
            ? `${eco.currencyAmount} ${eco.currencyName}` 
            : (eco.currencyName ? `0 ${eco.currencyName}` : 'Tiền tệ chưa xác định');

        container.innerHTML = `
            <div class="htyq-card"><h3>⏰ Thời gian</h3><div>${escapeHtml(s.worldTime || 'Không rõ')}</div></div>
            <div class="htyq-card"><h3>🌍 Tóm tắt trạng thái thế giới</h3><div class="htyq-digest">${escapeHtml(s.worldDigest)}</div></div>
            <div class="htyq-card"><h3>📌 Bầu không khí chung / Sự kiện động lực</h3><div>${escapeHtml(s.overallAtmosphere)} | ${escapeHtml(s.drivingEvent)}</div></div>
            <div class="htyq-card"><h3>😊 Cảm xúc người dân / Tình hình an ninh</h3><div>${escapeHtml(s.citizenMood)} | ${escapeHtml(s.securityStatus)}</div></div>
            <div class="htyq-card"><h3>👁️ Tầng tiếp xúc trực tiếp</h3><div>${escapeHtml(s.directLayer)}</div></div>
            <div class="htyq-card"><h3>🏘️ Tầng khoảng cách gần</h3><div>${escapeHtml(s.nearLayer)}</div></div>
            <div class="htyq-card"><h3>🌄 Tầng khoảng cách xa</h3><div>${escapeHtml(s.farLayer)}</div></div>
            <div class="htyq-card"><h3>🔥 Chuỗi sự kiện đang hoạt động</h3><ul>${s.events.slice(0,5).map(e => {
                const remaining = (e.totalRounds && e.currentRound) ? (e.totalRounds - e.currentRound) : '?';
                return `<li>【${escapeHtml(e.name)}】${escapeHtml(e.stage || 'Nảy mầm')} (Còn ${remaining} vòng) — ${escapeHtml(e.desc || '')}</li>`;
            }).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>📅 Lịch trình sắp tới</h3><ul>${s.upcomingSchedules.map(u => `<li>${escapeHtml(u.time)}：${escapeHtml(u.event)} → ${escapeHtml(u.involved)}</li>`).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>📜 Hồ sơ hành động gần đây của người chơi</h3><ul>${s.recentActions.map(a => `<li>${escapeHtml(a.action)} → Bị ${escapeHtml(a.noticedBy)} chú ý → ${escapeHtml(a.consequence)}</li>`).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>🎲 Sự kiện ngẫu nhiên</h3><ul>${s.randomEvents.map(r => `<li>${escapeHtml(r.description)}</li>`).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>⭐ Danh tiếng</h3><div>Giang hồ:${s.reputation.jianghu} Chính quyền:${s.reputation.official} Dân gian:${s.reputation.folk} Hắc đạo:${s.reputation.underworld}</div><div>Thay đổi: ${escapeHtml(s.reputationChange || 'Không có')}</div></div>
            <div class="htyq-card"><h3>🏛️ Đỉnh cao quyền lực</h3><ul>${s.powerPeaks.map(p => `<li>${escapeHtml(p.name)} (${escapeHtml(p.group)}) — ${escapeHtml(p.personalGoal)}</li>`).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>💰 Tóm tắt kinh tế</h3><div>Tiền của người chơi: ${currencyDisplay}</div><div>Tình hình tài chính: ${escapeHtml(eco.fundsStatus)}</div><div>Xu hướng thị trường: ${escapeHtml(eco.marketTrend)}</div><div>Vật tư quan trọng: ${(eco.keyResources || []).map(k => `${k.name}:${k.status}`).join(', ') || 'Không có'}</div></div>
            <div class="htyq-card"><h3>💬 Thông tin nội bộ</h3><ul>${s.internalMessages.map(m => `<li>【${escapeHtml(m.source)}】${escapeHtml(m.content)} (Sớm hơn ${m.leadRounds} vòng)</li>`).join('') || '<li>Không có</li>'}</ul></div>
            <div class="htyq-card"><h3>📝 Trọng tâm vòng này</h3><div>${escapeHtml(s.roundFocus || 'Không có')}</div></div>
        `;
    }

    return { render };
})();
