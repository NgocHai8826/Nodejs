# BÀI 5: RESTFUL API QUẢN LÝ LỊCH TẬP LUYỆN & SỨC KHỎE CÁ NHÂN (NODE.JS + EXPRESS + MONGODB)

## 1. Thông Tin Sinh Viên
- **Họ và tên:** Hồ Sỹ Ngọc Hải
- **Mã sinh viên:** CDCNTT18B10
- **Lớp:** CĐ-CNTT18B
- **Email:** [hhosyngoc@gmail.com](mailto:hhosyngoc@gmail.com)
- **GitHub:** [https://github.com/NgocHai8826?tab=repositories](https://github.com/NgocHai8826?tab=repositories)
- **Khóa học:** Phát triển ứng dụng hướng máy chủ
- **Bài học:** Bài 5 — Xây dựng ứng dụng web hướng máy chủ

---

## 2. Bối Cảnh Ứng Dụng & Yêu Cầu Bài Thực Hành
Ứng dụng **FitTrack Personal** xây dựng hệ thống **RESTful API quản lý lịch tập luyện & sức khỏe cá nhân** (thể lực, dinh dưỡng, giấc ngủ, thư giãn, khám sức khỏe định kỳ) lưu trữ dữ liệu trong **MongoDB**.

Mỗi kế hoạch gồm 5 trường cốt lõi theo yêu cầu Bài 5 (`title`, `description`, `dueDate`, `priority`, `status`) cùng 3 trường mở rộng tùy chọn phục vụ theo dõi sức khỏe (`category`, `targetNote`, `durationMinutes`):

| Method | Endpoint | Chức năng | Mã HTTP |
| :-: | :--- | :--- | :-: |
| `GET` | `/api/tasks` | Lấy danh sách toàn bộ kế hoạch (hỗ trợ `?search=...`, `?overdue=true`, `?category=...`) | `200` |
| `GET` | `/api/tasks/:id` | Xem chi tiết một kế hoạch theo ObjectId | `200`, `400`, `404` |
| `POST` | `/api/tasks` | Thêm kế hoạch mới | `201`, `400` |
| `PUT` | `/api/tasks/:id` | Cập nhật thông tin kế hoạch | `200`, `400`, `404` |
| `PATCH` | `/api/tasks/:id/status` | Cập nhật nhanh trạng thái (`pending` / `in_progress` / `completed`) | `200`, `400`, `404` |
| `DELETE` | `/api/tasks/:id` | Xóa kế hoạch theo mã | `200`, `400`, `404` |
| `GET` | `/api/tasks?status=completed` | Lọc các kế hoạch đã hoàn thành | `200`, `400` |
| `GET` | `/api/tasks?priority=high` | Lọc các kế hoạch ưu tiên cao | `200`, `400` |
| `GET` | `/api/tasks/stats` | Thống kê tổng hợp trạng thái, ưu tiên, quá hạn, tổng phút tập & tỷ lệ hoàn thành | `200` |

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
QuanlyCV/
├── .env.example                      # Mẫu cấu hình PORT và MONGODB_URI
├── .gitignore                        # Loại trừ node_modules/, .env, *.log
├── config/
│   └── db.js                         # Kết nối MongoDB qua Mongoose
├── controllers/
│   └── taskController.js             # Xử lý CRUD, lọc status/priority/overdue & Aggregation stats
├── middlewares/
│   ├── errorHandler.js               # Xử lý lỗi 400 / 404 / 500 chuẩn JSON
│   └── logger.js                     # Ghi nhật ký truy cập API
├── models/
│   └── Task.js                       # Mongoose Schema & Validation
├── public/
│   ├── css/style.css                 # Giao diện quản lý lịch tập responsive
│   └── index.html                    # Trang Web tương tác trực tiếp với RESTful API
├── routes/
│   └── taskRoutes.js                 # Định tuyến /api/tasks/*
├── scripts/
│   └── seed.js                       # Khởi tạo 8 kế hoạch tập luyện & sức khỏe mẫu
├── QuanlyCV.postman_collection.json  # Bộ 12 request kiểm thử trên Postman
├── package.json
├── server.js
└── README.md
```

---

## 4. Phần 1: Chạy & Kiểm Thử Trên Máy Cá Nhân (Localhost)

### Bước 1: Cài đặt thư viện
```powershell
npm install
```

### Bước 2: Nạp dữ liệu 8 kế hoạch tập luyện & sức khỏe mẫu vào MongoDB
```powershell
npm run seed
```

### Bước 3: Khởi chạy máy chủ Express
```powershell
npm start
```
Mở trình duyệt tại `http://localhost:3000/` hoặc import [QuanlyCV.postman_collection.json](QuanlyCV.postman_collection.json) vào **Postman** để kiểm thử toàn bộ 12 kịch bản (`200`, `201`, `400`, `404`).

*(Sẽ bổ sung hình ảnh chụp màn hình chạy trên localhost và kiểm thử Postman vào thư mục `image/` trước khi nộp bài)*

---

## 5. Phần 2: Triển Khai Lên Free Host (Render + MongoDB Atlas)

### 5.1. Tạo cơ sở dữ liệu miễn phí trên MongoDB Atlas
1. Tạo Cluster gói **Free (M0)** tại [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Cấu hình Database Access và mở quyền Network Access `0.0.0.0/0`.
3. Sao chép chuỗi kết nối `MONGODB_URI`.

### 5.2. Triển khai API lên Render.com
1. Đẩy mã nguồn `Bai05/QuanlyCV` lên repo GitHub `NgocHai8826/Nodejs`.
2. Trên [https://render.com](https://render.com) → **New + → Web Service**:
   - **Root Directory:** `Bai05/QuanlyCV`
   - **Region:** `Singapore`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:** Thêm `MONGODB_URI` trỏ về MongoDB Atlas.
3. **Đường link triển khai thành công:** *(Cập nhật sau khi deploy lên Render)*
