// src/pelanggan/dto/update-pelanggan.dto.ts

import {
  IsOptional,
  IsString,
  IsUUID,
  Length,
  IsPhoneNumber,
  IsEnum,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePelangganDto {
  @ApiPropertyOptional({
    example: '551234567890',
    description: 'Nomor ID Pelanggan PLN (12 digit)',
  })
  @IsOptional()
  @IsString()
  @Length(12, 12, { message: 'ID Pelanggan harus 12 digit' })
  idPelanggan?: string;

  @ApiPropertyOptional({
    example: 'John Doe',
    description: 'Nama pelanggan',
  })
  @IsOptional()
  @IsString()
  namaPelanggan?: string;

  @ApiPropertyOptional({
    example: 'Jl. Merdeka No. 123, Jakarta Selatan',
    description: 'Alamat pelanggan',
  })
  @IsOptional()
  @IsString()
  alamat?: string;

  @ApiPropertyOptional({
    example: '+628123456789',
    description: 'Nomor telepon pelanggan',
  })
  @IsOptional()
  @IsPhoneNumber('ID', { message: 'Format nomor telepon tidak valid' })
  nomorTelepon?: string;

  @ApiPropertyOptional({
    example: '12345678',
    description: 'Nomor meter/kWh meter',
  })
  @IsOptional()
  @IsString()
  nomorMeter?: string;

  @ApiPropertyOptional({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'ID Tarif',
  })
  @IsOptional()
  @IsUUID('4', { message: 'Format ID Tarif tidak valid' })
  tarifId?: string;

  @ApiPropertyOptional({
    example: 'aktif',
    description: 'Status pelanggan',
    enum: ['aktif', 'nonaktif'],
  })
  @IsOptional()
  @IsEnum(['aktif', 'nonaktif'], {
    message: 'Status harus aktif atau nonaktif',
  })
  status?: 'aktif' | 'nonaktif';
}
