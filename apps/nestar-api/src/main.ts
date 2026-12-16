import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './libs/interceptor/Logging.interceptor';
import { graphqlUploadExpress } from 'graphql-upload';
import * as express from 'express';
async function bootstrap() {
  const app = await NestFactory.create(AppModule); // Argument sifatida pass qilyapmiz.
  app.useGlobalPipes(new ValidationPipe());        // Middleware: ValidationPipe larni shu yerda global qildik.
  app.useGlobalInterceptors(new LoggingInterceptor()); // Middleware: LoggingInterceptor larni shu yerda global qildik.
  app.enableCors({ origin: true, credentials: true });

  app.use(graphqlUploadExpress({ maxFileSize: 15000000, maxFiles: 10 }));
  app.use('/uploads', express.static('./uploads'));

  await app.listen(process.env.PORT_API ?? 3000); // .env dan tegishli portni izlaydi yoq bolsa 3000 ga uzatadi.
}
bootstrap();
