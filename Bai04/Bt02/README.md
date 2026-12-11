# BÀI TẬP 02: XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM (EXPRESS FRAMEWORK)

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
1. Tạo mảng dữ liệu ít nhất 10 sản phẩm gồm mã, tên, giá và danh mục (dự án cài đặt sẵn 12 sản phẩm công nghệ).
2. Hiển thị danh sách sản phẩm tại `/products`.
3. Xem chi tiết sản phẩm tại `/products/:id`.
4. Tìm kiếm sản phẩm theo tên tại `/search?name=...` (hỗ trợ không phân biệt hoa thường và tiếng Việt không dấu).
5. Lọc sản phẩm theo giá tối đa tại `/filter?maxPrice=...`.
6. Xử lý trường hợp không tìm thấy sản phẩm (HTTP `404` và giao diện thông báo thân thiện) cũng như kiểm tra tham số không hợp lệ (HTTP `400`).

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
Bt02/
├── .gitignore
├── data/
│   └── products.js       # Mảng dữ liệu 12 sản phẩm công nghệ (SP01 - SP12)
├── public/
│   ├── css/
│   │   └── style.css     # Giao diện CSS hiện đại, responsive
│   └── images/           # Hình ảnh sản phẩm thực tế (sp01.jpg - sp12.jpg)
├── views/
│   └── templates.js      # Bộ hàm render giao diện HTML động
├── package.json          # Cấu hình dự án và script start
├── server.js             # Máy chủ Express xử lý các route tra cứu
└── README.md             # Tài liệu hướng dẫn và báo cáo kết quả
```

---

## 4. Phần 1: Chạy Ứng Dụng Trên Máy Cá Nhân (Localhost)

### Bước 1: Cài đặt thư viện phụ thuộc
Mở Terminal tại thư mục `Bai04\Bt02` và chạy lệnh:
```powershell
npm install
```

### Bước 2: Khởi chạy máy chủ Express
```powershell
npm start
```
*(hoặc `node server.js`)*

### Bước 3: Kiểm thử các tuyến đường (Routes)
| STT | Đường dẫn (URL) | Phương thức | Chức năng |
| :-: | :--- | :-: | :--- |
| 1 | `http://localhost:3000/` | `GET` | Tự động chuyển hướng về `/products` |
| 2 | `http://localhost:3000/products` | `GET` | Hiển thị danh sách đầy đủ 12 sản phẩm |
| 3 | `http://localhost:3000/products/SP01` | `GET` | Xem chi tiết sản phẩm `SP01` và sản phẩm cùng danh mục |
| 4 | `http://localhost:3000/products/SP999` | `GET` | Trả về HTTP `404` và thông báo không tìm thấy mã sản phẩm |
| 5 | `http://localhost:3000/search?name=Laptop` | `GET` | Tìm kiếm sản phẩm chứa từ khóa `Laptop` |
| 6 | `http://localhost:3000/filter?maxPrice=10000000` | `GET` | Lọc các sản phẩm có giá ≤ 10.000.000 ₫ |

*(Sẽ bổ sung hình ảnh chụp màn hình chạy thực tế trên máy cá nhân tại thư mục `image/` trước khi nộp bài)*

---

## 5. Phần 2: Hướng Dẫn Triển Khai Lên Free Host (Render)

### 5.1. Chuẩn bị mã nguồn
- Sử dụng biến môi trường cổng: `const PORT = process.env.PORT || 3000;`.
- Đã cấu hình `"start": "node server.js"` trong `package.json`.
- Đã thêm tệp `.gitignore` để bỏ qua `node_modules/`.

### 5.2. Các bước triển khai trên Render.com
1. Đẩy mã nguồn thư mục `Bt02` lên kho chứa GitHub cá nhân.
2. Đăng nhập [https://render.com](https://render.com) bằng GitHub → chọn **New +** → **Web Service**.
3. Chọn repository chứa mã nguồn và thiết lập cấu hình:
   - **Region:** `Singapore`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free ($0/tháng)`
4. Nhấn **Create Web Service** và chờ trạng thái chuyển sang `Live`.
5. **Đường link triển khai:** *(Cập nhật sau khi triển khai lên Render)*
