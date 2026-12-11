function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderStatusBadge(code) {
  if (code === 200) return '<span class="status-pill status-200">200 OK</span>';
  if (code === 403) return '<span class="status-pill status-403">403 Forbidden</span>';
  if (code === 404) return '<span class="status-pill status-404">404 Not Found</span>';
  return `<span class="status-pill status-other">${escapeHtml(code)}</span>`;
}

function renderLayout({ title, activeNav = '', content }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} - Giám Sát Truy Cập</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <header class="navbar">
    <div class="nav-container">
      <a href="/" class="nav-brand">
        🛡️ AccessMonitor
        <span class="badge">CDCNTT18B10</span>
      </a>
      <ul class="nav-menu">
        <li><a href="/" class="nav-link ${activeNav === 'home' ? 'active' : ''}">Trang chủ</a></li>
        <li><a href="/news" class="nav-link ${activeNav === 'news' ? 'active' : ''}">Tin tức (/news)</a></li>
        <li><a href="/stats" class="nav-link ${activeNav === 'stats' ? 'active' : ''}">Thống kê (/stats)</a></li>
        <li><a href="/admin" class="nav-link ${activeNav === 'admin' ? 'active' : ''}">Quản trị (/admin)</a></li>
      </ul>
    </div>
  </header>

  <main class="main-wrapper">
    ${content}
  </main>

  <footer class="footer">
    <p><strong>Hồ Sỹ Ngọc Hải</strong> · MSSV: <strong>CDCNTT18B10</strong> · Lớp: <strong>CĐ-CNTT18B</strong></p>
    <p>Bài 4 - Bài tập 03: Xây dựng hệ thống giám sát truy cập với Express Middleware</p>
  </footer>
</body>
</html>`;
}

function renderLogTable(logs = []) {
  if (!logs.length) {
    return '<p style="color: var(--text-muted);">Chưa có nhật ký truy cập nào được ghi nhận.</p>';
  }

  const rows = logs
    .map(
      (entry) => `
      <tr>
        <td class="mono">#${entry.requestNumber}</td>
        <td class="mono">${escapeHtml(entry.timestamp)}</td>
        <td><span class="method-pill mono">${escapeHtml(entry.method)}</span></td>
        <td class="mono">${escapeHtml(entry.url)}</td>
        <td>${renderStatusBadge(entry.statusCode)}</td>
        <td class="mono">${entry.durationMs} ms</td>
      </tr>
    `
    )
    .join('');

  return `
    <div class="table-wrap">
      <table class="log-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Thời gian</th>
            <th>Phương thức</th>
            <th>Đường dẫn truy cập</th>
            <th>Trạng thái HTTP</th>
            <th>Xử lý</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderHomePage({ store, uptime, adminKey }) {
  const content = `
    <section class="hero">
      <h1>Hệ Thống Giám Sát Truy Cập Máy Chủ Express</h1>
      <p>Ứng dụng minh họa cơ chế Express Middleware: tự động ghi nhật ký truy cập (thời gian, phương thức HTTP, đường dẫn), đếm tổng lượng yêu cầu, kiểm soát bảo mật trang quản trị bằng mã truy cập và xử lý chuẩn các trạng thái HTTP 200, 403, 404.</p>
      <div class="hero-actions">
        <a href="/news" class="btn btn-primary">📰 Đọc tin tức (200)</a>
        <a href="/stats" class="btn btn-light">📊 Xem thống kê (200)</a>
        <a href="/admin" class="btn btn-light">🔒 Thử /admin không mã (403)</a>
        <a href="/admin?key=${encodeURIComponent(adminKey)}" class="btn btn-light">🔑 Vào /admin có mã (200)</a>
        <a href="/duong-dan-sai" class="btn btn-light">⚠️ Thử trang không tồn tại (404)</a>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card total">
        <div class="stat-label">Tổng số yêu cầu đã nhận</div>
        <div class="stat-value">${store.totalRequests}</div>
      </div>
      <div class="stat-card ok">
        <div class="stat-label">Phản hồi thành công (200)</div>
        <div class="stat-value">${store.statusCounts[200]}</div>
      </div>
      <div class="stat-card forbidden">
        <div class="stat-label">Bị chặn truy cập (403)</div>
        <div class="stat-value">${store.statusCounts[403]}</div>
      </div>
      <div class="stat-card notfound">
        <div class="stat-label">Không tìm thấy (404)</div>
        <div class="stat-value">${store.statusCounts[404]}</div>
      </div>
    </section>

    <section class="grid-2">
      <div class="card">
        <h2 class="card-title">⚙️ Chuỗi Middleware Đang Hoạt Động</h2>
        <ul style="padding-left: 20px; display: flex; flex-direction: column; gap: 10px;">
          <li><strong>1. Request Counter Middleware:</strong> Đếm toàn bộ yêu cầu gửi tới máy chủ theo từng route (<code>/</code>, <code>/news</code>, <code>/admin</code>, <code>/stats</code>).</li>
          <li><strong>2. Access Logger Middleware:</strong> Ghi nhận thời gian thực, phương thức HTTP, URL, mã trạng thái và xuất trực tiếp ra Server Console Logs.</li>
          <li><strong>3. Admin Auth Middleware:</strong> Bảo vệ tuyến đường <code>/admin</code> bằng mã truy cập giả lập (<code>?key=...</code> hoặc header <code>x-access-key</code>).</li>
          <li><strong>4. Not Found Handler:</strong> Bắt mọi đường dẫn không tồn tại và trả về trạng thái <code>404 Not Found</code>.</li>
        </ul>
      </div>

      <div class="card">
        <h2 class="card-title">🔐 Hướng Dẫn Kiểm Thử Trạng Thái HTTP</h2>
        <ul style="padding-left: 20px; display: flex; flex-direction: column; gap: 10px;">
          <li><strong>HTTP 200 OK:</strong> Truy cập <a href="/news">/news</a>, <a href="/stats">/stats</a> hoặc <a href="/admin?key=${encodeURIComponent(adminKey)}">/admin?key=${escapeHtml(adminKey)}</a>.</li>
          <li><strong>HTTP 403 Forbidden:</strong> Truy cập <a href="/admin">/admin</a> (thiếu mã) hoặc <a href="/admin?key=sai123">/admin?key=sai123</a> (sai mã).</li>
          <li><strong>HTTP 404 Not Found:</strong> Truy cập bất kỳ URL sai nào, ví dụ <a href="/not-exist-page">/not-exist-page</a>.</li>
          <li><strong>Thời gian hoạt động (Uptime):</strong> <span class="mono">${escapeHtml(uptime)}</span></li>
        </ul>
      </div>
    </section>
  `;

  return renderLayout({ title: 'Trang chủ', activeNav: 'home', content });
}

