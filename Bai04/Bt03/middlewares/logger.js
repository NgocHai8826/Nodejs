const {
  isStaticAsset,
  recordLogEntry,
  formatVietnamTime
} = require('../utils/monitorStore');

function loggerMiddleware(req, res, next) {
  if (isStaticAsset(req.path)) {
    return next();
  }

  const startTime = Date.now();
  const timestamp = formatVietnamTime(new Date());

  res.on('finish', () => {
    const durationMs = Date.now() - startTime;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'localhost';
    const requestNumber = req.requestNumber || 0;

    // Ẩn giá trị mã truy cập nhạy cảm trên log nếu cần hoặc giữ đường dẫn rõ ràng
    const safeUrl = req.originalUrl;

    console.log(
      `[${timestamp}] [REQ #${requestNumber}] ${req.method} ${safeUrl} -> HTTP ${res.statusCode} (${durationMs}ms)`
    );

    recordLogEntry({
      requestNumber,
      timestamp,
      method: req.method,
      url: safeUrl,
      statusCode: res.statusCode,
      durationMs,
      ip: String(ip).split(',')[0].trim()
    });
  });

  next();
}

module.exports = loggerMiddleware;
