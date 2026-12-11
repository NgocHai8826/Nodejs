function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPrice(price) {
  return Number(price).toLocaleString('vi-VN') + ' ₫';
}

function renderLayout({ title, activeNav = 'products', content }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} - Tra Cứu Sản Phẩm</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <header class="navbar">
    <div class="nav-container">
      <a href="/products" class="nav-brand">
        🛍️ TechStore Express
        <span class="badge">CDCNTT18B10</span>
      </a>
      <ul class="nav-menu">
        <li><a href="/products" class="nav-link ${activeNav === 'products' ? 'active' : ''}">Danh sách sản phẩm</a></li>
        <li><a href="/search?name=Laptop" class="nav-link ${activeNav === 'search' ? 'active' : ''}">Tìm kiếm mẫu</a></li>
        <li><a href="/filter?maxPrice=10000000" class="nav-link ${activeNav === 'filter' ? 'active' : ''}">Lọc dưới 10 triệu</a></li>
      </ul>
    </div>
  </header>

  <main class="main-wrapper">
    ${content}
  </main>

  <footer class="footer">
    <p><strong>Hồ Sỹ Ngọc Hải</strong> · MSSV: <strong>CDCNTT18B10</strong> · Lớp: <strong>CĐ-CNTT18B</strong></p>
    <p>Bài 4 - Bài tập 02: Xây dựng website tra cứu sản phẩm với Express Framework</p>
  </footer>
</body>
</html>`;
}

function renderProductCard(product) {
  return `
    <article class="product-card">
      <div>
        <div class="card-top">
          <span class="product-id">${escapeHtml(product.id)}</span>
          <span class="category-tag">${escapeHtml(product.category)}</span>
        </div>
        <a href="/products/${encodeURIComponent(product.id)}" class="product-thumb">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
        </a>
        <h3 class="product-name">${escapeHtml(product.name)}</h3>
        <p class="product-brand">Thương hiệu: <strong>${escapeHtml(product.brand)}</strong></p>
        <div class="product-price">${formatPrice(product.price)}</div>
      </div>
      <div class="card-footer">
        <span class="stock-badge">Còn ${product.stock} sp</span>
        <a href="/products/${encodeURIComponent(product.id)}" class="btn btn-primary">Chi tiết →</a>
      </div>
    </article>
  `;
}

function renderCatalogPage({
  products,
  totalCount,
  searchQuery = '',
  maxPrice = '',
  statusMessage = '',
  errorMessage = '',
  activeNav = 'products'
}) {
  const quickPrices = [
    { label: 'Dưới 3 triệu', value: 3000000 },
    { label: 'Dưới 10 triệu', value: 10000000 },
    { label: 'Dưới 20 triệu', value: 20000000 },
    { label: 'Dưới 30 triệu', value: 30000000 }
  ];

  const pillsHtml = quickPrices
    .map(
      (item) =>
        `<a href="/filter?maxPrice=${item.value}" class="pill ${
          String(maxPrice) === String(item.value) ? 'active' : ''
        }">${item.label}</a>`
    )
    .join('');

  const bodyHtml =
    products.length > 0
      ? `<section class="product-grid">${products.map(renderProductCard).join('')}</section>`
      : `
      <section class="empty-state">
        <div class="empty-icon">🔍</div>
        <h2>Không tìm thấy sản phẩm phù hợp</h2>
        <p>${
          errorMessage
            ? escapeHtml(errorMessage)
            : 'Không có sản phẩm nào khớp với tiêu chí tra cứu của bạn. Hãy thử từ khóa khác hoặc điều chỉnh mức giá tối đa.'
        }</p>
        <a href="/products" class="btn btn-primary">Xem toàn bộ ${totalCount} sản phẩm</a>
      </section>
    `;

  const content = `
    <section class="hero">
      <h1>Hệ Thống Tra Cứu Sản Phẩm Công Nghệ</h1>
      <p>Khám phá danh mục ${totalCount} sản phẩm công nghệ chính hãng. Hỗ trợ xem chi tiết theo mã sản phẩm, tìm kiếm theo tên và lọc theo mức giá tối đa.</p>
    </section>

    <section class="toolbar-grid">
      <div class="panel">
        <div class="panel-title">🔎 Tìm kiếm theo tên (<code>/search?name=...</code>)</div>
        <form action="/search" method="GET" class="form-inline">
          <input
            type="text"
            name="name"
            class="input-control"
            placeholder="Nhập tên sản phẩm (VD: Laptop, iPhone, Sony)..."
            value="${escapeHtml(searchQuery)}"
          >
          <button type="submit" class="btn btn-primary">Tìm kiếm</button>
        </form>
      </div>

      <div class="panel">
        <div class="panel-title">💰 Lọc theo giá tối đa (<code>/filter?maxPrice=...</code>)</div>
        <form action="/filter" method="GET" class="form-inline">
          <input
            type="number"
            name="maxPrice"
            min="0"
            step="100000"
            class="input-control"
            placeholder="Nhập giá tối đa VNĐ (VD: 10000000)..."
            value="${escapeHtml(maxPrice)}"
          >
          <button type="submit" class="btn btn-primary">Lọc giá</button>
        </form>
        <div class="quick-filters">
          <span class="quick-label">Lọc nhanh:</span>
          ${pillsHtml}
        </div>
      </div>
    </section>

    <div class="status-bar ${errorMessage ? 'error-bar' : ''}">
      <div>
        ${
          errorMessage
            ? `<strong>⚠️ Lỗi tham số:</strong> ${escapeHtml(errorMessage)}`
            : statusMessage || `Đang hiển thị <strong>${products.length}</strong> / ${totalCount} sản phẩm.`
        }
      </div>
      ${
        searchQuery || maxPrice || errorMessage
          ? '<a href="/products" class="btn btn-outline">↺ Đặt lại bộ lọc</a>'
          : ''
      }
    </div>

    ${bodyHtml}
  `;

  return renderLayout({
    title: 'Danh sách sản phẩm',
    activeNav,
    content
  });
}

