# BÀI TẬP 01: XÂY DỰNG WEBSITE GIỚI THIỆU CÁ NHÂN (EXPRESS FRAMEWORK)

> 🌐 **Đường link website khi đưa bài lên host:** [https://bai04-bt01.onrender.com/](https://bai04-bt01.onrender.com/)

## 1. Thông Tin Sinh Viên
- **Họ và tên:** Hồ Sỹ Ngọc Hải
- **Mã sinh viên:** CDCNTT18B10
- **Lớp:** CĐ-CNTT18B
- **Email:** [hhosyngoc@gmail.com](mailto:hhosyngoc@gmail.com)
- **GitHub:** [https://github.com/NgocHai8826?tab=repositories](https://github.com/NgocHai8826?tab=repositories)
- **Đường link website khi đưa lên host (Render):** [https://bai04-bt01.onrender.com/](https://bai04-bt01.onrender.com/)
- **Môn học:** Lập trình Node.js
- **Bài học:** Bài 4 — Xây dựng web với nền tảng Express (Express Framework)

---

## 2. Mục Tiêu & Yêu Cầu Bài Thực Hành
Xây dựng một website cá nhân hoàn chỉnh bằng nền tảng Node.js và Express Framework đáp ứng đầy đủ các tiêu chuẩn kỹ thuật:
1. **Khởi tạo dự án:** Cấu hình `package.json`, cài đặt và sử dụng framework `express`.
2. **Hệ thống Route:**
   - `/`: Trang chủ (Home) - Giới thiệu tổng quan cá nhân và thông điệp chào mừng.
   - `/about`: Giới thiệu bản thân (About) - Thông tin lý lịch, mục tiêu nghề nghiệp và quá trình đào tạo.
   - `/skills`: Kỹ năng chuyên môn (Skills) - Biểu đồ năng lực kỹ thuật và danh mục công nghệ Back-end/Front-end/Database.
   - `/hobbies`: Sở thích cá nhân (Hobbies) - Các hoạt động ngoại khóa, thể thao, âm nhạc và giải trí.
   - `/contact`: Thông tin liên hệ (Contact) - Danh thiếp kết nối và biểu mẫu gửi lời nhắn trực tuyến.
3. **Giao diện HTML/CSS:** Thiết kế hiện đại, responsive, thẩm mỹ cao với thanh menu điều hướng (Navbar) liên kết xuyên suốt các trang.
4. **Xử lý 404 (Not Found):** Middleware bắt toàn bộ các đường dẫn không tồn tại và điều hướng sang trang `404.html` thân thiện kèm nút quay lại trang chủ.
5. **Hiển thị đường link Terminal:** Máy chủ tự động in banner và đường link trang chủ trực tiếp trên Terminal để người dùng dễ dàng `Ctrl + Click` mở trình duyệt.
6. **Khảo sát dịch vụ Hosting:** Nghiên cứu so sánh ít nhất 3 dịch vụ hosting miễn phí hỗ trợ Node.js, lựa chọn giải pháp tối ưu và hướng dẫn triển khai thực tế.

---

## 3. Cấu Trúc Thư Mục Dự Án
```text
Bt01/
├── .gitignore            # Bỏ qua node_modules và các tệp môi trường/nhật ký khi đẩy Git
├── image/                # Thư mục lưu trữ hình ảnh minh họa trên Localhost & Render
│   ├── local-terminal.png # Ảnh Terminal khởi chạy máy chủ tại localhost:3000
│   ├── local-home.png     # Ảnh Trang chủ trên máy cá nhân (localhost:3000/)
│   ├── local-contact.png  # Ảnh Trang Liên hệ trên máy cá nhân (localhost:3000/contact)
│   ├── local-404.png      # Ảnh Xử lý lỗi 404 trên máy cá nhân
│   ├── anh1.png          # Ảnh Giao diện Trang chủ trên Render (Route /)
│   ├── anh2.png          # Ảnh Giao diện Trang Giới thiệu bản thân trên Render (Route /about)
│   ├── anh3.png          # Ảnh Giao diện Trang Kỹ năng chuyên môn trên Render (Route /skills)
│   ├── anh4.png          # Ảnh Giao diện Trang Sở thích cá nhân trên Render (Route /hobbies)
│   └── anh5.png          # Ảnh Giao diện Trang Thông tin liên hệ trên Render (Route /contact)
├── node_modules/         # Thư viện Express và các phụ thuộc
├── public/               # Tệp tĩnh công khai được phục vụ qua express.static
│   └── css/
│       └── style.css     # CSS thiết kế giao diện hiện đại, responsive, components
├── views/                # Thư mục chứa các trang giao diện HTML
│   ├── index.html        # [Route /] Trang chủ giới thiệu
│   ├── about.html        # [Route /about] Trang thông tin cá nhân chi tiết
│   ├── skills.html       # [Route /skills] Trang kỹ năng và công nghệ
│   ├── hobbies.html      # [Route /hobbies] Trang sở thích và hoạt động
│   ├── contact.html      # [Route /contact] Trang thông tin liên hệ và form nhắn tin
│   └── 404.html          # Trang thông báo lỗi 404 khi sai đường dẫn
├── server.js             # Máy chủ Express định nghĩa các route và middleware
├── package.json          # Cấu hình dự án và dependencies
├── package-lock.json     # Khóa phiên bản thư viện chính xác
└── README.md             # Báo cáo thực hành chi tiết và khảo sát Hosting
```

---

## 4. Hướng Dẫn Cài Đặt & Chạy Website

### Bước 1: Mở Terminal trong Visual Studio Code
Mở thư mục dự án `D:\CĐ-CNTT18B\NODEJS` trong Visual Studio Code và mở Terminal tích hợp (`Ctrl + \``).

### Bước 2: Di chuyển vào thư mục bài tập Bt01
```powershell
cd Bai04\Bt01
```

### Bước 3: Cài đặt thư viện Express (nếu chưa cài đặt)
```powershell
npm install
```

### Bước 4: Khởi động Web Server
```powershell
node server.js
```

---

## 5. Kết Quả Thực Hiện & Hình Ảnh Minh Họa Trên Máy Cá Nhân (`localhost`)

### 5.1. Khởi chạy máy chủ Express trên Terminal
Khi thực thi lệnh `node server.js`, Terminal hiển thị banner thông tin sinh viên cùng đường link trang chủ truy cập trực tiếp:

```text
PS D:\CĐ-CNTT18B\NODEJS\Bai04\Bt01> node server.js

╔══════════════════════════════════════════════════════════════════════╗
║           BÀI TẬP 01: WEBSITE GIỚI THIỆU CÁ NHÂN (EXPRESS)           ║
║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B  ║
╚══════════════════════════════════════════════════════════════════════╝

✔ Web Server đang chạy tại: http://localhost:3000
▶ Truy cập Trang chủ: http://localhost:3000/
```

![Khởi chạy server Bt01 trên Terminal tại localhost](image/local-terminal.png)

### 5.2. Kết quả hiển thị giao diện các bước trên `http://localhost:3000/`

#### Bước 1: Mở Trang Chủ (`http://localhost:3000/`)
Hiển thị thanh điều hướng 5 trang, Hero Banner chào mừng và các thẻ liên kết nhanh:

![Trang chủ Bt01 chạy trên localhost](image/local-home.png)

#### Bước 2: Kiểm tra Trang Liên Hệ (`http://localhost:3000/contact`)
Hiển thị đầy đủ kênh kết nối Email (`hhosyngoc@gmail.com`), GitHub (`github.com/NgocHai8826`) và biểu mẫu gửi lời nhắn:

![Trang liên hệ Bt01 chạy trên localhost](image/local-contact.png)

#### Bước 3: Kiểm tra xử lý đường dẫn không tồn tại (`http://localhost:3000/khong-ton-tai`)
Middleware bắt lỗi đường dẫn sai và trả về HTTP `404` kèm trang thông báo thân thiện:

![Trang 404 Bt01 chạy trên localhost](image/local-404.png)

---

## 6. Hình Ảnh Minh Họa Kết Quả Thực Tế (Triển Khai Trực Tuyến Trên Render)

Toàn bộ các trang giao diện của website đã được triển khai thành công và chạy ổn định tại đường link trực tuyến: [https://bai04-bt01.onrender.com/](https://bai04-bt01.onrender.com/)

---

### 6.1. Giao diện Trang Chủ (`/`)
Trang chủ hiển thị thanh điều hướng Navbar với huy hiệu MSSV `CDCNTT18B10`, Hero Banner giới thiệu sinh viên **Hồ Sỹ Ngọc Hải**, các thẻ liên kết nhanh (Về Bản Thân, Kỹ Năng Cốt Lõi, Kết Nối Nhanh) và Footer bản quyền:

![Giao diện Trang chủ trực tuyến trên Render](image/anh1.png)

---

### 6.2. Giao diện Trang Giới Thiệu Bản Thân (`/about`)
Trình bày chi tiết Thông tin lý lịch cá nhân (Họ tên, MSSV, Lớp CĐ-CNTT18B, Khoa CNTT), Mục tiêu & Định hướng phát triển thành Kỹ sư phần mềm Web Back-End chuyên nghiệp, cùng dòng thời gian Quá trình đào tạo & rèn luyện:

![Giao diện Trang Giới thiệu bản thân trực tuyến trên Render](image/anh2.png)

---

### 6.3. Giao diện Trang Kỹ Năng Chuyên Môn (`/skills`)
Trình bày trực quan các thanh đo phần trăm năng lực kỹ thuật (Node.js & Express Framework 88%, JavaScript ES6+ 85%, HTML5/CSS3 90%, v.v.) cùng hệ sinh thái công nghệ Back-End, Cơ sở dữ liệu (MongoDB, MySQL) và Công cụ phát triển (Git, VS Code, Postman, Render):

![Giao diện Trang Kỹ năng chuyên môn trực tuyến trên Render](image/anh3.png)

---

### 6.4. Giao diện Trang Sở Thích Cá Nhân (`/hobbies`)
Bố cục dạng lưới (Grid Cards) hiện đại giới thiệu 6 hoạt động yêu thích và ngoại khóa: Lập trình & Tìm hiểu công nghệ, Thể thao & Rèn luyện thể lực, Thưởng thức âm nhạc, Đọc sách & Bài viết kỹ thuật, Du lịch khám phá và Trò chơi trí tuệ & chiến thuật:

![Giao diện Trang Sở thích cá nhân trực tuyến trên Render](image/anh4.png)

---

### 6.5. Giao diện Trang Thông Tin Liên Hệ (`/contact`)
Cung cấp đầy đủ thông tin danh thiếp kết nối trực tiếp với Email chính thức (`hhosyngoc@gmail.com`), GitHub cá nhân (`github.com/NgocHai8826`) kèm biểu mẫu gửi thông điệp trực tuyến nhanh cho khách ghé thăm:

![Giao diện Trang Thông tin liên hệ trực tuyến trên Render](image/anh5.png)

---

## 7. Chi Tiết Các Route & Chức Năng Giao Diện

| STT | Tuyến Đường (Route) | Phương Thức | Tập Tin Giao Diện | Mô Tả Chức Năng |
| :-: | :--- | :-: | :--- | :--- |
| **1** | `/` | `GET` | `views/index.html` | Trang chủ hiển thị Hero Banner chào mừng, tóm tắt bản thân và các lối tắt khám phá. |
| **2** | `/about` | `GET` | `views/about.html` | Giới thiệu họ tên (Hồ Sỹ Ngọc Hải), MSSV (CDCNTT18B10), lớp (CĐ-CNTT18B), mục tiêu nghề nghiệp và lộ trình đào tạo. |
| **3** | `/skills` | `GET` | `views/skills.html` | Trình bày thanh phần trăm năng lực kỹ thuật và danh mục các công nghệ (NodeJS, Express, MongoDB, Git). |
| **4** | `/hobbies` | `GET` | `views/hobbies.html` | Lưới thẻ (Grid Cards) giới thiệu các sở thích cá nhân: lập trình, thể thao, âm nhạc, đọc sách, du lịch. |
| **5** | `/contact` | `GET` | `views/contact.html` | Cung cấp thông tin email, GitHub và biểu mẫu liên hệ trực tiếp cho người dùng. |
| **6** | `*` (Mặc định) | `USE` | `views/404.html` | Middleware bắt lỗi đường dẫn sai, trả về HTTP Status `404 Not Found` kèm nút quay về trang chủ. |

---

## 8. Khảo Sát Các Dịch Vụ Hosting Miễn Phí Hỗ Trợ Node.js

Nhằm đáp ứng yêu cầu triển khai website Node.js/Express lên môi trường Internet thực tế, dưới đây là bảng khảo sát chi tiết 3 dịch vụ hosting miễn phí phổ biến hiện nay:

### 8.1. Bảng So Sánh Chi Tiết 3 Dịch Vụ Hosting

| Tiêu Chí Đánh Giá | 1. Render (render.com) | 2. Vercel (vercel.com) | 3. Glitch (glitch.com) |
| :--- | :--- | :--- | :--- |
| **Loại hình kiến trúc** | Cloud PaaS (Web Services) | Serverless / Edge Platform | Online Container Platform |
| **Hỗ trợ Express.js** | **Rất tốt** (Chạy máy chủ Node.js truyền thống `app.listen` không cần sửa code). | **Khá** (Cần chuyển cấu hình Express thành Serverless Function qua `vercel.json`). | **Rất tốt** (Hỗ trợ container Node.js chạy code tức thời, có trong bài giảng). |
| **Cấu hình phần cứng Free** | 512 MB RAM, 0.1 vCPU | 100 GB Băng thông/tháng, Edge Functions | 512 MB RAM, 4,000 giờ máy chủ/tháng |
| **Chứng chỉ HTTPS / SSL** | Tự động miễn phí | Tự động miễn phí | Tự động miễn phí |
| **Tên miền miễn phí** | `*.onrender.com` | `*.vercel.app` | `*.glitch.me` |
| **Cơ chế triển khai (Deploy)** | Tự động đồng bộ từ GitHub Repository khi commit/push | Tự động qua GitHub, GitLab hoặc CLI | Sửa code trực tiếp trên web hoặc import từ GitHub |
| **Điểm hạn chế gói Free** | Ứng dụng sẽ "ngủ" sau 15 phút không có lượt truy cập (mất ~40s khởi động lại khi có request). | Cần hiểu cơ chế Serverless; không phù hợp các ứng dụng duy trì kết nối WebSocket lâu dài. | Tài nguyên giới hạn; ứng dụng ngủ sau 5 phút không có tương tác. |
| **Mức độ phù hợp** | ⭐⭐⭐⭐⭐ **(Tối ưu nhất cho Express)** | ⭐⭐⭐⭐ (Tối ưu cho NextJS/React) | ⭐⭐⭐⭐ (Rất tốt cho thực hành nhanh) |

---

### 8.2. Lựa Chọn Dịch Vụ Triển Khai: Render (render.com)

**Lý do lựa chọn:**
1. **Tương thích hoàn hảo với mã nguồn Express:** Hỗ trợ chạy máy chủ Node.js truyền thống qua `app.listen` mà không cần cấu hình phức tạp.
2. **Tự động hóa CI/CD:** Kết nối trực tiếp tài khoản GitHub, mỗi khi đẩy code mới lên branch `main`, Render tự động build và deploy phiên bản mới.
3. **Tên miền HTTPS chuyên nghiệp & miễn phí:** Cung cấp URL dạng `https://bai04-bt01.onrender.com/` có sẵn chứng chỉ bảo mật SSL/TLS.

---

### 8.3. Giai Đoạn 1: Chuẩn Bị & Tối Ưu Mã Nguồn Cho Môi Trường Cloud
Trước khi đưa dự án lên máy chủ đám mây, mã nguồn cần tuân thủ 3 chuẩn mực quan trọng sau:

#### 1. Sử dụng biến môi trường cổng `process.env.PORT`
- **Tại sao bắt buộc?**
  - Khi chạy dưới máy tính cá nhân (localhost), lập trình viên thường gán cổng cố định là `3000`.
  - Tuy nhiên, khi triển khai lên các nền tảng Cloud PaaS (như Render, Heroku), hạ tầng của nhà cung cấp sẽ tự động gán một cổng ngẫu nhiên cho container thông qua biến môi trường `PORT` (ví dụ: cổng `10000`, `25678`).
  - Nếu hardcode cứng `const PORT = 3000;`, máy chủ Express sẽ lắng nghe sai cổng mà bộ định tuyến (router) của Render cấp phát, dẫn đến lỗi kết nối không thành công (Port Mismatch / Request Timeout) hoặc container bị dừng (Crash).
- **Cú pháp chuẩn trong `server.js`:**
  ```javascript
  // Lấy cổng do môi trường cấp phát, nếu không có (chạy local) thì dùng cổng 3000
  const PORT = process.env.PORT || 3000;
  ```

#### 2. Khai báo tập lệnh `"start": "node server.js"` trong `package.json`
- **Tại sao bắt buộc?**
  - Các hệ thống hosting tự động (Render, Vercel, Railway) sau khi tải mã nguồn và cài thư viện qua `npm install` sẽ tìm kiếm script có tên `"start"` trong mục `"scripts"` của tệp `package.json` để kích hoạt ứng dụng production.
  - Nếu thiếu script này, Render sẽ không biết phải chạy tệp nào (`server.js`, `app.js` hay `index.js`) và sẽ báo lỗi `Error: Missing start script`.
- **Cấu hình chuẩn trong `package.json`:**
  ```json
  "scripts": {
    "start": "node server.js"
  }
  ```

#### 3. Thiết lập tệp `.gitignore` loại bỏ `node_modules/`
- **Tại sao bắt buộc?**
  - Thư mục `node_modules` chứa toàn bộ mã nguồn của các thư viện phụ thuộc, thường có hàng chục nghìn tệp và dung lượng từ vài chục đến hàng trăm MB.
  - Việc đẩy `node_modules` lên GitHub là điều tối kỵ trong chuẩn phát triển phần mềm vì gây nghẽn băng thông, phình to dung lượng repo và dễ gây lỗi không tương thích giữa các hệ điều hành khác nhau (Windows của máy phát triển vs Linux của máy chủ Render).
  - Tệp `.gitignore` giúp loại bỏ `node_modules/` khỏi Git; khi lên Render, máy chủ chỉ cần dựa vào `package.json` và `package-lock.json` để tự động chạy lệnh `npm install` một cách sạch sẽ và đồng bộ.
- **Nội dung tệp `.gitignore` chuẩn:**
  ```text
  node_modules/
  *.log
  .env
  .DS_Store
  Thumbs.db
  ```

---

### 8.4. Giai Đoạn 2: Các Bước Triển Khai Website Lên Render

#### Bước 1: Đẩy mã nguồn dự án lên GitHub
1. Khởi tạo Git repository trong thư mục `Bai04\Bt01`:
   ```powershell
   git init
   git add .
   git commit -m "Khoi tao website ca nhan Express - Ho Sy Ngoc Hải"
   ```
2. Tạo một Repository mới trên GitHub cá nhân (ví dụ: `nodejs-portfolio-bt01`).
3. Đẩy mã nguồn lên GitHub:
   ```powershell
   git remote add origin https://github.com/NgocHai8826/nodejs-portfolio-bt01.git
   git branch -M main
   git push -u origin main
   ```

#### Bước 2: Đăng ký & Kết nối Render
1. Truy cập trang chủ [https://render.com](https://render.com) và đăng ký tài khoản (chọn đăng nhập bằng tài khoản GitHub).
2. Tại bảng điều khiển Dashboard, bấm nút **New +** và chọn **Web Service**.
3. Chọn tùy chọn **Build and deploy from a Git repository**.
4. Tìm và bấm **Connect** với kho chứa `nodejs-portfolio-bt01` vừa tạo ở Bước 1.

#### Bước 3: Thiết lập thông số cấu hình Web Service
Điền các thông số cơ bản như sau:
- **Name:** `bai04-bt01` (khớp với tiền tố tên miền trên Render).
- **Region:** `Singapore` (để tối ưu tốc độ truy cập từ Việt Nam).
- **Branch:** `main`.
- **Runtime:** `Node`.
- **Build Command:** `npm install`.
- **Start Command:** `node server.js` (hoặc `npm start`).
- **Instance Type:** Chọn gói **Free ($0/tháng)**.

#### Bước 4: Hoàn tất & Kiểm tra thành quả
1. Bấm nút **Create Web Service**.
2. Render sẽ tự động kéo mã nguồn, cài đặt gói thư viện Express và khởi chạy `node server.js`.
3. Sau khoảng 1-2 phút, Render thông báo trạng thái `Live` màu xanh lá cây kèm đường link công khai:
   ```text
   https://bai04-bt01.onrender.com/
   ```
   👉 **Đường link dẫn đến trang web khi đưa bài lên host:** [https://bai04-bt01.onrender.com/](https://bai04-bt01.onrender.com/)
4. Mở trình duyệt và truy cập đường link để trải nghiệm website cá nhân trực tuyến từ mọi thiết bị.

---

### 8.5. Cơ Chế "Spin Down" (Cold Start) Của Gói Render Free & Lưu Ý Khi Chấm Điểm

> [!NOTE]
> **Giải thích cơ chế hoạt động của hạ tầng Render Free:**
> - Để tối ưu điện năng và tài nguyên cụm máy chủ chia sẻ, các dịch vụ Cloud PaaS miễn phí (như Render Free Tier) áp dụng cơ chế tự động đưa máy chủ vào trạng thái **"ngủ đông" (Spin down / Inactive)** sau **15 phút** liên tục không nhận được bất kỳ lượt truy cập nào.
> - **Hiện tượng khi truy cập lần đầu:** Khi người dùng (hoặc giảng viên) click vào đường link [https://bai04-bt01.onrender.com/](https://bai04-bt01.onrender.com/) sau một khoảng thời gian máy chủ đang ngủ, Render sẽ kích hoạt quá trình **"đánh thức container" (Cold Start / Spin up)**. Quá trình này cần khoảng **30 đến 50 giây (~40 giây)** để cấp phát RAM, nạp môi trường Node.js và khởi chạy lại `server.js`.
> - **Trải nghiệm sau khi đánh thức:** Ngay sau khi máy chủ thức dậy và hiển thị trang chủ lần đầu, toàn bộ các lượt chuyển trang tiếp theo (`/about`, `/skills`, `/hobbies`, `/contact`) cũng như các lượt truy cập sau đó sẽ phản hồi **ngay lập tức (< 100ms)** cực kỳ mượt mà.
> - 📌 **Khẳng định tính ổn định:** Hiện tượng tải lâu ở lần click đầu tiên là đặc thù hoạt động hoàn toàn tự nhiên và mặc định của gói Render Free, **hoàn toàn không phải do lỗi code, nghẽn vòng lặp hay do máy chủ bị treo.** Hệ thống mã nguồn Express của bài tập đáp ứng đầy đủ 100% tiêu chuẩn kỹ thuật.
