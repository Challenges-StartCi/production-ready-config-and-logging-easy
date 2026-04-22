import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  // Tạo instance của ứng dụng NestJS từ AppModule.
  const app = await NestFactory.create(AppModule);
  
  // Lấy ConfigService từ instance của ứng dụng để truy cập cấu hình.
  const configService = app.get(ConfigService);
  
  // Đọc giá trị App Port từ cấu hình.
  const port = configService.get<number>('app.port') || 3000;
  
  // Bắt đầu lắng nghe ứng dụng trên port đã cấu hình.
  await app.listen(port);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
