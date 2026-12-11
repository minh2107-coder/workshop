# WebCraft Studio

## Chạy dự án

Cài gói bằng `npm install`. Mở hai terminal trong thư mục dự án.

1. Chạy `npm run api` để mở JSON Server tại [127.0.0.1:3001](http://127.0.0.1:3001). Có thể xem [danh sách dự án](http://127.0.0.1:3001/projects) tại đây.
2. Chạy `npm run dev` và mở địa chỉ Vite hiển thị, thường là [localhost:5173](http://localhost:5173). Vite chuyển các yêu cầu `/api` đến JSON Server.

## Đăng nhập và đăng ký

| Vai trò | Email thử nghiệm | Mật khẩu thử nghiệm |
| --- | --- | --- |
| admin | admin@gmail.com | 1234 |
| client | client@gmail.com | 1234 |

Mở `/login` để đăng nhập hoặc `/signup` để tạo tài khoản client. Admin có mục **Quản trị** trong thanh điều hướng. Client có thể đăng ký thực hành từ trang dự án hoặc workshop. Để cấp quyền cho một tài khoản đã đăng ký, chạy `npm run grant-admin -- ban@example.com` rồi đăng nhập lại.

Trong **Quản trị → Quản lý dự án**, admin có thể thêm, sửa hoặc xóa dự án. Thêm ảnh từ máy (JPG, PNG, WebP) hoặc nhập URL HTTPS, điền chú thích và chọn một ảnh làm bìa. Mỗi dự án có tối đa 12 ảnh. Ảnh tải lên được chuyển thành WebP và lưu trong `projectImages` của `db.json`; bảng `projects` lưu liên kết ảnh. Khi xóa dự án, hệ thống giữ lịch sử đặt chỗ và gỡ mục tương ứng khỏi danh sách đã lưu.

## Đăng ký workshop

Client chọn buổi và hình thức học rồi xem hoặc hủy đăng ký tại **Lịch của tôi**. Danh sách hình thức lấy từ `workshopSessions.format`, các hình thức của buổi kết hợp phân cách bằng ` & `. Đề tài chưa có buổi học nhận yêu cầu tư vấn riêng.

Đặt chỗ ghi đơn vào `bookings` và tăng `takenSeats` của buổi trong cùng lần ghi. Hủy đơn trả lại một chỗ và giữ lịch sử. Đơn cũ chưa có mã buổi được hiển thị là **Chưa xếp lịch**. Trong **Quản trị → Danh sách học viên theo buổi**, chọn buổi để xem họ tên, liên hệ và hình thức học của các đăng ký còn hiệu lực. Số chỗ mẫu có sẵn trong lịch được giữ nguyên khi bắt đầu sử dụng.

Trong **Quản trị → Lịch workshop**, admin có thể tạo, sửa và hủy từng buổi. Ngày giờ nhập theo giờ Việt Nam (UTC+7). Với lịch mẫu chưa có năm, admin có thể giữ nguyên thời gian cũ hoặc nhập lại cả hai mốc. Sức chứa tối thiểu bằng số chỗ đang được giữ. Hình thức đã có học viên đăng ký phải được giữ khi sửa. Hủy buổi sẽ hủy các đăng ký còn hiệu lực và giữ lịch sử trong **Lịch của tôi**. Các buổi đã hủy hoặc đã bắt đầu theo ngày giờ mới sẽ đóng đăng ký.

## Dữ liệu

JSON Server đọc và ghi `db.json`. Danh mục công khai gồm `projects`, `categories`, `mentors`, `workshopSessions`, `tracks`, `faqs` và `testimonials`. Giao diện ghi đăng ký thực hành vào `bookings`, dự án đã lưu vào `savedProjects` và email nhận bản tin vào `newsletterSubscriptions`. Mỗi tài khoản có danh sách đã lưu riêng. Với khách, trình duyệt dùng cookie riêng để tìm lại danh sách.

Máy chủ xử lý `users` và `sessions` qua các endpoint đăng nhập, đăng ký và đăng xuất. Mật khẩu được băm bằng scrypt. Lần ghi đầu tiên tiếp nhận phiên từ tệp `db.json.sessions.json` cũ nếu có. Dùng `npm run api` để các tuyến riêng tư được bảo vệ. Giữ dữ liệu thật và tài khoản demo tách biệt khi triển khai.

Để dùng tệp dữ liệu khác, đặt `WEBCRAFT_USERS_FILE` thành đường dẫn tuyệt đối tới bản sao đầy đủ của `db.json`. Để đổi cổng API, đặt `WEBCRAFT_API_PORT` cho cả terminal API và terminal Vite.

## Kiểm tra và chạy bản build

Chạy `node --test` và `npm run build`. Để xem trước bằng Vite, giữ `npm run api` đang chạy rồi chạy `npm run preview`. Với bản triển khai, `npm start` phục vụ giao diện đã build và cùng API trên một cổng (mặc định 3000, cấu hình bằng `PORT`). Dùng HTTPS qua reverse proxy để gửi cookie phiên an toàn.
