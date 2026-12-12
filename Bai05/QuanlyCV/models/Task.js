const mongoose = require('mongoose');

const VALID_PRIORITIES = ['low', 'medium', 'high'];
const VALID_STATUSES = ['pending', 'in_progress', 'completed'];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tiêu đề kế hoạch tập luyện / sức khỏe không được để trống'],
      trim: true,
      minlength: [2, 'Tiêu đề phải có ít nhất 2 ký tự'],
      maxlength: [200, 'Tiêu đề không được vượt quá 200 ký tự']
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Mô tả chi tiết không được vượt quá 1000 ký tự']
    },
    category: {
      type: String,
      trim: true,
      default: '',
      maxlength: [80, 'Danh mục không được vượt quá 80 ký tự']
    },
    targetNote: {
      type: String,
      trim: true,
      default: '',
      maxlength: [120, 'Mục tiêu cụ thể không được vượt quá 120 ký tự']
    },
    durationMinutes: {
      type: Number,
      min: [0, 'Thời lượng phải lớn hơn hoặc bằng 0 phút'],
      max: [1440, 'Thời lượng không được vượt quá 1440 phút'],
      default: null
    },
    dueDate: {
      type: Date,
      required: [true, 'Thời hạn hoàn thành không được để trống']
    },
    priority: {
      type: String,
      enum: {
        values: VALID_PRIORITIES,
        message: 'Mức độ ưu tiên chỉ chấp nhận: low, medium hoặc high'
      },
      default: 'medium'
    },
    status: {
      type: String,
      enum: {
        values: VALID_STATUSES,
        message: 'Trạng thái chỉ chấp nhận: pending, in_progress hoặc completed'
      },
      default: 'pending'
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Task = mongoose.model('Task', taskSchema);

module.exports = {
  Task,
  VALID_PRIORITIES,
  VALID_STATUSES
};
