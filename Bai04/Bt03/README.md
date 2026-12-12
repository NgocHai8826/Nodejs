# BÀI TẬP 03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP (EXPRESS MIDDLEWARE)

> 🌐 **Đường link website khi đưa bài lên host:** [https://bai04-bt03-f96i.onrender.com/](https://bai04-bt03-f96i.onrender.com/)

## 1. Thông Tin Sinh Viên
- **Họ và tên:** Hồ Sỹ Ngọc Hải
- **Mã sinh viên:** CDCNTT18B10
- **Lớp:** CĐ-CNTT18B
- **Email:** [hhosyngoc@gmail.com](mailto:hhosyngoc@gmail.com)
- **GitHub:** [https://github.com/NgocHai8826?tab=repositories](https://github.com/NgocHai8826?tab=repositories)
- **Đường link website trực tuyến (Render):** [https://bai04-bt03-f96i.onrender.com/](https://bai04-bt03-f96i.onrender.com/)
- **Môn học:** Phát triển ứng dụng hướng máy chủ (Node.js)
- **Bài học:** Bài 4 — Xây dựng web với nền tảng Express (Express Framework)

---

## 2. Mục Tiêu & Yêu Cầu Bài Thực Hành
Xây dựng hệ thống giám sát lưu lượng truy cập máy chủ web sử dụng chuỗi **Middleware trong Express Framework**:
1. **Hệ thống các trang chức năng:** Xây dựng đầy đủ 4 tuyến đường `/`, `/news`, `/admin`, `/stats`.
2. **Middleware ghi nhật ký truy cập (`loggerMiddleware`):** Tự động ghi nhận thời gian (giờ Việt Nam), phương thức HTTP, đường dẫn truy cập, mã trạng thái HTTP và thời gian phản hồi (ms) ra cả **Server Console Logs** lẫn bảng nhật ký trực tiếp trên web.
3. **Middleware đếm số lượng yêu cầu (`requestCounterMiddleware`):** Tự động đếm tổng số yêu cầu gửi đến máy chủ, phân tách theo từng route (`/`, `/news`, `/admin`, `/stats`, khác) và loại trừ tệp tĩnh (`/css/...`, `/favicon.ico`) để số liệu chính xác.
4. **Kiểm soát truy cập trang quản trị (`authAdminMiddleware`):** Bảo vệ tuyến đường `/admin` bằng mã truy cập giả lập (`admin123` hoặc biến môi trường `ADMIN_KEY`) qua query `?key=...`, header `x-access-key` hoặc ô nhập mã trực tiếp.
5. **Xử lý chuẩn các trạng thái HTTP `200`, `403` và `404`:**
   - `200 OK`: Trang hợp lệ (`/`, `/news`, `/stats`, `/admin?key=admin123`).
   - `403 Forbidden`: Truy cập `/admin` khi thiếu mã hoặc sai mã truy cập.
   - `404 Not Found`: Mọi đường dẫn không tồn tại trên hệ thống.
6. **Quan sát Server Logs trên hosting:** Theo dõi trực tiếp nhật ký truy cập thời gian thực trên bảng điều khiển Render Logs.

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
Bt03/
├── .gitignore                # Loại trừ node_modules/, .env và tệp log
├── image/                    # Hình ảnh chạy các bước & nhật ký trên localhost
│   ├── step1-terminal-logs.png # Terminal khởi chạy & nhật ký Request Logs (200/403/404)
│   ├── step2-home.png          # Trang chủ tổng quan hệ thống giám sát (/)
│   ├── step3-news.png          # Trang tin tức công nghệ (/news - 200 OK)
│   ├── step4-admin-403.png     # Truy cập /admin thiếu mã (403 Forbidden)
│   ├── step5-admin-200.png     # Truy cập /admin?key=admin123 hợp lệ (200 OK)
│   ├── step6-404.png           # Trang xử lý đường dẫn sai (404 Not Found)
│   └── step7-stats.png         # Trang thống kê tổng yêu cầu & Access Logs (/stats)
├── middlewares/
│   ├── authAdmin.js          # Middleware kiểm soát mã truy cập /admin (200 / 403)
│   ├── counter.js            # Middleware đếm tổng yêu cầu và phân bố theo route
│   └── logger.js             # Middleware ghi nhật ký thời gian, method, URL, status, ms
├── public/
│   └── css/
│       └── style.css         # Giao diện bảng điều khiển giám sát hiện đại, responsive
├── utils/
│   └── monitorStore.js       # Bộ lưu trữ thống kê lưu lượng và 100 log gần nhất
├── views/
│   └── templates.js          # Hàm render HTML các trang /, /news, /stats, /admin, 403, 404
├── package.json
├── package-lock.json
├── server.js                 # Máy chủ Express kết nối chuỗi Middleware và định tuyến
└── README.md                 # Tài liệu báo cáo và hướng dẫn quan sát Server Logs
```

---

## 4. Phần 1: Hướng Dẫn Chạy & Kiểm Thử Trên Máy Cá Nhân (Localhost)

### Bước 1: Di chuyển vào thư mục & cài đặt thư viện phụ thuộc
Mở Terminal tại thư mục dự án và chạy:
```powershell
cd Bai04\Bt03
npm install
```

### Bước 2: Khởi chạy máy chủ Express
```powershell
npm start
```

### Bước 3: Kiểm thử các tuyến đường và mã trạng thái HTTP
| STT | Đường dẫn (Localhost) | Mã HTTP | Mô tả kết quả |
| :-: | :--- | :-: | :--- |
| 1 | `http://localhost:3000/` | `200 OK` | Trang chủ tổng quan hệ thống giám sát và bộ đếm trực tiếp |
| 2 | `http://localhost:3000/news` | `200 OK` | Trang tin tức công nghệ, ghi nhận tăng lượt truy cập |
| 3 | `http://localhost:3000/admin` | `403 Forbidden` | Bị từ chối do thiếu mã truy cập quản trị (kèm form nhập mã) |
| 4 | `http://localhost:3000/admin?key=admin123` | `200 OK` | Xác thực thành công và mở bảng điều khiển quản trị `/admin` |
| 5 | `http://localhost:3000/duong-dan-sai` | `404 Not Found` | Trang báo lỗi 404 và ghi nhận sự kiện 404 vào thống kê & logs |
| 6 | `http://localhost:3000/stats` | `200 OK` | Thống kê tổng yêu cầu, phân bố từng route và bảng nhật ký gần nhất |

### Bước 4: Hình ảnh chạy các bước & kết quả cuối cùng trên máy cá nhân (`localhost`)

#### 1. Nhật ký Server Logs ghi nhận trên Terminal (`npm start`)
Middleware tự động ghi nhận thời gian, thứ tự yêu cầu `[REQ #...]`, phương thức HTTP, đường dẫn và mã trạng thái `200`, `403`, `404`:

![Terminal khởi chạy và Server Logs của Bt03](image/step1-terminal-logs.png)

#### 2. Trang chủ hệ thống giám sát (`/`)
![Trang chủ Bt03 tại localhost:3000/](image/step2-home.png)

#### 3. Trang tin tức (`/news` — HTTP 200)
![Trang tin tức Bt03 tại localhost:3000/news](image/step3-news.png)

#### 4. Kiểm soát truy cập trang `/admin` thiếu mã (`HTTP 403 Forbidden`)
![Trang chặn truy cập 403 khi vào /admin không có mã](image/step4-admin-403.png)

#### 5. Truy cập `/admin?key=admin123` hợp lệ (`HTTP 200 OK`)
![Bảng điều khiển quản trị sau khi xác thực mã truy cập](image/step5-admin-200.png)

#### 6. Xử lý đường dẫn không tồn tại (`HTTP 404 Not Found`)
![Trang thông báo 404 khi truy cập URL sai](image/step6-404.png)

#### 7. Kết quả thống kê truy cập thời gian thực (`/stats`)
![Bảng thống kê tổng số yêu cầu, phân bố route và nhật ký tại /stats](image/step7-stats.png)

---

## 5. Phần 2: Triển Khai Free Host & Quan Sát Server Logs (Render.com)

### 5.1. Chuẩn bị mã nguồn & Cấu hình triển khai trên Render
- Đã thiết lập `const PORT = process.env.PORT || 3000;`, `"start": "node server.js"` trong `package.json` và `.gitignore` loại bỏ `node_modules/`.
- Đẩy mã nguồn `Bai04/Bt03` lên kho chứa GitHub `https://github.com/NgocHai8826/Nodejs` và tạo **Web Service** trên Render với cấu hình:
  - **Root Directory:** `Bai04/Bt03`
  - **Region:** `Singapore`
  - **Runtime:** `Node`
  - **Build Command:** `npm install`
  - **Start Command:** `npm start`
  - **Instance Type:** `Free ($0/tháng)`
  - *(Tùy chọn)* Biến môi trường `ADMIN_KEY` tại mục **Environment** (mặc định: `admin123`).

### 5.2. Đường link truy cập & kiểm thử trực tuyến trên Render
- **Trang chủ (`200`):** [https://bai04-bt03-f96i.onrender.com/](https://bai04-bt03-f96i.onrender.com/)
- **Trang Tin tức (`200`):** [https://bai04-bt03-f96i.onrender.com/news](https://bai04-bt03-f96i.onrender.com/news)
- **Trang Thống kê (`200`):** [https://bai04-bt03-f96i.onrender.com/stats](https://bai04-bt03-f96i.onrender.com/stats)
- **Trang Quản trị không mã (`403`):** [https://bai04-bt03-f96i.onrender.com/admin](https://bai04-bt03-f96i.onrender.com/admin)
- **Trang Quản trị có mã (`200`):** [https://bai04-bt03-f96i.onrender.com/admin?key=admin123](https://bai04-bt03-f96i.onrender.com/admin?key=admin123)
- **Đường dẫn không tồn tại (`404`):** [https://bai04-bt03-f96i.onrender.com/duong-dan-sai](https://bai04-bt03-f96i.onrender.com/duong-dan-sai)

### 5.3. Cách quan sát Server Logs trực tiếp trên Render
1. Mở dịch vụ Web Service `bai04-bt03` trên Render Dashboard và chọn mục **Logs** ở thanh điều hướng bên trái.
2. Truy cập lần lượt các đường link kiểm thử ở mục 5.2 (`/`, `/news`, `/admin`, `/admin?key=admin123`, `/duong-dan-sai`, `/stats`).
3. Mọi yêu cầu do `loggerMiddleware` in qua `console.log()` sẽ hiển thị tức thời trong cửa sổ **Render Logs** với đầy đủ thời gian, số thứ tự yêu cầu `[REQ #...]`, phương thức HTTP, đường dẫn, mã trạng thái (`200`, `403`, `404`) và thời gian xử lý.

> [!NOTE]
> **Lưu ý về cơ chế Spin Down (Cold Start) của gói Render Free:**
> Sau 15 phút không có lượt truy cập, container trên Render Free sẽ tự ngủ đông và mất khoảng **30–50 giây** cho lần truy cập đầu tiên để khởi động lại (bộ đếm trong bộ nhớ cũng bắt đầu lại từ phiên khởi động mới). Đây là hành vi chuẩn của gói Render Free, không phải lỗi mã nguồn.
