const { isStaticAsset, recordRequestCount } = require('../utils/monitorStore');

function requestCounterMiddleware(req, res, next) {
  if (isStaticAsset(req.path)) {
    return next();
  }

  req.requestNumber = recordRequestCount(req.path);
  next();
}

module.exports = requestCounterMiddleware;
