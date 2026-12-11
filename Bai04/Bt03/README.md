# BÀI TẬP 03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP (EXPRESS MIDDLEWARE)

## 1. Thông Tin Sinh Viên
- **Họ và tên:** Hồ Sỹ Ngọc Hải
- **Mã sinh viên:** CDCNTT18B10
- **Lớp:** CĐ-CNTT18B
- **Email:** [hhosyngoc@gmail.com](mailto:hhosyngoc@gmail.com)
- **GitHub:** [https://github.com/NgocHai8826?tab=repositories](https://github.com/NgocHai8826?tab=repositories)
- **Môn học:** Lập trình Node.js
- **Bài học:** Bài 4 — Xây dựng web với nền tảng Express (Express Framework)

---

## 2. Yêu Cầu Bài Thực Hành
1. Xây dựng các trang `/`, `/news`, `/admin`, `/stats`.
2. Tạo Middleware ghi nhật ký gồm thời gian, phương thức HTTP và đường dẫn truy cập.
3. Tạo Middleware đếm số lượng yêu cầu gửi đến máy chủ.
4. Kiểm soát truy cập trang quản trị `/admin` bằng mã truy cập giả lập (`admin123` hoặc biến môi trường `ADMIN_KEY`).
5. Xử lý chuẩn các trạng thái HTTP `200`, `403` và `404`.
6. Quan sát Server Logs trên hosting khi người dùng truy cập ứng dụng.

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
Bt03/
├── .gitignore
├── middlewares/
│   ├── authAdmin.js      # Middleware kiểm soát mã truy cập /admin (HTTP 403 / 200)
│   ├── counter.js        # Middleware đếm số lượng yêu cầu gửi đến máy chủ
│   └── logger.js         # Middleware ghi nhật ký thời gian, method, URL, status
├── public/
│   └── css/
│       └── style.css     # Giao diện bảng điều khiển giám sát hiện đại
├── utils/
│   └── monitorStore.js   # Lưu trữ thống kê và nhật ký truy cập trong bộ nhớ
├── views/
│   └── templates.js      # Hàm render HTML các trang /, /news, /stats, /admin, 403, 404
├── package.json
├── server.js
└── README.md
```

---

## 4. Phần 1: Chạy Ứng Dụng Trên Máy Cá Nhân (Localhost)

### Bước 1: Cài đặt thư viện phụ thuộc
```powershell
npm install
```

### Bước 2: Khởi chạy máy chủ Express
```powershell
npm start
```

### Bước 3: Kiểm thử các tuyến đường và trạng thái HTTP
| STT | Đường dẫn (URL) | Trạng thái HTTP | Mô tả kết quả |
| :-: | :--- | :-: | :--- |
| 1 | `http://localhost:3000/` | `200 OK` | Trang chủ tổng quan hệ thống giám sát |
| 2 | `http://localhost:3000/news` | `200 OK` | Trang tin tức công nghệ, tăng bộ đếm lượt truy cập |
| 3 | `http://localhost:3000/stats` | `200 OK` | Thống kê tổng yêu cầu, phân bố route và bảng nhật ký gần nhất |
| 4 | `http://localhost:3000/admin` | `403 Forbidden` | Bị chặn do thiếu mã truy cập quản trị |
| 5 | `http://localhost:3000/admin?key=admin123` | `200 OK` | Vượt qua xác thực và mở bảng điều khiển quản trị |
| 6 | `http://localhost:3000/duong-dan-sai` | `404 Not Found` | Trang báo lỗi 404 và ghi log sự kiện 404 |

### Ví dụ định dạng Server Logs trên Terminal:
```text
[07/12/2026, 14:25:10] [REQ #1] GET / -> HTTP 200 (2ms)
[07/12/2026, 14:25:14] [REQ #2] GET /news -> HTTP 200 (1ms)
[07/12/2026, 14:25:18] [REQ #3] GET /admin -> HTTP 403 (1ms)
[07/12/2026, 14:25:25] [REQ #4] GET /admin?key=admin123 -> HTTP 200 (1ms)
[07/12/2026, 14:25:30] [REQ #5] GET /duong-dan-sai -> HTTP 404 (1ms)
```

*(Sẽ bổ sung hình ảnh chụp màn hình chạy thực tế trên máy cá nhân tại thư mục `image/` trước khi nộp bài)*

---

## 5. Phần 2: Triển Khai Lên Free Host & Quan Sát Server Logs (Render)

### 5.1. Triển khai trên Render.com
1. Đẩy mã nguồn thư mục `Bt03` lên kho chứa GitHub.
2. Tạo **Web Service** mới trên Render, cấu hình:
   - **Region:** `Singapore`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - *(Tùy chọn)* Thêm biến môi trường `ADMIN_KEY` tại mục **Environment** nếu muốn đổi mã truy cập quản trị mặc định.

### 5.2. Cách quan sát Server Logs trên Render
1. Mở dịch vụ Web Service đã triển khai trên Dashboard Render.
2. Chọn tab **Logs** ở thanh menu bên trái.
3. Mở đường link website và lần lượt truy cập `/`, `/news`, `/admin`, `/admin?key=admin123`, `/stats` và một đường dẫn sai.
4. Quan sát các dòng nhật ký `[REQ #...] GET ... -> HTTP 200 / 403 / 404` xuất hiện theo thời gian thực ngay trong cửa sổ **Render Logs**.
5. **Đường link triển khai:** *(Cập nhật sau khi triển khai lên Render)*
