import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app/app.module';
import { env } from 'process';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ 
    whitelist: true, // удаляет поля, которых нет в DTO
    transform: true  // автоматически преобразует типы данных
  }));
  await app.listen(3000);
}
bootstrap();