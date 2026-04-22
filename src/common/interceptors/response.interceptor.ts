import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * Interface cho cấu trúc response chuẩn mà chúng ta muốn mọi API đều tuân theo.
 */
export interface Response<T> {
  statusCode: number;
  message: string;
  data: T;
}

/**
 * ResponseInterceptor giúp "đánh chặn" dữ liệu trả về từ Controller và bọc nó vào một cấu trúc chuẩn.
 * Điều này giúp frontend luôn nhận được dữ liệu có cấu trúc đồng nhất.
 */
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    const response = context.switchToHttp().getResponse();
    
    /**
     * next.handle() gọi logic xử lý tiếp theo (thường là controller).
     * .pipe(map(...)) giúp chúng ta thay đổi dữ liệu (transform) trước khi gửi đi.
     */
    return next.handle().pipe(
      map((data) => ({
        statusCode: response.statusCode, // Lấy status code hiện tại (ví dụ: 200, 201)
        message: 'Success',              // Thông báo thành công mặc định
        data,                            // Dữ liệu thực tế từ controller
      })),
    );
  }
}
