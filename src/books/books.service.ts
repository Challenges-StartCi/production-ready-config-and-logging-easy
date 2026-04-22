import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

/**
 * Service quản lý logic nghiệp vụ liên quan đến sách.
 */
@Injectable()
export class BooksService {
  /**
   * Dữ liệu mẫu thay cho Database.
   */
  private readonly books = [
    { id: 1, title: 'NestJS for Beginners', author: 'Author A' },
    { id: 2, title: 'Advanced NestJS Patterns', author: 'Author B' },
    { id: 3, title: 'Winston Logger Guide', author: 'Author C' },
  ];

  constructor(
    /**
     * Inject Winston Logger để ghi lại hoạt động của service.
     * WINSTON_MODULE_PROVIDER là token được cung cấp bởi nest-winston.
     */
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  findAll() {
    this.logger.info('Fetching all books'); // Log mức INFO
    return this.books;
  }

  findById(id: number) {
    this.logger.info(`Fetching book with id: ${id}`);
    const book = this.books.find((b) => b.id === id);
    
    // Nếu không tìm thấy sách, ném ra lỗi NotFoundException (404).
    if (!book) {
      this.logger.warn(`Book with id ${id} not found`); // Log mức WARN
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    
    return book;
  }
}
