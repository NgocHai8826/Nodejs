const mongoose = require('mongoose');
const { Task, VALID_PRIORITIES, VALID_STATUSES } = require('../models/Task');

function isValidDateInput(value) {
  if (value === undefined || value === null || String(value).trim() === '') {
    return false;
  }
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime());
}

function parseDuration(value) {
  if (value === undefined || value === null || String(value).trim() === '') {
    return { value: null };
  }
  const num = Number(value);
  if (Number.isNaN(num) || !Number.isFinite(num) || num < 0 || num > 1440) {
    return { error: 'Thời lượng phải là số phút hợp lệ từ 0 đến 1440.' };
  }
  return { value: Math.round(num) };
}

// GET /api/tasks/stats — Thống kê tổng hợp bằng MongoDB Aggregation
async function getTaskStats(req, res, next) {
  try {
    const now = new Date();
    const [summary] = await Task.aggregate([
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                total: { $sum: 1 },
                totalMinutes: { $sum: { $ifNull: ['$durationMinutes', 0] } }
              }
            }
          ],
          byStatus: [{ $group: { _id: '$status', count: { $sum: 1 } } }],
          byPriority: [{ $group: { _id: '$priority', count: { $sum: 1 } } }],
          overdue: [
            { $match: { status: { $ne: 'completed' }, dueDate: { $lt: now } } },
            { $count: 'count' }
          ]
        }
      }
    ]);

    const total = summary.totals[0]?.total || 0;
    const totalMinutes = summary.totals[0]?.totalMinutes || 0;
    const statusMap = { pending: 0, in_progress: 0, completed: 0 };
    const priorityMap = { low: 0, medium: 0, high: 0 };

    for (const item of summary.byStatus) statusMap[item._id] = item.count;
    for (const item of summary.byPriority) priorityMap[item._id] = item.count;

    const overdue = summary.overdue[0]?.count || 0;
    const completionRate = total > 0 ? Math.round((statusMap.completed / total) * 100) : 0;

    res.status(200).json({
      success: true,
      data: {
        total,
        totalMinutes,
        byStatus: statusMap,
        byPriority: priorityMap,
        overdue,
        completionRate
      }
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/tasks (hỗ trợ lọc ?status=... & ?priority=... & ?overdue=true & ?category=... & ?search=...)
async function getAllTasks(req, res, next) {
  try {
    const { status, priority, overdue, category, search } = req.query;
    const filter = {};
    const appliedFilters = {};

    if (status !== undefined && String(status).trim() !== '') {
      const cleanStatus = String(status).trim().toLowerCase();
      if (!VALID_STATUSES.includes(cleanStatus)) {
        return res.status(400).json({
          success: false,
          message: `Tham số status="${status}" không hợp lệ. Giá trị hợp lệ: ${VALID_STATUSES.join(', ')}.`
        });
      }
      filter.status = cleanStatus;
      appliedFilters.status = cleanStatus;
    }

    if (priority !== undefined && String(priority).trim() !== '') {
      const cleanPriority = String(priority).trim().toLowerCase();
      if (!VALID_PRIORITIES.includes(cleanPriority)) {
        return res.status(400).json({
          success: false,
          message: `Tham số priority="${priority}" không hợp lệ. Giá trị hợp lệ: ${VALID_PRIORITIES.join(', ')}.`
        });
      }
      filter.priority = cleanPriority;
      appliedFilters.priority = cleanPriority;
    }

    if (category !== undefined && String(category).trim() !== '') {
      filter.category = String(category).trim();
      appliedFilters.category = filter.category;
    }

    if (String(overdue).toLowerCase() === 'true') {
      filter.status = { $ne: 'completed' };
      filter.dueDate = { $lt: new Date() };
      appliedFilters.overdue = true;
    }

    if (search !== undefined && String(search).trim() !== '') {
      const keyword = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { category: { $regex: keyword, $options: 'i' } },
        { targetNote: { $regex: keyword, $options: 'i' } }
      ];
      appliedFilters.search = String(search).trim();
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      filters: appliedFilters,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/tasks/:id
async function getTaskById(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Mã kế hoạch "${id}" không đúng định dạng ObjectId hợp lệ của MongoDB.`
      });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy kế hoạch với mã "${id}".`
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/tasks
async function createTask(req, res, next) {
  try {
    const { title, description, category, targetNote, durationMinutes, dueDate, priority, status } = req.body || {};

    if (dueDate !== undefined && !isValidDateInput(dueDate)) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu đầu vào không hợp lệ.',
        errors: ['Thời hạn hoàn thành không đúng định dạng ngày hợp lệ (VD: 2026-12-20).']
      });
    }

    const parsedDuration = parseDuration(durationMinutes);
    if (parsedDuration.error) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu đầu vào không hợp lệ.',
        errors: [parsedDuration.error]
      });
    }

    const newTask = await Task.create({
      title,
      description,
      category,
      targetNote,
      durationMinutes: parsedDuration.value,
      dueDate,
      priority: priority !== undefined ? String(priority).trim().toLowerCase() : undefined,
      status: status !== undefined ? String(status).trim().toLowerCase() : undefined
    });

    res.status(201).json({
      success: true,
      message: 'Thêm kế hoạch tập luyện / sức khỏe mới thành công.',
      data: newTask
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/tasks/:id
async function updateTask(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Mã kế hoạch "${id}" không đúng định dạng ObjectId hợp lệ của MongoDB.`
      });
    }

    const body = req.body || {};
    const allowedFields = [
      'title',
      'description',
      'category',
      'targetNote',
      'durationMinutes',
      'dueDate',
      'priority',
      'status'
    ];
    const updateData = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        if (field === 'dueDate' && !isValidDateInput(body.dueDate)) {
          return res.status(400).json({
            success: false,
            message: 'Dữ liệu cập nhật không hợp lệ.',
            errors: ['Thời hạn hoàn thành không đúng định dạng ngày hợp lệ (VD: 2026-12-20).']
          });
        }
        if (field === 'durationMinutes') {
          const parsed = parseDuration(body.durationMinutes);
          if (parsed.error) {
            return res.status(400).json({
              success: false,
              message: 'Dữ liệu cập nhật không hợp lệ.',
              errors: [parsed.error]
            });
          }
          updateData.durationMinutes = parsed.value;
          continue;
        }
        if ((field === 'priority' || field === 'status') && typeof body[field] === 'string') {
          updateData[field] = body[field].trim().toLowerCase();
        } else {
          updateData[field] = body[field];
        }
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp ít nhất một trường dữ liệu hợp lệ để cập nhật.'
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy kế hoạch với mã "${id}" để cập nhật.`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Cập nhật kế hoạch thành công.',
      data: updatedTask
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/tasks/:id/status
async function patchTaskStatus(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Mã kế hoạch "${id}" không đúng định dạng ObjectId hợp lệ của MongoDB.`
      });
    }

    const rawStatus = req.body && req.body.status;
    const cleanStatus = String(rawStatus || '').trim().toLowerCase();
    if (!VALID_STATUSES.includes(cleanStatus)) {
      return res.status(400).json({
        success: false,
        message: `Trạng thái "${rawStatus || ''}" không hợp lệ. Chỉ chấp nhận: ${VALID_STATUSES.join(', ')}.`
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { status: cleanStatus },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy kế hoạch với mã "${id}".`
      });
    }

    res.status(200).json({
      success: true,
      message: `Đã cập nhật trạng thái sang "${cleanStatus}".`,
      data: updatedTask
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/tasks/:id
async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `Mã kế hoạch "${id}" không đúng định dạng ObjectId hợp lệ của MongoDB.`
      });
    }

    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy kế hoạch với mã "${id}" để xóa.`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Xóa kế hoạch thành công.',
      data: deletedTask
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTaskStats,
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  patchTaskStatus,
  deleteTask
};
