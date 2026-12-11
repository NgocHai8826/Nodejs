function notFoundHandler(req, res, next) {
  const err = new Error(`Đường dẫn "${req.originalUrl}" không tồn tại trên hệ thống thư viện.`);
  err.status = 404;
  next(err);
}

function errorHandler(err, req, res, next) {
  const statusCode = err.status || 500;
  console.error(`[ERROR ${statusCode}] ${req.method} ${req.originalUrl} -> ${err.message}`);

  res.status(statusCode).render('errors/error', {
    title: `Lỗi ${statusCode} - Quản Lý Thư Viện`,
    activeNav: '',
    statusCode,
    heading: statusCode === 404 ? 'Không Tìm Thấy Dữ Liệu' : 'Lỗi Hệ Thống Máy Chủ',
    message: err.message || 'Đã xảy ra lỗi ngoài ý muốn.'
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
