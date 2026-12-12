# BÀI TẬP 04: XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP (EXPRESS + PUG)

> 🌐 **Đường link website khi đưa bài lên host:** [https://bai04-bt04-kgxa.onrender.com/](https://bai04-bt04-kgxa.onrender.com/)

## 1. Thông Tin Sinh Viên
- **Họ và tên:** Hồ Sỹ Ngọc Hải
- **Mã sinh viên:** CDCNTT18B10
- **Lớp:** CĐ-CNTT18B
- **Email:** [hhosyngoc@gmail.com](mailto:hhosyngoc@gmail.com)
- **GitHub:** [https://github.com/NgocHai8826?tab=repositories](https://github.com/NgocHai8826?tab=repositories)
- **Đường link website trực tuyến (Render):** [https://bai04-bt04-kgxa.onrender.com/](https://bai04-bt04-kgxa.onrender.com/)
- **Môn học:** Phát triển ứng dụng hướng máy chủ (Node.js)
- **Bài học:** Bài 4 — Xây dựng web với nền tảng Express (Express Framework)

---

## 2. Mục Tiêu & Yêu Cầu Bài Thực Hành
Xây dựng ứng dụng web tính điểm học phần sinh viên bằng Express Framework kết hợp **Template Engine Pug** và **Error-Handling Middleware**:
1. **Xây dựng giao diện bằng Pug:** Sử dụng bố cục kế thừa (`layout.pug`) cùng các trang `index.pug`, `result.pug`, `error.pug`.
2. **Biểu mẫu nhập liệu:** Tiếp nhận họ tên sinh viên, tên môn học (tùy chọn), điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
3. **Tiếp nhận dữ liệu bằng phương thức `POST`:** Sử dụng `POST /calculate` kết hợp `express.urlencoded({ extended: true })`.
4. **Tính điểm trung bình theo trọng số 20% – 30% – 50%:**
   $$\text{ĐTB} = (\text{Thường xuyên} \times 0.2) + (\text{Giữa kỳ} \times 0.3) + (\text{Cuối kỳ} \times 0.5)$$
5. **Hiển thị kết quả & Xếp loại học tập:** Hiển thị điểm trung bình làm tròn 2 chữ số, bảng quy đổi từng cột điểm, điểm chữ (`A+` đến `F`), xếp loại (Xuất sắc / Giỏi / Khá / Trung bình / Yếu / Kém), lời nhận xét và lịch sử tính điểm trong phiên.
6. **Kiểm tra dữ liệu đầu vào & Middleware xử lý lỗi:** `validateGradeMiddleware` kiểm tra họ tên và thang điểm `[0, 10]`, chuyển lỗi qua `next(err)` tới Error-Handling Middleware 4 tham số `(err, req, res, next)` xử lý chuẩn HTTP `400`, `404`, `500`.
7. **Cập nhật ứng dụng lên hosting qua GitHub:** Áp dụng quy trình đẩy commit lên GitHub để kích hoạt Auto-Deploy trên Render.

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
Bt04/
├── .gitignore                # Loại trừ node_modules/, .env và tệp log
├── image/                    # Ảnh chụp Terminal & các bước chạy kiểm thử trên localhost
│   ├── step1-terminal.png
│   ├── step2-form.png
│   ├── step3-result.png
│   ├── step4-validation-400.png
│   ├── step5-error-500.png
│   └── step6-history.png
├── middlewares/
│   ├── errorHandler.js       # Error-Handling Middleware tập trung (400 / 404 / 500)
│   └── validateGrade.js      # Middleware kiểm tra hợp lệ họ tên và 3 cột điểm [0..10]
├── public/
│   └── css/
│       └── style.css         # Giao diện hiện đại, bảng quy đổi & huy hiệu xếp loại
├── views/
│   ├── layout.pug            # Khung giao diện chung (Navbar + Footer)
│   ├── index.pug             # Biểu mẫu nhập điểm, thang xếp loại và lịch sử tính
│   ├── result.pug            # Trang kết quả điểm trung bình và chi tiết trọng số
│   └── error.pug             # Trang thông báo lỗi 404 / 500
├── package.json
├── package-lock.json
├── server.js                 # Máy chủ Express + cấu hình Pug + định tuyến
└── README.md                 # Tài liệu báo cáo và hướng dẫn triển khai
```

---

## 4. Thang Điểm Xếp Loại Học Tập

| Điểm trung bình (Hệ 10) | Xếp loại học tập | Điểm chữ |
| :-: | :--- | :-: |
| `9.00 – 10.00` | Xuất sắc | `A+` |
| `8.00 – 8.99` | Giỏi | `A` |
| `7.00 – 7.99` | Khá | `B` |
| `5.00 – 6.99` | Trung bình | `C` |
| `4.00 – 4.99` | Yếu | `D` |
| `< 4.00` | Kém | `F` |

---

## 5. Phần 1: Hướng Dẫn Chạy & Kiểm Thử Trên Máy Cá Nhân (Localhost)

### Bước 1: Cài đặt thư viện phụ thuộc
Mở Terminal tại thư mục gốc `NODEJS` (hoặc di chuyển thẳng vào `Bai04\Bt04`) và chạy các lệnh sau:
```powershell
cd Bai04\Bt04
npm install
```

### Bước 2: Khởi chạy máy chủ Express
```powershell
npm start
```

**Kết quả hiển thị trên Terminal:**
```text
╔══════════════════════════════════════════════════════════════════════╗
║        BÀI TẬP 04: ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP (EXPRESS + PUG)        ║
║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║
╚══════════════════════════════════════════════════════════════════════╝

▶ Truy cập Trang chủ: http://localhost:3000/
```

![Ảnh Terminal khởi chạy máy chủ Bt04 trên localhost](image/step1-terminal.png)

### Bước 3: Kịch bản kiểm thử đầy đủ trên localhost
| STT | Tình huống kiểm thử | Phương thức / URL | Mã HTTP | Kết quả mong đợi |
| :-: | :--- | :--- | :-: | :--- |
| 1 | Mở trang biểu mẫu nhập điểm | `GET /` | `200` | Hiển thị biểu mẫu nhập điểm + bảng quy tắc xếp loại |
| 2 | Nhập hợp lệ (`TX=8.5, GK=8.0, CK=9.0`) | `POST /calculate` | `200` | Trả về `ĐTB = 8.60`, xếp loại **Giỏi (A)** và lưu lịch sử |
| 3 | Nhập sai (trống họ tên, điểm `12`, `-1`, `abc`) | `POST /calculate` | `400` | `validateGradeMiddleware` → `errorHandler` báo danh sách lỗi và giữ nguyên dữ liệu đã nhập |
| 4 | Kiểm thử lỗi hệ thống giả lập | `GET /test-error` | `500` | `errorHandler` render trang lỗi `500` thân thiện |
| 5 | Truy cập đường dẫn không tồn tại | `GET /sai-duong-dan` | `404` | Render trang lỗi `404` kèm nút quay lại |

### Bước 4: Hình ảnh chạy từng bước & Kết quả cuối cùng trên máy cá nhân (`localhost`)

1. **Giao diện biểu mẫu nhập điểm (`GET http://localhost:3000/`):**
![Trang biểu mẫu nhập điểm trên localhost](image/step2-form.png)

2. **Kết quả tính điểm trung bình & xếp loại hợp lệ (`POST /calculate` — `HTTP 200`):**
![Trang kết quả tính điểm hợp lệ trên localhost](image/step3-result.png)

3. **Kiểm tra dữ liệu đầu vào không hợp lệ qua `validateGradeMiddleware` (`HTTP 400`):**
![Thông báo lỗi kiểm tra dữ liệu đầu vào HTTP 400](image/step4-validation-400.png)

4. **Kiểm thử Error-Handling Middleware với lỗi hệ thống (`GET /test-error` — `HTTP 500`):**
![Trang thông báo lỗi hệ thống HTTP 500](image/step5-error-500.png)

5. **Kết quả cuối cùng trên trang chủ kèm lịch sử tính điểm trong phiên (`localhost`):**
![Kết quả cuối cùng kèm lịch sử tính điểm trên localhost](image/step6-history.png)

---

## 6. Phần 2: Triển Khai & Cập Nhật Ứng Dụng Qua GitHub Trên Render

### 6.1. Chuẩn bị mã nguồn & Triển khai trên Render.com
- Đã cấu hình `const PORT = process.env.PORT || 3000;`, `"start": "node server.js"` trong `package.json` và `.gitignore`.
- Kết nối kho chứa `https://github.com/NgocHai8826/Nodejs` trên Render với cấu hình:
  - **Root Directory:** `Bai04/Bt04`
  - **Region:** `Singapore`
  - **Runtime:** `Node`
  - **Build Command:** `npm install`
  - **Start Command:** `npm start`
  - **Instance Type:** `Free ($0/tháng)`

### 6.2. Quy trình cập nhật ứng dụng qua GitHub (Auto-Deploy CI/CD)
Mỗi khi chỉnh sửa hoặc bổ sung tính năng mới (ví dụ cập nhật nhận xét xếp loại, lịch sử tính điểm hoặc tài liệu):
```powershell
git add .
git commit -m "Cap nhat ung dung tinh diem hoc tap Bai04 Bt04"
git push origin main
```
Render tự động phát hiện commit mới trên nhánh `main`, tiến hành build lại (`npm install`) và triển khai phiên bản mới tự động (theo dõi trong tab **Events / Deploys**).

### 6.3. Đường link truy cập & kiểm thử trực tuyến trên Render
- **Ứng dụng Tính Điểm Học Tập:** [https://bai04-bt04-kgxa.onrender.com/](https://bai04-bt04-kgxa.onrender.com/)
- **Kiểm thử Error Middleware (`500`):** [https://bai04-bt04-kgxa.onrender.com/test-error](https://bai04-bt04-kgxa.onrender.com/test-error)
- **Kiểm thử đường dẫn sai (`404`):** [https://bai04-bt04-kgxa.onrender.com/khong-ton-tai](https://bai04-bt04-kgxa.onrender.com/khong-ton-tai)

> [!NOTE]
> **Lưu ý về cơ chế Spin Down (Cold Start) của gói Render Free:**
> Sau 15 phút không có lượt truy cập, máy chủ Render Free tự động ngủ đông và cần khoảng **30–50 giây** để khởi động lại ở lần bấm mở đầu tiên. Sau khi tải xong, mọi thao tác tính điểm và chuyển trang đều phản hồi ngay lập tức.
