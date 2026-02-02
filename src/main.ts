import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // ✅ Konfigurasi CORS - ALLOW ALL
  app.enableCors({
    origin: true, // ✅ Izinkan semua origin
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Accept',
      'X-Requested-With',
    ],
    exposedHeaders: ['Authorization'],
  });

  // ✅ Tambahkan validasi global agar DTO dijalankan
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ✅ Setup Swagger
  const config = new DocumentBuilder()
    .setTitle('Pembayaran Listrik Pascabayar API')
    .setDescription('API untuk sistem pembayaran listrik pascabayar PLN')
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('Authentication', 'Login & Register')
    .addTag('Users', 'User management')
    .addTag('Tarif', 'Manajemen tarif listrik')
    .addTag('Pelanggan', 'Manajemen data pelanggan PLN')
    .addTag('Tagihan', 'Manajemen tagihan listrik')
    .addTag('Pembayaran', 'Proses pembayaran tagihan')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(process.env.PORT ?? 8080);
  console.log(
    `Application is running on: http://localhost:${process.env.PORT ?? 8080}`,
  );
  console.log(
    `Swagger docs available at: http://localhost:${process.env.PORT ?? 8080}/api/docs`,
  );
  console.log(
    `Uploaded files available at: http://localhost:${process.env.PORT ?? 8080}/uploads/`,
  );
}
bootstrap();
