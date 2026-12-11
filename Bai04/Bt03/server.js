const express = require('express');
const path = require('path');
const requestCounterMiddleware = require('./middlewares/counter');
const loggerMiddleware = require('./middlewares/logger');
const { authAdminMiddleware, ADMIN_ACCESS_KEY } = require('./middlewares/authAdmin');
const {
  monitorStore,
  formatVietnamTime,
  getUptimeText
} = require('./utils/monitorStore');
const {
  renderHomePage,
  renderNewsPage,
  renderStatsPage,
  renderAdminPage,
  renderNotFoundPage
} = require('./views/templates');

const app = express();
const PORT = process.env.PORT || 3000;

const newsArticles = [
  {
    tag: 'Express.js',
    date: '07/12/2026',
    title: 'Tìm hiểu kiến trúc chuỗi Middleware trong Express Framework',
    summary: 'Middleware đóng vai trò trung gian xử lý luồng Request - Response, giúp tách biệt các tác vụ như ghi log, xác thực, kiểm tra dữ liệu và xử lý lỗi.'
  },
  {
    tag: 'Bảo mật',
    date: '05/12/2026',
    title: 'Phân biệt mã trạng thái HTTP 401 Unauthorized và 403 Forbidden',
    summary: 'Sử dụng đúng mã trạng thái HTTP giúp hệ thống giám sát dễ dàng phát hiện các yêu cầu trái phép và hỗ trợ chuẩn hóa phản hồi phía máy chủ.'
  },
  {
    tag: 'Cloud & Logs',
    date: '03/12/2026',
    title: 'Cách quan sát Server Logs trực tiếp trên nền tảng Render.com',
    summary: 'Mọi lệnh console.log() trong Node.js đều được đồng bộ tức thời vào mục Logs trên bảng điều khiển Render giúp lập trình viên theo dõi lưu lượng thực tế.'
  },
  {
    tag: 'Hiệu năng',
    date: '01/12/2026',
    title: 'Đo thời gian phản hồi (Response Time) cho từng tuyến đường API',
    summary: 'Bằng cách lắng nghe sự kiện res.on("finish"), máy chủ có thể ghi chính xác tổng thời gian xử lý tính bằng mili-giây cho mỗi lượt truy cập.'
  }
];

// Phục vụ tệp tĩnh (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// 1. Middleware đếm số lượng yêu cầu gửi đến máy chủ
app.use(requestCounterMiddleware);

// 2. Middleware ghi nhật ký truy cập (thời gian, phương thức HTTP, đường dẫn, status)
app.use(loggerMiddleware);

// Route Trang chủ (HTTP 200)
app.get('/', (req, res) => {
  res.status(200).send(
    renderHomePage({
      store: monitorStore,
      uptime: getUptimeText(),
      adminKey: ADMIN_ACCESS_KEY
    })
  );
});

// Route Tin tức (HTTP 200)
app.get('/news', (req, res) => {
  res.status(200).send(renderNewsPage(newsArticles));
});

// Route Thống kê truy cập (HTTP 200)
app.get('/stats', (req, res) => {
  res.status(200).send(
    renderStatsPage({
      store: monitorStore,
      uptime: getUptimeText(),
      startedAtText: formatVietnamTime(monitorStore.startedAt)
    })
  );
});

// Route Quản trị hệ thống - có Middleware kiểm soát mã truy cập (HTTP 200 hoặc 403)
app.get('/admin', authAdminMiddleware, (req, res) => {
  const memMb = (process.memoryUsage().rss / (1024 * 1024)).toFixed(1);
  res.status(200).send(
    renderAdminPage({
      store: monitorStore,
      uptime: getUptimeText(),
      memMb,
      nodeVersion: process.version
    })
  );
});

// Middleware xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).send(renderNotFoundPage(req.originalUrl));
});

app.listen(PORT, () => {
  console.log('╔══════════════════════════════════════════════════════════════════════╗');
  console.log('║        BÀI TẬP 03: HỆ THỐNG GIÁM SÁT TRUY CẬP (MIDDLEWARE)           ║');
  console.log('║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║');
  console.log('╚══════════════════════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`▶ Truy cập Trang chủ: http://localhost:${PORT}/`);
});
