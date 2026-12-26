# Danama Staff

Thiết kế UI/UX ứng dụng chấm công cho nhân viên Danama trên Android và iOS. Repo này chứa thiết kế, dữ liệu mẫu và quy tắc nghiệp vụ, chưa có mã nguồn ứng dụng.

## 30 màn hình

| 01. Splash Screen | 02. Đăng nhập | 03. Quên mật khẩu | 04. Trang chủ, chưa có Wi-Fi | 05. Trang chủ, chưa Check-in |
|---|---|---|---|---|
| <img src="images/man-hinh/01-Splash.png" width="160" alt="Splash Screen"> | <img src="images/man-hinh/02-DangNhap.png" width="160" alt="Đăng nhập"> | <img src="images/man-hinh/03-QuenMatKhau.png" width="160" alt="Quên mật khẩu"> | <img src="images/man-hinh/04-TrangChuChuaWifi.png" width="160" alt="Trang chủ, chưa có Wi-Fi"> | <img src="images/man-hinh/05-TrangChuChuaCheckin.png" width="160" alt="Trang chủ, chưa Check-in"> |
| 06. Trang chủ, đã Check-in | 07. Trang chủ, đang nghỉ trưa | 08. Trang chủ, đã Check-out | 09. Check-in thành công | 10. Check-in đi trễ |
| <img src="images/man-hinh/06-TrangChuDaCheckin.png" width="160" alt="Trang chủ, đã Check-in"> | <img src="images/man-hinh/07-TrangChuNghiTrua.png" width="160" alt="Trang chủ, đang nghỉ trưa"> | <img src="images/man-hinh/08-TrangChuDaCheckout.png" width="160" alt="Trang chủ, đã Check-out"> | <img src="images/man-hinh/09-PopupCheckin.png" width="160" alt="Check-in thành công"> | <img src="images/man-hinh/10-PopupDiTre.png" width="160" alt="Check-in đi trễ"> |
| 11. Xác nhận Check-out sớm | 12. Check-out thành công | 13. Chấm công thất bại | 14. Bảng chấm công | 15. Bộ lọc bảng công |
| <img src="images/man-hinh/11-PopupVeSom.png" width="160" alt="Xác nhận Check-out sớm"> | <img src="images/man-hinh/12-PopupCheckout.png" width="160" alt="Check-out thành công"> | <img src="images/man-hinh/13-PopupThatBai.png" width="160" alt="Chấm công thất bại"> | <img src="images/man-hinh/14-BangCong.png" width="160" alt="Bảng chấm công"> | <img src="images/man-hinh/15-BoLoc.png" width="160" alt="Bộ lọc bảng công"> |
| 16. Chi tiết ngày công | 17. Thu nhập | 18. Chi tiết hoa hồng | 19. Danh sách tin nhắn | 20. Cuộc trò chuyện |
| <img src="images/man-hinh/16-ChiTietNgayCong.png" width="160" alt="Chi tiết ngày công"> | <img src="images/man-hinh/17-ThuNhap.png" width="160" alt="Thu nhập"> | <img src="images/man-hinh/18-HoaHong.png" width="160" alt="Chi tiết hoa hồng"> | <img src="images/man-hinh/19-TinNhan.png" width="160" alt="Danh sách tin nhắn"> | <img src="images/man-hinh/20-Chat.png" width="160" alt="Cuộc trò chuyện"> |
| 21. Lịch theo tháng | 22. Lịch theo tuần | 23. Lịch theo ngày | 24. Chi tiết lịch hẹn | 25. Trang cá nhân |
| <img src="images/man-hinh/21-LichThang.png" width="160" alt="Lịch theo tháng"> | <img src="images/man-hinh/22-LichTuan.png" width="160" alt="Lịch theo tuần"> | <img src="images/man-hinh/23-LichNgay.png" width="160" alt="Lịch theo ngày"> | <img src="images/man-hinh/24-ChiTietLichHen.png" width="160" alt="Chi tiết lịch hẹn"> | <img src="images/man-hinh/25-CaNhan.png" width="160" alt="Trang cá nhân"> |
| 26. Trung tâm thông báo | 27. Cài đặt âm thanh và rung | 28. Xác nhận đăng xuất | 29. Mất kết nối | 30. Phiên đăng nhập hết hạn |
| <img src="images/man-hinh/26-ThongBao.png" width="160" alt="Trung tâm thông báo"> | <img src="images/man-hinh/27-CaiDatThongBao.png" width="160" alt="Cài đặt âm thanh và rung"> | <img src="images/man-hinh/28-PopupDangXuat.png" width="160" alt="Xác nhận đăng xuất"> | <img src="images/man-hinh/29-MatKetNoi.png" width="160" alt="Mất kết nối"> | <img src="images/man-hinh/30-HetPhien.png" width="160" alt="Phiên đăng nhập hết hạn"> |

Xem thêm: [trạng thái](images/trang-thai/), [Design System](images/design-system/), [quy tắc chấm công](images/ban-giao/BG2-QuyTac.png).

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `images/` | Ảnh PNG của từng khung |
| `design/` | File nguồn từng khung và `canvas.json`, dùng trên canvas Claude Design |
| `src/` | Mã sinh ra các khung: màu, icon, component và từng nhóm màn hình |
| `assets/` | Logo Danama bản một màu nâu |
| `mock-data.json` | Dữ liệu mẫu, thay bằng API thật khi lập trình |

Các file trong `design/` cần canvas Claude Design để chạy, mở trực tiếp bằng trình duyệt sẽ không hiển thị. Để xem nhanh, dùng `images/`.

## Tạo lại file thiết kế

Cần Node.js 18 trở lên, không cần cài thêm gói nào.

```bash
node src/build.mjs
```

Lệnh này ghi lại `design/` và `mock-data.json` từ `src/`. Ảnh trong `images/` không tự cập nhật.

## Màu và chữ

- Nâu sẫm `#482E20`, trắng kem `#F7F0E6`, trắng `#FFFFFF`, đen `#000000`
- Font Be Vietnam Pro
- Khung tham chiếu 390 x 844px

Tên khách hàng, gói dịch vụ, tin nhắn và số tiền đều là dữ liệu minh họa.
