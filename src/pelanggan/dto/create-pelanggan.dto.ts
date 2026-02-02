// src/pelanggan/dto/create-pelanggan.dto.ts

import {
  IsNotEmpty,
  IsString,
  IsUUID,
  Length,
  IsPhoneNumber,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePelangganDto {
  @ApiProperty({
    example: '551234567890',
    description: 'Nomor ID Pelanggan PLN (12 digit)',
  })
  @IsNotEmpty({ message: 'ID Pelanggan wajib diisi' })
  @IsString()
  @Length(12, 12, { message: 'ID Pelanggan harus 12 digit' })
  idPelanggan: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Nama pelanggan',
  })
  @IsNotEmpty({ message: 'Nama pelanggan wajib diisi' })
  @IsString()
  namaPelanggan: string;

  @ApiProperty({
    example: 'Jl. Merdeka No. 123, Jakarta Selatan',
    description: 'Alamat pelanggan',
  })
  @IsNotEmpty({ message: 'Alamat wajib diisi' })
  @IsString()
  alamat: string;

  @ApiProperty({
    example: '+628123456789',
    description: 'Nomor telepon pelanggan',
  })
  @IsNotEmpty({ message: 'Nomor telepon wajib diisi' })
  @IsPhoneNumber('ID', { message: 'Format nomor telepon tidak valid' })
  nomorTelepon: string;

  @ApiProperty({
    example: '12345678',
    description: 'Nomor meter/kWh meter',
  })
  @IsNotEmpty({ message: 'Nomor meter wajib diisi' })
  @IsString()
  nomorMeter: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'ID Tarif',
  })
  @IsNotEmpty({ message: 'Tarif wajib dipilih' })
  @IsUUID('4', { message: 'Format ID Tarif tidak valid' })
  tarifId: string;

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
