require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const { Task } = require('../models/Task');

const sampleTasks = [
  {
    title: 'Chạy bộ 5km buổi sáng tại công viên',
    description: 'Khởi động kỹ khớp cổ chân 10 phút, duy trì nhịp thở đều và giãn cơ sau khi chạy.',
    category: 'Thể lực',
    targetNote: '5 km · Pace 6:30',
    durationMinutes: 40,
    dueDate: new Date('2026-12-14'),
    priority: 'high',
    status: 'in_progress'
  },
  {
    title: 'Khám sức khỏe tổng quát & kiểm tra nha khoa',
    description: 'Đặt lịch khám định kỳ cuối năm, xét nghiệm máu cơ bản và lấy cao răng.',
    category: 'Khám sức khỏe',
    targetNote: 'Nhịn ăn trước 8 tiếng',
    durationMinutes: 90,
    dueDate: new Date('2026-12-10'),
    priority: 'high',
    status: 'pending'
  },
  {
    title: 'Tập Gym nhóm cơ thân trên & bụng',
    description: 'Tập hít xà, đẩy ngực với tạ đơn, plank 3 phút và kiểm soát kỹ thuật đúng tư thế.',
    category: 'Thể lực',
    targetNote: '4 hiệp × 12 lần',
    durationMinutes: 60,
    dueDate: new Date('2026-12-16'),
    priority: 'high',
    status: 'pending'
  },
  {
    title: 'Chuẩn bị thực đơn Eat Clean cho cả tuần',
    description: 'Lên danh sách đi chợ gồm ức gà, trứng, yến mạch, bông cải xanh và trái cây ít đường.',
    category: 'Dinh dưỡng',
    targetNote: 'Đủ đạm & rau xanh',
    durationMinutes: 45,
    dueDate: new Date('2026-12-09'),
    priority: 'medium',
    status: 'completed'
  },
  {
    title: 'Duy trì uống đủ 2.5 lít nước mỗi ngày',
    description: 'Chia đều các khung giờ uống nước khi ngồi học lập trình để giữ tập trung và giảm mệt mỏi.',
    category: 'Dinh dưỡng',
    targetNote: '2.5 lít / ngày',
    durationMinutes: 15,
    dueDate: new Date('2026-12-13'),
    priority: 'high',
    status: 'completed'
  },
  {
    title: 'Tập giãn cơ & Yoga cổ vai gáy sau giờ học',
    description: 'Thực hiện chuỗi bài giãn cơ lưng, vai và mắt sau thời gian dài ngồi làm việc với máy tính.',
    category: 'Thư giãn',
    targetNote: 'Giảm đau mỏi vai gáy',
    durationMinutes: 25,
    dueDate: new Date('2026-12-17'),
    priority: 'medium',
    status: 'in_progress'
  },
  {
    title: 'Thiết lập thói quen ngủ sớm trước 23:00',
    description: 'Tắt màn hình điện thoại trước giờ ngủ 30 phút và đọc sách giấy để ngủ sâu hơn.',
    category: 'Giấc ngủ',
    targetNote: 'Ngủ đủ 7.5 tiếng',
    durationMinutes: 30,
    dueDate: new Date('2026-12-18'),
    priority: 'high',
    status: 'pending'
  },
  {
    title: 'Đạp xe cuối tuần rèn sức bền tim mạch',
    description: 'Đạp xe ngoài trời sáng Chủ nhật với nhịp độ vừa phải giúp tăng cường thể lực.',
    category: 'Thể lực',
    targetNote: '15 km ngoài trời',
    durationMinutes: 50,
    dueDate: new Date('2026-12-08'),
    priority: 'low',
    status: 'completed'
  }
];

async function seedDatabase() {
  try {
    await connectDB();
    await Task.deleteMany({});
    const inserted = await Task.insertMany(sampleTasks);
    console.log(`✔ Đã khởi tạo thành công ${inserted.length} kế hoạch tập luyện & sức khỏe mẫu trong MongoDB.`);
  } catch (error) {
    console.error('✖ Lỗi khi tạo dữ liệu mẫu:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
