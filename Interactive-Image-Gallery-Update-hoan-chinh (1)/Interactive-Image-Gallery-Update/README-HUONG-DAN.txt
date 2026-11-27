BÀI TẬP JAVASCRIPT — INTERACTIVE IMAGE GALLERY

CẤU TRÚC
- index.html: trang có vùng xem trước id="image" và sáu ảnh class="preview".
- css/style.css: giao diện.
- js/gallery.js: hàm upDate(), undo() và các event listener.

PHẦN HÀM upDate(PreviewPic)
1. console.log xác nhận sự kiện được kích hoạt.
2. In PreviewPic.alt và PreviewPic.src để kiểm tra dữ liệu ảnh.
3. getElementById("image") lấy vùng xem trước.
4. textContent thay đổi nội dung chữ thành alt của ảnh.
5. style.backgroundImage thay đổi hình nền theo PreviewPic.src.

PHẦN HÀM undo()
1. Đặt backgroundImage về url('') để xóa ảnh nền.
2. Đặt textContent về đúng câu ban đầu: "Hover over an image below to display here."

KIỂM TRA
- Mở thư mục bằng VS Code, chạy index.html bằng Live Server.
- Rê chuột vào mỗi ảnh: vùng xem trước đổi chữ và ảnh nền.
- Rê chuột ra ngoài: vùng xem trước trở về trạng thái ban đầu.
- Nhấn Tab qua các ảnh: focus cũng kích hoạt upDate; blur kích hoạt undo.
- Mở Developer Tools > Console để xem các log.

LƯU TRỮ / CHIA SẺ / PEER REVIEW
- Xuất bản bằng CodePen, GitHub Pages hoặc dịch vụ giảng viên chấp nhận.
- Gửi URL công khai trong hệ thống lớp.
- Đánh giá bài bạn học: kiểm tra sáu ảnh, alt text, mouseover, mouseleave, focus, blur và nội dung khôi phục; viết một điểm tốt và một góp ý cụ thể.

Lưu ý: Mã nguồn đã được viết theo yêu cầu, nhưng việc xuất bản trang và hoàn thành đánh giá ngang hàng cần anh thực hiện trên tài khoản/nền tảng lớp học.
