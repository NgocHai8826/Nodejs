const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars');
const bookRoutes = require('./routes/bookRoutes');
const loggerMiddleware = require('./middlewares/logger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Template Engine Express-Handlebars
app.engine(
  'hbs',
  engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views', 'layouts'),
    helpers: {
      eq: (a, b) => String(a) === String(b),
      gt: (a, b) => Number(a) > Number(b)
    }
  })
);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware hệ thống
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(loggerMiddleware);

// Trang chủ chuyển hướng sang danh sách sách
app.get('/', (req, res) => {
  res.redirect('/books');
});

// Định tuyến quản lý sách theo mô hình MVC
app.use('/books', bookRoutes);

// Middleware xử lý 404 và xử lý lỗi tập trung
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log('╔══════════════════════════════════════════════════════════════════════╗');
  console.log('║       BÀI TẬP 05: WEBSITE QUẢN LÝ THƯ VIỆN (MVC + HANDLEBARS)        ║');
  console.log('║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║');
  console.log('╚══════════════════════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`▶ Truy cập Trang chủ: http://localhost:${PORT}/`);
});
