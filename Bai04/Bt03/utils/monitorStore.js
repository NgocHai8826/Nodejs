const MAX_LOGS = 100;

const monitorStore = {
  startedAt: new Date(),
  totalRequests: 0,
  routeCounts: {
    '/': 0,
    '/news': 0,
    '/admin': 0,
    '/stats': 0,
    other: 0
  },
  statusCounts: {
    200: 0,
    403: 0,
    404: 0,
    other: 0
  },
  logs: []
};

function isStaticAsset(urlPath = '') {
  return (
    urlPath.startsWith('/css/') ||
    urlPath.startsWith('/js/') ||
    urlPath.startsWith('/images/') ||
    urlPath === '/favicon.ico'
  );
}

function recordRequestCount(pathname) {
  monitorStore.totalRequests += 1;
  if (Object.prototype.hasOwnProperty.call(monitorStore.routeCounts, pathname)) {
    monitorStore.routeCounts[pathname] += 1;
  } else {
    monitorStore.routeCounts.other += 1;
  }
  return monitorStore.totalRequests;
}

function recordLogEntry({ requestNumber, timestamp, method, url, statusCode, durationMs, ip }) {
  if (statusCode === 200) {
    monitorStore.statusCounts[200] += 1;
  } else if (statusCode === 403) {
    monitorStore.statusCounts[403] += 1;
  } else if (statusCode === 404) {
    monitorStore.statusCounts[404] += 1;
  } else {
    monitorStore.statusCounts.other += 1;
  }

  monitorStore.logs.unshift({
    requestNumber,
    timestamp,
    method,
    url,
    statusCode,
    durationMs,
    ip
  });

  if (monitorStore.logs.length > MAX_LOGS) {
    monitorStore.logs.pop();
  }
}

function formatVietnamTime(date = new Date()) {
  return date.toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
}

function getUptimeText() {
  const seconds = Math.floor((Date.now() - monitorStore.startedAt.getTime()) / 1000);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}g ${m}p ${s}s`;
}

module.exports = {
  monitorStore,
  isStaticAsset,
  recordRequestCount,
  recordLogEntry,
  formatVietnamTime,
  getUptimeText
};
