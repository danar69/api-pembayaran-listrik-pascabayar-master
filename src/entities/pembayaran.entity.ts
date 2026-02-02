// src/entities/pembayaran.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from './user.entity';
import { Tagihan } from './tagihan.entity';

@Entity('pembayaran')
export class Pembayaran {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Pembayaran ID',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Tagihan, (tagihan) => tagihan.pembayaran)
  @JoinColumn({ name: 'tagihanId' })
  tagihan: Tagihan;

  @Column()
  tagihanId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @ApiProperty({
    example: 'TRX-20250128-001',
    description: 'Nomor transaksi unik',
  })
  @Column({ unique: true })
  nomorTransaksi: string;

  @ApiProperty({
    example: 212800,
    description: 'Total yang dibayar',
  })
  @Column('decimal', { precision: 15, scale: 2 })
  totalBayar: number;

  @ApiProperty({
    example: 'transfer_bank',
    description: 'Metode pembayaran',
    enum: ['tunai', 'transfer_bank', 'virtual_account', 'qris'],
  })
  @Column()
  metodePembayaran: 'tunai' | 'transfer_bank' | 'virtual_account' | 'qris';

  @ApiProperty({
    example: 'BCA',
    description: 'Nama bank (jika metode transfer_bank atau virtual_account)',
  })
  @Column({ nullable: true })
  namaBank: string;

  @ApiProperty({
    example: 'REF123456789',
    description: 'Nomor referensi pembayaran',
  })
  @Column({ nullable: true })
  nomorReferensi: string;

  @ApiProperty({
    example: '2025-01-28T10:30:00Z',
    description: 'Waktu pembayaran',
  })
  @CreateDateColumn()
  tanggalPembayaran: Date;

  @ApiProperty({
    example: 'success',
    description: 'Status transaksi',
    enum: ['pending', 'success', 'failed'],
  })
  @Column({ default: 'success' })
  statusTransaksi: 'pending' | 'success' | 'failed';
}
