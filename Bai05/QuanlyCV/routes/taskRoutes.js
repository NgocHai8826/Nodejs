const express = require('express');
const taskController = require('../controllers/taskController');

const router = express.Router();

// Thống kê tổng hợp (đặt trước /:id)
router.get('/stats', taskController.getTaskStats);

// Các tuyến đường CRUD & Lọc chuẩn RESTful
router.get('/', taskController.getAllTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);
router.patch('/:id/status', taskController.patchTaskStatus);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
