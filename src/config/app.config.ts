import { registerAs } from '@nestjs/config';

/**
 * registerAs giúp đóng gói các giá trị liên quan vào một "namespace" (ở đây là 'app').
 * Điều này ngăn chặn việc xung đột tên biến và giúp cấu trúc code rõ ràng hơn.
 * Ví dụ: Truy cập qua configService.get('app.port')
 */
export default registerAs('app', () => ({
  // parseInt chuyển đổi chuỗi từ .env sang số. Nếu không có thì mặc định là 3000.
  port: parseInt(process.env.APP_PORT || '3000', 10),
  // Lấy môi trường hiện tại (local/production), mặc định là 'local'.
  environment: process.env.APP_ENV || 'local',
}));
