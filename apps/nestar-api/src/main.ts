import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './libs/interceptor/Logging.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // Argument sifatida pass qilyapmiz.
  app.useGlobalPipes(new ValidationPipe());        // Middleware: ValidationPipe larni shu yerda global qildik.
  app.useGlobalInterceptors(new LoggingInterceptor()); // Middleware: LoggingInterceptor larni shu yerda global qildik.
  await app.listen(process.env.PORT_API ?? 3000); // .env dan tegishli portni izlaydi yoq bolsa 3000 ga uzatadi.
}
bootstrap();
