// src/tarif/dto/update-tarif.dto.ts

import { IsOptional, IsString, IsNumber, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateTarifDto {
  @ApiPropertyOptional({
    example: 'R1',
    description: 'Kode tarif',
  })
  @IsOptional()
  @IsString()
  kodeTarif?: string;

  @ApiPropertyOptional({
    example: 'Rumah Tangga Kecil',
    description: 'Deskripsi golongan tarif',
  })
  @IsOptional()
  @IsString()
  deskripsi?: string;

  @ApiPropertyOptional({
    example: 1352,
    description: 'Tarif per kWh dalam Rupiah',
  })
  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Tarif tidak boleh negatif' })
  tarifPerKwh?: number;

  @ApiPropertyOptional({
    example: 450,
    description: 'Daya listrik dalam VA',
  })
  @IsOptional()
  @IsNumber()
  daya?: number;
}
