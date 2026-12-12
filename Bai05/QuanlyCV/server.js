require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const loggerMiddleware = require('./middlewares/logger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware hệ thống
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);
app.use(express.static(path.join(__dirname, 'public')));

// Kiểm tra trạng thái hoạt động API & MongoDB
app.get('/api/health', (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 500).json({
    success: dbReady,
    service: 'QuanlyCV RESTful API',
    database: dbReady ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

// Định tuyến chính RESTful API quản lý công việc
app.use('/api/tasks', taskRoutes);

// Xử lý lỗi 404 và lỗi tập trung (400 / 404 / 500)
app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log('╔══════════════════════════════════════════════════════════════════════╗');
      console.log('║    BÀI 05: RESTFUL API LỊCH TẬP LUYỆN & SỨC KHỎE CÁ NHÂN (MONGO)     ║');
      console.log('║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║');
      console.log('╚══════════════════════════════════════════════════════════════════════╝');
      console.log('');
      console.log(`▶ Truy cập Trang chủ: http://localhost:${PORT}/`);
    });
  } catch (error) {
    console.error('Không thể khởi động máy chủ do lỗi kết nối MongoDB. Hãy kiểm tra MongoDB hoặc biến MONGODB_URI.');
    process.exit(1);
  }
}

startServer();
