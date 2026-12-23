# BÀI 5: RESTFUL API QUẢN LÝ CÔNG VIỆC CÁ NHÂN — LỊCH TẬP LUYỆN & SỨC KHỎE (NODE.JS + EXPRESS + MONGODB)

> 🌐 **Đường link ứng dụng khi đưa bài lên host:** [https://bai05-quanlycv-a789.onrender.com/](https://bai05-quanlycv-a789.onrender.com/)

## 1. Thông Tin Sinh Viên
- **Họ và tên:** Hồ Sỹ Ngọc Hải
- **Mã sinh viên:** CDCNTT18B10
- **Lớp:** CĐ-CNTT18B
- **Email:** [hhosyngoc@gmail.com](mailto:hhosyngoc@gmail.com)
- **GitHub:** [https://github.com/NgocHai8826?tab=repositories](https://github.com/NgocHai8826?tab=repositories)
- **Đường link ứng dụng trực tuyến (Render):** [https://bai05-quanlycv-a789.onrender.com/](https://bai05-quanlycv-a789.onrender.com/)
- **Khóa học:** Phát triển ứng dụng hướng máy chủ
- **Bài học:** Bài 5 — Xây dựng ứng dụng web hướng máy chủ
- **Bài tập:** Bài tập. Xây dựng RESTful API quản lý công việc cá nhân

---

## 2. Bối Cảnh Ứng Dụng & Yêu Cầu Bài Thực Hành
Ứng dụng **FitTrack Personal** xây dựng hệ thống **RESTful API quản lý lịch tập luyện & sức khỏe cá nhân** (thể lực, dinh dưỡng, giấc ngủ, thư giãn, khám sức khỏe định kỳ) bằng **Node.js**, **Express Framework** và cơ sở dữ liệu **MongoDB** (qua Mongoose ODM).

### 2.1. Cấu trúc dữ liệu mỗi công việc (`models/Task.js`)
Mỗi bản ghi lưu trong MongoDB đáp ứng đầy đủ 5 trường cốt lõi theo yêu cầu đề bài và bổ sung thêm 3 trường tùy chọn phục vụ theo dõi sức khỏe cá nhân:
- **Trường cốt lõi:** `title` (tiêu đề — bắt buộc), `description` (mô tả chi tiết), `dueDate` (thời hạn hoàn thành — bắt buộc), `priority` (`low` | `medium` | `high`), `status` (`pending` | `in_progress` | `completed`).
- **Trường mở rộng:** `category` (danh mục), `targetNote` (mục tiêu cụ thể), `durationMinutes` (thời lượng phút từ `0` đến `1440`).
- Tự động lưu dấu thời gian `createdAt` và `updatedAt` (`timestamps: true`).

### 2.2. Danh sách các API Endpoint đã xây dựng
- **Lưu trữ dữ liệu:** MongoDB (kết nối cục bộ khi phát triển & MongoDB Atlas khi triển khai).
- **Kiến trúc mã nguồn:** Tách riêng rõ ràng `config/`, `models/`, `controllers/`, `routes/` và `middlewares/`.
- **Định dạng trao đổi:** Toàn bộ yêu cầu và phản hồi sử dụng chuẩn **JSON** kèm mã HTTP phù hợp: `200`, `201`, `400`, `404`, `500`.

| STT | Method | Endpoint | Chức năng | Mã HTTP |
| :-: | :-: | :--- | :--- | :-: |
| 1 | `GET` | `/api/tasks` | Lấy danh sách công việc (hỗ trợ `?search=...`, `?category=...`, `?overdue=true`) | `200`, `400` |
| 2 | `GET` | `/api/tasks/:id` | Xem chi tiết một công việc theo ObjectId | `200`, `400`, `404` |
| 3 | `POST` | `/api/tasks` | Thêm công việc mới | `201`, `400` |
| 4 | `PUT` | `/api/tasks/:id` | Cập nhật thông tin công việc | `200`, `400`, `404` |
| 5 | `PATCH` | `/api/tasks/:id/status` | Cập nhật nhanh trạng thái (`pending`, `in_progress`, `completed`) | `200`, `400`, `404` |
| 6 | `DELETE` | `/api/tasks/:id` | Xóa công việc theo mã ObjectId | `200`, `400`, `404` |
| 7 | `GET` | `/api/tasks?status=completed` | Lọc các công việc đã hoàn thành | `200`, `400` |
| 8 | `GET` | `/api/tasks?priority=high` | Lọc các công việc có mức độ ưu tiên cao | `200`, `400` |
| 9 | `GET` | `/api/tasks/stats` | Thống kê tổng hợp theo trạng thái, ưu tiên, quá hạn & tổng phút tập | `200` |
| 10 | `GET` | `/api/health` | Kiểm tra trạng thái hoạt động máy chủ và kết nối MongoDB | `200`, `500` |

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
QuanlyCV/
├── .env.example                      # Mẫu cấu hình biến môi trường PORT và MONGODB_URI
├── .gitignore                        # Loại trừ node_modules/, .env và các tệp log
├── config/
│   └── db.js                         # Kết nối cơ sở dữ liệu MongoDB qua Mongoose
├── controllers/
│   └── taskController.js             # Xử lý CRUD, lọc status/priority/overdue & Aggregation stats
├── image/                            # Ảnh chụp Terminal, Postman & kết quả kiểm thử API/UI
│   ├── postman-01-get-health.png
│   ├── postman-02-get-tasks.png
│   ├── postman-02b-get-tasks-part2.png
│   ├── postman-02c-get-tasks-part3.png
│   ├── postman-02d-get-tasks-part4.png
│   ├── postman-02e-get-tasks-part5.png
│   ├── postman-02f-get-tasks-part6.png
│   ├── postman-03-get-by-id.png
│   ├── postman-04-get-stats.png
│   ├── postman-05-post-create.png
│   ├── postman-06-put-update.png
│   ├── postman-07-patch-status.png
│   ├── postman-08-delete.png
│   ├── postman-09-error-400-post.png
│   ├── postman-10-error-400-invalid-id.png
│   ├── postman-11-error-404-not-found.png
│   ├── step1-terminal-seed-start.png
│   ├── step2-web-ui.png
│   ├── step3-filter-completed.png
│   ├── step4-filter-high.png
│   ├── step5-api-tasks-json.png
│   └── step6-api-test-400-404.png
├── middlewares/
│   ├── errorHandler.js               # Middleware xử lý lỗi 400 / 404 / 500 chuẩn JSON
│   └── logger.js                     # Middleware ghi nhật ký truy cập API (Server Logs)
├── models/
│   └── Task.js                       # Mongoose Schema & Validation dữ liệu công việc
├── public/
│   ├── css/
│   │   └── style.css                 # Giao diện quản lý lịch tập luyện responsive
│   └── index.html                    # Giao diện Web tương tác trực tiếp với RESTful API
├── routes/
│   └── taskRoutes.js                 # Định tuyến các endpoint /api/tasks/*
├── scripts/
│   └── seed.js                       # Script khởi tạo 8 công việc tập luyện & sức khỏe mẫu
├── QuanlyCV.postman_collection.json  # Bộ 12 request kiểm thử API trên Postman
├── package.json
├── package-lock.json
├── server.js                         # Điểm khởi chạy Express, CORS, JSON parser và định tuyến
└── README.md                         # Tài liệu báo cáo và hướng dẫn triển khai
```

---

## 4. Phần 1: Hướng Dẫn Chạy & Kiểm Thử Trên Máy Cá Nhân (Localhost)

### Bước 1: Cài đặt thư viện phụ thuộc
Mở Terminal tại thư mục gốc `NODEJS` (hoặc di chuyển thẳng vào `Bai05\QuanlyCV`) và chạy các lệnh sau:
```powershell
cd Bai05\QuanlyCV
npm install
```

### Bước 2: Đảm bảo MongoDB cục bộ đang chạy & nạp dữ liệu mẫu
- Khởi động dịch vụ **MongoDB** trên máy cá nhân (mặc định `mongodb://127.0.0.1:27017/quanlycv_db`, hoặc khai báo trong tệp `.env` theo mẫu `.env.example`).
- Nạp **8 kế hoạch tập luyện & sức khỏe mẫu** vào MongoDB:
```powershell
npm run seed
```

### Bước 3: Khởi chạy máy chủ Express
```powershell
npm start
```

**Kết quả hiển thị trên Terminal:**
```text
✔ Kết nối MongoDB thành công: 127.0.0.1/quanlycv_db
╔══════════════════════════════════════════════════════════════════════╗
║    BÀI 05: RESTFUL API LỊCH TẬP LUYỆN & SỨC KHỎE CÁ NHÂN (MONGO)     ║
║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║
╚══════════════════════════════════════════════════════════════════════╝

▶ Truy cập Trang chủ: http://localhost:3000/
```

![Ảnh Terminal chạy npm run seed và npm start trên localhost](image/step1-terminal-seed-start.png)

### Bước 4: Kiểm thử đầy đủ các API bằng Postman
1. Mở **Postman** → bấm **Import** → chọn tệp `QuanlyCV.postman_collection.json`.
2. Đảm bảo biến `baseUrl` đang là `http://localhost:3000` (hoặc đổi thành `https://bai05-quanlycv-a789.onrender.com` nếu kiểm thử trực tiếp bản trên Render).
3. Chạy lần lượt **12 kịch bản kiểm thử** (bao gồm cả trường hợp hợp lệ lẫn dữ liệu không hợp lệ):

| STT | Kịch bản kiểm thử | Method & Endpoint | Mã HTTP | Kết quả |
| :-: | :--- | :--- | :-: | :--- |
| 1 | Lấy danh sách toàn bộ công việc | `GET /api/tasks` | `200 OK` | Trả về mảng JSON các công việc từ MongoDB |
| 2 | Thêm công việc mới hợp lệ | `POST /api/tasks` | `201 Created` | Lưu công việc mới vào MongoDB & tự lưu `taskId` |
| 3 | Xem chi tiết theo ObjectId | `GET /api/tasks/{{taskId}}` | `200 OK` | Trả về chi tiết công việc vừa tạo |
| 4 | Cập nhật toàn phần / từng phần | `PUT /api/tasks/{{taskId}}` | `200 OK` | Cập nhật thành công và trả về dữ liệu mới |
| 5 | Cập nhật nhanh trạng thái | `PATCH /api/tasks/{{taskId}}/status` | `200 OK` | Chuyển nhanh `status` sang `completed` |
| 6 | Lọc công việc đã hoàn thành | `GET /api/tasks?status=completed` | `200 OK` | Chỉ trả về các bản ghi có `status: "completed"` |
| 7 | Lọc công việc ưu tiên cao | `GET /api/tasks?priority=high` | `200 OK` | Chỉ trả về các bản ghi có `priority: "high"` |
| 8 | Thống kê tổng hợp Aggregation | `GET /api/tasks/stats` | `200 OK` | Tổng số, theo trạng thái, quá hạn & tổng phút tập |
| 9 | Xóa công việc theo ObjectId | `DELETE /api/tasks/{{taskId}}` | `200 OK` | Xóa khỏi MongoDB và trả về bản ghi đã xóa |
| 10 | **[Lỗi 400]** Gửi thiếu `title`, sai `dueDate` / `priority` | `POST /api/tasks` | `400 Bad Request` | `errorHandler` trả về danh sách thông báo lỗi chi tiết |
| 11 | **[Lỗi 400]** Truyền sai định dạng ObjectId | `GET /api/tasks/id-khong-hop-le-123` | `400 Bad Request` | Báo lỗi định dạng ObjectId MongoDB không hợp lệ |
| 12 | **[Lỗi 404]** Truyền ObjectId hợp lệ nhưng không tồn tại | `GET /api/tasks/65a000000000000000000000` | `404 Not Found` | Báo không tìm thấy công việc với mã tương ứng |

**Ví dụ dữ liệu JSON kiểm thử `POST /api/tasks`:**
```json
{
  "title": "Bơi lội 1000m cuối tuần",
  "description": "Tập bơi ếch và bơi sải tăng dung tích phổi, giãn cơ toàn thân",
  "category": "Thể lực",
  "targetNote": "1000m · 20 vòng hồ",
  "durationMinutes": 45,
  "dueDate": "2026-12-20",
  "priority": "high",
  "status": "in_progress"
}
```

#### Ảnh chụp kết quả kiểm thử thực tế bằng Postman (theo thứ tự GET, POST, PUT, PATCH, DELETE và 3 lỗi)

**1. GET — Kiểm tra sức khỏe máy chủ & kết nối MongoDB (`GET /api/health` → `200 OK`):**
![Postman GET /api/health 200 OK](image/postman-01-get-health.png)

**2. GET — Lấy danh sách toàn bộ công việc (`GET /api/tasks` → `200 OK`):**
![Postman GET /api/tasks 200 OK - Phần 1](image/postman-02-get-tasks.png)
![Postman GET /api/tasks 200 OK - Phần 2](image/postman-02b-get-tasks-part2.png)
![Postman GET /api/tasks 200 OK - Phần 3](image/postman-02c-get-tasks-part3.png)
![Postman GET /api/tasks 200 OK - Phần 4](image/postman-02d-get-tasks-part4.png)
![Postman GET /api/tasks 200 OK - Phần 5](image/postman-02e-get-tasks-part5.png)
![Postman GET /api/tasks 200 OK - Phần 6](image/postman-02f-get-tasks-part6.png)

**3. GET — Xem chi tiết một công việc theo ObjectId (`GET /api/tasks/:id` → `200 OK`):**
![Postman GET /api/tasks/:id 200 OK](image/postman-03-get-by-id.png)

**4. GET — Thống kê tổng hợp (`GET /api/tasks/stats` → `200 OK`):**
![Postman GET /api/tasks/stats 200 OK](image/postman-04-get-stats.png)

**5. POST — Thêm công việc mới (`POST /api/tasks` → `201 Created`):**
![Postman POST /api/tasks 201 Created](image/postman-05-post-create.png)

**6. PUT — Cập nhật thông tin công việc (`PUT /api/tasks/:id` → `200 OK`):**
![Postman PUT /api/tasks/:id 200 OK](image/postman-06-put-update.png)

**7. PATCH — Cập nhật nhanh trạng thái (`PATCH /api/tasks/:id/status` → `200 OK`):**
![Postman PATCH /api/tasks/:id/status 200 OK](image/postman-07-patch-status.png)

**8. DELETE — Xóa công việc (`DELETE /api/tasks/:id` → `200 OK`):**
![Postman DELETE /api/tasks/:id 200 OK](image/postman-08-delete.png)

**9. [Lỗi 1] POST thiếu dữ liệu bắt buộc (`POST /api/tasks` → `400 Bad Request`):**
![Postman POST /api/tasks 400 Bad Request](image/postman-09-error-400-post.png)

**10. [Lỗi 2] Sai định dạng ObjectId (`GET /api/tasks/id-khong-hop-le123` → `400 Bad Request`):**
![Postman GET /api/tasks/id-khong-hop-le123 400 Bad Request](image/postman-10-error-400-invalid-id.png)

**11. [Lỗi 3] ObjectId hợp lệ nhưng không tồn tại (`GET /api/tasks/65a000000000000000000000` → `404 Not Found`):**
![Postman GET /api/tasks/65a000000000000000000000 404 Not Found](image/postman-11-error-404-not-found.png)

### Bước 5: Hình ảnh chạy từng bước & Kết quả cuối cùng trên máy cá nhân (`localhost`)

1. **Giao diện Web quản lý lịch tập luyện & sức khỏe cá nhân (`http://localhost:3000/`):**
![Giao diện chính QuanlyCV trên localhost](image/step2-web-ui.png)

2. **Lọc danh sách kế hoạch đã hoàn thành (`?status=completed`):**
![Lọc danh sách đã hoàn thành trên localhost](image/step3-filter-completed.png)

3. **Lọc danh sách kế hoạch ưu tiên cao (`?priority=high`):**
![Lọc danh sách ưu tiên cao trên localhost](image/step4-filter-high.png)

4. **Chuyển sang Giao diện API & kiểm thử endpoint trực tiếp (`http://localhost:3000/?view=api`):**
![Giao diện chuyển đổi và phản hồi JSON RESTful API của QuanlyCV trên localhost](image/step5-api-tasks-json.png)

5. **Kiểm thử các trường hợp lỗi `400 Bad Request` / `404 Not Found` và kết quả cuối cùng trên `localhost`:**
![Kiểm thử xử lý lỗi API chuẩn JSON 400 và 404 trên localhost](image/step6-api-test-400-404.png)

---

## 5. Phần 2: Triển Khai Ứng Dụng Lên Free Host (Render + MongoDB Atlas)

### 5.1. Chuẩn bị mã nguồn & Cơ sở dữ liệu MongoDB Atlas
- Sử dụng `const PORT = process.env.PORT || 3000;`, cấu hình `"start": "node server.js"` trong `package.json` và dùng `.gitignore` để bỏ qua `node_modules/` và `.env`.
- Tạo cụm cơ sở dữ liệu miễn phí **MongoDB Atlas (Free M0)** tại [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas):
  1. Tạo tài khoản người dùng cơ sở dữ liệu tại **Database Access**.
  2. Mở quyền truy cập mạng (`0.0.0.0/0`) tại **Network Access** để máy chủ Render có thể kết nối.
  3. Sao chép chuỗi kết nối `MONGODB_URI`.

### 5.2. Cấu hình triển khai trên Render.com
1. Đẩy mã nguồn `Bai05/QuanlyCV` lên kho chứa GitHub: `https://github.com/NgocHai8826/Nodejs`.
2. Trên [https://render.com](https://render.com) → **New +** → **Web Service** → kết nối repository `Nodejs`:
   - **Root Directory:** `Bai05/QuanlyCV`
   - **Region:** `Singapore`
   - **Branch:** `main`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:** Thêm biến `MONGODB_URI` trỏ về chuỗi kết nối MongoDB Atlas.
   - **Instance Type:** `Free ($0/tháng)`
3. Bấm **Create Web Service** và chờ trạng thái chuyển sang `Live`.

### 5.3. Đường link truy cập & kiểm thử trực tuyến trên Render
- **Giao diện Web quản lý lịch tập luyện & sức khỏe:** [https://bai05-quanlycv-a789.onrender.com/](https://bai05-quanlycv-a789.onrender.com/)
- **Kiểm tra sức khỏe API & kết nối MongoDB Atlas:** [https://bai05-quanlycv-a789.onrender.com/api/health](https://bai05-quanlycv-a789.onrender.com/api/health)
- **Danh sách công việc (`GET /api/tasks`):** [https://bai05-quanlycv-a789.onrender.com/api/tasks](https://bai05-quanlycv-a789.onrender.com/api/tasks)
- **Lọc công việc đã hoàn thành (`?status=completed`):** [https://bai05-quanlycv-a789.onrender.com/api/tasks?status=completed](https://bai05-quanlycv-a789.onrender.com/api/tasks?status=completed)
- **Lọc công việc ưu tiên cao (`?priority=high`):** [https://bai05-quanlycv-a789.onrender.com/api/tasks?priority=high](https://bai05-quanlycv-a789.onrender.com/api/tasks?priority=high)
- **Thống kê tổng hợp Aggregation (`/api/tasks/stats`):** [https://bai05-quanlycv-a789.onrender.com/api/tasks/stats](https://bai05-quanlycv-a789.onrender.com/api/tasks/stats)

> [!NOTE]
> **Lưu ý về cơ chế Spin Down (Cold Start) của gói Render Free:**
> Sau 15 phút không có lượt truy cập, container trên gói Render Free sẽ tự chuyển sang chế độ ngủ đông để tiết kiệm tài nguyên. Lần truy cập đầu tiên có thể mất khoảng **30–50 giây** để máy chủ khởi động lại và kết nối MongoDB Atlas; sau đó mọi thao tác gọi API và cập nhật dữ liệu đều phản hồi tức thì. Đây là đặc thù mặc định của gói Render Free, không phải lỗi mã nguồn.
