import os

def replace_in_file(filepath, replacements):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    for old_str, new_str in replacements:
        content = content.replace(old_str, new_str)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

base_dir = r"C:\Users\ADMIN\Downloads\HTYQ-main\HTYQ-main"

main_replacements = [
    ("// 演化主控 - 修复跨聊天污染 + 确保自动推演启动", "// Trình điều khiển chính suy luận - Khắc phục ô nhiễm chéo trò chuyện + Đảm bảo suy luận tự động khởi chạy"),
    ("[HTYQ] 等待策略模块加载...", "[HTYQ] Đang chờ tải mô-đun chiến lược..."),
    ("策略模块加载失败", "Tải mô-đun chiến lược thất bại"),
    ("推演进行中，请稍后", "Suy luận đang diễn ra, vui lòng đợi"),
    ("[HTYQ] 首轮对话尚未完成，跳过自动推演", "[HTYQ] Vòng trò chuyện đầu tiên chưa hoàn thành, bỏ qua suy luận tự động"),
    ("🌍 世界演化中...", "🌍 Thế giới đang tiến hóa..."),
    ("推演彻底失败:", "Suy luận hoàn toàn thất bại:"),
    ("，请检查控制台或手动重试", ", vui lòng kiểm tra bảng điều khiển hoặc thử lại thủ công"),
    ("[HTYQ] 开始同步世界书...", "[HTYQ] Bắt đầu đồng bộ Thế giới thư..."),
    ("[HTYQ] 已清理 ", "[HTYQ] Đã dọn dẹp "),
    (" 个旧世界书", " Thế giới thư cũ"),
    ("读取角色世界书失败", "Đọc Thế giới thư của nhân vật thất bại"),
    ("读取全局世界书失败", "Đọc Thế giới thư toàn cục thất bại"),
    (" || '条目'", " || 'Mục nhập'"),
    ("[HTYQ] 同步完成，导入了 ", "[HTYQ] Đồng bộ hoàn tất, đã nhập "),
    (" 个世界书", " Thế giới thư"),
    ("[HTYQ] 聊天 ID 不匹配，跳过注入", "[HTYQ] ID trò chuyện không khớp, bỏ qua chèn"),
    ("name: '系统'", "name: 'Hệ thống'"),
    ("[HTYQ] 无法注入系统消息：没有可用的方法", "[HTYQ] Không thể chèn tin nhắn hệ thống: Không có phương thức khả dụng"),
    ("[HTYQ] 注入系统消息失败", "[HTYQ] Chèn tin nhắn hệ thống thất bại"),
    ("[HTYQ] injectWorldSummaryToChat 被调用时聊天已切换，跳过", "[HTYQ] injectWorldSummaryToChat được gọi khi trò chuyện đã chuyển đổi, bỏ qua"),
    ("!== '中立'", "!== 'Trung lập'"),
    (" 对主角态度：", " - Thái độ đối với nhân vật chính: "),
    ("江湖声望:", "Danh vọng giang hồ:"),
    (" 官府评价:", " Đánh giá quan phủ:"),
    (" 民间口碑:", " Tiếng tăm dân gian:"),
    (" 黑道地位:", " Vị thế hắc đạo:"),
    ("【待爆发事件】", "【Sự kiện chờ bùng phát】"),
    ("【世界背景】\\n世界大势：", "【Bối cảnh thế giới】\\nĐại thế thế giới: "),
    ("\\n声誉：", "\\nDanh tiếng: "),
    ("人物态度：", "Thái độ nhân vật: "),
    ("[HTYQ] 世界摘要已注入", "[HTYQ] Tóm tắt thế giới đã được chèn"),
    ("[HTYQ] 世界摘要注入失败", "[HTYQ] Chèn tóm tắt thế giới thất bại"),
    ("⚠️ **世界事件爆发**", "⚠️ **Sự kiện thế giới bùng phát**"),
    ("[HTYQ] 已插入待爆发事件", "[HTYQ] Đã chèn sự kiện chờ bùng phát"),
    ("📅 **日程提醒**：", "📅 **Nhắc nhở lịch trình**: "),
    ("，涉及 ", ", liên quan đến "),
    (" || '相关人员'", " || 'Người liên quan'"),
    ("。潜在影响：", ". Ảnh hưởng tiềm năng: "),
    (" || '未知'", " || 'Chưa biết'"),
    ("[HTYQ] 已插入日程提醒", "[HTYQ] Đã chèn nhắc nhở lịch trình"),
    ("!== '无'", "!== 'Không có'"),
    ("🔗 **因果显现**：", "🔗 **Nhân quả hiển hiện**: "),
    ("[HTYQ] 已插入因果显现", "[HTYQ] Đã chèn nhân quả hiển hiện"),
    ("🌫️ **氛围**：你感到有些被忽视，街上的人行色匆匆，没人注意到你。", "🌫️ **Bầu không khí**: Bạn cảm thấy hơi bị phớt lờ, mọi người trên đường vội vã, không ai chú ý đến bạn."),
    ("尽管你躲藏起来，但仇敌的眼线还是找到了你的踪迹！", "Mặc dù bạn đã trốn đi, nhưng tai mắt của kẻ thù vẫn tìm thấy dấu vết của bạn!"),
    ("[HTYQ] 首轮AI回复完成，后续将启用自动推演", "[HTYQ] Phản hồi AI vòng đầu tiên hoàn tất, suy luận tự động sẽ được kích hoạt sau đó"),
    ("[HTYQ] 聊天已加载，等待用户交互", "[HTYQ] Trò chuyện đã tải, chờ người dùng tương tác"),
    ("[HTYQ] 角色卡已切换，同步世界书...", "[HTYQ] Thẻ nhân vật đã chuyển đổi, đồng bộ Thế giới thư..."),
    ("活体引擎事件已绑定到 eventSource", "Sự kiện Động cơ thế giới sống đã được liên kết với eventSource"),
    ("活体引擎事件已绑定到 eventOn", "Sự kiện Động cơ thế giới sống đã được liên kết với eventOn"),
    ("无法绑定自动推演事件，自动推演不可用", "Không thể liên kết sự kiện suy luận tự động, suy luận tự động không khả dụng"),
    ("活体引擎推演模块已启动", "Mô-đun suy luận Động cơ thế giới sống đã khởi chạy")
]

