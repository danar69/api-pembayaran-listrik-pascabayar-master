// src/tarif/tarif.service.ts

import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tarif } from '../entities/tarif.entity';
import { CreateTarifDto } from './dto/create-tarif.dto';
import { UpdateTarifDto } from './dto/update-tarif.dto';

@Injectable()
export class TarifService {
  constructor(
    @InjectRepository(Tarif)
    private tarifRepository: Repository<Tarif>,
  ) {}

  async create(createTarifDto: CreateTarifDto): Promise<Tarif> {
    const existing = await this.tarifRepository.findOne({
      where: { kodeTarif: createTarifDto.kodeTarif },
    });

    if (existing) {
      throw new ConflictException('Kode tarif sudah ada');
    }

    const tarif = this.tarifRepository.create(createTarifDto);
    return this.tarifRepository.save(tarif);
  }

  async findAll(): Promise<Tarif[]> {
    return this.tarifRepository.find({
      order: { kodeTarif: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Tarif> {
    const tarif = await this.tarifRepository.findOne({ where: { id } });
    if (!tarif) {
      throw new NotFoundException('Tarif tidak ditemukan');
    }
    return tarif;
  }

  async findByKode(kodeTarif: string): Promise<Tarif> {
    const tarif = await this.tarifRepository.findOne({ where: { kodeTarif } });
    if (!tarif) {
      throw new NotFoundException('Tarif tidak ditemukan');
    }
    return tarif;
  }

  async update(id: string, updateTarifDto: UpdateTarifDto): Promise<Tarif> {
    const tarif = await this.findOne(id);

    if (
      updateTarifDto.kodeTarif &&
      updateTarifDto.kodeTarif !== tarif.kodeTarif
    ) {
      const existing = await this.tarifRepository.findOne({
        where: { kodeTarif: updateTarifDto.kodeTarif },
      });
      if (existing) {
        throw new ConflictException('Kode tarif sudah ada');
      }
    }

    Object.assign(tarif, updateTarifDto);
    return this.tarifRepository.save(tarif);
  }

  async remove(id: string): Promise<{ message: string }> {
    const tarif = await this.findOne(id);
    await this.tarifRepository.delete(tarif.id);
    return { message: 'Tarif berhasil dihapus' };
  }
}
