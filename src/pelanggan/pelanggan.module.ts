// src/pelanggan/pelanggan.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pelanggan } from '../entities/pelanggan.entity';
import { PelangganService } from './pelanggan.service';
import { PelangganController } from './pelanggan.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Pelanggan])],
  providers: [PelangganService],
  controllers: [PelangganController],
  exports: [PelangganService],
})
export class PelangganModule {}
