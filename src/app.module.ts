import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import dbConfig from './config/db.config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './user/user.module';
import { TarifModule } from './tarif/tarif.module';
import { PelangganModule } from './pelanggan/pelanggan.module';
import { TagihanModule } from './tagihan/tagihan.module';
import { PembayaranModule } from './pembayaran/pembayaran.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [dbConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
        const config = configService.get<TypeOrmModuleOptions>('database');
        if (!config) {
          throw new Error('Database configuration not found');
        }
        return config;
      },
    }),
    UsersModule,
    AuthModule,
    TarifModule,
    PelangganModule,
    TagihanModule,
    PembayaranModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
