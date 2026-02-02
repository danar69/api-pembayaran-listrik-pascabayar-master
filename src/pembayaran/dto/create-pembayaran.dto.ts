// src/pembayaran/dto/create-pembayaran.dto.ts

import {
  IsNotEmpty,
  IsUUID,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePembayaranDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'ID Tagihan yang akan dibayar',
  })
  @IsNotEmpty({ message: 'ID Tagihan wajib diisi' })
  @IsUUID('4', { message: 'Format ID Tagihan tidak valid' })
  tagihanId: string;

  @ApiProperty({
    example: 'transfer_bank',
    description: 'Metode pembayaran',
    enum: ['tunai', 'transfer_bank', 'virtual_account', 'qris'],
  })
  @IsNotEmpty({ message: 'Metode pembayaran wajib diisi' })
  @IsEnum(['tunai', 'transfer_bank', 'virtual_account', 'qris'], {
    message: 'Metode pembayaran tidak valid',
  })
  metodePembayaran: 'tunai' | 'transfer_bank' | 'virtual_account' | 'qris';

  @ApiPropertyOptional({
    example: 'BCA',
    description:
      'Nama bank (wajib jika metode transfer_bank atau virtual_account)',
  })
  @IsOptional()
  @IsString()
  namaBank?: string;

  @ApiPropertyOptional({
    example: 'REF123456789',
    description: 'Nomor referensi pembayaran',
  })
  @IsOptional()
  @IsString()
  nomorReferensi?: string;
}
