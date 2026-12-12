# BÀI TẬP 02: XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM (EXPRESS FRAMEWORK)

> 🌐 **Đường link website khi đưa bài lên host:** [https://bai04-bt02.onrender.com/products](https://bai04-bt02.onrender.com/products)

## 1. Thông Tin Sinh Viên
- **Họ và tên:** Hồ Sỹ Ngọc Hải
- **Mã sinh viên:** CDCNTT18B10
- **Lớp:** CĐ-CNTT18B
- **Email:** [hhosyngoc@gmail.com](mailto:hhosyngoc@gmail.com)
- **GitHub:** [https://github.com/NgocHai8826?tab=repositories](https://github.com/NgocHai8826?tab=repositories)
- **Đường link website trực tuyến (Render):** [https://bai04-bt02.onrender.com/products](https://bai04-bt02.onrender.com/products)
- **Môn học:** Phát triển ứng dụng hướng máy chủ (Node.js)
- **Bài học:** Bài 4 — Xây dựng web với nền tảng Express (Express Framework)

---

## 2. Mục Tiêu & Yêu Cầu Bài Thực Hành
Xây dựng ứng dụng web tra cứu danh mục sản phẩm công nghệ bằng Node.js và Express Framework đáp ứng đầy đủ các tiêu chuẩn kỹ thuật:
1. **Dữ liệu sản phẩm:** Khởi tạo mảng dữ liệu gồm **12 sản phẩm** (`SP01` – `SP12`, vượt mức tối thiểu 10 sản phẩm) với đầy đủ mã, tên, giá niêm yết, danh mục, thương hiệu, tồn kho, mô tả và **12 hình ảnh sản phẩm thực tế chuẩn studio**.
2. **Hiển thị danh sách sản phẩm:** Tuyến đường `/products` (trang chủ `/` tự động chuyển hướng về `/products`).
3. **Xem chi tiết sản phẩm:** Tuyến đường động `/products/:id` hiển thị thông số đầy đủ cùng danh sách sản phẩm cùng danh mục.
4. **Tìm kiếm sản phẩm theo tên:** Tuyến đường `/search?name=...` hỗ trợ tìm kiếm không phân biệt chữ hoa/thường và hỗ trợ tiếng Việt có dấu lẫn không dấu.
5. **Lọc sản phẩm theo mức giá tối đa:** Tuyến đường `/filter?maxPrice=...` kèm các nút lọc nhanh (Dưới 3 triệu, Dưới 10 triệu, Dưới 20 triệu, Dưới 30 triệu).
6. **Xử lý không tìm thấy sản phẩm & lỗi tham số:** Trả về chuẩn HTTP `404 Not Found` khi không có sản phẩm/đường dẫn phù hợp và HTTP `400 Bad Request` khi tham số truy vấn không hợp lệ.

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
Bt02/
├── .gitignore                # Loại trừ node_modules/, .env và tệp log khi đẩy Git
├── data/
│   └── products.js           # Mảng dữ liệu 12 sản phẩm công nghệ (SP01 - SP12)
├── image/                    # Hình ảnh chạy các bước & kết quả trên localhost
│   ├── step1-terminal.png    # Terminal cài đặt và khởi chạy npm start
│   ├── step2-products.png    # Danh sách 12 sản phẩm tại /products
│   ├── step3-detail.png      # Chi tiết sản phẩm SP01 và sản phẩm cùng danh mục
│   ├── step4-search.png      # Tìm kiếm sản phẩm theo tên (/search?name=Laptop)
│   ├── step5-filter.png      # Lọc sản phẩm theo giá (/filter?maxPrice=10000000)
│   └── step6-notfound.png    # Xử lý trường hợp không tìm thấy sản phẩm (404)
├── public/
│   ├── css/
│   │   └── style.css         # Giao diện CSS hiện đại, lưới thẻ sản phẩm responsive
│   └── images/               # 12 hình ảnh sản phẩm thực tế (sp01.jpg - sp12.jpg)
├── views/
│   └── templates.js          # Bộ hàm render giao diện HTML động an toàn (chống XSS)
├── package.json              # Cấu hình dự án, phụ thuộc Express và script start
├── package-lock.json
├── server.js                 # Máy chủ Express xử lý định tuyến, tìm kiếm và lọc giá
└── README.md                 # Tài liệu báo cáo và hướng dẫn triển khai
```

---

## 4. Danh Mục 12 Sản Phẩm Mẫu (`data/products.js`)

| Mã SP | Tên sản phẩm | Danh mục | Thương hiệu | Giá bán |
| :-: | :--- | :--- | :--- | --: |
| `SP01` | Laptop MacBook Air M3 13 inch | Laptop | Apple | 27.990.000 ₫ |
| `SP02` | Laptop Dell XPS 13 9340 | Laptop | Dell | 34.500.000 ₫ |
| `SP03` | Laptop Lenovo ThinkPad X1 Carbon Gen 11 | Laptop | Lenovo | 38.900.000 ₫ |
| `SP04` | Điện thoại iPhone 16 Pro 256GB | Điện thoại | Apple | 28.990.000 ₫ |
| `SP05` | Điện thoại Samsung Galaxy S24 Ultra | Điện thoại | Samsung | 26.490.000 ₫ |
| `SP06` | Điện thoại Xiaomi 14 5G 256GB | Điện thoại | Xiaomi | 18.990.000 ₫ |
| `SP07` | Tai nghe Sony WH-1000XM5 | Âm thanh | Sony | 7.490.000 ₫ |
| `SP08` | Tai nghe Apple AirPods Pro 2 USB-C | Âm thanh | Apple | 5.790.000 ₫ |
| `SP09` | Bàn phím cơ Keychron K2 Pro QMK/VIA | Phụ kiện | Keychron | 2.690.000 ₫ |
| `SP10` | Chuột không dây Logitech MX Master 3S | Phụ kiện | Logitech | 2.390.000 ₫ |
| `SP11` | Màn hình LG UltraFine 27 inch 4K UHD | Màn hình | LG | 9.490.000 ₫ |
| `SP12` | Ổ cứng di động Samsung T7 Shield 1TB | Phụ kiện | Samsung | 2.890.000 ₫ |

---

## 5. Phần 1: Hướng Dẫn Chạy & Kiểm Thử Trên Máy Cá Nhân (Localhost)

### Bước 1: Di chuyển vào thư mục bài tập & cài đặt thư viện phụ thuộc
Mở Terminal tại thư mục dự án và chạy:
```powershell
cd Bai04\Bt02
npm install
```

### Bước 2: Khởi chạy máy chủ Express
```powershell
npm start
```
*(hoặc `node server.js`)*

**Kết quả hiển thị trên Terminal:**
```text
PS D:\CĐ-CNTT18B\NODEJS\Bai04\Bt02> npm start
> bt02-product-lookup@1.0.0 start
> node server.js

╔══════════════════════════════════════════════════════════════════════╗
║          BÀI TẬP 02: WEBSITE TRA CỨU SẢN PHẨM (EXPRESS)              ║
║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║
╚══════════════════════════════════════════════════════════════════════╝

▶ Truy cập Trang chủ: http://localhost:3000/
```

![Terminal khởi chạy website tra cứu sản phẩm Bt02](image/step1-terminal.png)

### Bước 3: Kiểm thử đầy đủ các tuyến đường (Routes)
| STT | Đường dẫn (Localhost) | Phương thức | HTTP | Kết quả mong đợi |
| :-: | :--- | :-: | :-: | :--- |
| 1 | `http://localhost:3000/` | `GET` | `302` | Tự động chuyển hướng về `/products` |
| 2 | `http://localhost:3000/products` | `GET` | `200` | Hiển thị đủ 12 sản phẩm kèm hình ảnh thực tế |
| 3 | `http://localhost:3000/products/SP01` | `GET` | `200` | Chi tiết sản phẩm `SP01` và các Laptop cùng danh mục |
| 4 | `http://localhost:3000/products/SP999` | `GET` | `404` | Giao diện thông báo không tìm thấy mã sản phẩm |
| 5 | `http://localhost:3000/search?name=Laptop` | `GET` | `200` | Trả về 3 sản phẩm Laptop khớp từ khóa |
| 6 | `http://localhost:3000/search?name=KhongTonTai` | `GET` | `404` | Giao diện trạng thái rỗng "Không tìm thấy sản phẩm phù hợp" |
| 7 | `http://localhost:3000/filter?maxPrice=10000000` | `GET` | `200` | Lọc các sản phẩm có giá ≤ 10.000.000 ₫ sắp xếp tăng dần |
| 8 | `http://localhost:3000/filter?maxPrice=abc` | `GET` | `400` | Thông báo lỗi tham số `maxPrice` không hợp lệ |

### Bước 4: Hình ảnh chạy các bước & kết quả cuối cùng trên máy cá nhân (`localhost`)

#### 1. Hiển thị danh sách 12 sản phẩm (`/products`)
![Danh sách 12 sản phẩm công nghệ tại localhost:3000/products](image/step2-products.png)

#### 2. Xem chi tiết sản phẩm (`/products/SP01`)
![Chi tiết sản phẩm SP01 và gợi ý cùng danh mục](image/step3-detail.png)

#### 3. Tìm kiếm sản phẩm theo tên (`/search?name=Laptop`)
![Kết quả tìm kiếm Laptop tại localhost:3000/search](image/step4-search.png)

#### 4. Lọc sản phẩm theo giá tối đa (`/filter?maxPrice=10000000`)
![Kết quả lọc sản phẩm dưới 10 triệu tại localhost:3000/filter](image/step5-filter.png)

#### 5. Xử lý không tìm thấy sản phẩm (`HTTP 404`)
![Thông báo không tìm thấy sản phẩm SP999 (404)](image/step6-notfound.png)

---

## 6. Phần 2: Triển Khai Website Lên Free Host (Render.com)

### 6.1. Giai đoạn 1: Chuẩn bị mã nguồn cho môi trường Cloud
- **Biến môi trường cổng (`process.env.PORT`):** Cấu hình `const PORT = process.env.PORT || 3000;` trong `server.js` để Render tự động cấp phát cổng cho container.
- **Tập lệnh khởi chạy (`package.json`):** Khai báo `"start": "node server.js"` để hệ thống Render tự động kích hoạt ứng dụng sau bước cài đặt thư viện.
- **Loại trừ thư viện nặng (`.gitignore`):** Bỏ qua thư mục `node_modules/` khỏi Git để repo gọn nhẹ và Render tự chạy `npm install` đồng bộ trên môi trường Linux.

### 6.2. Giai đoạn 2: Cấu hình triển khai trên Render.com
1. Đẩy mã nguồn `Bai04/Bt02` lên kho chứa GitHub: `https://github.com/NgocHai8826/Nodejs`.
2. Đăng nhập [https://render.com](https://render.com) → chọn **New +** → **Web Service** → kết nối repository `Nodejs`.
3. Thiết lập thông số Web Service:
   - **Root Directory:** `Bai04/Bt02`
   - **Region:** `Singapore`
   - **Branch:** `main`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free ($0/tháng)`
4. Nhấn **Create Web Service** và chờ hệ thống build thành công (trạng thái `Live`).

### 6.3. Đường link truy cập & kiểm thử trực tuyến trên Render
- **Danh sách sản phẩm:** [https://bai04-bt02.onrender.com/products](https://bai04-bt02.onrender.com/products)
- **Chi tiết sản phẩm `SP01`:** [https://bai04-bt02.onrender.com/products/SP01](https://bai04-bt02.onrender.com/products/SP01)
- **Tìm kiếm theo tên (`Laptop`):** [https://bai04-bt02.onrender.com/search?name=Laptop](https://bai04-bt02.onrender.com/search?name=Laptop)
- **Lọc giá ≤ 10 triệu:** [https://bai04-bt02.onrender.com/filter?maxPrice=10000000](https://bai04-bt02.onrender.com/filter?maxPrice=10000000)
- **Kiểm thử không tìm thấy (`404`):** [https://bai04-bt02.onrender.com/products/SP999](https://bai04-bt02.onrender.com/products/SP999)

> [!NOTE]
> **Lưu ý về cơ chế Spin Down (Cold Start) của gói Render Free:**
> Sau 15 phút không có lượt truy cập, máy chủ Render Free tự động chuyển sang trạng thái ngủ đông để tiết kiệm tài nguyên. Lần bấm vào link đầu tiên có thể mất khoảng **30–50 giây** để khởi động lại container; sau đó mọi thao tác tra cứu, tìm kiếm và lọc sản phẩm đều phản hồi tức thì. Đây là đặc thù của gói Render Free, không phải lỗi mã nguồn.
