import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

/**
 * Filter này dùng để bắt mọi loại ngoại lệ (error) xảy ra trong ứng dụng.
 * Nó giúp chúng ta ghi log lỗi một cách chuyên nghiệp và trả về response lỗi chuẩn cho client.
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(
    // Inject Winston Logger để ghi lại lỗi. 
    // Chúng ta dùng WINSTON_MODULE_PROVIDER để lấy instance của Winston đã cấu hình.
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Xác định HTTP status code: 
    // Nếu là HttpException (lỗi do dev ném ra) thì lấy status của nó.
    // Nếu là lỗi lạ (crash, bug...) thì mặc định là 500 (Internal Server Error).
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    // Lấy thông báo lỗi chi tiết.
    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    // Xây dựng response báo lỗi theo cấu trúc đồng nhất.
    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: typeof message === 'string' ? message : (message as any).message,
    };

    /**
     * Ghi log lỗi vào Console (hoặc File/Cloud).
     * Winston sẽ tự động chọn định dạng JSON (production) hoặc Text (local) 
     * dựa trên cấu hình trong winston.config.ts.
     */
    this.logger.error(
      `${request.method} ${request.url} - Status: ${status} - Error: ${JSON.stringify(errorResponse)}`,
      { stack: exception.stack }, // Lưu lại stack trace để dev dễ dàng tìm ra dòng code gây lỗi.
    );

    // Trả về response lỗi cho client một cách an toàn (không lộ stack trace ra ngoài).
    response.status(status).json(errorResponse);
  }
}
