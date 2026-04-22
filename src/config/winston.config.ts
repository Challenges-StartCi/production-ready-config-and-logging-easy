import * as winston from 'winston';
import { utilities as nestWinstonModuleUtilities } from 'nest-winston';

/**
 * Factory function để tạo cấu hình Winston dựa trên môi trường hiện tại.
 * @param environment 'local' hoặc 'production'
 */
export const winstonConfigFactory = (environment: string) => {
  const isProduction = environment === 'production';

  return {
    transports: [
      new winston.transports.Console({
        // Nếu là production, dùng format JSON để máy móc dễ đọc và thu thập bởi các hệ thống log tập trung (ELK, Stackdriver...).
        // Nếu là local, dùng format giống NestJS mặc định nhưng có màu sắc rực rỡ và dễ đọc hơn cho con người.
        format: isProduction
          ? winston.format.json()
          : winston.format.combine(
              winston.format.timestamp(),
              winston.format.ms(),
              nestWinstonModuleUtilities.format.nestLike('MyApp', {
                colors: true,
                prettyPrint: true,
              }),
            ),
      }),
    ],
  };
};
