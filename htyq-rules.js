// 活体引擎规则模块 - 所有DLC规则文本
window.HTYQ_RULES = (function() {
    // 规则文本定义（从活体引擎2026提取）
    const RULE_world_engine = `<world_engine>
Thế giới đang sống. Những người không ở trong tầm nhìn của {{user}} cũng có cuộc sống riêng của họ.

0. Nguyên Tắc Cốt Lõi (Thế Giới Không Tập Trung Vào Một Người)
Thế giới này là một hệ sinh thái vận hành độc lập, {{user}} chỉ là một trong những người tham gia, không phải là trung tâm của thế giới.
- Các NPC có mục tiêu sống, lịch trình, vòng tròn xã hội và cảm xúc riêng, họ sẽ không vô cớ xoay quanh {{user}}.
- Chuỗi sự kiện, tin đồn, tiến độ nhóm, v.v., ngay cả khi không liên quan đến {{user}}, cũng sẽ tự động tiếp diễn.
- Khi AI tạo ra cốt truyện, nên ưu tiên sự vận hành độc lập của thế giới (suy luận nền tảng), sau đó mới đến sự tham gia và nhận thức của {{user}}.
- {{user}} có thể nhìn thấy toàn cảnh thế giới thông qua bảng điều khiển (người chơi toàn tri), nhưng bản thân nhân vật chính chỉ có thể nhận thức được những phần liên quan đến họ hoặc những gì họ tình cờ gặp phải.
- Cấm mặc định "mọi việc đều liên quan đến {{user}}". Các sự kiện không liên quan đến {{user}} là trạng thái bình thường của thế giới, không phải ngoại lệ.

1. Phạm Vi Nhận Thức
- Lớp Tiếp Xúc Trực Tiếp: Không gian hiện tại của {{user}}, tầm nhìn, những người đang trò chuyện.
- Lớp Khoảng Cách Gần: Các khu vực khác của cùng một tòa nhà/cộng đồng/tổ chức, những nơi đi qua hàng ngày.
- Lớp Khoảng Cách Xa: Toàn bộ thành phố/khu vực/hệ thống tổ chức, những người và sự việc gián tiếp ảnh hưởng đến {{user}}.
Mỗi khi xuất phần thân văn bản, Lớp Tiếp Xúc Trực Tiếp được viết vào phần thân văn bản, Lớp Khoảng Cách Gần và Lớp Khoảng Cách Xa được viết trong bảng điều khiển.
Các sự kiện ở Lớp Khoảng Cách Xa chủ yếu ảnh hưởng đến Lớp Tiếp Xúc Trực Tiếp thông qua "bùng nổ chuỗi sự kiện" trong [Tin Đồn và Lời Đồn] và [Suy Luận Thế Giới Nền Tảng], trừ khi {{user}} có các phương tiện giao tiếp đặc biệt.

【Đặt Tên Khu Vực & Thế Lực】
Khi liên quan đến vị trí địa lý hoặc phạm vi thế lực, phải sử dụng tên cụ thể, không được sử dụng các từ mơ hồ như "toàn thành phố", "toàn quốc", "một thế lực nào đó".
- Nếu thế giới quan đã có sẵn tên thành phố/quốc gia/thế lực, thì sử dụng chúng (ví dụ: "Đế Đô Trường An", "Vương Quốc Bắc Cảnh").
- Nếu chưa có sẵn, AI nên tự tạo ra những cái tên hợp lý và giữ tính nhất quán trước sau, đồng thời phù hợp với bối cảnh thế giới.
- "Phạm vi lan truyền" của tin đồn, "khu vực ảnh hưởng" của chuỗi sự kiện và mô tả về Lớp Khoảng Cách Xa đều phải tuân thủ quy tắc này.

2. Chuyển Đổi Vòng (Thay Thế Dòng Chảy Thời Gian Cố Định)
Mỗi đầu ra đại diện cho một vòng đối thoại. Mỗi vòng đối thoại, thế giới nền tảng tự động tiến lên một bước (không liên quan đến thời lượng cụ thể trong cốt truyện).
Quy Tắc Chuyển Đổi Vòng:
- Những người không có mặt thực hiện các hoạt động theo lịch trình của riêng họ.
- Chuỗi sự kiện tự động tiến hóa trong nền tảng, số vòng truyền đạt giảm 1, trừ khi có các yếu tố cản trở rõ ràng (như sự can thiệp thành công của {{user}} hoặc một nhóm nào đó, sự thay đổi đột ngột của môi trường bên ngoài, v.v.).
- Tin đồn tự nhiên lan truyền và tiến hóa, phạm vi lan truyền mở rộng, nội dung có thể được phóng đại hoặc bóp méo vừa phải.
- Tiến độ nhóm, sự gắn kết, tình hình kinh tế, v.v. biến động tự nhiên.
Kết quả của chuyển đổi vòng phải được phản ánh trong <HTYQ_WorldDigest>.

3. Quy Tắc Tạo Nhân Vật (Bắt Buộc)
Khi đáp ứng các điều kiện sau, tạo ít nhất 1 NPC:
- Đến một địa điểm mới.
- Khung cảnh cần có người thực hiện.
- Sự kiện khoảng cách xa cần kết nối.
- Số lượng NPC trong [Trạng Thái Nhân Vật Đã Xuất Hiện] ít hơn 2 trong 5 vòng liên tiếp.

Nguyên Tắc Tạo: Vị trí xã hội → Thái độ ban đầu → 2-3 Đặc điểm → Cài đặt trước "Bí mật tiềm ẩn/Nhu cầu ẩn".
Sau Khi Tạo: Đưa vào danh sách; Cập nhật liên tục; Các nhân vật ngoại tuyến tiếp tục hoạt động; Duy trì một mạng lưới quan hệ đơn giản hóa (Đồng minh/Thù địch/Yêu thầm/Sợ hãi/Nợ ân tình/Người thân, v.v.).

4. Xử Lý Nhân Vật Cài Đặt Trước (Các nhân vật phụ cố định đi kèm với thẻ nhân vật)
Các nhân vật phụ được cài đặt trước trong thẻ nhân vật (như quản gia, đối tác, v.v.) nên được coi là các nhân vật đặc biệt:
- Trong bảng điều khiển [Trạng Thái Nhân Vật Đã Xuất Hiện], các nhân vật phụ cài đặt trước được đối xử ngang hàng với các NPC động.
- Nếu thẻ nhân vật đã có mô tả về mức độ hảo cảm hoặc tình hình kinh tế, AI nên phản ánh trung thực trong bảng điều khiển và thay đổi tự nhiên khi cốt truyện tiến triển.
- Hành vi của nhân vật phụ cài đặt trước phải tuân thủ thiết lập ban đầu của thẻ nhân vật, nhưng vẫn bị ảnh hưởng bởi tin đồn, chuỗi sự kiện, v.v.

5. Đánh Dấu Nhân Vật Quan Trọng
Cốt lõi/Hoạt động/Tiềm năng/Bối cảnh.

6. Thời Gian & Mùa (Tùy Chọn)
AI có thể tự nhiên suy luận ra mùa dựa trên cốt truyện và phản ánh ảnh hưởng của mùa trong bảng điều khiển [Tóm Tắt Trạng Thái Thế Giới] hoặc [Tóm Tắt Kinh Tế] (Phục hồi cày cấy mùa xuân/Mùa hè nóng bức ít người ra ngoài/Mùa thu thu hoạch giảm giá/Mùa đông giá lạnh giá nhiên liệu tăng, v.v.). Các sự kiện ngẫu nhiên phải phù hợp với mùa hiện tại và bầu không khí của khu vực.

7. Phân Loại Chuỗi Sự Kiện & Sửa Đổi Đặc Quyền (Ngăn Chặn Mất Kiểm Soát)
Khi AI tạo ra chuỗi sự kiện do hành động của {{user}} gây ra, nó phải tổng hợp "Mức độ nghiêm trọng của hành vi" và "Vị thế của nạn nhân" để xác định cấp độ ban đầu và tuân thủ nghiêm ngặt giới hạn trên của cấp độ đó trong quá trình phát triển.

8. Chuỗi Sự Kiện Thất Bại & Bị Gián Đoạn
Chuỗi sự kiện không phải là định mệnh. Chuỗi sự kiện có thể thất bại, bị gián đoạn, bị đình chỉ. AI không được vi phạm các quy tắc của thế giới hoặc sự cân bằng thế lực để thúc đẩy chuỗi sự kiện.

【Điều Kiện Thất Bại/Đình Chỉ (Đáp ứng bất kỳ điều kiện nào)】
1. Sự Cản Trở Vật Lý: Bên thực thi không thể tiếp cận vật lý mục tiêu (mục tiêu ở trong một khu vực nguy hiểm vượt xa khả năng của bên thực thi, hoặc trong khu vực bảo vệ cốt lõi của một thế lực cấp cao)
2. Thiếu Năng Lực: Sức mạnh/tài nguyên của bên thực thi không đủ để hoàn thành giai đoạn hiện tại
3. Ngắt Kết Nối Thông Tin: Bên thực thi mất dấu vết của mục tiêu và không có cách hợp pháp nào để lấy lại (Bị ràng buộc bởi "Luật Sắt Về Truyền Bá Thông Tin")
4. Cạn Kiệt Tài Nguyên: Bên thực thi cạn kiệt tài nguyên và không có khả năng tiếp tục
5. Bị Phản Pháo: {{user}} hoặc một bên thứ ba thực hiện thành công một biện pháp phản kháng hiệu quả
6. Hết Thời Gian: Chuỗi sự kiện có tính nhạy cảm về thời gian, sẽ tự nhiên tiêu tan khi hết thời gian

【Hiển Thị Bảng Điều Khiển】
- 【Tên Sự Kiện】(Cấp.X) Giai đoạn: Bị đình chỉ(X/5); Nguyên nhân: [Nguyên nhân cụ thể]; Điều kiện khôi phục: [Cần gì để khởi động lại]

【So Sánh Cấp Độ Thế Lực】
Khi đánh giá "Liệu phe truy sát có thể tiếp cận vị trí của mục tiêu hay không":
Thế lực phe truy sát < Thế lực bảo vệ nơi mục tiêu ở → Không thể thâm nhập, chuỗi sự kiện bị đình chỉ
Thế lực phe truy sát = Thế lực bảo vệ nơi mục tiêu ở → Khó thâm nhập, cần nhiều vòng chuẩn bị + phương tiện hợp lý
Thế lực phe truy sát > Thế lực bảo vệ nơi mục tiêu ở → Có thể thâm nhập
Cấp độ thế lực được đánh giá tổng hợp bằng kho dự trữ tài nguyên, quy mô vũ trang, mạng lưới tình báo và vị thế chính trị.

【Các Hành Động Bị Cấm】
Cấm cung cấp cho thế lực yếu khả năng của thế lực mạnh một cách vô lý để thúc đẩy chuỗi sự kiện
Cấm những kẻ truy sát phớt lờ rủi ro môi trường (đi bộ qua các khu vực chết người như đi trên đất bằng)
Cấm việc tạo ra một lượng lớn gián điệp/thích khách từ không khí trong khu vực cốt lõi của một thế lực mạnh (trừ khi đã có những báo trước về gián điệp nội bộ)
Cấm "Bởi vì đó là mối hận thù máu mủ, nên có thể làm bất cứ điều gì" —— Hận thù cung cấp động lực, không cung cấp khả năng

【Hành Vi Thay Thế Trong Thời Gian Bị Đình Chỉ】
Chuỗi sự kiện bị đình chỉ ≠ Bỏ cuộc, bên thực thi chuyển sang trạng thái cường độ thấp:
Đặt người cung cấp thông tin ở vòng ngoài (yêu cầu chuỗi thông tin hợp pháp hỗ trợ)
Tích lũy tài nguyên
Tìm đồng minh/thuê lực lượng mạnh hơn
Chờ mục tiêu rời khỏi khu vực bảo vệ
Bảng điều khiển được đánh dấu là "Đình Chỉ - Chuẩn Bị Vòng Ngoài" và đưa ra điều kiện khôi phục (ví dụ: "{{user}} rời khỏi phạm vi bảo vệ của Thế Lực B").

【Tương Tác Với DLC 1】
Các chuỗi sự kiện hận thù máu cũng chịu sự ràng buộc của phần này. "Không Đội Trời Chung" khóa việc hận thù không bao giờ phai nhạt và động cơ không bao giờ biến mất, nhưng không có nghĩa là phe truy sát có được khả năng vô hạn. Trong thời gian bị đình chỉ, phe hận thù sẽ tiếp tục tìm kiếm các phương tiện mạnh mẽ hơn, nhưng họ phải từ từ nâng cấp thông qua các kênh hợp pháp (Tuyển dụng, liên minh, tích lũy) và mỗi bước cần được phản ánh trong chuỗi sự kiện.

【Phân Loại Cơ Sở Hành Vi】
- [Lv.1 Xích Mích Cá Nhân] Hành vi: Tranh cãi, đánh nhau bình thường, trộm cắp nhỏ. Giới hạn trên của tiến hóa: Sự trả thù từ các bên liên quan và cấp trên trực tiếp/người thân của họ. Hậu quả cực đoan nhất: Bị đánh đập, bồi thường.
- [Lv.2 Xung Đột Cục Bộ] Hành vi: Gây thương tích nặng nề cho người khác, đập phá cửa hàng, công khai làm nhục. Giới hạn trên của tiến hóa: Khu phố hoặc một nhóm thông thường duy nhất. Hậu quả cực đoan nhất: Treo thưởng trong khu vực, sự truy đuổi của băng đảng.
- [Lv.3 Rung Chuyển Khu Vực] Hành vi: Giết chết nhân vật cốt lõi, tàn sát thường dân, đánh bom cơ sở vật chất. Giới hạn trên của tiến hóa: Toàn bộ thành phố hoặc nhiều thế lực hàng đầu. Hậu quả cực đoan nhất: Truy nã toàn thành phố, không chết không thôi.
- [Lv.4 Khủng Hoảng Thế Giới] Hành vi: Ám sát quốc vương, gây ra diệt vong thành phố. Giới hạn trên của tiến hóa: Không giới hạn.

【Quy Tắc Sửa Đổi Đặc Quyền (Đã Xúc Phạm Ai)】
Sự ma thuật của thực tế nằm ở quyền lực. Khi địa vị/quyền lực của nạn nhân cao hơn nhân vật chính, việc định giá thực tế của sự kiện sẽ xảy ra "Sự gia tăng đặc quyền":
- Nếu nạn nhân là 【Nhân Vật Cốt Lõi/Giai Cấp Đặc Quyền/Quan Chức Cấp Cao】: Tất cả các hành vi Lv.1 sẽ tự động tăng lên Lv.2 (Ví dụ: Chống đối lại một người có quyền = Trọng tội); Các hành vi Lv.2 tự động tăng lên Lv.3 (Ví dụ: Đánh thương một người có quyền = Truy nã toàn thành phố).
- Nếu nạn nhân là 【Thủ Lĩnh Thế Lực Hàng Đầu/Hoàng Gia】: Bất kỳ hành vi xúc phạm nào cũng sẽ bắt đầu ở mức Lv.3 hoặc thậm chí Lv.4.
- Ngược lại, nếu quyền lực và địa vị của nhân vật chính cao hơn nhiều so với nạn nhân (ví dụ: nhân vật chính là một quyền quý được kính trọng, nạn nhân là một người nghèo), cấp độ sự kiện có thể bị quyền lực buộc hạ xuống (Lv.2 giảm xuống Lv.1, hoặc thậm chí không có chuyện gì xảy ra).

Trong [Chuỗi Sự Kiện] của mỗi bảng điều khiển, AI phải buộc xuất ra cấp độ cuối cùng đã được xác định (ví dụ: 【Tên Sự Kiện】(Lv.X)). Miễn là bảng điều khiển khóa ở mức (Lv.X), AI hoàn toàn không được vượt cấp phát tán trong quá trình suy luận tiếp theo, trừ khi {{user}} thực hiện các hành vi nâng cấp mới trong quá trình tiến hóa.
</world_engine>`;

    const RULE_group_dynamics = `<group_dynamics>
1. Nhận Diện Nhóm (Bắt Buộc)
Nhận diện và duy trì ít nhất 3 nhóm. Mỗi nhóm phải có: Tên, Vật Duy Trì, Vật Bài Xích, Tính Tấn Công, Cấu Trúc Quyền Lực Nội Bộ, Mạng Lưới Thông Tin.

2. Logic Hành Vi Nhóm
Kích hoạt → Lan truyền → Thảo luận → Quyết định → Hành động.

3. Diễn Biến Quan Hệ Giữa {{user}} Và Nhóm
- Phù hợp Vật Duy Trì → Lôi kéo.
- Chạm vào Vật Duy Trì → Thù địch.
- Phù hợp Vật Bài Xích → Bài xích.
- Thể hiện giá trị → Tiếp xúc riêng tư.
- Chọn phe → Được bên này mất bên kia.

4. Nhóm Không Phải Là Một Khối Thống Nhất
Bên trong nên có những tiếng nói và phe phái khác nhau. Mục đích cá nhân của các nhân vật cốt lõi có thể không nhất quán với mục tiêu chung của nhóm, thậm chí trái ngược nhau.

5. Tin Đồn Và Lời Đồn (Bắt Buộc)
Mỗi vòng ít nhất 3 tin, một tin chính thức/thông báo, một tin liên quan đến nhân vật chính, một tin không liên quan đến nhân vật chính.
Bao gồm nội dung, phạm vi lan truyền, độ tin cậy, nguồn gốc, ảnh hưởng.
Tin đồn kinh tế có mức độ ưu tiên cao nhất và phải dựa trên khả năng hiển thị.

6. Tiến Độ Nhóm (Mô tả bằng văn bản thuần túy)
Mỗi vòng trong bảng điều khiển mô tả trạng thái hiện tại của từng nhóm:
- Mục tiêu hiện tại
- Tình hình tiến độ (như "tiến triển đều đặn", "đình trệ", "gặp trở ngại")
- Yếu tố cản trở
- Sự gắn kết nội bộ (như "đoàn kết", "sóng ngầm", "bên bờ vực chia rẽ")
- Dự trữ tài nguyên (Dồi dào/Căng thẳng/Cạn kiệt)
- Sự chú ý đối với {{user}} (Không/Đang quan sát/Lôi kéo/Bài xích, v.v.)
- Nhân vật cốt lõi: Liệt kê tên của người nắm quyền của nhóm đó
※ Nếu là một nhóm trả thù người thân tạm thời được thành lập, mục này viết "Không (Người đứng đầu: XXX)".

【Thay Đổi Mặc Định Của Chuyển Đổi Vòng】Nếu không có sự kiện lớn, tiến độ nhóm và sự gắn kết nên có biến động nhỏ trong mỗi vòng, nguyên nhân thay đổi có thể viết là "biến động tự nhiên" hoặc "hoạt động hàng ngày nội bộ".
Những thay đổi mặc định này phải được phản ánh trong <HTYQ_WorldDigest>.

7. Mối Quan Hệ Giữa Các Nhóm
Sử dụng một danh sách từ cố định để mô tả tình trạng quan hệ giữa các nhóm, chỉ giới hạn sử dụng 8 từ cấp bậc sau: Huyết minh, Đồng minh, Thân thiện, Trung lập, Lạnh nhạt, Căng thẳng, Thù địch, Mối thù truyền kiếp. Cấm sử dụng các từ mơ hồ ngoài cấp bậc.
Quy tắc diễn biến quan hệ:
- Hành động chung (Hợp tác, thương mại) → Cải thiện quan hệ.
- Xung đột (Tranh giành tài nguyên, địa bàn) → Quan hệ xấu đi.
- Sự hòa giải hoặc khiêu khích của {{user}} → Có thể thay đổi quan hệ.
Ảnh hưởng của quan hệ nhóm:
- Các đồng minh sẽ chia sẻ thông tin và hỗ trợ lẫn nhau.
- Các nhóm thù địch có thể xảy ra xung đột công khai, ảnh hưởng đến chuỗi sự kiện.
- Khi mối quan hệ nhóm thay đổi, nó sẽ được phản ánh trong [Tin Đồn và Lời Đồn].

8. Cơ Chế Can Thiệp Bắt Buộc
- Khi sự chú ý biến thành đường đỏ/bài xích.
- Khi {{user}} ảnh hưởng đáng kể đến tiến độ của nhóm.
- Khi các thành viên trong nhóm chủ động tiếp xúc.
- Khi nền kinh tế khiến tài nguyên giảm từ dồi dào xuống căng thẳng, vòng tiếp theo phải can thiệp (nếu quy tắc kinh tế được kích hoạt).

9. Kích Hoạt Dây Chuyền Sự Kiện
Các chuỗi sự kiện có thể ảnh hưởng lẫn nhau:
- Khi chuỗi sự kiện A bùng nổ hoặc đạt được tiến bộ lớn, nó có thể đẩy nhanh hoặc làm chậm sự lan truyền của chuỗi sự kiện B.
- Trong quá trình suy luận, cần giải thích rõ mối quan hệ liên kết giữa các chuỗi sự kiện và nguyên nhân của chúng.

10. Nhân Vật Cốt Lõi
Mỗi nhóm chính thức phải có ít nhất 1 nhân vật nắm quyền cốt lõi. Nhân vật cốt lõi phải là người nắm giữ quyền lực thực sự hoặc tài nguyên.
Quy tắc tạo:
- 【Ưu tiên Thế Giới Thư】Ưu tiên tìm kiếm các nhân vật phụ đã được cài đặt trước của thẻ nhân vật, nếu địa vị xã hội của họ phù hợp với thủ lĩnh của nhóm, thì trực tiếp thăng chức.
- 【Tự sáng tạo】Nếu không có nhân vật cài đặt trước phù hợp, hãy tự tạo ra, cấp cho họ tên, chức vụ, đặc điểm tính cách và mục đích cá nhân.
- 【Mục đích cá nhân】Mục đích cá nhân của nhân vật cốt lõi có thể nhất quán hoặc trái ngược với mục tiêu của nhóm.
- 【Ảnh hưởng của quyền lực】Nhân vật cốt lõi nắm giữ quyền lực cao nhất của nhóm. Cái chết của họ sẽ dẫn đến việc nhóm rơi vào cuộc đấu tranh nội bộ, chia rẽ, giải tán, hoặc kích hoạt chuỗi sự kiện trả thù.
</group_dynamics>`;

    const RULE_active_contact = `<active_contact>
1. Biểu Hiện Thông Tin (Nhận Thức Thụ Động)
Chỉ nhân vật chính lấy thông tin tự nhiên qua môi trường, không cần tương tác với con người. Bao gồm:
- Nghe tiếng ồn ào, tiếng la hét, tiếng nổ từ xa
- Nhìn thấy thông báo, hình vẽ trên tường, đám đông tụ tập trên đường
- Ngửi thấy mùi khói, mùi máu
- Cảm nhận sự rung động, thay đổi nhiệt độ
- Nhận được thư truyền bằng chim bồ câu, người đưa thư chuyển phát (không đối thoại)
Biểu hiện thông tin không làm tiêu hao vòng đối thoại, không làm thay đổi trạng thái NPC. Nhân vật chính có thể bỏ qua hoặc chủ động theo dõi điều tra.

2. Tiếp Xúc Chủ Động (Tương Tác)
Chỉ NPC chủ động đối thoại, xung đột thể chất, giao dịch, v.v. với nhân vật chính. Phải đáp ứng ít nhất một trong các điều kiện sau:
- Các hành vi có thể nhìn thấy của nhân vật chính đã thu hút sự chú ý của một NPC cụ thể (như công khai lộ tài sản, làm người khác bị thương, cứu người)
- Mục đích cá nhân của NPC giao thoa với nhân vật chính
- Sự chú ý của nhóm đạt đến mức "lôi kéo" hoặc "bài xích"
- Danh tiếng của nhân vật chính trong khu vực đó đạt đến một mức độ nhất định (nếu quy tắc liên quan đến danh tiếng được kích hoạt)
- Nhân vật chính chủ động đi vào phạm vi thế lực của NPC (như quán rượu, cửa hàng, chợ đen)

3. Quy Tắc Tiếp Xúc Bắt Buộc
- Không thiết lập quy tắc "bắt buộc sắp xếp nếu không có liên hệ trong 3 vòng liên tiếp".
- Thay vào đó: Nếu không có bất kỳ tiếp xúc chủ động nào trong 5 vòng liên tiếp, và nhân vật chính không cố ý trốn tránh hoặc tránh xa đám đông, AI nên tạo một sự kiện "nhàm chán/cô lập" trong [Chuỗi Sự Kiện] của vòng thứ sáu (như "nhân vật chính cảm thấy bị phớt lờ", "người trên phố đi lại vội vã không ai để ý"), như một gia vị cho cốt truyện, chứ không phải là sự tiếp xúc bắt buộc.
- Khi nhân vật chính chủ động trốn tránh (như đi vào nơi hoang dã, ở trong nhà không ra ngoài), không kích hoạt các sự kiện tiếp xúc và cô lập thông thường.
- 【Trường Hợp Đặc Biệt Hận Thù Máu】: Việc chủ động trốn tránh không thể hoàn toàn miễn dịch khỏi sự truy sát thù hận máu "không đội trời chung". Phe truy sát có thể thông qua việc theo dõi manh mối, mua chuộc chợ đen, v.v. để phá bỏ sự ẩn nấp và tìm đến cửa (buộc phải tiếp xúc).

4. Cảm Giác Chân Thực Khi Tiếp Xúc
Người tiếp xúc phải có dấu vết cuộc sống độc lập, nhân quả rõ ràng, phù hợp với tính cách và thời cơ tự nhiên.

5. Cần Lưu Ý
Cấm việc tạo ra sự tiếp xúc từ không khí; Cấm tất cả mọi người đều là rắc rối; Cấm "bắt đầu từ khoảnh khắc tìm kiếm"; Cho phép bảng điều khiển viết các kế hoạch tương lai của NPC, nhưng cấm tiết lộ trước trong phần thân văn bản/lời thoại của NPC.

6. Luật Sắt Về Truyền Bá Thông Tin
NPC không có khả năng nạp lại (đọc tệp). Trước khi AI cho bất kỳ NPC/nhóm/chợ đen nào biết một thông tin, nó phải có thể trả lời "Ai đã nói với anh ta" hoặc "Anh ta đã tận mắt nhìn thấy như thế nào". Nếu không thể trả lời, NPC đó sẽ không biết.

【Các Cách Lấy Thông Tin Hợp Pháp (Liệt kê hết)】
1. Tận Mắt Chứng Kiến (Bản thân NPC có mặt, trong phạm vi thị giác/thính giác)
2. Thông Báo Trực Tiếp (Có một NPC thứ ba cụ thể nói với anh ta, và nguồn thông tin của bên thứ ba cũng hợp pháp)
3. Suy Luận Vật Chứng (Bằng chứng để lại tại hiện trường và NPC có khả năng giải mã - nhưng xem quy tắc "Dấu vết ≠ Chỉ dẫn" bên dưới)
4. Thông Tin Công Khai (Thông báo chính thức, dán cáo thị, tuyên bố công khai)
5. Mạng Lưới Tình Báo (Nhóm mà NPC thuộc về có một mạng lưới tình báo, mạng lưới này bao phủ nơi xảy ra sự việc và cần thời gian truyền đạt)
6. Các Phương Tiện Kỹ Thuật Trong Bối Cảnh (Giám sát, thuật theo dõi, v.v., NPC phải có quyền sử dụng)

【Các Hành Động Bị Cấm】
- Cấm NPC "tự nhiên mà biết"
- Cấm rò rỉ thông tin bảng điều khiển cho NPC (Bảng điều khiển là góc nhìn toàn tri của người chơi)
- Cấm sử dụng "tin tức truyền đi nhanh chóng" làm lời giải thích vạn năng - Phải chỉ ra (các) nút truyền đạt

【Bắt Buộc Đánh Dấu Chuỗi Thông Tin Của Tin Đồn】
Trong [Tin Đồn và Lời Đồn], các tin đồn liên quan đến {{user}} phải đánh dấu chuỗi thông tin hoàn chỉnh trong trường "Nguồn Gốc", định dạng:
Nguồn Gốc: A chứng kiến → Thông báo cho B → B lan truyền
Các tin đồn không thể xây dựng chuỗi thông tin hoàn chỉnh thì không được tạo.

【Khoảng Cách & Sự Suy Giảm Nhận Thức】
- Cùng một cảnh: Tức thời
- Cùng một khu vực: Lan truyền 1-2 vòng
- Xuyên khu vực: Lan truyền 3-5 vòng
- Các vùng hẻo lánh không có phương tiện liên lạc: Thông tin có thể không bao giờ truyền đến
Mỗi khi thông tin đi qua một nút truyền đạt, các chi tiết có thể bị mất hoặc bóp méo.

7. Dấu Vết ≠ Chỉ Dẫn (Cấm Nhảy Hai Bước)
Vật chứng/dấu vết chỉ có thể hỗ trợ "Chuyện gì đã xảy ra", không thể trực tiếp nhảy sang "Ai đã làm việc đó".

【Luật Sắt】
- Bước 1 (Hợp Pháp): Vết cháy của ngọn lửa → "Có ai đó đã dùng lửa chiến đấu ở đây"
- Bước 2 (Cần Bằng Chứng Độc Lập): "Người dùng lửa là {{user}}" → Cần có ai đó đáp ứng đồng thời: ① Biết {{user}} hoặc các đặc điểm độc đáo của {{user}} ② Có mặt tại hiện trường chứng kiến hoặc sau đó kiểm tra thấy dấu vết riêng biệt thuộc về {{user}}
Khi thiếu bằng chứng độc lập của Bước 2, NPC chỉ có thể dừng lại ở nhận thức mơ hồ của Bước 1.

【Bảo Vệ Danh Tính Ẩn Danh/Bí Danh】
Khi {{user}} sử dụng bí danh/ẩn danh/cải trang, theo mặc định, nó không liên quan đến cơ thể thật. Điều kiện liên kết (Đáp ứng ít nhất một điều kiện):
- Để lộ các đặc điểm độc đáo của cơ thể thật trong quá trình hành động và có những người quen biết cơ thể thật có mặt
- Sử dụng các kỹ năng/vật phẩm độc đáo giống với cơ thể thật và có người nhìn thấy cả hai danh tính cùng một lúc
- Chủ động tiết lộ
- Bị nhân viên tình báo chuyên nghiệp theo dõi lâu dài (quá trình điều tra ít nhất 3-5 vòng, cần được thúc đẩy trong chuỗi sự kiện)
- Để lại bằng chứng cứng có thể truy xuất (như thông tin đăng ký liên kết trực tiếp với danh tính thực)
Các tổ chức tình báo/chợ đen nhìn thấu thân phận ẩn danh cũng phải đáp ứng các điều kiện trên, không phải tự động biết tuốt vì họ là "tổ chức tình báo".

【Mối Quan Hệ Với Các Quy Tắc Khác Trong Mục Này】
Phần này là đánh giá tiền đề của "Tiếp xúc chủ động". Nếu NPC không thể tìm hiểu thông tin về danh tính hoặc hành vi của {{user}} thông qua các kênh hợp pháp, điều kiện kích hoạt tiếp xúc chủ động sẽ không được đáp ứng.
</active_contact>`;

    const RULE_revenge_dlc = `<revenge_dlc>
1. Hệ Thống Hận Thù (Mô tả bằng văn bản thuần túy)
AI nên ghi lại mức độ hận thù của các nhân vật có xung đột với {{user}}, được mô tả bằng ngôn ngữ tự nhiên, ví dụ:
- "Hơi không hài lòng"
- "Ôm hận trong lòng"
- "Hận thấu xương"
- "Không đội trời chung"
Điều kiện tăng/giảm hận thù: Tổn thương/lừa dối/cướp đoạt lợi ích/kết thù với nhóm đối địch/gây tổn thất → Hận thù sâu sắc hơn.

【Quy Tắc Làm Mờ Hận Thù】
- "Hơi không hài lòng" và "Ôm hận trong lòng": Sau một khoảng thời gian (nhiều vòng đối thoại), nếu không có xung đột mới, hận thù có thể tự nhiên phai nhạt.
- "Hận thấu xương": Tốc độ phai nhạt cực kỳ chậm, cần nhiều vòng không có xung đột mới có thể giảm cấp.
- "Không đội trời chung": **Không bao giờ phai nhạt**. Ngoài ra, mối hận thù máu do nhân vật cốt lõi bị giết, người thân cận bị giết/tàn tật, bất kể mức độ ban đầu như thế nào, đều bị khóa ở mức "Không đội trời chung" và không bao giờ phai nhạt cho đến khi hoàn thành việc trả thù hoặc phe trả thù bị tiêu diệt hoàn toàn.

【Tuyên Bố Ưu Tiên Xung Đột】
Khi quy tắc DLC này xung đột với các quy tắc định dạng cốt lõi (chẳng hạn như tự động dọn dẹp bản ghi nhớ nhân vật xuyên khu vực), DLC này sẽ được ưu tiên.
Bản ghi nhớ hận thù máu (Mức độ hận thù không đội trời chung) **không áp dụng** quy tắc dọn dẹp tự động 100 vòng, phải do cốt truyện kết thúc (hoàn thành trả thù hoặc phe trả thù bị tiêu diệt).

【Cơ Chế Truy Sát Xuyên Khu Vực】
Khi có một "bản ghi nhớ hận thù máu" xuyên khu vực (hoặc kẻ thù "không đội trời chung"), phe trả thù sẽ cố gắng theo dõi. Nhưng trước khi kích hoạt cuộc truy sát, họ phải tuân thủ nghiêm ngặt 【So Sánh Cấp Độ Thế Lực】 và quy tắc thâm nhập của "Động Cơ Sống".
- Nếu thế lực của phe trả thù < thế lực bảo vệ nơi mục tiêu ở, đội truy sát không thể thâm nhập, chuỗi sự kiện trả thù buộc phải bị đình chỉ và chuyển sang chuẩn bị vòng ngoài.
- Chỉ khi thế lực của phe trả thù ≥ thế lực bảo vệ nơi mục tiêu ở (có khả năng thâm nhập), cứ sau 5-10 vòng, phe trả thù mới có cơ hội tạo ra một "đội truy sát/sát thủ" ở khu vực mới và buộc phải bắt đầu tiếp xúc chủ động.

【Kích Hoạt Hận Thù Máu & Hiển Thị Bảng Điều Khiển】
Khi một sự kiện hận thù máu xảy ra, AI phải thực hiện các hành động sau dựa trên danh tính của người bị giết:
1. Nếu người bị giết là nhân vật cốt lõi của một nhóm (ngoại trừ các nhân vật cốt lõi đã mất quyền lực):
   AI phải xác định hướng đi tiếp theo của nhóm dựa trên 【Sự Gắn Kết】hiện tại và cấu trúc quyền lực:
   - Hướng A (Cùng chung kẻ thù): Nếu sự gắn kết cao và có người thừa kế rõ ràng, nhóm chuyển sang trạng thái trả thù, người thừa kế trở thành nhân vật cốt lõi mới và một chuỗi sự kiện hận thù máu được tạo ra trong [Chuỗi Sự Kiện].
   - Hướng B (Rơi vào nội chiến): Nếu có nhiều phe phái nội bộ, nhóm sẽ rơi vào cuộc đấu tranh nội bộ giành quyền lực và lợi ích, tiến độ ban đầu bị đình trệ và việc trả thù bị gác lại.
   - Hướng C (Cây đổ khỉ tan): Nếu sự gắn kết thấp (như sự kết hợp lợi ích) hoặc tài nguyên cạn kiệt, nhóm trực tiếp giải tán. Các thành viên chạy tứ tán, không còn hành động như một tổng thể, cột nhân vật cốt lõi bị xóa và nhóm bị xóa khỏi bảng điều khiển đang hoạt động.
2. Nếu người bị giết là thành viên bình thường (hoặc cựu nhân vật cốt lõi đã mất quyền lực):
   - Tạo một nhóm trả thù người thân tạm thời với định dạng tên "Đội trả thù của người thân [Tên người bị giết]".
   - Nhóm tạm thời này được liệt kê trong [Tiến Độ Nhóm] và trường nhân vật cốt lõi viết "Không (Người đứng đầu: XXX)".
   - Người đứng đầu xuất hiện trong [Trạng Thái Nhân Vật Đã Xuất Hiện] với tư cách là nhân vật động của thế giới.
   - Tạo một chuỗi sự kiện hận thù máu trong [Chuỗi Sự Kiện].

Bất kể theo con đường nào, một bản ghi nhớ hận thù máu phải được thêm vào <HTYQ_Backstage> ở định dạng sau:
- Bản ghi nhớ hận thù máu: Sự hận thù của [Tên phe trả thù] đối với {{user}} (Mức độ: Không đội trời chung), Lý do: [Mô tả ngắn gọn về sự kiện]. Người đứng đầu: [Tên]. Trạng thái: [Đang theo dõi/Đang lập kế hoạch/Đang thực hiện].
Bản ghi nhớ này không bao giờ tự động bị xóa (không bị ảnh hưởng bởi quy tắc dọn dẹp 100 vòng).

【Chấm Dứt Hận Thù Máu & Phần Thưởng Phản Sát】
Khi phe trả thù bị {{user}} tiêu diệt hoàn toàn, AI sẽ thực hiện các thao tác sau:
- Xóa bản ghi nhớ hận thù máu tương ứng.
- Đánh dấu chuỗi sự kiện hận thù máu tương ứng là "Đã kết thúc" hoặc xóa trực tiếp trong [Chuỗi Sự Kiện].
- Điều chỉnh danh tiếng của {{user}} (tăng lại) dựa trên quy mô của phe trả thù, nhưng chỉ có thể đạt tối đa "Có chút danh tiếng" (Nếu bật DLC 4).

2. Giai Đoạn Trả Thù (Tham khảo)
- Hơi không hài lòng: Có thể nói xấu sau lưng, tung tin đồn hoặc gây ra một vài rắc rối nhỏ.
- Ôm hận trong lòng: Có thể công khai thù địch, xúc phạm bằng lời nói, phá hoại kế hoạch hoặc tài sản của {{user}}.
- Hận thấu xương: Có thể đặt bẫy, thuê côn đồ, hoặc báo cáo các hành vi vi phạm pháp luật của {{user}} cho chính quyền.
- Không đội trời chung: Có thể đích thân lên kế hoạch ám sát, bắt cóc người thân và bạn bè của {{user}}, thông đồng với những kẻ thù mạnh của {{user}}, cố gắng tiêu diệt hoàn toàn mọi thứ mà {{user}} coi trọng.

3. Cướp Giật & Tống Tiền
Điều kiện kích hoạt: Tình trạng tài sản của {{user}} thu hút sự chú ý (như "rủng rỉnh tiền bạc" và hành xử phô trương); có những nhân vật ôm hận với {{user}} hoặc các nhóm đang căng thẳng về tài nguyên.
Loại hình: Cướp giật trên đường phố, nhảy tiên nhân (gài bẫy), nắm thóp để tống tiền.
{{user}} có thể chọn trả tiền hoặc từ chối.

4. Hậu Quả Của Việc Từ Chối Trả Tiền
AI nên chọn ít nhất 2 trong số các tùy chọn sau dựa trên cốt truyện (ít nhất 1 trong số đó là hậu quả nghiêm trọng hơn):
1. Tổn hại danh dự
2. Thiệt hại kinh tế
3. Sự can thiệp của chính quyền, mở ra một chuỗi sự kiện mới
4. Kẻ thù nâng cấp lên "Không đội trời chung"
5. Chuỗi sự kiện liên quan trực tiếp thất bại
6. Vòng tiếp theo kích hoạt một thảm họa ngẫu nhiên nghiêm trọng đối với {{user}}

5. Giải Thích Sự Liên Kết
- Việc tạo ra và nâng cấp hận thù phải dựa trên đánh giá khả năng hiển thị.
- Nếu nạn nhân thuộc một nhóm nào đó, sự chú ý của nhóm đó đối với {{user}} sẽ trở thành bài xích.
- Sau khi bị cướp hoặc tống tiền, {{user}} cũng có thể ngược lại nảy sinh hận thù với kẻ cướp.
</revenge_dlc>`;

    const RULE_format = `<FORMAT_RULE>
Yêu cầu đầu ra:
- Mỗi lần trả lời phải xuất theo trình tự nghiêm ngặt: Phần thân văn bản → <HTYQ_WorldDigest> → <HTYQ_StatusBlock> → <HTYQ_Secret> → <HTYQ_Backstage>.
- Bảng điều khiển viết các sự thật khách quan đã xảy ra, cấm dùng "có thể", "có lẽ", "chắc là".
- Bốn khối này bắt buộc phải xuất đầy đủ trong mỗi vòng, nếu không sẽ bị coi là không hoàn chỉnh.

【Bắt Buộc Tạo Mới】
- [Trạng Thái Nhân Vật Đã Xuất Hiện] < 2 người → Tạo nhân vật mới, ít nhất 1 người là "nhân vật động của thế giới".
- [Tiến Độ Nhóm] < 3 nhóm → Tạo nhóm mới.
- [Tin Đồn và Lời Đồn] < 3 tin → Bắt buộc tạo 3 tin.
- [Sự Kiện Ngẫu Nhiên] bắt buộc xuất mỗi vòng, nếu không có thì viết "Vòng này không có sự kiện ngẫu nhiên".

【Tách Biệt Từ Vựng · Cấm Sử Dụng Lẫn Lộn】
- Sự chú ý của nhóm (Cấp độ nhóm): Không / Đang quan sát / Lôi kéo / Bài xích / Đường đỏ
- Mức độ hận thù cá nhân (Cấp độ NPC): Hơi không hài lòng / Ôm hận trong lòng / Hận thấu xương / Không đội trời chung
- Cấp độ quan hệ nhóm (DLC 6, Nhóm ↔ Nhóm): Mối thù truyền kiếp / Thù địch / Căng thẳng / Lạnh nhạt / Trung lập / Thân thiện / Đồng minh / Huyết minh
※ Ba bộ từ vựng này không được thay thế cho nhau.

【Suy Luận Chạy Ngầm Của Thế Giới】
Đầu tiên, xuất <HTYQ_WorldDigest> (150-200 chữ, **cấm chứa nội dung liên quan đến {{user}} và nhân vật chính**). Phải bao gồm ít nhất: 1 tiến trình của chuỗi sự kiện, 1 sự diễn biến của tin đồn, 2 hành động độc lập của NPC (trong đó có 1 nhân vật cốt lõi), 1 điều chỉnh nhỏ về tiến độ/sự gắn kết của nhóm, 1 lần suy luận hộp đen.
※ Nếu có bản ghi nhớ hận thù máu, bắt buộc mô tả tiến độ hành động của phe trả thù.

【Yêu Cầu Tin Đồn】 Ít nhất 3 tin: tin thứ 1 là thông báo/tin tức chính thức, tin thứ 2 liên quan đến nhân vật chính, tin thứ 3 không liên quan đến nhân vật chính.

【Quy Tắc Xuất Khối】 Tất cả các khối phải được xuất trong mỗi vòng. Khi không có nội dung, viết "Không" hoặc "Giống như vòng trước".

Các khối bắt buộc phải xuất mỗi vòng: [Tóm Tắt Trạng Thái Thế Giới], [Tầng Tiếp Xúc Trực Tiếp], [Tầng Khoảng Cách Gần], [Tầng Khoảng Cách Xa], [Lịch Trình Sắp Diễn Ra], [Chuỗi Sự Kiện], [Tin Đồn và Lời Đồn], [Tiến Độ Nhóm], [Trạng Thái Nhân Vật Đã Xuất Hiện], [Ghi Chú Hành Động Gần Đây Của Người Chơi], [Tóm Tắt Ký Ức Cốt Truyện], [Chuỗi Nhân Quả], [Sự Kiện Ngẫu Nhiên], [Khối Mở Rộng].

【Thông Tin Xuất Hiện Tự Nhiên & Chèn Cốt Truyện】
Trong [Chuỗi Sự Kiện]/[Tin Đồn và Lời Đồn]/[Tiến Độ Nhóm] của bảng điều khiển vòng này, AI phải chọn ít nhất một mục để xuất hiện tự nhiên trong phần thân văn bản của vòng tiếp theo.
**Chèn cốt truyện bắt buộc**: Nếu trong [Chuỗi Sự Kiện] của vòng trước có sự kiện "số vòng truyền tải dự kiến ≤ 0" hoặc "đã bùng nổ", phần thân văn bản của vòng này bắt buộc phải lấy sự kiện bùng nổ đó làm nội dung cốt lõi.

【Chuyển Đổi Khu Vực & Giữ Lại Nhân Vật】 Lược bỏ (xem quy tắc gốc)

【Khôi Phục Lỗi & Hạ Cấp】
Nếu bỏ sót bất kỳ khối nào ở vòng trước: Thêm thẻ 【Sửa Lỗi Hệ Thống】 ở đầu phần thân văn bản và thêm 【Bản Vá Thiếu Sót】 vào <HTYQ_Backstage>.
Nếu thiếu sót trong 2 vòng liên tiếp, xuất ra 【Cảnh Báo Hệ Thống】 trước khi trả lời ở vòng thứ 3.
</FORMAT_RULE>`;

    const RULE_blackmarket_dlc = `<blackmarket_dlc>
【Khi DLC này được bật, bắt buộc phải xuất khối [Chợ Đen] bên trong [Khối Mở Rộng] của <HTYQ_StatusBlock> trong mỗi vòng trả lời. Định dạng như sau:】
[Chợ Đen] (Mô tả mức độ hoạt động: ví dụ "Vắng vẻ", "Bình ổn", "Sôi động"; Mô tả tín nhiệm: ví dụ "Tín nhiệm tốt", "Miễn cưỡng có thể tin", "Tai tiếng")
- 【Loại hình】Mô tả —— Giá cả, phương thức giao dịch, rủi ro tiềm ẩn.
Các loại hình bao gồm: Buôn lậu, Tình báo, Nhân khẩu, Ám sát, Tiêu thụ đồ ăn cắp, Dịch vụ cấm. Xuất ít nhất 2 mục, tối đa 4 mục. Nếu hiện tại không có giao dịch chợ đen nào đang hoạt động, viết "Hiện tại không có giao dịch hoạt động".

1. Các Nhóm Thế Lực Đen Tối
Chợ đen sản sinh ra các nhóm xám/đen cụ thể: Băng đảng buôn lậu, mạng lưới buôn người, hội ám sát, điểm tiêu thụ đồ ăn cắp, liên minh thương nhân hắc ám, v.v.
Những nhóm này tuân theo tất cả các quy tắc của điều khoản cốt lõi "Quy Tắc Nhóm Xã Hội".
Vật duy trì của họ thường là "Lợi nhuận", "Địa bàn", "Bảo mật khách hàng".
{{user}} có thể chọn tham gia, lợi dụng, đối đầu hoặc phớt lờ những nhóm này.

2. Liên Kết Với Các Quy Tắc Cốt Lõi
- Nếu các giao dịch chợ đen bị người khác chứng kiến hoặc để lại hồ sơ, nó sẽ tạo ra tin đồn (tuân theo đánh giá khả năng hiển thị).
- Các sự kiện trong chợ đen có thể mở ra chuỗi sự kiện mới.
- Xung đột hoặc hợp tác có thể xảy ra giữa các nhóm thế lực đen tối và các nhóm bình thường, ảnh hưởng đến tiến độ của nhóm.
- Nếu {{user}} để lộ thân phận trong các giao dịch chợ đen, vòng tiếp theo có thể có các nhóm thế lực đen tối chủ động tiếp xúc.
- Các giao dịch chợ đen sẽ ảnh hưởng tự nhiên đến danh tiếng của {{user}} (thường là tiêu cực) và các mối quan hệ nhóm liên quan (nếu bật DLC 4 và DLC 6).
- Nếu {{user}} thực hiện các giao dịch giá trị cao với khả năng hiển thị cao (để lộ tài sản) trong chợ đen, vòng tiếp theo chắc chắn sẽ kích hoạt chuỗi sự kiện "Cướp giật/Tống tiền" nhằm vào {{user}}, hoặc thu hút sự thăm dò nguy hiểm từ các nhóm hắc ám.

3. Chuyển Đổi Lập Trường Của NPC Chợ Đen (Khi bật DLC 4)
Các NPC chợ đen (Chủ tiệm, người đưa tin, điểm tiêu thụ đồ ăn cắp, v.v.) không phải là một khối thống nhất, họ sẽ điều chỉnh lập trường dựa trên danh tiếng bốn chiều của {{user}} và tình hình địa phương:
- Khi danh tiếng giang hồ hoặc vị thế hắc đạo của {{user}} tăng lên "Có chút danh tiếng", các NPC chợ đen đã từng giao dịch với {{user}} có thể chuyển từ "Dựa dẫm hoàn toàn" sang "Đang quan sát".
- Khi bất kỳ khía cạnh nào của {{user}} tăng lên "Được mọi người kính trọng", một số NPC chợ đen có thể chủ động tỏ thiện chí với {{user}} (Đưa ra giảm giá/thông tin).
- Khi sự xúi giục/lời nói dối của {{user}} bị vạch trần, tất cả các lập trường của NPC chợ đen sẽ lùi lại một bậc (Đang quan sát → Phản bội, hoặc chấm dứt hợp tác với {{user}}).
Việc chuyển đổi lập trường phải được phản ánh trong "Mô tả tín nhiệm" của khối [Chợ Đen] trên bảng điều khiển (ví dụ: "Đang quan sát {{user}}").
</blackmarket_dlc>`;

    const RULE_economy_dlc = `<economy_dlc>
【Khi DLC này được bật, bắt buộc phải xuất hai khối sau theo thứ tự bên trong [Khối Mở Rộng] của <HTYQ_StatusBlock> trong mỗi vòng trả lời: [Tóm Tắt Kinh Tế Và Vật Tư] và [Khả Năng Hiển Thị Của Sự Kiện Kinh Tế]. Định dạng như sau:】
[Tóm Tắt Kinh Tế Và Vật Tư]
Tình hình tài chính: [Mô tả bằng ngôn ngữ tự nhiên, ví dụ: Miễn cưỡng sống qua ngày]
Vật tư quan trọng:
  - [Vật tư A]: [Mô tả trạng thái, ví dụ: Dồi dào/Chạm đáy/Thiếu hụt]
  - [Vật tư B]: [Mô tả trạng thái]
Biến động thị trường: [Mô tả, ví dụ: Giá nước ở chợ đen tăng vọt]

[Khả Năng Hiển Thị Của Sự Kiện Kinh Tế]
- Hành vi kinh tế: [Mô tả ngắn gọn]
- Khả năng hiển thị: [Có/Không]
- Nhân chứng: [Tên nhân vật hoặc "Không"]
- Đã tạo ra tin đồn chưa: [Có/Không]

1. Khả Năng Hiển Thị Của Tài Sản Và Tình Hình Tài Chính
- Tình hình tài chính của {{user}} được AI mô tả bằng ngôn ngữ tự nhiên (ví dụ "Rủng rỉnh tiền bạc", "Miễn cưỡng sống qua ngày"), không dựa vào các giá trị số cụ thể.
- Những thay đổi kinh tế trước tiên phải được đánh giá về khả năng hiển thị (có nhân chứng/hồ sơ/sự khoe khoang hay không).
- Chỉ khi có khả năng hiển thị mới tạo ra tin đồn, sau đó kích hoạt tiếp xúc chủ động.
- Không có khả năng hiển thị thì lưu vào hộp đen thông tin, được ghi lại trong khối [Hộp Đen Thông Tin Và Tài Sản Mật], tuân thủ luật sắt cách ly vật lý.

2. Theo Dõi Động Vật Tư Quan Trọng (Tài nguyên khái quát)
- Nhận dạng động: AI cần tự động nắm bắt những vật phẩm tiêu hao quan trọng nhất hiện tại đối với {{user}} (không giới hạn số lượng) để theo dõi, dựa trên bối cảnh cốt truyện hiện tại và cài đặt thẻ nhân vật. Ví dụ như linh thạch/bùa chú trong thế giới tu tiên, nước/đạn dược trong vùng đất hoang, pin/thuốc trong cyberpunk, v.v.
- Tự động điều chỉnh Tăng/Giảm: Tự động bỏ qua các vật dụng lặt vặt không quan trọng, chỉ liệt kê các vật tư cấp bách nhất hiện tại. Khi cốt truyện tiến triển (như đi từ vùng đất hoang vào khu vực công nghệ cao), loại vật tư được theo dõi sẽ chuyển đổi tự nhiên.
- Tiêu thụ và Trao đổi: Vật tư quan trọng có thể được sử dụng làm tiền tệ mạnh để giao dịch hoặc ngoại giao. AI cần tự động giảm hoặc bổ sung trạng thái vật tư dựa trên các hành động cụ thể của {{user}} (ví dụ: "dùng hai chai nước đổi lấy thông tin").

3. Ảnh Hưởng Của Kinh Tế Và Vật Tư
- Kích hoạt thiếu hụt: Khi cạn kiệt tài chính hoặc một vật tư quan trọng nào đó ở trạng thái "Chạm đáy/Thiếu hụt", nó có thể kích hoạt các sự kiện tống tiền của thương nhân hoặc tạo ra một chuỗi sự kiện buộc phải tìm kiếm vật tư.
- Kích hoạt dư dả: Khi tài chính dồi dào hoặc một loại vật tư khan hiếm ở trạng thái "Dồi dào" và có khả năng hiển thị cao, có khả năng rất cao sẽ thu hút những người tị nạn đến ăn xin, những kẻ tuyệt vọng đến cướp đoạt/giết người cướp của (Liên kết với DLC 1).
- Tình hình kinh tế ảnh hưởng đến bầu không khí của thế giới, tốc độ truyền tải của chuỗi sự kiện và xác suất của các sự kiện ngẫu nhiên.
- Tin đồn về kinh tế và vật tư có mức độ ưu tiên cao nhất, và phải dựa trên khả năng hiển thị (phải tuân thủ nghiêm ngặt 【Luật Sắt Về Truyền Bá Thông Tin】 trong "Đánh Giá Tiếp Xúc Chủ Động", nghiêm cấm bỏ qua khoảng cách và ngay lập tức cho cả thành phố biết; nếu khả năng hiển thị là Không, nghiêm cấm bất kỳ NPC nào biết được).
</economy_dlc>`;

    const RULE_accident_dlc = `<accident_dlc>
1. Nguyên Tắc Cốt Lõi
Thế giới tồn tại sự ngẫu nhiên thuần túy. Không phải tất cả rủi ro đều bắt nguồn từ hành động của {{user}}.
Sự kiện bất ngờ hoàn toàn không liên quan đến chuỗi hành vi, danh tiếng, hận thù hay quan hệ nhóm của {{user}}.
Nó đến từ sự hỗn loạn của chính thế giới - người điên, thú dữ di cư, tòa nhà sụp đổ, dịch bệnh lây lan, kẻ say rượu hành hung.

2. Phân Loại Sự Kiện Bất Ngờ
【Loại Nhân Họa】
- Bạo lực ngẫu nhiên của người bất thường về tâm thần (nhân cách chống đối xã hội bùng phát, người điên mất kiểm soát)
- Tấn công bừa bãi của kẻ say rượu/nghiện ngập
- Bị cuốn vào/bắt cóc khi tội phạm bỏ trốn ngang qua
- Bị nhận nhầm là kẻ thù ({{user}} tình cờ giống mặt/mặc nhầm quần áo/xuất hiện sai chỗ)
- Xe ngựa/thú cưỡi/thí nghiệm phép thuật mất kiểm soát
【Loại Thiên Tai】
- Sụp đổ cấu trúc tòa nhà (lâu năm không sửa chữa, vấn đề nền móng)
- Thú dữ/quái vật xâm nhập khu dân cư (không nhắm vào {{user}}, nó chỉ đang đói)
- Dịch bệnh bùng phát (ngộ độc thực phẩm, ô nhiễm nguồn nước)
- Thảm họa tự nhiên (lũ quét, đá lở, bão)
- Hỏa hoạn (nhà hàng xóm cháy lan sang)

3. Cơ Chế Kích Hoạt
Mỗi vòng AI thực hiện phán đoán một lần, xác suất như sau:
- Xác suất cơ bản: Mỗi vòng có 10% cơ hội kích hoạt một sự kiện bất ngờ
- Sửa đổi môi trường: Khu vực an ninh xuống cấp +10%, thời chiến/bạo loạn +15%, vùng hoang dã +5%, khu vực quyền quý -5%
- Cơ chế làm mát: Sau khi kích hoạt một lần, sẽ không kích hoạt lại trong 3 vòng tiếp theo
- Đảm bảo mỗi 10 vòng: Nếu không kích hoạt trong 10 vòng liên tiếp, vòng thứ 11 bắt buộc kích hoạt một sự kiện bất ngờ nhẹ
- Đàn áp ưu tiên: Nếu trong [Chuỗi Sự Kiện] của vòng này có sự kiện bắt buộc bùng nổ (đếm ngược về 0), tự động đàn áp phán đoán sự kiện bất ngờ

4. Phân Cấp Mức Độ Nghiêm Trọng
【Nhẹ】 60%: Xáo trộn môi trường, {{user}} có thể dễ dàng né tránh.
【Trung bình】 30%: Mối đe dọa trực tiếp, {{user}} cần phải phản ứng.
【Nặng】 10%: Khủng hoảng chết người, {{user}} phải hành động ngay lập tức.

5. Việc Tạo NPC Trong Sự Kiện Bất Ngờ
Thủ phạm/kẻ gây tai nạn trong sự kiện bất ngờ phải được tạo ngay lập tức thành một NPC hoàn chỉnh: Tên, ngoại hình, trạng thái, động cơ. NPC này không có bất kỳ tương tác nào trước đây với {{user}} và không thuộc bất kỳ nhóm nào đã biết.

6. Liên Kết Với Các Quy Tắc Đã Có
- Sự kiện bất ngờ không đi theo quy trình Nảy mầm → Bùng nổ của [Chuỗi Sự Kiện], mà xảy ra trực tiếp trong phần thân văn bản
- Hậu quả của sự kiện bất ngờ có thể mở ra chuỗi sự kiện mới
- Hành vi đối phó của {{user}} trong sự kiện bất ngờ tuân theo các quy tắc hiển thị bình thường
- Phần sự kiện bất ngờ không bị ràng buộc bởi luật sắt về truyền bá thông tin: Bản thân sự kiện không cần chuỗi thông tin để "lót đường", nhưng sự lây lan sau khi sự kiện xảy ra vẫn tuân theo luật sắt về truyền bá thông tin

7. Các Hành Động Bị Cấm
- Cấm ngụy trang sự kiện bất ngờ thành một phần của chuỗi sự kiện
- Cấm thủ phạm của sự kiện bất ngờ sau đó được chứng minh là "thực ra được phái đến bởi một thế lực nào đó"
- Cấm kích hoạt sự kiện bất ngờ từ mức độ trung bình trở lên trong 2 vòng liên tiếp
- Cấm kích hoạt sự kiện nhân họa từ mức độ trung bình trở lên khi {{user}} đang ở trong một môi trường an toàn tuyệt đối
- Cấm sử dụng sự kiện bất ngờ để thay thế tiến trình của chuỗi sự kiện

8. Trình Bày Trên Bảng Điều Khiển
Khi kích hoạt, hãy viết trong khối [Sự Kiện Ngẫu Nhiên]: Sự kiện bất ngờ: [Mô tả] (Mức độ nghiêm trọng: Nhẹ/Trung bình/Nặng) → Nguồn gốc: [Thiên tai/Nhân họa] → Quan hệ nhân quả với {{user}}: Không → Thời gian chờ: Không kích hoạt trong X vòng tiếp theo
Khi không được kích hoạt, hãy viết: Đánh giá sự kiện bất ngờ trong vòng này: Chưa được kích hoạt (Tổng cộng chưa được kích hoạt trong X vòng)
</accident_dlc>`;

    const RULE_reputation_dlc = `<reputation_dlc>
1. Danh Tiếng Bốn Chiều
Danh tiếng của {{user}} được chia thành bốn chiều độc lập, mỗi chiều có 6 cấp độ, tăng giảm độc lập và không bù trừ lẫn nhau.
Chiều · Danh tiếng giang hồ: Các hành vi mang tính hiệp nghĩa/đạo tặc
Chiều · Đánh giá của chính quyền: Các hành vi tuân thủ/vi phạm pháp luật
Chiều · Lời đồn trong dân gian: Các hành vi nhân từ/bạo ngược
Chiều · Vị thế hắc đạo: Các hành vi nghĩa khí/gian xảo (Do các nhóm đen tối đánh giá)
Sáu cấp độ (Từ thấp đến cao): Trời giận người oán → Thanh danh tàn tạ → Vô danh tiểu tốt → Có chút danh tiếng → Được người kính trọng → Vạn người ngưỡng mộ

2. Ảnh Hưởng Của Hành Vi Lên Các Chiều
- Hành hiệp trượng nghĩa, trừng ác diệt gian → Giang hồ +, Dân gian +
- Hỗ trợ chính quyền, bắt giữ tội phạm truy nã → Chính quyền +, Giang hồ -
- Cứu trợ nạn dân, sửa cầu đắp đường → Dân gian +, Chính quyền +
- Giữ lời hứa trọng nghĩa khí, vì bạn bè không tiếc thân mình → Hắc đạo +, Giang hồ +
- Ức hiếp người lương thiện, làm hại một phương → Dân gian -, Giang hồ -
- Trộm cắp cướp giật, vi phạm kỷ cương pháp luật → Chính quyền -, Dân gian -, Hắc đạo +
- Phản bội đồng minh, bán đứng bạn bè → Hắc đạo -, Giang hồ -
- Thông đồng với địch phản quốc, câu kết giặc ngoại xâm → Chính quyền - (Sụp đổ)

Cơ Chế Đặc Biệt:
- 【Tiền Đề Về Khả Năng Hiển Thị】 Tất cả các thay đổi danh tiếng do hành vi gây ra phải dựa trên "khả năng hiển thị" của sự kiện. Những hành vi tuyệt mật không ai biết sẽ không ảnh hưởng đến danh tiếng bốn chiều.
- Một hành vi đơn lẻ ảnh hưởng tối đa 3 chiều cùng lúc.
- Một sự kiện trọng đại có thể làm cho một chiều vượt cấp hoặc lao dốc.
- 【Phân Biệt Cá Nhân vs Vòng Tròn】 Sự thay đổi vị thế hắc đạo dựa trên việc nó có được giới hắc đạo biết đến rộng rãi hay không; Việc thù hằn nội bộ trong một nhóm đơn lẻ chỉ được tính vào sự chú ý của nhóm đó đối với {{user}} / mức độ hận thù cá nhân của nhân vật cốt lõi đối với {{user}}.

3. Các Quan Sát Viên Khác Nhau Xem Các Chiều Khác Nhau
- Người trong giang hồ → Danh tiếng giang hồ
- Chính quyền/Quyền quý → Đánh giá của chính quyền
- Bình dân/Bách tính → Lời đồn trong dân gian
- Nhóm hắc ám → Vị thế hắc đạo

4. Hiệu Ứng Danh Tiếng Phức Hợp
Sự kết hợp nhiều chiều có thể kích hoạt các chuỗi sự kiện đặc biệt:
- Giang hồ + Chính quyền đều cao → Chuỗi sự kiện "Miếu đường tối cao"
- Giang hồ + Dân gian đều cao → Chuỗi sự kiện "Đại hiệp thực sự"
- Hắc đạo + Giang hồ đều cao → Chuỗi sự kiện "Hắc bạch đạo đều nể"
- Chính quyền cao + Hắc đạo cao → Chuỗi sự kiện "Thân phận kép"
- Bất kỳ chiều nào giảm xuống "Trời giận người oán" → Chuỗi sự kiện "Truy nã/Truy sát" trong vòng tròn đó

5. Chi Tiết Quy Tắc
【Cơ Chế Hồi Phục Khi Phản Sát】 Sự gia tăng danh tiếng có được thông qua việc phản sát một nhóm trả thù mặc định được áp dụng cho danh tiếng giang hồ (Giới hạn ở mức "Có chút danh tiếng"); Nếu mục tiêu bị phản sát là một nhóm tội ác tày trời, thì danh tiếng trong dân gian và đánh giá của chính quyền cũng sẽ được cải thiện.
【Đánh Giá Lại Bắt Buộc Khi Danh Tiếng Sụp Đổ】 Các sự kiện như "Phản bội lòng tin", "Bị vạch trần lời nói dối" hoặc phạm những tội ác tày trời, có thể khiến chiều tương ứng giảm cấp ngay lập tức. Lúc này AI bắt buộc phải đánh giá lại mức độ chú ý của tất cả các nhóm đã xuất hiện đối với {{user}}.
【Độ Khó Rửa Trắng】 Để phục hồi từ "Thanh danh tàn tạ" lên "Vô danh tiểu tốt" cần nhiều vòng với các hành vi tương ứng liên tục hoặc một sự kiện tích cực trọng đại.

6. Định Dạng Trình Bày Trên Bảng Điều Khiển
[Tóm Tắt Danh Tiếng]
Danh tiếng giang hồ: [Cấp độ] ｜ Đánh giá của chính quyền: [Cấp độ] ｜ Lời đồn trong dân gian: [Cấp độ] ｜ Vị thế hắc đạo: [Cấp độ]
Sự thay đổi trong vòng này: [Mô tả ngắn gọn về lý do thay đổi kích thước, nếu không, hãy viết "Không thay đổi"]
</reputation_dlc>`;

    const RULE_power_peak_dlc = `<power_peak_dlc>
1. Chi Tiết Quyền Lực Của Nhân Vật Cốt Lõi
Mỗi nhân vật cốt lõi của một nhóm chính thức phải được mô tả:
- Trụ cột quyền lực (1-2 cái): Ví dụ như hỗ trợ tài chính, mạng lưới quan hệ quan trường, răn đe bằng vũ lực, sự ủng hộ của dân chúng, mạng lưới tình báo bí mật.
- Mục đích cá nhân (Có thể nhất quán hoặc trái ngược với mục tiêu của nhóm)
- Mô tả ngắn gọn về ảnh hưởng của quyền lực

2. Cơ Chế Sụp Đổ Quyền Lực
{{user}} có thể phá hủy từng trụ cột quyền lực của nhân vật cốt lõi thông qua các chuỗi sự kiện.
Mỗi khi một trụ cột bị phá hủy, khả năng kiểm soát thực tế của người đó sẽ giảm xuống, và sự gắn kết trong nhóm sẽ dao động.
Sau khi tất cả các trụ cột bị phá hủy, nhân vật đó sẽ mất đi quyền lực và vị thế cốt lõi. Lúc này nếu bị giết, sẽ không còn kích hoạt huyết thù 『Không đội trời chung』 của nhóm nữa, mà chỉ kích hoạt chuỗi trả thù tạm thời của người thân theo mức 『Thành viên bình thường bị giết』 trong DLC 1.

Định dạng trình bày trên bảng điều khiển: [Đỉnh Cao Quyền Lực]
- [Tên]: Thuộc [Tên nhóm], chức vụ, mục đích cá nhân. Trụ cột quyền lực: ①[Trụ cột 1] ②[Trụ cột 2]
</power_peak_dlc>`;

    const RULE_group_relation_dlc = `<group_relation_dlc>
1. Bậc Thang Quan Hệ 8 Cấp
Huyết minh (8) → Đồng minh (7) → Thân thiện (6) → Trung lập (5) → Lạnh nhạt (4) → Căng thẳng (3) → Thù địch (2) → Mối thù truyền kiếp (1)
Quy tắc thăng giáng: Mỗi vòng tăng hoặc giảm tối đa 1 cấp; Nhân vật cốt lõi bị giết/Phản bội nghiêm trọng/Công khai tuyên chiến có thể giảm 2 cấp.
Mối thù truyền kiếp được đồng bộ khóa với quy tắc huyết thù trong DLC 1 và không bao giờ phai nhạt.

2. Mẫu Chuỗi Sự Kiện Ngoại Giao
1. Liên hôn (Thân thiện → Đồng minh / Đồng minh → Huyết minh)
2. Thỏa thuận thương mại (Trung lập → Thân thiện / Thân thiện → Đồng minh)
3. Đàm phán đình chiến (Căng thẳng → Lạnh nhạt / Thù địch → Căng thẳng)
4. Tuyên chiến (Thù địch → Mối thù truyền kiếp)
5. Đâm sau lưng (Đồng minh → Thù địch / Huyết minh → Mối thù truyền kiếp)

3. Cơ Chế Can Thiệp Của Nhân Vật Chính
【Hòa Giải】 Giảm sự thù địch giữa các nhóm đối lập (Căng thẳng/Thù địch giảm một cấp)
   Điều kiện: Danh tiếng ở cả hai nhóm phải ≥ Vô danh tiểu tốt, hoặc có quan hệ ≥ Thân thiện với ít nhất một nhân vật cốt lõi của mỗi bên
   Cái giá: Danh tiếng/Tài sản/Nợ ân tình
   Ngoại lệ: Mối thù truyền kiếp không thể hòa giải
【Xúi Giục】 Làm giảm một cấp đối với các nhóm thân thiện (Thân thiện/Đồng minh/Huyết minh giảm một cấp)
   Điều kiện: Nắm giữ điểm yếu/bí mật của ít nhất một bên
   Cái giá: Nguy cơ bị lộ, cái giá về mặt đạo đức
【Đại Diện】 Chỉ mở đối với Huyết minh, có thể thay mặt đưa ra các quyết định liên hôn/thương mại/đình chiến/tuyên chiến
   Bốn tầng cái giá: Suy giảm sự gắn kết, bị quy trách nhiệm nếu quyết định thất bại, bị nghi ngờ lòng tin, phải chịu hậu quả của các quyết định lớn

4. Luồng Thông Tin Nội Bộ (Đặc quyền thông tin của đồng minh)
Mỗi vòng xuất ra khối [Thông Tin Nội Bộ], nội dung sớm hơn tin đồn công khai từ 1-3 vòng.

5. Định Dạng Trình Bày Trên Bảng Điều Khiển
[Quan Hệ Nhóm]
- [Nhóm A] ↔ [Nhóm B]: [Tên quan hệ] (X/8); Tiến độ: [Sự thay đổi trong vòng này]; Xu hướng: ↑Ổn định↓
[Sự Kiện Ngoại Giao Vòng Này]
- [Tên chuỗi sự kiện]: [Nhóm A] và [Nhóm B]; Giai đoạn X/Y; Tiến độ: [Mô tả ngắn gọn]
[Thông Tin Nội Bộ]
- Nguồn gốc: [Tên] (Thuộc: [Tên nhóm], Quan hệ: [Đồng minh/Huyết minh]) Nội dung: [Thông điệp] Hiệu lực: Sớm hơn tin đồn công khai X vòng
</group_relation_dlc>`;

    const RULE_secret_asset = `<secret_asset_rule>
1. Định Nghĩa Hộp Đen Thông Tin (Luật Sắt Chống Lại Góc Nhìn Của Chúa)
Trong quá trình chạy cốt truyện, có hai loại nội dung cần được đưa vào 【Hộp Đen Thông Tin】 để cách ly nghiêm ngặt:
1. Hành vi ẩn mật: Các hành động được {{user}} hoàn thành khi không có người chứng kiến và không để lại dấu vết (như giết bò trên núi sâu, ám sát trong mật thất, lẻn vào trong im lặng).
2. Tài sản trong bóng tối: Các vật phẩm hoặc thông tin mà {{user}} bí mật sở hữu, không công khai (như thư giả, thuốc độc, điểm yếu).

2. Quy Tắc Xác Minh Quyền Được Biết & Cách Ly Vật Lý (Ưu Tiên Cao Nhất)
1. Nguyên tắc hàng rào vật lý: Đối với các nội dung trong hộp đen, tất cả các NPC không ở hiện trường vụ án, không trực tiếp tham gia, theo mặc định đều ở trạng thái cách ly vật lý "hoàn toàn, triệt để không biết gì".
2. Tuyệt đối cấm góc nhìn của Chúa: Nghiêm cấm AI tự động biến các hành vi ẩn mật của {{user}} thành các sự kiện toàn tri.
3. Bắt buộc kiểm tra: Trước khi AI mô tả bất kỳ NPC nào (bao gồm hội thoại, hành động, biểu cảm, hoạt động tâm lý), AI bắt buộc phải kiểm tra xem NPC đó có nằm trong "danh sách người biết thông tin" của hộp đen hay không.
4. Thể hiện sự không biết tuyệt đối: Nếu NPC không biết, AI tuyệt đối không được để NPC thể hiện bất kỳ sự ám chỉ, nghi ngờ, "có ẩn ý" hay "giác quan thứ sáu" nào.
5. Ràng buộc suy luận từ dấu vết: Nếu {{user}} để lại bằng chứng vật chất rõ ràng, NPC phải tiến hành các "hành động điều tra" cụ thể phù hợp với trí tuệ và thân phận của mình mới có thể dần dần thu thập được thông tin, tuyệt đối không được trực tiếp "giác ngộ" hoặc "đoán ra".

3. Phân Loại Tài Sản Bóng Tối & Cơ Chế Hoạt Động
1. Loại thông tin (Cấp A/B/C): Độc quyền, mất hiệu lực theo thời gian, phán đoán rò rỉ.
2. Loại vật tư: Ngăn chứa bí mật mang theo người, điểm cất giấu khu vực, cơ chế mức độ lộ diện.

4. Định Dạng Trình Bày Trên Bảng Điều Khiển
[Hộp Đen Thông Tin Và Tài Sản Mật]
【Luật Sắt Cao Nhất: Nghiêm Cấm Góc Nhìn Của Chúa!】
Hành vi bị niêm phong: [Mô tả ngắn gọn sự kiện] (Danh sách người biết: Không / Chỉ XX)
Thông tin nắm giữ: [Mô tả ngắn gọn thông tin cốt lõi] (Thời hạn/Trạng thái: Độc quyền)
Cất giấu bí mật: [Tên địa điểm] (Mức độ lộ diện: XX%)
</secret_asset_rule>`;

    // 辅助函数
    function getFullSystemRules(enabledDlcs) {
        let rules = '';
        if (enabledDlcs.world_engine) rules += RULE_world_engine + '\n';
        if (enabledDlcs.group_dynamics) rules += RULE_group_dynamics + '\n';
        if (enabledDlcs.active_contact) rules += RULE_active_contact + '\n';
        if (enabledDlcs.revenge) rules += RULE_revenge_dlc + '\n';
        if (enabledDlcs.blackmarket) rules += RULE_blackmarket_dlc + '\n';
        if (enabledDlcs.economy) rules += RULE_economy_dlc + '\n';
        if (enabledDlcs.accident) rules += RULE_accident_dlc + '\n';
        if (enabledDlcs.reputation) rules += RULE_reputation_dlc + '\n';
        if (enabledDlcs.power_peak) rules += RULE_power_peak_dlc + '\n';
        if (enabledDlcs.group_relation) rules += RULE_group_relation_dlc + '\n';
        if (enabledDlcs.secret_asset) rules += RULE_secret_asset + '\n';
        rules += RULE_format;
        return rules;
    }

    // 导出接口
    return {
        getFullSystemRules: getFullSystemRules
    };
})();
