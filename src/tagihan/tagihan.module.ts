// src/tagihan/tagihan.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tagihan } from '../entities/tagihan.entity';
import { Pelanggan } from '../entities/pelanggan.entity';
import { TagihanService } from './tagihan.service';
import { TagihanController } from './tagihan.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Tagihan, Pelanggan])],
  providers: [TagihanService],
  controllers: [TagihanController],
  exports: [TagihanService],
})
export class TagihanModule {}
