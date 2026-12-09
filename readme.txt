KẾ HOẠCH TẬP LUYỆN VÀ BOXING (PWA)

Cấu trúc
- index.html: toàn bộ giao diện và logic.
- sw.js: service worker (chạy ngoại tuyến). Mỗi lần sửa nội dung, tăng số phiên bản trong sw.js.
- manifest.webmanifest, icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png: cài ứng dụng lên màn hình chính.
- fonts/: font Be Vietnam Pro (hỗ trợ đầy đủ tiếng Việt), dùng được khi ngoại tuyến.

Bố cục: 3 tab
1. Tổng quan: chuỗi ngày tập, lộ trình 4 mức kèm % hoàn thành, kết quả tuần này và tháng này.
2. Buổi tập: chọn ngày, chọn Ngày A/B/C/Nghỉ, chọn mức. Mỗi bài có mục tiêu cần đạt, mục tiêu hôm nay, kết quả thực tế (% so với mục tiêu hôm nay), mức thuần thục (% so với mục tiêu cần đạt) và ghi chú riêng.
3. Cài đặt: tự đánh giá mức thuần thục của từng bài ở từng mức; sao lưu, xuất và nhập dữ liệu.

Thuật toán mở khóa
- Phần trăm của một mức = trung bình mức thuần thục của 15 bài (Ngày A, B, C) ở mức đó.
- Chỉ khi cả 15 bài đạt 100% thì mức đó đạt 100% và mức kế tiếp được mở khóa. Mức đã mở sẽ không bị khóa lại.

Dữ liệu được lưu trên thiết bị (localStorage, kèm sao lưu tự động IndexedDB). Dữ liệu của bản cũ tự động được chuyển đổi: bài đã đánh dấu hoàn thành thành 100% kết quả của ngày đó, ghi chú được giữ nguyên.
