function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Endpoint "${req.method} ${req.originalUrl}" không tồn tại trên hệ thống.`
  });
}

function errorHandler(err, req, res, next) {
  // Lỗi cú pháp JSON trong request body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu JSON gửi lên không đúng cú pháp.',
      errors: [err.message]
    });
  }

  // Lỗi kiểm tra hợp lệ dữ liệu từ Mongoose Schema
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu đầu vào không hợp lệ.',
      errors
    });
  }

  // Lỗi ép kiểu dữ liệu từ Mongoose (VD: sai kiểu Date hoặc ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Giá trị trường "${err.path}" không hợp lệ: "${err.value}".`
    });
  }

  console.error(`[ERROR 500] ${req.method} ${req.originalUrl} ->`, err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.status ? err.message : 'Lỗi hệ thống nội bộ (Internal Server Error).'
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