replace_in_file(os.path.join(base_dir, 'evolution', 'htyq-evolution-main.js'), main_replacements)

strategy_replacements = [
    ("// 推演策略模块 - 动态获取 API 和 Prompt 模块", "// Mô-đun chiến lược suy luận - Lấy động API và Mô-đun Prompt"),
    (" 未加载", " chưa được tải"),
    ("API模块不可用", "Mô-đun API không khả dụng"),
    ("Prompt模块不可用", "Mô-đun Prompt không khả dụng"),
    ("构建核心 prompt 失败", "Xây dựng prompt cốt lõi thất bại"),
    ("核心推演", "Suy luận cốt lõi"),
    ("扩展推演", "Suy luận mở rộng"),
    ("推演组:", "Nhóm suy luận:")
]

replace_in_file(os.path.join(base_dir, 'evolution', 'htyq-evolution-strategy.js'), strategy_replacements)

api_replacements = [
    ("// API 调用和重试逻辑", "// Logic gọi API và thử lại"),
    ("使用自定义 API", "Sử dụng API tùy chỉnh"),
    ("提示词已保存", "Đã lưu prompt"),
    ("获取模型失败", "Lấy mô hình thất bại"),
    ("推演调用失败:", "Gọi suy luận thất bại:"),
    ("未配置 Tavern API URL", "Chưa cấu hình Tavern API URL"),
    ("未配置自定义 API 密钥", "Chưa cấu hình Khóa API tùy chỉnh"),
    ("返回数据为空", "Dữ liệu trả về trống"),
    ("JSON 解析失败:", "Phân tích JSON thất bại:")
]

replace_in_file(os.path.join(base_dir, 'evolution', 'htyq-evolution-api.js'), api_replacements)

misc_replacements = [
    ("<!-- API 设置 -->", "<!-- Cài đặt API -->"),
    ("<!-- 引擎设置 -->", "<!-- Cài đặt Engine -->"),
    ("<!-- 推演调用策略选项 - 新增 -->", "<!-- Tùy chọn chiến lược gọi suy luận - Mới -->"),
    ("<!-- 世界书导入管理器 -->", "<!-- Trình quản lý nhập Thế giới thư -->"),
    ("<!-- DLC 开关 -->", "<!-- Cài đặt DLC -->"),
    ("<!-- 数据管理 -->", "<!-- Quản lý Dữ liệu -->")
]

replace_in_file(os.path.join(base_dir, 'ui', 'settings', 'htyq-ui-settings-core.js'), misc_replacements)

helpers_replacements = [
    ("获取世界书名称列表失败", "Lấy danh sách tên Thế giới thư thất bại"),
    ("读取世界书 \"", "Đọc Thế giới thư \""),
    ("\" 失败", "\" thất bại")
]

replace_in_file(os.path.join(base_dir, 'ui', 'settings', 'htyq-ui-settings-helpers.js'), helpers_replacements)

wb_replacements = [
    ("读取角色世界书失败", "Đọc Thế giới thư của nhân vật thất bại"),
    ("读取全局世界书失败", "Đọc Thế giới thư toàn cục thất bại")
]

replace_in_file(os.path.join(base_dir, 'ui', 'settings', 'htyq-ui-settings-worldbook.js'), wb_replacements)

print("Batch translation complete.")