function renderNewsPage(articles) {
  const cards = articles
    .map(
      (item) => `
      <article class="news-card">
        <div class="news-meta">
          <span class="news-tag">${escapeHtml(item.tag)}</span>
          <span>${escapeHtml(item.date)}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p style="color: var(--text-muted); font-size: 0.94rem;">${escapeHtml(item.summary)}</p>
      </article>
    `
    )
    .join('');

  const content = `
    <div class="card">
      <div class="card-title">
        <span>📰 Tin Tức Công Nghệ & Hệ Thống (<code>/news</code>)</span>
        <span class="status-pill status-200">HTTP 200 OK</span>
      </div>
      <p style="color: var(--text-muted);">Mỗi lượt tải trang tin tức sẽ được Middleware đếm lượt truy cập và ghi nhật ký trực tiếp vào Server Logs.</p>
    </div>

    <section class="news-grid">${cards}</section>
  `;

  return renderLayout({ title: 'Tin tức', activeNav: 'news', content });
}

function renderStatsPage({ store, uptime, startedAtText }) {
  const content = `
    <div class="card">
      <div class="card-title">
        <span>📊 Thống Kê Truy Cập Thời Gian Thực (<code>/stats</code>)</span>
        <a href="/stats" class="btn btn-outline">↻ Làm mới số liệu</a>
      </div>
      <p style="color: var(--text-muted);">Khởi động máy chủ lúc: <strong class="mono">${escapeHtml(startedAtText)}</strong> · Thời gian hoạt động: <strong class="mono">${escapeHtml(uptime)}</strong></p>
    </div>

    <section class="stats-grid">
      <div class="stat-card total">
        <div class="stat-label">Tổng số yêu cầu</div>
        <div class="stat-value">${store.totalRequests}</div>
      </div>
      <div class="stat-card ok">
        <div class="stat-label">HTTP 200 OK</div>
        <div class="stat-value">${store.statusCounts[200]}</div>
      </div>
      <div class="stat-card forbidden">
        <div class="stat-label">HTTP 403 Forbidden</div>
        <div class="stat-value">${store.statusCounts[403]}</div>
      </div>
      <div class="stat-card notfound">
        <div class="stat-label">HTTP 404 Not Found</div>
        <div class="stat-value">${store.statusCounts[404]}</div>
      </div>
    </section>

    <section class="card">
      <h2 class="card-title">🗺️ Phân Bố Lượt Truy Cập Theo Route</h2>
      <div class="table-wrap">
        <table class="log-table">
          <thead>
            <tr>
              <th>Tuyến đường (Route)</th>
              <th>Số lượt truy cập</th>
              <th>Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            <tr><td class="mono">/</td><td><strong>${store.routeCounts['/']}</strong></td><td>Trang chủ tổng quan</td></tr>
            <tr><td class="mono">/news</td><td><strong>${store.routeCounts['/news']}</strong></td><td>Trang tin tức hệ thống</td></tr>
            <tr><td class="mono">/stats</td><td><strong>${store.routeCounts['/stats']}</strong></td><td>Trang thống kê lưu lượng</td></tr>
            <tr><td class="mono">/admin</td><td><strong>${store.routeCounts['/admin']}</strong></td><td>Khu vực quản trị (bao gồm cả 200 & 403)</td></tr>
            <tr><td class="mono">Khác (404)</td><td><strong>${store.routeCounts.other}</strong></td><td>Các đường dẫn không hợp lệ</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="card">
      <h2 class="card-title">📝 Nhật Ký Truy Cập Gần Nhất (Server Access Logs)</h2>
      ${renderLogTable(store.logs.slice(0, 25))}
    </section>
  `;

  return renderLayout({ title: 'Thống kê truy cập', activeNav: 'stats', content });
}

