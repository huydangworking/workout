KẾ HOẠCH TẬP LUYỆN & BOXING — VERSION 3 PREVIEW

Cấu trúc:
- index.html: ứng dụng HTML/CSS/JavaScript.
- manifest.webmanifest: cấu hình cài đặt PWA.
- sw.js: cache tài nguyên và hỗ trợ dùng ứng dụng khi ngoại tuyến.
- icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png: biểu tượng ứng dụng.
- brand/: bộ nhận diện thương hiệu (logo SVG nhiều biến thể, brand-guide.html và brand-guide.png). Biểu tượng PWA, favicon và og-image.png ở thư mục gốc.
- fonts/: font Be Vietnam Pro (hỗ trợ đầy đủ tiếng Việt), dùng được khi ngoại tuyến.

Bố cục: 3 tab Tổng quan, Buổi tập, Kế hoạch. Tab Kế hoạch gồm Theo dõi (lịch sử, tiến bộ), Lộ trình, Hướng dẫn (kèm sao lưu dữ liệu).

Chức năng:
- Dashboard tổng quan và thống kê buổi tập theo tuần/tháng.
- Lịch tập Ngày A/B/C, phục hồi, lộ trình 4 tháng và video hướng dẫn.
- Checklist tiến độ theo từng bài tập.
- Ghi chú riêng cho từng bài tập, có trình soạn thảo mở rộng toàn màn hình trên điện thoại, tự động lưu trên thiết bị.
- Điều chỉnh mức độ Easy / Standard / Advanced theo từng bài và từng tháng; mục tiêu tùy chỉnh được lưu riêng theo từng mức, không ghi đè mục tiêu của mức khác.
- Nhập mục tiêu tùy chỉnh cho từng bài; giáo án gốc luôn được giữ nguyên và hiển thị riêng.
- Lịch sử tập luyện chi tiết theo ngày, buổi và tháng.
- Ghi nhận số hiệp, tổng số lần hoặc thời gian thực tế.
- Biểu đồ tiến bộ hiển thị riêng lịch sử mức độ Easy / Standard / Advanced và các kết quả thực tế (tổng số lần, thời gian, số hiệp); mỗi loại số đo có biểu đồ riêng. Lịch sử được cập nhật khi thay đổi mức độ, mục tiêu, ghi chú, checklist hoặc kết quả.
- Tự động lưu bằng LocalStorage.
- Tự động sao lưu cục bộ bằng IndexedDB (giữ tối đa 5 bản gần nhất khi trình duyệt hỗ trợ), kèm bản dự phòng LocalStorage.
- Xuất/nhập JSON thủ công để chuyển dữ liệu sang thiết bị khác.
- PWA dùng cache có phiên bản; ưu tiên tải bản mới khi có mạng và dùng bản đã cache khi ngoại tuyến.

Cài đặt:
- Đưa toàn bộ thư mục lên hosting tĩnh hỗ trợ HTTPS, ví dụ GitHub Pages.
- Mở URL HTTPS trên điện thoại, sau đó dùng chức năng Thêm vào màn hình chính/Cài ứng dụng của trình duyệt.
- Giữ nguyên các đường dẫn tương đối khi triển khai dưới đường dẫn repository trên GitHub Pages.

Bảo toàn dữ liệu:
- Lịch và checklist cũ tiếp tục sử dụng khóa LocalStorage trainingPlan_v1.
- Dữ liệu mới được bổ sung vào cùng cấu trúc lưu trữ; dữ liệu cũ không cần nhập lại.
- Giáo án gốc không bị ghi đè bởi mức độ hoặc mục tiêu tùy chỉnh.
- Lịch sử chi tiết và biểu đồ chỉ bắt đầu có dữ liệu từ khi phiên bản này ghi nhận kết quả; ứng dụng không tự tạo dữ liệu quá khứ.
- Sao lưu tự động chỉ nằm trên thiết bị/trình duyệt hiện tại, không đồng bộ đám mây.
- Trước khi xóa dữ liệu trình duyệt hoặc đổi thiết bị, hãy xuất JSON để có bản sao riêng.
- Video YouTube cần Internet; lịch tập, checklist và nội dung đã cache vẫn có thể sử dụng ngoại tuyến.
