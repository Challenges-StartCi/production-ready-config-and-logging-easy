import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { BooksService } from './books.service';

/**
 * Controller xử lý các request HTTP liên quan đến sách.
 * @Controller('books') định nghĩa root path là /books
 */
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  /**
   * Lấy danh sách toàn bộ sách.
   * Format response sẽ được ResponseInterceptor xử lý tự động.
   */
  @Get()
  findAll() {
    return this.booksService.findAll();
  }

  /**
   * Lấy thông tin chi tiết một cuốn sách theo ID.
   * ParseIntPipe sẽ tự động chuyển param 'id' sang kiểu number.
   */
  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findById(id);
  }
}
