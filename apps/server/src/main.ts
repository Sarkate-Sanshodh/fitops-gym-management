// apps/server/src/main.ts
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Enable CORS so the Next.js frontend can communicate with the API
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // Enable Global DTO Validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Automatically strips any extra data the user sends that isn't in the DTO
    forbidNonWhitelisted: true, // Throws an error if they try to send extra sneaky data
    transform: true, // Automatically transforms payloads to be objects typed according to their DTO classes
  }));

  await app.listen(process.env.PORT || 8000);
  console.log(
    `FitSync Server running on http://localhost:${process.env.PORT || 8000}`,
  );
}
bootstrap();
