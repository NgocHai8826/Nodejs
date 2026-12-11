const express = require('express');
const path = require('path');
const products = require('./data/products');
const {
  renderCatalogPage,
  renderProductDetailPage,
  renderNotFoundPage,
  formatPrice
} = require('./views/templates');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

function normalizeText(text = '') {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

// Trang chủ chuyển hướng sang /products
app.get('/', (req, res) => {
  res.redirect('/products');
});

// 1. Hiển thị danh sách sản phẩm tại /products
app.get('/products', (req, res) => {
  const html = renderCatalogPage({
    products,
    totalCount: products.length,
    activeNav: 'products'
  });
  res.status(200).send(html);
});

// 2. Xem chi tiết sản phẩm tại /products/:id
app.get('/products/:id', (req, res) => {
  const requestedId = req.params.id.trim().toUpperCase();
  const product = products.find((item) => item.id.toUpperCase() === requestedId);

  if (!product) {
    const html = renderNotFoundPage({
      heading: 'Không tìm thấy sản phẩm',
      message: `Không tồn tại sản phẩm nào có mã "${req.params.id}" trong hệ thống. Vui lòng kiểm tra lại mã (VD: SP01 đến SP12).`
    });
    return res.status(404).send(html);
  }

  const relatedProducts = products.filter(
    (item) => item.category === product.category && item.id !== product.id
  );

  res.status(200).send(renderProductDetailPage(product, relatedProducts));
});

// 3. Tìm kiếm sản phẩm theo tên tại /search?name=...
app.get('/search', (req, res) => {
  const keyword = (req.query.name || '').trim();

  if (!keyword) {
    const html = renderCatalogPage({
      products: [],
      totalCount: products.length,
      searchQuery: '',
      errorMessage: 'Vui lòng nhập từ khóa tên sản phẩm cần tìm kiếm (VD: /search?name=Laptop).',
      activeNav: 'search'
    });
    return res.status(400).send(html);
  }

  const normalizedKeyword = normalizeText(keyword);
  const matched = products.filter((item) => {
    const inName = normalizeText(item.name).includes(normalizedKeyword);
    const inCategory = normalizeText(item.category).includes(normalizedKeyword);
    const inId = normalizeText(item.id).includes(normalizedKeyword);
    return inName || inCategory || inId;
  });

  const html = renderCatalogPage({
    products: matched,
    totalCount: products.length,
    searchQuery: keyword,
    statusMessage: `Kết quả tìm kiếm cho từ khóa "<strong>${keyword.replace(/</g, '&lt;')}</strong>": tìm thấy <strong>${matched.length}</strong> sản phẩm.`,
    activeNav: 'search'
  });

  res.status(matched.length > 0 ? 200 : 404).send(html);
});

// 4. Lọc sản phẩm theo giá tối đa tại /filter?maxPrice=...
app.get('/filter', (req, res) => {
  const rawMaxPrice = (req.query.maxPrice || '').trim();

  if (!rawMaxPrice) {
    const html = renderCatalogPage({
      products: [],
      totalCount: products.length,
      maxPrice: '',
      errorMessage: 'Vui lòng nhập mức giá tối đa để lọc sản phẩm (VD: /filter?maxPrice=10000000).',
      activeNav: 'filter'
    });
    return res.status(400).send(html);
  }

  const maxPrice = Number(rawMaxPrice);
  if (Number.isNaN(maxPrice) || maxPrice < 0) {
    const html = renderCatalogPage({
      products: [],
      totalCount: products.length,
      maxPrice: rawMaxPrice,
      errorMessage: `Giá trị maxPrice="${rawMaxPrice}" không hợp lệ. Vui lòng nhập một số nguyên không âm.`,
      activeNav: 'filter'
    });
    return res.status(400).send(html);
  }

  const filtered = products
    .filter((item) => item.price <= maxPrice)
    .sort((a, b) => a.price - b.price);

  const html = renderCatalogPage({
    products: filtered,
    totalCount: products.length,
    maxPrice: rawMaxPrice,
    statusMessage: `Lọc sản phẩm có giá ≤ <strong>${formatPrice(maxPrice)}</strong>: tìm thấy <strong>${filtered.length}</strong> sản phẩm.`,
    activeNav: 'filter'
  });

  res.status(filtered.length > 0 ? 200 : 404).send(html);
});

// 5. Middleware xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  const html = renderNotFoundPage({
    heading: 'Đường dẫn không tồn tại',
    message: `Trang "${req.originalUrl}" không tồn tại trên hệ thống. Hãy quay lại danh sách sản phẩm.`
  });
  res.status(404).send(html);
});

app.listen(PORT, () => {
  console.log('╔══════════════════════════════════════════════════════════════════════╗');
  console.log('║          BÀI TẬP 02: WEBSITE TRA CỨU SẢN PHẨM (EXPRESS)              ║');
  console.log('║  Sinh viên: Hồ Sỹ Ngọc Hải  │  MSSV: CDCNTT18B10  │  Lớp: CĐ-CNTT18B ║');
  console.log('╚══════════════════════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`▶ Truy cập Trang chủ: http://localhost:${PORT}/`);
});
