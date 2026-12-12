const DEFAULT_BOOK_IMAGE = '/images/default-book.svg';

const books = [
  {
    id: 'BK001',
    title: 'Clean Code - Mã Nguồn Sạch',
    author: 'Robert C. Martin',
    category: 'Lập trình',
    year: 2021,
    quantity: 12,
    image: '/images/bk001.jpg',
    description: 'Cuốn sách kinh điển hướng dẫn các nguyên tắc viết mã nguồn dễ đọc, dễ bảo trì và chuẩn mực cho kỹ sư phần mềm.'
  },
  {
    id: 'BK002',
    title: 'Node.js Design Patterns',
    author: 'Mario Casciaro',
    category: 'Lập trình',
    year: 2022,
    quantity: 8,
    image: '/images/bk002.jpg',
    description: 'Khám phá kiến trúc bất đồng bộ, Event Loop, Streams và các mẫu thiết kế hiện đại trong hệ sinh thái Node.js.'
  },
  {
    id: 'BK003',
    title: 'You Don\'t Know JS Yet',
    author: 'Kyle Simpson',
    category: 'Lập trình',
    year: 2023,
    quantity: 15,
    image: '/images/bk003.jpg',
    description: 'Phân tích chuyên sâu cơ chế hoạt động bên trong của JavaScript: Scope, Closures, Prototypes và lập trình bất đồng bộ.'
  },
  {
    id: 'BK004',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Cơ sở dữ liệu',
    year: 2020,
    quantity: 6,
    image: '/images/bk004.jpg',
    description: 'Kiến thức nền tảng về hệ thống phân tán, lưu trữ dữ liệu SQL/NoSQL, sao chép dữ liệu và đảm bảo tính nhất quán.'
  },
  {
    id: 'BK005',
    title: 'MongoDB: The Definitive Guide',
    author: 'Shannon Bradshaw',
    category: 'Cơ sở dữ liệu',
    year: 2021,
    quantity: 9,
    image: '/images/bk005.jpg',
    description: 'Hướng dẫn toàn diện thiết kế lược đồ tài liệu, Aggregation Pipeline, đánh chỉ mục và tối ưu hiệu năng MongoDB.'
  },
  {
    id: 'BK006',
    title: 'Introduction to Algorithms (CLRS)',
    author: 'Thomas H. Cormen',
    category: 'Khoa học máy tính',
    year: 2022,
    quantity: 5,
    image: '/images/bk006.jpg',
    description: 'Giáo trình chuẩn mực toàn cầu về cấu trúc dữ liệu, độ phức tạp thuật toán, đồ thị và quy hoạch động.'
  },
  {
    id: 'BK007',
    title: 'Grokking Algorithms',
    author: 'Aditya Bhargava',
    category: 'Khoa học máy tính',
    year: 2021,
    quantity: 14,
    image: '/images/bk007.jpg',
    description: 'Minh họa trực quan, dễ hiểu các giải thuật phổ biến như tìm kiếm nhị phân, đệ quy, Dijkstra và bảng băm.'
  },
  {
    id: 'BK008',
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    category: 'Kỹ năng lập trình',
    year: 2020,
    quantity: 10,
    image: '/images/bk008.jpg',
    description: 'Tư duy thực dụng trong phát triển phần mềm chuyên nghiệp, tự động hóa kiểm thử và liên tục nâng cấp tay nghề.'
  },
  {
    id: 'BK009',
    title: 'Web Security for Developers',
    author: 'Malcolm McDonald',
    category: 'An toàn thông tin',
    year: 2021,
    quantity: 7,
    image: '/images/bk009.jpg',
    description: 'Phân tích các lỗ hổng web phổ biến như XSS, CSRF, SQL Injection và cách phòng chống an toàn cho ứng dụng Express.'
  },
  {
    id: 'BK010',
    title: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    category: 'Văn học',
    year: 2019,
    quantity: 20,
    image: '/images/bk010.jpg',
    description: 'Tác phẩm văn học truyền cảm hứng về hành trình theo đuổi ước mơ, lắng nghe trái tim và vượt qua thử thách.'
  },
  {
    id: 'BK011',
    title: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    category: 'Kỹ năng sống',
    year: 2020,
    quantity: 18,
    image: '/images/bk011.jpg',
    description: 'Nghệ thuật giao tiếp, thấu hiểu con người và xây dựng mối quan hệ bền vững trong học tập lẫn công việc.'
  },
  {
    id: 'BK012',
    title: 'Tuổi Trẻ Đáng Giá Bao Nhiêu',
    author: 'Rosie Nguyễn',
    category: 'Kỹ năng sống',
    year: 2022,
    quantity: 0,
    image: '/images/bk012.jpg',
    description: 'Cẩm nang định hướng tự học, đọc sách, trải nghiệm và phát triển bản thân dành cho sinh viên và người trẻ.'
  }
];

