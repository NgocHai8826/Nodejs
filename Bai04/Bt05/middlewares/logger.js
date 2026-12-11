function loggerMiddleware(req, res, next) {
  if (req.path.startsWith('/css/') || req.path === '/favicon.ico') {
    return next();
  }

  const start = Date.now();
  const timestamp = new Date().toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour12: false
  });

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl} -> HTTP ${res.statusCode} (${duration}ms)`);
  });

  next();
}

module.exports = loggerMiddleware;
