const r=(d,i,o)=>({date:d,checkIn:i,checkOut:o});
export const mock={
 _note:'Dữ liệu mẫu cho giao diện Danama Staff. Thay từng nhóm bằng API thật, giữ nguyên tên trường.',
 employee:{fullName:'Nguyễn Minh Anh',code:'NV001',jobTitle:'Kỹ thuật viên',department:'Dịch vụ',branch:'Danama Spa',hiredOn:'2025-06-01',status:'Đang làm việc'},
 workSchedule:{start:'08:00',lunchStart:'12:00',lunchEnd:'13:30',end:'17:30',standardMinutes:480},
 attendance:[r('2026-12-01','07:52','17:32'),r('2026-12-02','07:58','17:30'),r('2026-12-03','08:07','17:35'),r('2026-12-04','07:55','17:31'),
 r('2026-12-07','07:50','17:30'),r('2026-12-08','07:59','17:40'),r('2026-12-09','07:56','17:15'),r('2026-12-10','08:00','17:33'),r('2026-12-11','07:54','17:30'),
 r('2026-12-14','07:57','17:36'),r('2026-12-15','08:12','17:45'),r('2026-12-16','07:51','17:30'),r('2026-12-17','07:58','17:32'),r('2026-12-18','07:55','17:30'),
 r('2026-12-21','07:55','17:35'),r('2026-12-22','08:10','17:30'),r('2026-12-23','08:05','17:40'),r('2026-12-24','07:58','17:00'),r('2026-12-25','07:50',null)],
 income:[
 {month:'2026-12',label:'Tạm tính',baseSalary:8000000,commissions:[
  ['2026-12-21','Gói massage trị liệu 10 buổi','Tư vấn bán gói','10%',600000,'Chờ duyệt'],
  ['2026-12-18','Gói gội đầu dưỡng sinh 10 buổi','Tư vấn bán gói','10%',350000,'Đã ghi nhận'],
  ['2026-12-15','Gói massage thư giãn 10 buổi','Tư vấn bán gói','10%',500000,'Đã ghi nhận'],
  ['2026-12-10','Tinh dầu thảo mộc','Bán sản phẩm','5%',100000,'Đã ghi nhận'],
  ['2026-12-08','Gói dưỡng sinh toàn thân','Tư vấn bán gói','10%',700000,'Đã ghi nhận'],
  ['2026-12-03','Gói ngâm chân thảo dược 10 buổi','Tư vấn bán gói','10%',250000,'Đã ghi nhận']]},
 {month:'2026-11',label:'Đã chốt',baseSalary:8000000,commissions:[
  ['2026-11-24','Gói dưỡng sinh toàn thân','Tư vấn bán gói','10%',900000,'Đã ghi nhận'],
  ['2026-11-16','Gói massage trị liệu 10 buổi','Tư vấn bán gói','10%',750000,'Đã ghi nhận'],
  ['2026-11-05','Gói massage thư giãn 10 buổi','Tư vấn bán gói','10%',500000,'Đã ghi nhận']]},
 {month:'2026-10',label:'Đã chốt',baseSalary:8000000,commissions:[]}],
 appointments:[
 ['LH-2112-01','2026-12-21','08:00','09:00','Massage thư giãn','Nguyễn Thị A','Phòng 01','Đã xác nhận','Khách thích lực vừa phải.'],
 ['LH-2112-02','2026-12-21','09:30','11:00','Gội đầu dưỡng sinh','Trần Thị B','Phòng 02','Đã xác nhận','Dùng dầu gội bồ kết.'],
 ['LH-2112-03','2026-12-21','14:00','15:30','Massage trị liệu','Lê Thị C','Phòng 03','Chờ xác nhận','Tập trung vùng cổ, vai, gáy.'],
 ['LH-2212-01','2026-12-22','09:00','10:30','Massage trị liệu','Phạm Thị D','Phòng 03','Đã xác nhận','Không có'],
 ['LH-2212-02','2026-12-22','15:00','16:00','Massage thư giãn','Hoàng Văn E','Phòng 01','Đã xác nhận','Không có'],
 ['LH-2312-01','2026-12-23','10:00','11:30','Gội đầu dưỡng sinh','Vũ Thị F','Phòng 02','Đã xác nhận','Không có'],
 ['LH-2412-01','2026-12-24','08:30','10:00','Massage trị liệu','Lê Thị C','Phòng 03','Chờ xác nhận','Buổi 2 của gói 10 buổi.'],
 ['LH-1812-01','2026-12-18','14:00','15:00','Massage thư giãn','Nguyễn Thị A','Phòng 01','Đã hoàn thành','Không có'],
 ['LH-1612-01','2026-12-16','09:00','10:30','Gội đầu dưỡng sinh','Trần Thị B','Phòng 02','Đã hoàn thành','Không có'],
 ['LH-1012-01','2026-12-10','13:30','15:00','Massage trị liệu','Phạm Thị D','Phòng 03','Đã hoàn thành','Không có'],
 ['LH-2812-01','2026-12-28','14:00','15:30','Massage trị liệu','Lê Thị C','Phòng 03','Chờ xác nhận','Buổi 3 của gói 10 buổi.']],
 conversations:[
 {id:'bql',name:'Ban quản lý',initials:'QL',online:true,unread:2,time:'08:20',messages:[
  ['Hôm qua','them','Tuần này chi nhánh đón nhiều khách dịp cuối năm, mọi người đến đúng giờ giúp nhé.','16:40'],
  ['Hôm qua','me','Dạ em nhận thông tin ạ.','16:52','Đã xem'],
  ['Hôm nay','them','Chào Minh Anh, chiều nay có khách massage trị liệu lúc 14:00 tại Phòng 03.','08:18'],
  ['Hôm nay','them','Em chuẩn bị phòng trước 15 phút nhé.','08:20']]},
 {id:'ns',name:'Phòng nhân sự',initials:'NS',online:true,unread:1,time:'08:05',messages:[
  ['Hôm nay','them','Lịch nghỉ Tết Dương lịch: thứ Sáu, 01/01/2027. Em xem và phản hồi nếu cần trao đổi.','08:05']]},
 {id:'kt',name:'Phòng kế toán',initials:'KT',online:false,unread:0,time:'Thứ Sáu',messages:[
  ['18/12/2026','them','Hoa hồng tháng 12 đã được cập nhật tạm tính trên ứng dụng.','15:10'],
  ['18/12/2026','me','Em cảm ơn ạ.','15:24','Đã xem']]},
 {id:'cn',name:'Quản lý chi nhánh',initials:'CN',online:false,unread:0,time:'17/12',messages:[
  ['17/12/2026','me','Em gửi ảnh Phòng 02 sau khi dọn ạ.','17:20','Đã xem'],
  ['17/12/2026','them','Cảm ơn em, phòng rất gọn gàng.','17:28']]}],
 notifications:[
 ['Hôm nay','message','Tin nhắn mới','Ban quản lý: Em chuẩn bị phòng trước 15 phút nhé.','08:20',false],
 ['Hôm nay','company','Thông báo từ công ty','Họp đầu tuần lúc 16:30 tại phòng họp tầng 2.','08:10',false],
 ['Hôm nay','attendance','Check-in thành công','Giờ vào 07:55, đúng giờ.','07:55',false],
 ['Hôm nay','reminder','Nhắc Check-in','Sắp đến giờ làm việc, vui lòng Check-in.','07:55',true],
 ['Hôm qua','appointment','Lịch hẹn mới','Lê Thị C, massage trị liệu lúc 14:00 ngày 21/12.','15:32',true],
 ['Trước đó','income','Cập nhật thu nhập','Hoa hồng tháng 12 đã được cập nhật tạm tính.','18/12',true],
 ['Trước đó','attendance','Check-out thành công','Giờ ra 17:30, hoàn thành ca làm việc.','18/12',true],
 ['Trước đó','company','Thông báo từ công ty','Nội quy sử dụng phòng dịch vụ được cập nhật.','15/12',true]],
 reminders:{'07:55':'Sắp đến giờ làm việc, vui lòng Check-in.','08:00':'Đã đến giờ bắt đầu làm việc.','12:00':'Đã đến giờ nghỉ trưa.','13:25':'Sắp đến giờ làm việc buổi chiều.','13:30':'Đã đến giờ làm việc buổi chiều.','17:30':'Đã đến giờ tan ca, vui lòng Check-out.'},
};
