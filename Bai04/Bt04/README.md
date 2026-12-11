# BÀI TẬP 04: XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP (EXPRESS + PUG)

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
1. Sử dụng Template Engine **Pug** để xây dựng giao diện động (`layout.pug`, `index.pug`, `result.pug`, `error.pug`).
2. Tạo biểu mẫu nhập họ tên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
3. Sử dụng phương thức **POST** (`/calculate`) kết hợp `express.urlencoded({ extended: true })` để tiếp nhận dữ liệu.
4. Tính điểm trung bình theo trọng số **20%**, **30%** và **50%**:
   - `ĐTB = (Thường xuyên × 0.2) + (Giữa kỳ × 0.3) + (Cuối kỳ × 0.5)`
5. Hiển thị kết quả điểm trung bình, chi tiết điểm quy đổi từng thành phần và **xếp loại học tập** (Xuất sắc, Giỏi, Khá, Trung bình, Yếu, Kém).
6. Kiểm tra dữ liệu đầu vào (`validateGradeMiddleware`) và xây dựng **Middleware xử lý lỗi tập trung** (`errorHandler(err, req, res, next)`).
7. Thực hiện ít nhất một lần cập nhật ứng dụng trên hosting thông qua việc cập nhật mã nguồn trên GitHub (Auto-Deploy CI/CD).

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
Bt04/
├── .gitignore
├── middlewares/
│   ├── errorHandler.js   # Error-Handling Middleware (400 Validation, 404, 500)
│   └── validateGrade.js  # Middleware kiểm tra tính hợp lệ họ tên và 3 đầu điểm [0..10]
├── public/
│   └── css/
│       └── style.css     # Giao diện hiện đại, responsive
├── views/
│   ├── layout.pug        # Khung giao diện chung (Navbar + Footer)
│   ├── index.pug         # Biểu mẫu nhập điểm, bảng quy tắc xếp loại và lịch sử tính
│   ├── result.pug        # Trang hiển thị điểm trung bình và xếp loại chi tiết
│   └── error.pug         # Trang thông báo lỗi 404 / 500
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

### Bước 3: Kịch bản kiểm thử
1. **Dữ liệu hợp lệ:** Truy cập `http://localhost:3000/`, nhập `Hồ Sỹ Ngọc Hải`, điểm TX = `8.5`, GK = `8.0`, CK = `9.0` → nhấn **Tính điểm & Xếp loại** → kết quả ĐTB = `8.60`, xếp loại **Giỏi (A)**.
2. **Dữ liệu không hợp lệ (HTTP 400):** Bỏ trống họ tên hoặc nhập điểm `12` / `-2` / `abc` → `validateGradeMiddleware` bắt lỗi và chuyển sang `errorHandler` hiển thị danh sách lỗi chi tiết trên biểu mẫu.
3. **Kiểm thử lỗi 500 & 404:** Truy cập `/test-error` (HTTP `500`) hoặc `/duong-dan-sai` (HTTP `404`) để kiểm tra Middleware xử lý lỗi.

*(Sẽ bổ sung hình ảnh chụp màn hình chạy thực tế trên máy cá nhân tại thư mục `image/` trước khi nộp bài)*

---

## 5. Phần 2: Triển Khai & Cập Nhật Ứng Dụng Qua GitHub Trên Render

### 5.1. Triển khai lần đầu trên Render.com
1. Đẩy mã nguồn `Bt04` lên GitHub.
2. Tạo **Web Service** trên Render (`Build Command: npm install`, `Start Command: npm start`).

### 5.2. Quy trình cập nhật ứng dụng qua GitHub (Auto-Deploy)
1. Thực hiện chỉnh sửa cải tiến trên máy cá nhân (ví dụ: bổ sung lời nhận xét học tập hoặc lịch sử tính điểm).
2. Commit và đẩy mã nguồn mới lên GitHub:
   ```powershell
   git add .
   git commit -m "Cap nhat tinh nang lich su tinh diem va nhan xet xep loai"
   git push origin main
   ```
3. Render tự động nhận sự kiện `push` từ GitHub, tiến hành build lại và xuất bản phiên bản mới trong tab **Events / Deploys**.
4. **Đường link triển khai:** *(Cập nhật sau khi triển khai lên Render)*
