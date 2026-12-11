function createErrorHandler(getHistory) {
  return function errorHandler(err, req, res, next) {
    const status = err.status || 500;
    console.error(`[ERROR ${status}] ${req.method} ${req.originalUrl} -> ${err.message}`);

    if (err.isValidationError) {
      return res.status(400).render('index', {
        title: 'Lỗi nhập liệu - Tính Điểm Học Tập',
        activeNav: 'home',
        errors: err.errors || [err.message],
        formData: err.formData || {},
        history: getHistory()
      });
    }

    res.status(status).render('error', {
      title: `Lỗi ${status}`,
      activeNav: '',
      statusCode: status,
      errorHeading:
        status === 404
          ? 'Không tìm thấy trang yêu cầu'
          : 'Đã xảy ra lỗi trong quá trình xử lý máy chủ',
      errorMessage: err.message || 'Lỗi không xác định từ máy chủ.'
    });
  };
}

module.exports = createErrorHandler;
