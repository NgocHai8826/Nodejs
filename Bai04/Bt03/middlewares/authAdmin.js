const { renderForbiddenPage } = require('../views/templates');

const ADMIN_ACCESS_KEY = process.env.ADMIN_KEY || 'admin123';

function authAdminMiddleware(req, res, next) {
  const providedKey = (req.query.key || req.headers['x-access-key'] || '').trim();

  if (!providedKey) {
    return res.status(403).send(
      renderForbiddenPage({
        reason: 'Thiếu mã truy cập quản trị (Access Key). Vui lòng nhập mã truy cập hợp lệ để vào khu vực /admin.',
        attemptedKey: ''
      })
    );
  }

  if (providedKey !== ADMIN_ACCESS_KEY) {
    return res.status(403).send(
      renderForbiddenPage({
        reason: `Mã truy cập "${providedKey}" không chính xác. Truy cập bị từ chối (HTTP 403 Forbidden).`,
        attemptedKey: providedKey
      })
    );
  }

  req.adminKey = providedKey;
  next();
}

module.exports = {
  authAdminMiddleware,
  ADMIN_ACCESS_KEY
};
