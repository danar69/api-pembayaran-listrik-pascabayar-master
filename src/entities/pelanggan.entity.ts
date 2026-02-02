// src/entities/pelanggan.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Tarif } from './tarif.entity';
import { Tagihan } from './tagihan.entity';

@Entity('pelanggan')
export class Pelanggan {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Pelanggan ID',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: '551234567890',
    description: 'Nomor ID Pelanggan PLN (12 digit)',
  })
  @Column({ unique: true, length: 12 })
  idPelanggan: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Nama pelanggan',
  })
  @Column()
  namaPelanggan: string;

  @ApiProperty({
    example: 'Jl. Merdeka No. 123, Jakarta Selatan',
    description: 'Alamat pelanggan',
  })
  @Column()
  alamat: string;

  @ApiProperty({
    example: '+628123456789',
    description: 'Nomor telepon pelanggan',
  })
  @Column()
  nomorTelepon: string;

  @ApiProperty({
    example: '12345678',
    description: 'Nomor meter/kWh meter',
  })
  @Column({ unique: true })
  nomorMeter: string;

  @ManyToOne(() => Tarif, (tarif) => tarif.pelanggan)
  @JoinColumn({ name: 'tarifId' })
  tarif: Tarif;

  @Column()
  tarifId: string;

  @OneToMany(() => Tagihan, (tagihan) => tagihan.pelanggan)
  tagihan: Tagihan[];

  @ApiProperty({
    example: 'aktif',
    description: 'Status pelanggan',
    enum: ['aktif', 'nonaktif'],
  })
  @Column({ default: 'aktif' })
  status: 'aktif' | 'nonaktif';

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
