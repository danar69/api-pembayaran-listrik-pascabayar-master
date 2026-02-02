// src/entities/tagihan.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Pelanggan } from './pelanggan.entity';
import { Pembayaran } from './pembayaran.entity';

@Entity('tagihan')
export class Tagihan {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Tagihan ID',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Pelanggan, (pelanggan) => pelanggan.tagihan)
  @JoinColumn({ name: 'pelangganId' })
  pelanggan: Pelanggan;

  @Column()
  pelangganId: string;

  @ApiProperty({
    example: '2025-01',
    description: 'Bulan tagihan (format: YYYY-MM)',
  })
  @Column()
  bulanTagihan: string;

  @ApiProperty({
    example: 1500,
    description: 'Meter awal bulan dalam kWh',
  })
  @Column('decimal', { precision: 10, scale: 2 })
  meterAwal: number;

  @ApiProperty({
    example: 1650,
    description: 'Meter akhir bulan dalam kWh',
  })
  @Column('decimal', { precision: 10, scale: 2 })
  meterAkhir: number;

  @ApiProperty({
    example: 150,
    description: 'Jumlah pemakaian kWh (meterAkhir - meterAwal)',
  })
  @Column('decimal', { precision: 10, scale: 2 })
  jumlahPemakaian: number;

  @ApiProperty({
    example: 1352,
    description: 'Tarif per kWh saat tagihan dibuat',
  })
  @Column('decimal', { precision: 10, scale: 2 })
  tarifPerKwh: number;

  @ApiProperty({
    example: 202800,
    description: 'Biaya pemakaian (jumlahPemakaian * tarifPerKwh)',
  })
  @Column('decimal', { precision: 15, scale: 2 })
  biayaPemakaian: number;

  @ApiProperty({
    example: 10000,
    description: 'Biaya admin',
  })
  @Column('decimal', { precision: 10, scale: 2, default: 2500 })
  biayaAdmin: number;

  @ApiProperty({
    example: 0,
    description: 'Denda keterlambatan',
  })
  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  denda: number;

  @ApiProperty({
    example: 212800,
    description: 'Total tagihan (biayaPemakaian + biayaAdmin + denda)',
  })
  @Column('decimal', { precision: 15, scale: 2 })
  totalTagihan: number;

  @ApiProperty({
    example: 'belum_bayar',
    description: 'Status pembayaran',
    enum: ['belum_bayar', 'lunas'],
  })
  @Column({ default: 'belum_bayar' })
  statusPembayaran: 'belum_bayar' | 'lunas';

  @ApiProperty({
    example: '2025-01-20',
    description: 'Tanggal jatuh tempo',
  })
  @Column({ type: 'date' })
  jatuhTempo: Date;

  @OneToOne(() => Pembayaran, (pembayaran) => pembayaran.tagihan)
  pembayaran: Pembayaran;

  @ApiProperty({
    example: '2025-01-15T10:30:00Z',
    description: 'Tanggal dibuat',
  })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({
    example: '2025-01-15T10:30:00Z',
    description: 'Tanggal terakhir diupdate',
  })
  @UpdateDateColumn()
  updatedAt: Date;
}