function renderAdminPage({ store, uptime, memMb, nodeVersion }) {
  const content = `
    <section class="hero" style="background: linear-gradient(135deg, #065f46 0%, #0ea5e9 100%);">
      <span class="status-pill status-200" style="margin-bottom: 10px;">✔ XÁC THỰC QUẢN TRỊ THÀNH CÔNG (HTTP 200)</span>
      <h1>Bảng Điều Khiển Quản Trị Hệ Thống (/admin)</h1>
      <p>Bạn đã vượt qua Middleware kiểm soát truy cập bằng mã xác thực hợp lệ. Dưới đây là thông số máy chủ và nhật ký giám sát chi tiết.</p>
    </section>

    <section class="stats-grid">
      <div class="stat-card total">
        <div class="stat-label">Tổng lượt yêu cầu</div>
        <div class="stat-value">${store.totalRequests}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Thời gian hoạt động</div>
        <div class="stat-value" style="font-size: 1.4rem;">${escapeHtml(uptime)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">RAM đang sử dụng</div>
        <div class="stat-value" style="font-size: 1.4rem;">${escapeHtml(memMb)} MB</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Phiên bản Node.js</div>
        <div class="stat-value" style="font-size: 1.4rem;">${escapeHtml(nodeVersion)}</div>
      </div>
    </section>

    <section class="card">
      <div class="card-title">
        <span>🛡️ Nhật Ký Bảo Mật & Lưu Lượng Toàn Hệ Thống</span>
        <a href="/admin" class="btn btn-outline">🔒 Thoát chế độ quản trị (Thử 403)</a>
      </div>
      ${renderLogTable(store.logs)}
    </section>
  `;

  return renderLayout({ title: 'Quản trị hệ thống', activeNav: 'admin', content });
}

function renderForbiddenPage({ reason, attemptedKey }) {
  const content = `
    <section class="error-box">
      <div class="error-code code-403">403</div>
      <h2>Truy Cập Bị Từ Chối (Forbidden)</h2>
      <p style="color: var(--text-muted); margin-top: 8px;">${escapeHtml(reason)}</p>

      <form action="/admin" method="GET" class="form-inline">
        <input
          type="password"
          name="key"
          class="input-control"
          placeholder="Nhập mã truy cập quản trị..."
          value="${escapeHtml(attemptedKey)}"
          required
        >
        <button type="submit" class="btn btn-primary">🔑 Xác thực truy cập</button>
      </form>

      <div class="hint-box">
        <strong>💡 Ghi chú kiểm thử (Mã truy cập giả lập):</strong><br>
        • Nhập mã <code>admin123</code> vào ô trên (hoặc truy cập <a href="/admin?key=admin123"><code>/admin?key=admin123</code></a>) để vào trang quản trị (<strong>HTTP 200</strong>).<br>
        • Mọi lần truy cập không hợp lệ đều được ghi lại trong Server Logs với trạng thái <strong>HTTP 403</strong>.
      </div>

      <div style="margin-top: 20px;">
        <a href="/" class="btn btn-outline">← Quay về Trang chủ</a>
      </div>
    </section>
  `;

  return renderLayout({ title: '403 - Truy cập bị từ chối', activeNav: 'admin', content });
}

function renderNotFoundPage(requestedUrl) {
  const content = `
    <section class="error-box">
      <div class="error-code code-404">404</div>
      <h2>Không Tìm Thấy Trang (Not Found)</h2>
      <p style="color: var(--text-muted); margin-top: 8px;">
        Đường dẫn <code class="mono">${escapeHtml(requestedUrl)}</code> không tồn tại trên hệ thống giám sát. Sự kiện này đã được ghi nhận vào Nhật ký truy cập với trạng thái <strong>HTTP 404</strong>.
      </p>
      <div style="margin-top: 22px; display: flex; justify-content: center; gap: 10px; flex-wrap: wrap;">
        <a href="/" class="btn btn-primary">← Về Trang chủ</a>
        <a href="/stats" class="btn btn-outline">📊 Xem Nhật ký & Thống kê</a>
      </div>
    </section>
  `;

  return renderLayout({ title: '404 - Không tìm thấy', activeNav: '', content });
}

module.exports = {
  renderHomePage,
  renderNewsPage,
  renderStatsPage,
  renderAdminPage,
  renderForbiddenPage,
  renderNotFoundPage
};
