const products = [
  {
    id: 'SP01',
    name: 'Laptop MacBook Air M3 13 inch',
    price: 27990000,
    category: 'Laptop',
    stock: 15,
    brand: 'Apple',
    icon: '💻',
    image: '/images/sp01.jpg',
    description: 'Thiết kế siêu mỏng nhẹ với chip Apple M3 hiệu năng cao, RAM 16GB, SSD 256GB, màn hình Liquid Retina sắc nét và thời lượng pin lên đến 18 giờ.'
  },
  {
    id: 'SP02',
    name: 'Laptop Dell XPS 13 9340',
    price: 34500000,
    category: 'Laptop',
    stock: 8,
    brand: 'Dell',
    icon: '💻',
    image: '/images/sp02.jpg',
    description: 'Ultrabook cao cấp dành cho lập trình viên với vi xử lý Intel Core Ultra 7, vỏ nhôm nguyên khối cắt CNC tinh xảo, màn hình InfinityEdge 3K.'
  },
  {
    id: 'SP03',
    name: 'Laptop Lenovo ThinkPad X1 Carbon Gen 11',
    price: 38900000,
    category: 'Laptop',
    stock: 6,
    brand: 'Lenovo',
    icon: '💻',
    image: '/images/sp03.jpg',
    description: 'Bàn phím gõ êm hàng đầu thế giới, đạt chuẩn độ bền quân đội MIL-STD-810H, trọng lượng chỉ 1.12kg, tối ưu cho công việc lập trình và doanh nhân.'
  },
  {
    id: 'SP04',
    name: 'Điện thoại iPhone 16 Pro 256GB',
    price: 28990000,
    category: 'Điện thoại',
    stock: 22,
    brand: 'Apple',
    icon: '📱',
    image: '/images/sp04.jpg',
    description: 'Khung viền Titan siêu bền, chip A18 Pro mạnh mẽ, hệ thống camera 48MP hỗ trợ quay video 4K 120fps và nút Camera Control chuyên dụng.'
  },
  {
    id: 'SP05',
    name: 'Điện thoại Samsung Galaxy S24 Ultra',
    price: 26490000,
    category: 'Điện thoại',
    stock: 18,
    brand: 'Samsung',
    icon: '📱',
    image: '/images/sp05.jpg',
    description: 'Tích hợp bút S-Pen đa năng, bộ tính năng Galaxy AI thông minh, màn hình Dynamic AMOLED 2X chống chói và camera zoom quang học 5x.'
  },
  {
    id: 'SP06',
    name: 'Điện thoại Xiaomi 14 5G 256GB',
    price: 18990000,
    category: 'Điện thoại',
    stock: 25,
    brand: 'Xiaomi',
    icon: '📱',
    image: '/images/sp06.jpg',
    description: 'Hợp tác quang học cùng Leica, hiệu năng Snapdragon 8 Gen 3, sạc nhanh HyperCharge 90W và màn hình AMOLED 120Hz nhỏ gọn.'
  },
  {
    id: 'SP07',
    name: 'Tai nghe Sony WH-1000XM5',
    price: 7490000,
    category: 'Âm thanh',
    stock: 30,
    brand: 'Sony',
    icon: '🎧',
    image: '/images/sp07.jpg',
    description: 'Tai nghe chụp tai chống ồn chủ động hàng đầu phân khúc với 8 micro, âm thanh Hi-Res Audio và thời lượng pin 30 giờ liên tục.'
  },
  {
    id: 'SP08',
    name: 'Tai nghe Apple AirPods Pro 2 USB-C',
    price: 5790000,
    category: 'Âm thanh',
    stock: 40,
    brand: 'Apple',
    icon: '🎧',
    image: '/images/sp08.jpg',
    description: 'Chip H2 tối ưu khử ồn chủ động gấp đôi, chế độ Xuyên âm thích ứng, hỗ trợ âm thanh không gian Spatial Audio và hộp sạc USB-C.'
  },
  {
    id: 'SP09',
    name: 'Bàn phím cơ Keychron K2 Pro QMK/VIA',
    price: 2690000,
    category: 'Phụ kiện',
    stock: 35,
    brand: 'Keychron',
    icon: '⌨️',
    image: '/images/sp09.jpg',
    description: 'Bàn phím cơ layout 75% không dây Bluetooth/USB-C, hỗ trợ tùy chỉnh phím QMK/VIA, keycap PBT Double-shot và hot-swap switch tiện lợi.'
  },
  {
    id: 'SP10',
    name: 'Chuột không dây Logitech MX Master 3S',
    price: 2390000,
    category: 'Phụ kiện',
    stock: 42,
    brand: 'Logitech',
    icon: '🖱️',
    image: '/images/sp10.jpg',
    description: 'Cảm biến quang học 8000 DPI hoạt động trên mọi bề mặt kể cả kính, con lăn điện từ MagSpeed siêu êm và kết nối tối đa 3 thiết bị.'
  },
  {
    id: 'SP11',
    name: 'Màn hình LG UltraFine 27 inch 4K UHD',
    price: 9490000,
    category: 'Màn hình',
    stock: 14,
    brand: 'LG',
    icon: '🖥️',
    image: '/images/sp11.jpg',
    description: 'Tấm nền IPS độ phân giải 4K (3840x2160), chuẩn màu 95% DCI-P3, cổng USB-C sạc ngược 90W và chân đế công thái học nâng hạ linh hoạt.'
  },
  {
    id: 'SP12',
    name: 'Ổ cứng di động Samsung T7 Shield 1TB',
    price: 2890000,
    category: 'Phụ kiện',
    stock: 28,
    brand: 'Samsung',
    icon: '💾',
    image: '/images/sp12.jpg',
    description: 'Tốc độ đọc ghi lên tới 1050 MB/s qua chuẩn USB 3.2 Gen 2, vỏ bọc cao su đạt chuẩn kháng nước bụi IP65 và chống sốc khi rơi từ độ cao 3m.'
  }
];

module.exports = products;