function renderProductDetailPage(product, relatedProducts = []) {
  const relatedHtml =
    relatedProducts.length > 0
      ? `
      <section>
        <h2 class="section-heading">Sản phẩm cùng danh mục (${escapeHtml(product.category)})</h2>
        <div class="product-grid">
          ${relatedProducts.map(renderProductCard).join('')}
        </div>
      </section>
    `
      : '';

  const content = `
    <nav class="breadcrumb">
      <a href="/products">← Danh sách sản phẩm</a> / <span>${escapeHtml(product.id)}</span>
    </nav>

    <section class="detail-card">
      <div class="detail-visual">
        <div class="detail-image-wrap">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="detail-image">
        </div>
        <div class="detail-badges">
          <span class="product-id">Mã SP: ${escapeHtml(product.id)}</span>
          <span class="category-tag">${escapeHtml(product.category)}</span>
        </div>
      </div>
      <div class="detail-info">
        <span class="stock-badge">Còn hàng (${product.stock} sản phẩm)</span>
        <h1>${escapeHtml(product.name)}</h1>
        <div class="detail-price">${formatPrice(product.price)}</div>

        <table class="meta-table">
          <tr>
            <td>Mã sản phẩm</td>
            <td><strong>${escapeHtml(product.id)}</strong></td>
          </tr>
          <tr>
            <td>Danh mục</td>
            <td>${escapeHtml(product.category)}</td>
          </tr>
          <tr>
            <td>Thương hiệu</td>
            <td>${escapeHtml(product.brand)}</td>
          </tr>
          <tr>
            <td>Giá niêm yết</td>
            <td><strong>${formatPrice(product.price)}</strong></td>
          </tr>
        </table>

        <div class="detail-desc">
          <strong>Mô tả sản phẩm:</strong>
          <p style="margin-top: 6px;">${escapeHtml(product.description)}</p>
        </div>

        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <a href="/products" class="btn btn-primary">← Quay lại danh sách</a>
          <a href="/filter?maxPrice=${product.price}" class="btn btn-outline">Xem sản phẩm giá ≤ ${formatPrice(product.price)}</a>
        </div>
      </div>
    </section>

    ${relatedHtml}
  `;

  return renderLayout({
    title: `${product.name} (${product.id})`,
    activeNav: 'products',
    content
  });
}

function renderNotFoundPage({ heading, message }) {
  const content = `
    <section class="empty-state">
      <div class="empty-icon">📦</div>
      <h2>404 - ${escapeHtml(heading)}</h2>
      <p>${escapeHtml(message)}</p>
      <a href="/products" class="btn btn-primary">← Quay lại danh sách sản phẩm</a>
    </section>
  `;

  return renderLayout({
    title: '404 - Không tìm thấy',
    activeNav: '',
    content
  });
}

module.exports = {
  renderCatalogPage,
  renderProductDetailPage,
  renderNotFoundPage,
  formatPrice
};
