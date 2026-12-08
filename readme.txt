KẾ HOẠCH TẬP LUYỆN & BOXING — VERSION 3 PREVIEW

Cấu trúc:
- index.html: ứng dụng HTML/CSS/JavaScript.
- manifest.webmanifest: cấu hình cài đặt PWA.
- sw.js: cache tài nguyên và hỗ trợ dùng ứng dụng khi ngoại tuyến.
- icon.svg: biểu tượng ứng dụng.

Chức năng:
- Dashboard tổng quan và thống kê buổi tập theo tuần/tháng.
- Lịch tập Ngày A/B/C, phục hồi, lộ trình 4 tháng và video hướng dẫn.
- Checklist tiến độ theo từng bài tập.
- Tự động lưu bằng LocalStorage.
- Tự động sao lưu cục bộ bằng IndexedDB (giữ tối đa 5 bản gần nhất khi trình duyệt hỗ trợ), kèm bản dự phòng LocalStorage.
- Xuất/nhập JSON thủ công để chuyển dữ liệu sang thiết bị khác.
- PWA dùng cache có phiên bản; ưu tiên tải bản mới khi có mạng và dùng bản đã cache khi ngoại tuyến.

Cài đặt:
- Đưa toàn bộ thư mục lên hosting tĩnh hỗ trợ HTTPS, ví dụ GitHub Pages.
- Mở URL HTTPS trên điện thoại, sau đó dùng chức năng Thêm vào màn hình chính/Cài ứng dụng của trình duyệt.
- Giữ nguyên các đường dẫn tương đối khi triển khai dưới đường dẫn repository trên GitHub Pages.

Bảo toàn dữ liệu:
- Lịch và tiến độ cũ tiếp tục sử dụng khóa LocalStorage trainingPlan_v1; bản nâng cấp không đổi khóa hay định dạng dữ liệu hiện có.
- Sao lưu tự động chỉ nằm trên thiết bị/trình duyệt hiện tại, không đồng bộ đám mây.
- Trước khi xóa dữ liệu trình duyệt hoặc đổi thiết bị, hãy xuất JSON để có bản sao riêng.
- Video YouTube cần Internet; lịch tập, checklist và nội dung đã cache vẫn có thể sử dụng ngoại tuyến.
