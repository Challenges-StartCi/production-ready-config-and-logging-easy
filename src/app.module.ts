import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { WinstonModule } from 'nest-winston';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import appConfig from './config/app.config';
import { winstonConfigFactory } from './config/winston.config';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { BooksModule } from './books/books.module';

@Module({
  imports: [
    /**
     * ConfigModule giúp quản lý biến môi trường.
     * forRoot() cấu hình cách module này hoạt động trên toàn ứng dụng.
     */
    ConfigModule.forRoot({
      isGlobal: true, // Cho phép các module khác sử dụng ConfigService mà không cần import lại.
      load: [appConfig], // Nạp cấu hình từ file app.config.ts.
      // Quyết định nạp file .env nào dựa vào biến NODE_ENV.
      envFilePath: `.env.${process.env.NODE_ENV || 'local'}`,
    }),
    /**
     * WinstonModule dùng để thay thế logger mặc định của NestJS bằng Winston.
     * forRootAsync() cho phép chúng ta cấu hình động bằng cách inject ConfigService.
     */
    WinstonModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        winstonConfigFactory(
          configService.get<string>('app.environment') || 'local',
        ),
    }),
    BooksModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    /**
     * Đăng ký Interceptor toàn cục để chuẩn hoá response trả về cho client.
     */
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    /**
     * Đăng ký Exception Filter toàn cục để xử lý mọi lỗi xảy ra.
     */
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {}
