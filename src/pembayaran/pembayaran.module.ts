// src/pembayaran/pembayaran.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pembayaran } from '../entities/pembayaran.entity';
import { Tagihan } from '../entities/tagihan.entity';
import { PembayaranService } from './pembayaran.service';
import { PembayaranController } from './pembayaran.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Pembayaran, Tagihan])],
  providers: [PembayaranService],
  controllers: [PembayaranController],
  exports: [PembayaranService],
})
export class PembayaranModule {}
