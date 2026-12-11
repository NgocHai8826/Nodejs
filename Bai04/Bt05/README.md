# BÀI TẬP 05: XÂY DỰNG WEBSITE QUẢN LÝ THƯ VIỆN (MVC + EXPRESS-HANDLEBARS)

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
1. Tổ chức mã nguồn chặt chẽ theo **mô hình MVC** (`models/`, `views/`, `controllers/`, `routes/`).
2. Khởi tạo dữ liệu ít nhất 10 quyển sách gồm: mã, tên, tác giả, thể loại, năm xuất bản và số lượng (dự án gồm 12 đầu sách mẫu `BK001` – `BK012`).
3. Xây dựng đầy đủ chức năng CRUD + tìm kiếm: xem danh sách, xem chi tiết, thêm mới, chỉnh sửa, xóa và tìm kiếm/lọc theo thể loại.
4. Xây dựng giao diện bằng Template Engine **Express-Handlebars (`.hbs`)** kết hợp HTML/CSS.
5. Sử dụng **Middleware ghi nhật ký** (`loggerMiddleware`) và **Middleware xử lý lỗi** (`notFoundHandler`, `errorHandler`).
6. Kiểm tra tính hợp lệ dữ liệu đầu vào (mã sách không trùng, tên/tác giả/thể loại không trống, năm xuất bản và số lượng hợp lệ).
7. Chia sẻ ứng dụng cho ít nhất 3 bạn học kiểm thử, ghi nhận phản hồi và cải tiến sản phẩm.

---

## 3. Cấu Trúc Thư Mục Dự Án (MVC)
```text
Bt05/
├── .gitignore
├── controllers/
│   └── bookController.js   # Điều phối xử lý nghiệp vụ sách (CRUD + Tìm kiếm)
├── middlewares/
│   ├── errorHandler.js     # Middleware xử lý lỗi 404 và lỗi hệ thống 500
│   └── logger.js           # Middleware ghi nhật ký truy cập ra Server Logs
├── models/
│   └── bookModel.js        # Lưu trữ dữ liệu 12 đầu sách và hàm kiểm tra hợp lệ
├── public/
│   └── css/
│       └── style.css       # Giao diện quản trị thư viện hiện đại, responsive
├── routes/
│   └── bookRoutes.js       # Định tuyến các đường dẫn /books/*
├── views/
│   ├── layouts/
│   │   └── main.hbs        # Bố cục chung (Navbar + Footer)
│   ├── books/
│   │   ├── index.hbs       # Danh sách sách, thống kê và thanh tìm kiếm/lọc
│   │   ├── detail.hbs      # Chi tiết quyển sách và sách cùng thể loại
│   │   └── form.hbs        # Biểu mẫu dùng chung cho Thêm mới & Chỉnh sửa sách
│   └── errors/
│       └── error.hbs       # Giao diện hiển thị lỗi 404 / 500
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

### Bước 3: Danh sách các tuyến đường (Routes)
| STT | Phương thức | Tuyến đường | Chức năng |
| :-: | :-: | :--- | :--- |
| 1 | `GET` | `/books` | Hiển thị danh sách sách, thống kê thư viện, tìm kiếm (`?q=...`) và lọc thể loại (`?category=...`) |
| 2 | `GET` | `/books/new` | Hiển thị biểu mẫu thêm sách mới (tự động gợi ý mã kế tiếp) |
| 3 | `POST` | `/books` | Kiểm tra hợp lệ và thêm sách mới vào thư viện |
| 4 | `GET` | `/books/:id` | Xem chi tiết sách theo mã và gợi ý sách cùng thể loại |
| 5 | `GET` | `/books/:id/edit` | Hiển thị biểu mẫu chỉnh sửa thông tin sách |
| 6 | `POST` | `/books/:id/edit` | Kiểm tra hợp lệ và lưu cập nhật thông tin sách |
| 7 | `POST` | `/books/:id/delete` | Xóa sách khỏi danh sách thư viện |

*(Sẽ bổ sung hình ảnh chụp màn hình chạy thực tế trên máy cá nhân tại thư mục `image/` trước khi nộp bài)*

---

## 5. Phần 2: Triển Khai Free Host & Ghi Nhận Phản Hồi Kiểm Thử

### 5.1. Triển khai lên Render.com
1. Đẩy mã nguồn thư mục `Bt05` lên kho chứa GitHub.
2. Tạo **Web Service** trên Render (`Build Command: npm install`, `Start Command: npm start`).
3. **Đường link triển khai:** *(Cập nhật sau khi triển khai lên Render)*

### 5.2. Tổng hợp phản hồi kiểm thử từ bạn học & Cải tiến sản phẩm
*(Ghi nhận phản hồi thực tế từ ít nhất 3 bạn học sau khi chia sẻ link triển khai)*

| STT | Bạn học kiểm thử | Nội dung phản hồi / Góp ý | Phương án cải tiến đã thực hiện |
| :-: | :--- | :--- | :--- |
| 1 | *(Bạn học 1)* | *(Ghi nhận góp ý giao diện / tìm kiếm)* | Hỗ trợ tìm kiếm tiếng Việt không dấu và lọc nhanh theo thể loại. |
| 2 | *(Bạn học 2)* | *(Ghi nhận góp ý thao tác xóa / nhập liệu)* | Bổ sung hộp thoại xác nhận trước khi xóa sách và gợi ý mã sách tự động. |
| 3 | *(Bạn học 3)* | *(Ghi nhận góp ý hiển thị trạng thái kho)* | Bổ sung thẻ thống kê tổng đầu sách, tổng số bản và nhãn cảnh báo "Hết sách". |
