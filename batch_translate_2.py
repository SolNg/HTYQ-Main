import os

def replace_in_file(filepath, replacements):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    for old_str, new_str in replacements:
        content = content.replace(old_str, new_str)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

base_dir = r"C:\Users\ADMIN\Downloads\HTYQ-main\HTYQ-main"

api_replacements2 = [
    ("点击关闭", "Nhấp để đóng"),
    ("Prompt 长度:", "Độ dài Prompt:"),
    ("你是活体世界引擎，只返回纯净JSON，不要包含任何额外解释。", "Bạn là Động cơ Thế giới Sống, chỉ trả về JSON thuần túy, không bao gồm bất kỳ lời giải thích bổ sung nào."),
    ("当前环境不支持 generateRaw", "Môi trường hiện tại không hỗ trợ generateRaw"),
    ("原始返回:", "Trả về ban đầu:"),
    ("返回内容不包含有效的JSON对象", "Nội dung trả về không chứa đối tượng JSON hợp lệ"),
    ("调用失败:", "Gọi thất bại:"),
    ("推演 Prompt 长度:", "Độ dài Prompt suy luận:"),
    ("原始返回内容:", "Nội dung trả về ban đầu:"),
    ("解析后的数据:", "Dữ liệu sau khi phân tích:"),
    ("应用数据失败", "Áp dụng dữ liệu thất bại"),
    ("⚠️ 主动接触:", "⚠️ Tiếp xúc chủ động:"),
    ("🔥 主动接触！", "🔥 Tiếp xúc chủ động!"),
    ("世界推演完成", "Suy luận thế giới hoàn tất"),
    ("推演错误:", "Lỗi suy luận:"),
    ("🌍 推演失败 (", "🌍 Suy luận thất bại ("),
    (")，第", "), lần thử lại thứ "),
    ("次重试...", " / "),
    ("【世界大势】", "【Đại thế thế giới】"),
    ("【星象】", "【Chiêm tinh】"),
    ("【声誉】", "【Danh tiếng】")
]
replace_in_file(os.path.join(base_dir, 'evolution', 'htyq-evolution-api.js'), api_replacements2)

settings_replacements2 = [
    ("设置模块核心未加载", "Lõi mô-đun cài đặt chưa được tải"),
    ("设置模块加载失败，请刷新页面", "Tải mô-đun cài đặt thất bại, vui lòng làm mới trang")
]
replace_in_file(os.path.join(base_dir, 'htyq-ui-settings.js'), settings_replacements2)

strategy_replacements2 = [
    ("未加载", "chưa được tải")
]
replace_in_file(os.path.join(base_dir, 'evolution', 'htyq-evolution-strategy.js'), strategy_replacements2)

print("Batch 2 complete.")
