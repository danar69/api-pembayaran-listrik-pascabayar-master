// src/pembayaran/dto/query-pembayaran.dto.ts

import {
  IsOptional,
  IsInt,
  Min,
  IsString,
  IsEnum,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QueryPembayaranDto {
  @ApiPropertyOptional({
    description: 'Halaman yang ingin ditampilkan',
    example: 1,
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Jumlah data per halaman',
    example: 10,
    default: 10,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  perPage?: number = 10;

  @ApiPropertyOptional({
    description: 'Cari berdasarkan nomor transaksi',
    example: 'TRX-20250128',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filter berdasarkan metode pembayaran',
    enum: ['tunai', 'transfer_bank', 'virtual_account', 'qris'],
  })
  @IsOptional()
  @IsEnum(['tunai', 'transfer_bank', 'virtual_account', 'qris'])
  metodePembayaran?: 'tunai' | 'transfer_bank' | 'virtual_account' | 'qris';

  @ApiPropertyOptional({
    description: 'Filter berdasarkan status transaksi',
    enum: ['pending', 'success', 'failed'],
  })
  @IsOptional()
  @IsEnum(['pending', 'success', 'failed'])
  statusTransaksi?: 'pending' | 'success' | 'failed';

  @ApiPropertyOptional({
    description: 'Tanggal mulai pencarian',
    example: '2025-01-01',
  })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({
    description: 'Tanggal akhir pencarian',
    example: '2025-12-31',
  })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({
    description: 'Urutkan berdasarkan field',
    example: 'tanggalPembayaran',
    default: 'tanggalPembayaran',
    enum: ['tanggalPembayaran', 'totalBayar', 'nomorTransaksi'],
  })
  @IsOptional()
  @IsEnum(['tanggalPembayaran', 'totalBayar', 'nomorTransaksi'])
  orderBy?: string = 'tanggalPembayaran';

  @ApiPropertyOptional({
    description: 'Arah pengurutan',
    example: 'DESC',
    default: 'DESC',
    enum: ['ASC', 'DESC'],
  })
  @IsOptional()
  @IsEnum(['ASC', 'DESC'])
  sortDirection?: 'ASC' | 'DESC' = 'DESC';
}
