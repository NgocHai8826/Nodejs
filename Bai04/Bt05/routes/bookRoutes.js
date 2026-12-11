const express = require('express');
const bookController = require('../controllers/bookController');

const router = express.Router();

// Danh sách & Tìm kiếm sách
router.get('/', bookController.listBooks);
router.get('/search', bookController.listBooks);

// Thêm sách mới
router.get('/new', bookController.showCreateForm);
router.post('/', bookController.handleCreateBook);

// Xem chi tiết, Sửa và Xóa sách theo mã
router.get('/:id', bookController.showBookDetail);
router.get('/:id/edit', bookController.showEditForm);
router.post('/:id/edit', bookController.handleUpdateBook);
router.post('/:id/delete', bookController.handleDeleteBook);

module.exports = router;
