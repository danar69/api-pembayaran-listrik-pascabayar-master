// src/tagihan/dto/query-tagihan.dto.ts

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

export class QueryTagihanDto {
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
    description: 'Cari berdasarkan ID pelanggan atau bulan tagihan',
    example: '551234567890',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filter berdasarkan ID pelanggan',
  })
  @IsOptional()
  @IsString()
  pelangganId?: string;

  @ApiPropertyOptional({
    description: 'Filter berdasarkan bulan tagihan (format: YYYY-MM)',
    example: '2025-01',
  })
  @IsOptional()
  @IsString()
  bulanTagihan?: string;

  @ApiPropertyOptional({
    description: 'Filter berdasarkan status pembayaran',
    example: 'belum_bayar',
    enum: ['belum_bayar', 'lunas'],
  })
  @IsOptional()
  @IsEnum(['belum_bayar', 'lunas'])
  statusPembayaran?: 'belum_bayar' | 'lunas';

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
    example: 'createdAt',
    default: 'createdAt',
    enum: ['createdAt', 'bulanTagihan', 'totalTagihan', 'jatuhTempo'],
  })
  @IsOptional()
  @IsEnum(['createdAt', 'bulanTagihan', 'totalTagihan', 'jatuhTempo'])
  orderBy?: string = 'createdAt';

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
