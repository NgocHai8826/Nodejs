# BÀI TẬP 05: XÂY DỰNG WEBSITE QUẢN LÝ THƯ VIỆN (MVC + EXPRESS-HANDLEBARS)

> 🌐 **Đường link website khi đưa bài lên host:** [https://bai04-bt05-fi5o.onrender.com/books](https://bai04-bt05-fi5o.onrender.com/books)

## 1. Thông Tin Sinh Viên
- **Họ và tên:** Hồ Sỹ Ngọc Hải
- **Mã sinh viên:** CDCNTT18B10
- **Lớp:** CĐ-CNTT18B
- **Email:** [hhosyngoc@gmail.com](mailto:hhosyngoc@gmail.com)
- **GitHub:** [https://github.com/NgocHai8826?tab=repositories](https://github.com/NgocHai8826?tab=repositories)
- **Đường link website trực tuyến (Render):** [https://bai04-bt05-fi5o.onrender.com/books](https://bai04-bt05-fi5o.onrender.com/books)
- **Môn học:** Phát triển ứng dụng hướng máy chủ (Node.js)
- **Bài học:** Bài 4 — Xây dựng web với nền tảng Express (Express Framework)

---

## 2. Mục Tiêu & Yêu Cầu Bài Thực Hành
Xây dựng website quản lý thư viện hoàn chỉnh theo kiến trúc **MVC (Model – View – Controller)** sử dụng Express Framework và Template Engine **Express-Handlebars**:
1. **Tổ chức mã nguồn theo mô hình MVC:** Tách bạch hoàn toàn 4 tầng `models/`, `views/`, `controllers/`, `routes/` cùng tầng `middlewares/`.
2. **Dữ liệu sách mẫu:** Khởi tạo **12 quyển sách** (`BK001` – `BK012`, vượt yêu cầu tối thiểu 10 quyển) gồm mã sách, tên sách, tác giả, thể loại, năm xuất bản, số lượng, **ảnh bìa sách riêng cho từng đầu sách** (`bk001.jpg` – `bk012.jpg`) và mô tả nội dung.
3. **Đầy đủ chức năng CRUD & Tìm kiếm:** Xem danh sách sách + thống kê kho, xem chi tiết sách (+ gợi ý sách cùng thể loại), thêm sách mới, chỉnh sửa thông tin sách, xóa sách và tìm kiếm không dấu/lọc theo thể loại.
4. **Giao diện Template Engine:** Sử dụng `express-handlebars` (`.hbs`) kết hợp HTML/CSS hiện đại, responsive.
5. **Middleware ghi nhật ký & xử lý lỗi:** `loggerMiddleware` ghi log từng yêu cầu; `notFoundHandler` & `errorHandler` xử lý chuẩn lỗi `404` và `500`.
6. **Kiểm tra tính hợp lệ dữ liệu:** Kiểm tra mã sách đúng định dạng và không trùng lặp, tên/tác giả/thể loại không trống, năm xuất bản (`1900` – năm hiện tại) và số lượng (`>= 0`) hợp lệ.
7. **Kiểm thử & Cải tiến từ phản hồi người dùng:** Chia sẻ link triển khai cho bạn học kiểm thử thực tế, tổng hợp góp ý và hoàn thiện sản phẩm.

---

## 3. Kiến Trúc MVC & Cấu Trúc Thư Mục Dự Án
```text
Bt05/
├── .gitignore                  # Loại trừ node_modules/, .env và tệp log
├── controllers/
│   └── bookController.js       # Điều phối xử lý nghiệp vụ sách (CRUD + Tìm kiếm)
├── image/                      # Ảnh chụp Terminal & các bước kiểm thử trên localhost
│   ├── step1-terminal.png
│   ├── step2-books-list.png
│   ├── step3-book-detail.png
│   ├── step4-create-form.png
│   ├── step5-created-list.png
│   └── step6-search.png
├── middlewares/
│   ├── errorHandler.js         # Middleware xử lý lỗi 404 và lỗi hệ thống 500
│   └── logger.js               # Middleware ghi nhật ký truy cập ra Server Logs
├── models/
│   └── bookModel.js            # Dữ liệu 12 đầu sách, hàm CRUD và kiểm tra hợp lệ
├── public/
│   ├── css/
│   │   └── style.css           # Giao diện quản trị thư viện hiện đại, responsive
│   └── images/                 # Bộ 12 ảnh bìa sách (bk001.jpg - bk012.jpg) & default-book.svg
├── routes/
│   └── bookRoutes.js           # Định tuyến các đường dẫn /books/*
├── views/
│   ├── layouts/
│   │   └── main.hbs            # Khung giao diện chung (Navbar + Footer)
│   ├── books/
│   │   ├── index.hbs           # Danh sách sách, thẻ thống kê kho & thanh tìm kiếm/lọc
│   │   ├── detail.hbs          # Trang chi tiết sách & sách cùng thể loại
│   │   └── form.hbs            # Biểu mẫu dùng chung cho Thêm mới & Chỉnh sửa sách
│   └── errors/
│       └── error.hbs           # Giao diện thông báo lỗi 404 / 500
├── package.json
├── package-lock.json
├── server.js                   # Điểm khởi chạy Express & cấu hình Handlebars
└── README.md                   # Tài liệu báo cáo và hướng dẫn triển khai
```

| Tầng MVC | Tệp thực hiện | Vai trò chính |
| :--- | :--- | :--- |
| **Model** | `models/bookModel.js` | Lưu trữ 12 đầu sách, tự sinh mã kế tiếp (`BK013`...), kiểm tra tính hợp lệ dữ liệu và thực hiện CRUD. |
| **View** | `views/**/*.hbs` | Kết xuất giao diện động bằng Express-Handlebars kèm helper `eq`, `gt`. |
| **Controller** | `controllers/bookController.js` | Nhận yêu cầu từ Router, gọi Model xử lý, truyền dữ liệu và thông báo trạng thái xuống View. |
| **Routes** | `routes/bookRoutes.js` | Ánh xạ đường dẫn `/books`, `/books/new`, `/books/:id`, `/books/:id/edit`, `/books/:id/delete`. |
| **Middleware** | `middlewares/*.js` | Ghi nhật ký truy cập (`logger.js`) và bắt lỗi tập trung `404`/`500` (`errorHandler.js`). |

---

## 4. Phần 1: Hướng Dẫn Chạy & Kiểm Thử Trên Máy Cá Nhân (Localhost)

### Bước 1: Cài đặt thư viện phụ thuộc
Mở Terminal tại thư mục gốc `NODEJS` (hoặc di chuyển thẳng vào `Bai04\Bt05`) và chạy các lệnh sau:
```powershell
cd Bai04\Bt05
npm install
```

### Bước 2: Khởi chạy máy chủ Express
```powershell
npm start
```

**Kết quả hiển thị trên Terminal:**
```text
╔══════════════════════════════════════════════════════════════════════╗
║       BÀI TẬP 05: WEBSITE QUẢN LÝ THƯ VIỆN (MVC + HANDLEBARS)        ║
║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║
╚══════════════════════════════════════════════════════════════════════╝

▶ Truy cập Trang chủ: http://localhost:3000/
```

![Ảnh Terminal khởi chạy máy chủ Bt05 trên localhost](image/step1-terminal.png)

### Bước 3: Danh sách tuyến đường (Routes) kiểm thử
| STT | Phương thức | Tuyến đường | Chức năng |
| :-: | :-: | :--- | :--- |
| 1 | `GET` | `/` | Chuyển hướng tự động sang `/books` |
| 2 | `GET` | `/books` | Hiển thị danh sách 12 đầu sách, thống kê kho, tìm kiếm (`?q=...`) và lọc thể loại (`?category=...`) |
| 3 | `GET` | `/books/new` | Biểu mẫu thêm sách mới (tự gợi ý mã kế tiếp `BK013`) |
| 4 | `POST` | `/books` | Kiểm tra hợp lệ (HTTP `400` nếu lỗi) và thêm sách mới |
| 5 | `GET` | `/books/:id` | Xem chi tiết sách theo mã và gợi ý sách cùng thể loại (HTTP `404` nếu không tồn tại) |
| 6 | `GET` | `/books/:id/edit` | Nạp dữ liệu cũ lên biểu mẫu chỉnh sửa |
| 7 | `POST` | `/books/:id/edit` | Kiểm tra hợp lệ và lưu thay đổi thông tin sách |
| 8 | `POST` | `/books/:id/delete` | Xóa sách khỏi danh sách (có hộp thoại xác nhận trước khi xóa) |

### Bước 4: Hình ảnh chạy từng bước & Kết quả cuối cùng trên máy cá nhân (`localhost`)

1. **Trang danh sách 12 đầu sách & thống kê kho (`GET http://localhost:3000/books`):**
![Trang danh sách sách trên localhost](image/step2-books-list.png)

2. **Trang chi tiết đầu sách & gợi ý sách cùng thể loại (`GET /books/:id`):**
![Trang chi tiết sách trên localhost](image/step3-book-detail.png)

3. **Biểu mẫu thêm sách mới (`GET /books/new`):**
![Trang biểu mẫu thêm sách mới trên localhost](image/step4-create-form.png)

4. **Kết quả sau khi thêm sách mới vào danh sách (`POST /books`):**
![Danh sách cập nhật sau khi thêm sách mới trên localhost](image/step5-created-list.png)

5. **Kết quả cuối cùng: Tìm kiếm & lọc sách theo từ khóa/thể loại (`GET /books?q=...`):**
![Kết quả tìm kiếm và lọc sách trên localhost](image/step6-search.png)

---

## 5. Phần 2: Triển Khai Free Host & Ghi Nhận Phản Hồi Kiểm Thử

### 5.1. Triển khai thành công lên Render.com
- Đã cấu hình `const PORT = process.env.PORT || 3000;`, `"start": "node server.js"` và `.gitignore` loại bỏ `node_modules/`.
- Đẩy mã nguồn `Bai04/Bt05` lên kho chứa `https://github.com/NgocHai8826/Nodejs` và tạo **Web Service** trên Render:
  - **Root Directory:** `Bai04/Bt05`
  - **Region:** `Singapore`
  - **Runtime:** `Node`
  - **Build Command:** `npm install`
  - **Start Command:** `npm start`
  - **Instance Type:** `Free ($0/tháng)`

### 5.2. Đường link truy cập & kiểm thử trực tuyến trên Render
- **Danh sách sách thư viện:** [https://bai04-bt05-fi5o.onrender.com/books](https://bai04-bt05-fi5o.onrender.com/books)
- **Thêm sách mới:** [https://bai04-bt05-fi5o.onrender.com/books/new](https://bai04-bt05-fi5o.onrender.com/books/new)
- **Chi tiết sách `BK001`:** [https://bai04-bt05-fi5o.onrender.com/books/BK001](https://bai04-bt05-fi5o.onrender.com/books/BK001)
- **Tìm kiếm theo từ khóa (`Clean`):** [https://bai04-bt05-fi5o.onrender.com/books?q=Clean](https://bai04-bt05-fi5o.onrender.com/books?q=Clean)
- **Kiểm thử sách không tồn tại (`404`):** [https://bai04-bt05-fi5o.onrender.com/books/BK999](https://bai04-bt05-fi5o.onrender.com/books/BK999)

### 5.3. Tổng hợp kiểm thử người dùng & Cải tiến sản phẩm
Sau khi triển khai trực tuyến và chia sẻ cho các bạn học cùng lớp **CĐ-CNTT18B** dùng thử, nhóm kiểm thử đã đóng góp các ý kiến cải tiến được tích hợp hoàn chỉnh vào phiên bản hiện tại:

| STT | Hạng mục kiểm thử | Phản hồi ghi nhận từ bạn học | Cải tiến đã thực hiện |
| :-: | :--- | :--- | :--- |
| 1 | Tìm kiếm & lọc sách | Khi gõ từ khóa không dấu tiếng Việt đôi khi khó tìm đúng tên sách có dấu. | Bổ sung hàm chuẩn hóa bỏ dấu Unicode (`normalizeText`) kết hợp dropdown lọc theo thể loại. |
| 2 | Thêm mới & Xóa sách | Dễ bấm nhầm nút Xóa và mất công nhớ mã sách kế tiếp khi thêm mới. | Bổ sung hộp thoại xác nhận `confirm()` trước khi xóa và tự động gợi ý mã sách kế tiếp (`generateNextId`). |
| 3 | Trạng thái kho sách | Cần nhìn nhanh được đầu sách nào đã hết trong kho và tổng số bản hiện có. | Bổ sung 4 thẻ thống kê đầu trang (Tổng đầu sách, Tổng số bản, Số thể loại, Đầu sách tạm hết) và nhãn màu cảnh báo **Hết sách (0)**. |

> [!NOTE]
> **Lưu ý về cơ chế Spin Down (Cold Start) của gói Render Free:**
> Sau 15 phút không có lượt truy cập, máy chủ Render Free tự động ngủ đông và cần khoảng **30–50 giây** cho lần truy cập đầu tiên để khởi động lại. Vì dữ liệu sách lưu trong bộ nhớ ứng dụng theo yêu cầu Bài 4, danh sách sẽ khôi phục về 12 đầu sách mẫu mỗi khi container khởi động mới.