function normalizeText(text = '') {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

function getAllBooks({ q = '', category = '' } = {}) {
  const keyword = normalizeText(q);
  const selectedCategory = String(category).trim();

  return books.filter((book) => {
    const matchCategory = !selectedCategory || book.category === selectedCategory;
    if (!keyword) return matchCategory;

    const matchKeyword =
      normalizeText(book.id).includes(keyword) ||
      normalizeText(book.title).includes(keyword) ||
      normalizeText(book.author).includes(keyword) ||
      normalizeText(book.category).includes(keyword);

    return matchCategory && matchKeyword;
  });
}

function getBookById(id) {
  const cleanId = String(id || '').trim().toUpperCase();
  return books.find((book) => book.id.toUpperCase() === cleanId) || null;
}

function getCategories() {
  return [...new Set(books.map((book) => book.category))].sort((a, b) => a.localeCompare(b, 'vi'));
}

function getStats() {
  const totalTitles = books.length;
  const totalCopies = books.reduce((sum, item) => sum + item.quantity, 0);
  const outOfStock = books.filter((item) => item.quantity === 0).length;
  const totalCategories = getCategories().length;
  return { totalTitles, totalCopies, outOfStock, totalCategories };
}

function generateNextId() {
  const numbers = books
    .map((b) => {
      const m = b.id.match(/^BK(\d+)$/i);
      return m ? parseInt(m[1], 10) : 0;
    })
    .filter((n) => !Number.isNaN(n));
  const next = (numbers.length ? Math.max(...numbers) : 0) + 1;
  return 'BK' + String(next).padStart(3, '0');
}

function validateBookData(input, { isEdit = false, currentId = '' } = {}) {
  const errors = [];
  const currentYear = new Date().getFullYear();

  const id = String(isEdit ? currentId : input.id || '').trim().toUpperCase();
  const title = String(input.title || '').trim();
  const author = String(input.author || '').trim();
  const category = String(input.category || '').trim();
  const rawYear = String(input.year ?? '').trim();
  const rawQuantity = String(input.quantity ?? '').trim();
  const imageInput = String(input.image || '').trim();
  const description = String(input.description || '').trim();

  if (!isEdit) {
    if (!id) {
      errors.push('Mã sách không được để trống.');
    } else if (!/^[A-Z0-9_-]{2,15}$/.test(id)) {
      errors.push('Mã sách chỉ gồm chữ cái, số, dấu gạch ngang/gạch dưới (từ 2 đến 15 ký tự).');
    } else if (getBookById(id)) {
      errors.push(`Mã sách "${id}" đã tồn tại trong thư viện. Vui lòng chọn mã khác.`);
    }
  }

  if (!title || title.length < 2) {
    errors.push('Tên sách phải có ít nhất 2 ký tự.');
  }

  if (!author || author.length < 2) {
    errors.push('Tên tác giả phải có ít nhất 2 ký tự.');
  }

  if (!category) {
    errors.push('Thể loại sách không được để trống.');
  }

  const yearNum = Number(rawYear);
  if (!rawYear || !Number.isInteger(yearNum) || yearNum < 1900 || yearNum > currentYear) {
    errors.push(`Năm xuất bản phải là số nguyên từ 1900 đến ${currentYear}.`);
  }

  const qtyNum = Number(rawQuantity);
  if (rawQuantity === '' || !Number.isInteger(qtyNum) || qtyNum < 0 || qtyNum > 10000) {
    errors.push('Số lượng sách phải là số nguyên không âm (từ 0 đến 10000).');
  }

  let resolvedImage = DEFAULT_BOOK_IMAGE;
  if (imageInput) {
    const isValidImagePath =
      imageInput.startsWith('/images/') ||
      /^https?:\/\/.+/i.test(imageInput);
    if (!isValidImagePath) {
      errors.push('Đường dẫn ảnh bìa phải bắt đầu bằng /images/, http:// hoặc https:// (hoặc để trống).');
      resolvedImage = imageInput;
    } else {
      resolvedImage = imageInput;
    }
  }

  return {
    errors,
    data: {
      id,
      title,
      author,
      category,
      year: Number.isInteger(yearNum) ? yearNum : rawYear,
      quantity: Number.isInteger(qtyNum) ? qtyNum : rawQuantity,
      image: resolvedImage,
      description: description || 'Chưa có mô tả chi tiết cho quyển sách này.'
    }
  };
}

function createBook(bookData) {
  books.unshift(bookData);
  return bookData;
}

function updateBook(id, updatedFields) {
  const cleanId = String(id || '').trim().toUpperCase();
  const index = books.findIndex((book) => book.id.toUpperCase() === cleanId);
  if (index === -1) return null;

  books[index] = {
    ...books[index],
    title: updatedFields.title,
    author: updatedFields.author,
    category: updatedFields.category,
    year: updatedFields.year,
    quantity: updatedFields.quantity,
    image: updatedFields.image || books[index].image || DEFAULT_BOOK_IMAGE,
    description: updatedFields.description
  };
  return books[index];
}

function deleteBook(id) {
  const cleanId = String(id || '').trim().toUpperCase();
  const index = books.findIndex((book) => book.id.toUpperCase() === cleanId);
  if (index === -1) return null;
  const [removed] = books.splice(index, 1);
  return removed;
}

function getRelatedBooks(book) {
  return books.filter((item) => item.category === book.category && item.id !== book.id).slice(0, 3);
}

module.exports = {
  getAllBooks,
  getBookById,
  getCategories,
  getStats,
  generateNextId,
  validateBookData,
  createBook,
  updateBook,
  deleteBook,
  getRelatedBooks
};
