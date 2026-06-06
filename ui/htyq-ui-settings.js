// Module cài đặt đầu vào - Tổng hợp các module phụ và cung cấp giao diện thống nhất
window.HTYQ_UI_SETTINGS = (function() {
    // 确保依赖模块已加载（由 main.js 顺序保证）
    const core = window.__HTYQ_UI_SETTINGS_CORE;
    const helpers = window.__HTYQ_UI_SETTINGS_HELPERS;
    const worldbook = window.__HTYQ_UI_SETTINGS_WORLDBOOK;

    async function render(container) {
        if (core && core.render) {
            await core.render(container);
        } else {
            console.error('[HTYQ] Lõi module cài đặt chưa được tải');
            container.innerHTML = '<div class="htyq-card" style="color:red;">Lỗi tải module cài đặt, vui lòng làm mới trang</div>';
        }
    }

    return { render };
})();
