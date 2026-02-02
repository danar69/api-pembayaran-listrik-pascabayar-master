// src/tagihan/dto/create-tagihan.dto.ts

import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsUUID,
  Matches,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTagihanDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'ID Pelanggan',
  })
  @IsNotEmpty({ message: 'ID Pelanggan wajib diisi' })
  @IsUUID('4', { message: 'Format ID Pelanggan tidak valid' })
  pelangganId: string;

  @ApiProperty({
    example: '2025-01',
    description: 'Bulan tagihan (format: YYYY-MM)',
  })
  @IsNotEmpty({ message: 'Bulan tagihan wajib diisi' })
  @IsString()
  @Matches(/^\d{4}-(0[1-9]|1[0-2])$/, {
    message: 'Format bulan tagihan harus YYYY-MM',
  })
  bulanTagihan: string;

  @ApiProperty({
    example: 1500,
    description: 'Meter awal bulan dalam kWh',
  })
  @IsNotEmpty({ message: 'Meter awal wajib diisi' })
  @IsNumber()
  @Min(0, { message: 'Meter awal tidak boleh negatif' })
  meterAwal: number;

  @ApiProperty({
    example: 1650,
    description: 'Meter akhir bulan dalam kWh',
  })
  @IsNotEmpty({ message: 'Meter akhir wajib diisi' })
  @IsNumber()
  @Min(0, { message: 'Meter akhir tidak boleh negatif' })
  meterAkhir: number;
}
