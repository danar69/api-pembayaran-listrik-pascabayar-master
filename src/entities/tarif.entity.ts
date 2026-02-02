// src/entities/tarif.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Pelanggan } from './pelanggan.entity';

@Entity('tarif')
export class Tarif {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Tarif ID',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'R1',
    description: 'Kode tarif (R1, R2, R3, B1, B2, B3, I1, I2, I3)',
  })
  @Column({ unique: true })
  kodeTarif: string;

  @ApiProperty({
    example: 'Rumah Tangga Kecil',
    description: 'Deskripsi golongan tarif',
  })
  @Column()
  deskripsi: string;

  @ApiProperty({
    example: 1352,
    description: 'Tarif per kWh dalam Rupiah',
  })
  @Column('decimal', { precision: 10, scale: 2 })
  tarifPerKwh: number;

  @ApiProperty({
    example: 450,
    description: 'Daya listrik dalam VA',
  })
  @Column()
  daya: number;

  @OneToMany(() => Pelanggan, (pelanggan) => pelanggan.tarif)
  pelanggan: Pelanggan[];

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
