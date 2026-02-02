// src/pelanggan/dto/query-pelanggan.dto.ts

import { IsOptional, IsInt, Min, IsString, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QueryPelangganDto {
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
    description: 'Cari berdasarkan nama, ID pelanggan, atau alamat',
    example: 'john',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filter berdasarkan status',
    example: 'aktif',
    enum: ['aktif', 'nonaktif'],
  })
  @IsOptional()
  @IsEnum(['aktif', 'nonaktif'])
  status?: 'aktif' | 'nonaktif';

  @ApiPropertyOptional({
    description: 'Filter berdasarkan ID tarif',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsOptional()
  @IsString()
  tarifId?: string;

  @ApiPropertyOptional({
    description: 'Urutkan berdasarkan field',
    example: 'createdAt',
    default: 'createdAt',
    enum: ['createdAt', 'namaPelanggan', 'idPelanggan'],
  })
  @IsOptional()
  @IsEnum(['createdAt', 'namaPelanggan', 'idPelanggan'])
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
