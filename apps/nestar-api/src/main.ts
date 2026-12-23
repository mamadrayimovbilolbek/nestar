import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './libs/interceptor/Logging.interceptor';
import { graphqlUploadExpress } from 'graphql-upload';
import * as express from 'express';
async function bootstrap() {
  const app = await NestFactory.create(AppModule); // AppModule asosida NestJS application yaratamiz.
  app.useGlobalPipes(new ValidationPipe());        // ValidationPipe'ni global qilib, kiruvchi ma'lumotlarni tekshiramiz.
  app.useGlobalInterceptors(new LoggingInterceptor()); // LoggingInterceptor'ni global qilib, request va response'larni log qilamiz.
  app.enableCors({ origin: true, credentials: true }); // Boshqa originlardan credentials bilan request yuborishga ruxsat beramiz.
  // origin: true — kelayotgan originga CORS ruxsatini bersa, credentials: true — cookie kabi credentials bilan cross-origin request yuborishga ruxsat beradi.
  app.use(graphqlUploadExpress({ maxFileSize: 15000000, maxFiles: 10 })); // uploading file uchun limitation
  app.use('/uploads', express.static('./uploads'));   // // Upload qilingan fayllarni URL orqali olish imkonini beramiz.

  await app.listen(process.env.PORT_API ?? 3000); // .env dan tegishli portni izlaydi yoq bolsa 3000 portni ishga tushuradi.
}
bootstrap();
