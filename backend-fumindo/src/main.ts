import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Untuk mengintegrasikan NestJS dan VueJs
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
