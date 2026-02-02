// src/tarif/dto/create-tarif.dto.ts

import { IsNotEmpty, IsString, IsNumber, Min, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTarifDto {
  @ApiProperty({
    example: 'R1',
    description: 'Kode tarif (R1, R2, R3, B1, B2, B3, I1, I2, I3)',
  })
  @IsNotEmpty({ message: 'Kode tarif wajib diisi' })
  @IsString()
  kodeTarif: string;

  @ApiProperty({
    example: 'Rumah Tangga Kecil',
    description: 'Deskripsi golongan tarif',
  })
  @IsNotEmpty({ message: 'Deskripsi wajib diisi' })
  @IsString()
  deskripsi: string;

  @ApiProperty({
    example: 1352,
    description: 'Tarif per kWh dalam Rupiah',
  })
  @IsNotEmpty({ message: 'Tarif per kWh wajib diisi' })
  @IsNumber()
  @Min(0, { message: 'Tarif tidak boleh negatif' })
  tarifPerKwh: number;

  @ApiProperty({
    example: 450,
    description: 'Daya listrik dalam VA',
    enum: [450, 900, 1300, 2200, 3500, 4400, 5500, 6600],
  })
  @IsNotEmpty({ message: 'Daya wajib diisi' })
  @IsNumber()
  daya: number;
}
