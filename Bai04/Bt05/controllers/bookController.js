const bookModel = require('../models/bookModel');

const FLASH_MESSAGES = {
  created: '✔ Đã thêm sách mới vào thư viện thành công!',
  updated: '✔ Đã cập nhật thông tin sách thành công!',
  deleted: '🗑️ Đã xóa sách khỏi thư viện thành công!'
};

function listBooks(req, res) {
  const q = (req.query.q || '').trim();
  const category = (req.query.category || '').trim();
  const statusKey = (req.query.msg || '').trim();

  const books = bookModel.getAllBooks({ q, category });
  const categories = bookModel.getCategories();
  const stats = bookModel.getStats();

  res.status(200).render('books/index', {
    title: 'Danh Sách Sách - Quản Lý Thư Viện',
    activeNav: 'list',
    books,
    categories,
    stats,
    q,
    category,
    hasFilter: Boolean(q || category),
    flashMessage: FLASH_MESSAGES[statusKey] || ''
  });
}

function showBookDetail(req, res, next) {
  const book = bookModel.getBookById(req.params.id);
  if (!book) {
    const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.id}" trong thư viện.`);
    err.status = 404;
    return next(err);
  }

  const relatedBooks = bookModel.getRelatedBooks(book);
  res.status(200).render('books/detail', {
    title: `${book.title} (${book.id})`,
    activeNav: 'list',
    book,
    relatedBooks
  });
}

function showCreateForm(req, res) {
  res.status(200).render('books/form', {
    title: 'Thêm Sách Mới - Quản Lý Thư Viện',
    activeNav: 'create',
    isEdit: false,
    formAction: '/books',
    categories: bookModel.getCategories(),
    book: {
      id: bookModel.generateNextId(),
      title: '',
      author: '',
      category: '',
      year: new Date().getFullYear(),
      quantity: 1,
      image: '',
      description: ''
    },
    errors: []
  });
}

function handleCreateBook(req, res) {
  const { errors, data } = bookModel.validateBookData(req.body, { isEdit: false });

  if (errors.length > 0) {
    return res.status(400).render('books/form', {
      title: 'Lỗi thêm sách mới',
      activeNav: 'create',
      isEdit: false,
      formAction: '/books',
      categories: bookModel.getCategories(),
      book: data,
      errors
    });
  }

  bookModel.createBook(data);
  res.redirect('/books?msg=created');
}

function showEditForm(req, res, next) {
  const book = bookModel.getBookById(req.params.id);
  if (!book) {
    const err = new Error(`Không tìm thấy sách mã "${req.params.id}" để chỉnh sửa.`);
    err.status = 404;
    return next(err);
  }

  res.status(200).render('books/form', {
    title: `Chỉnh Sửa Sách ${book.id}`,
    activeNav: 'list',
    isEdit: true,
    formAction: `/books/${encodeURIComponent(book.id)}/edit`,
    categories: bookModel.getCategories(),
    book,
    errors: []
  });
}

function handleUpdateBook(req, res, next) {
  const existing = bookModel.getBookById(req.params.id);
  if (!existing) {
    const err = new Error(`Không tìm thấy sách mã "${req.params.id}" để cập nhật.`);
    err.status = 404;
    return next(err);
  }

  const { errors, data } = bookModel.validateBookData(req.body, {
    isEdit: true,
    currentId: existing.id
  });

  if (errors.length > 0) {
    return res.status(400).render('books/form', {
      title: `Lỗi chỉnh sửa sách ${existing.id}`,
      activeNav: 'list',
      isEdit: true,
      formAction: `/books/${encodeURIComponent(existing.id)}/edit`,
      categories: bookModel.getCategories(),
      book: data,
      errors
    });
  }

  bookModel.updateBook(existing.id, data);
  res.redirect('/books?msg=updated');
}

function handleDeleteBook(req, res, next) {
  const removed = bookModel.deleteBook(req.params.id);
  if (!removed) {
    const err = new Error(`Không tìm thấy sách mã "${req.params.id}" để xóa.`);
    err.status = 404;
    return next(err);
  }

  res.redirect('/books?msg=deleted');
}

module.exports = {
  listBooks,
  showBookDetail,
  showCreateForm,
  handleCreateBook,
  showEditForm,
  handleUpdateBook,
  handleDeleteBook
};
