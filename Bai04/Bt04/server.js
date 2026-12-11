const express = require('express');
const path = require('path');
const validateGradeMiddleware = require('./middlewares/validateGrade');
const createErrorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Template Engine Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu từ form POST và phục vụ tệp tĩnh
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Lưu lịch sử các lần tính điểm trong bộ nhớ phiên
const gradeHistory = [];

function classifyGrade(average) {
  if (average >= 9.0) {
    return {
      rankLabel: 'Xuất sắc',
      letter: 'A+',
      rankClass: 'rank-excellent',
      remark: 'Thành tích xuất sắc! Hãy tiếp tục duy trì phong độ học tập tuyệt vời này.'
    };
  }
  if (average >= 8.0) {
    return {
      rankLabel: 'Giỏi',
      letter: 'A',
      rankClass: 'rank-good',
      remark: 'Kết quả học tập rất tốt, nắm vững kiến thức trọng tâm của môn học.'
    };
  }
  if (average >= 7.0) {
    return {
      rankLabel: 'Khá',
      letter: 'B',
      rankClass: 'rank-fair',
      remark: 'Kết quả khá tốt! Cần củng cố thêm phần bài tập nâng cao để đạt loại Giỏi.'
    };
  }
  if (average >= 5.0) {
    return {
      rankLabel: 'Trung bình',
      letter: 'C',
      rankClass: 'rank-average',
      remark: 'Đạt yêu cầu môn học. Nên ôn tập kỹ hơn ở các kỳ thi tiếp theo.'
    };
  }
  if (average >= 4.0) {
    return {
      rankLabel: 'Yếu',
      letter: 'D',
      rankClass: 'rank-weak',
      remark: 'Điểm số còn thấp, cần xem lại kiến thức nền tảng và luyện tập thêm.'
    };
  }
  return {
    rankLabel: 'Kém',
    letter: 'F',
    rankClass: 'rank-poor',
    remark: 'Chưa đạt yêu cầu học phần. Cần lên kế hoạch ôn tập nghiêm túc và thi cải thiện.'
  };
}

// 1. Trang chủ hiển thị biểu mẫu nhập điểm
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Tính Điểm Học Tập - Express & Pug',
    activeNav: 'home',
    errors: [],
    formData: {},
    history: gradeHistory
  });
});

// 2. Tiếp nhận dữ liệu POST, kiểm tra hợp lệ và tính điểm theo trọng số 20% - 30% - 50%
app.post('/calculate', validateGradeMiddleware, (req, res) => {
  const { fullName, subject, regularScore, midtermScore, finalScore } = req.validatedGrade;

  const regularWeighted = +(regularScore * 0.2).toFixed(2);
  const midtermWeighted = +(midtermScore * 0.3).toFixed(2);
  const finalWeighted = +(finalScore * 0.5).toFixed(2);
  const average = +(regularScore * 0.2 + midtermScore * 0.3 + finalScore * 0.5).toFixed(2);

  const classification = classifyGrade(average);

  const result = {
    fullName,
    subject,
    regularScore,
    midtermScore,
    finalScore,
    regularWeighted,
    midtermWeighted,
    finalWeighted,
    average,
    ...classification
  };

  gradeHistory.unshift(result);
  if (gradeHistory.length > 20) {
    gradeHistory.pop();
  }

  res.status(200).render('result', {
    title: `Kết quả học tập - ${fullName}`,
    activeNav: 'home',
    result
  });
});

// Xóa lịch sử tính điểm trong phiên
app.post('/history/clear', (req, res) => {
  gradeHistory.length = 0;
  res.redirect('/');
});

// Route minh họa kích hoạt Middleware xử lý lỗi 500
app.get('/test-error', (req, res, next) => {
  const err = new Error('Lỗi giả lập từ tuyến đường /test-error để kiểm thử Error-Handling Middleware.');
  err.status = 500;
  next(err);
});

// Middleware bắt lỗi 404 chuyển sang Error-Handling Middleware
app.use((req, res, next) => {
  const err = new Error(`Đường dẫn "${req.originalUrl}" không tồn tại trên hệ thống.`);
  err.status = 404;
  next(err);
});

// Middleware xử lý lỗi tập trung (4 tham số: err, req, res, next)
app.use(createErrorHandler(() => gradeHistory));

app.listen(PORT, () => {
  console.log('╔══════════════════════════════════════════════════════════════════════╗');
  console.log('║        BÀI TẬP 04: ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP (EXPRESS + PUG)        ║');
  console.log('║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║');
  console.log('╚══════════════════════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`▶ Truy cập Trang chủ: http://localhost:${PORT}/`);
});
