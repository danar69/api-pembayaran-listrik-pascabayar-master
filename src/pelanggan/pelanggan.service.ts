// src/pelanggan/pelanggan.service.ts

import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pelanggan } from '../entities/pelanggan.entity';
import { CreatePelangganDto } from './dto/create-pelanggan.dto';
import { UpdatePelangganDto } from './dto/update-pelanggan.dto';
import { QueryPelangganDto } from './dto/query-pelanggan.dto';

@Injectable()
export class PelangganService {
  constructor(
    @InjectRepository(Pelanggan)
    private pelangganRepository: Repository<Pelanggan>,
  ) {}

  async create(createPelangganDto: CreatePelangganDto): Promise<Pelanggan> {
    // Check duplicate ID Pelanggan
    const existingId = await this.pelangganRepository.findOne({
      where: { idPelanggan: createPelangganDto.idPelanggan },
    });
    if (existingId) {
      throw new ConflictException('ID Pelanggan sudah terdaftar');
    }

    // Check duplicate Nomor Meter
    const existingMeter = await this.pelangganRepository.findOne({
      where: { nomorMeter: createPelangganDto.nomorMeter },
    });
    if (existingMeter) {
      throw new ConflictException('Nomor meter sudah terdaftar');
    }

    const pelanggan = this.pelangganRepository.create(createPelangganDto);
    return this.pelangganRepository.save(pelanggan);
  }

  async findAll(queryDto: QueryPelangganDto) {
    const {
      page = 1,
      perPage = 10,
      search,
      status,
      tarifId,
      orderBy = 'createdAt',
      sortDirection = 'DESC',
    } = queryDto;

    const queryBuilder = this.pelangganRepository
      .createQueryBuilder('pelanggan')
      .leftJoinAndSelect('pelanggan.tarif', 'tarif');

    // Search
    if (search) {
      queryBuilder.andWhere(
        '(pelanggan.namaPelanggan LIKE :search OR pelanggan.idPelanggan LIKE :search OR pelanggan.alamat LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Filter by status
    if (status) {
      queryBuilder.andWhere('pelanggan.status = :status', { status });
    }

    // Filter by tarif
    if (tarifId) {
      queryBuilder.andWhere('pelanggan.tarifId = :tarifId', { tarifId });
    }

    // Sorting
    const validOrderFields = ['createdAt', 'namaPelanggan', 'idPelanggan'];
    const orderField = validOrderFields.includes(orderBy)
      ? orderBy
      : 'createdAt';
    queryBuilder.orderBy(`pelanggan.${orderField}`, sortDirection);

    // Pagination
    const skip = (page - 1) * perPage;
    queryBuilder.skip(skip).take(perPage);

    const [data, total] = await queryBuilder.getManyAndCount();

    return {
      data,
      total,
      page,
      perPage,
      lastPage: Math.ceil(total / perPage),
    };
  }

  async findOne(id: string): Promise<Pelanggan> {
    const pelanggan = await this.pelangganRepository.findOne({
      where: { id },
      relations: ['tarif'],
    });
    if (!pelanggan) {
      throw new NotFoundException('Pelanggan tidak ditemukan');
    }
    return pelanggan;
  }

  async findByIdPelanggan(idPelanggan: string): Promise<Pelanggan> {
    const pelanggan = await this.pelangganRepository.findOne({
      where: { idPelanggan },
      relations: ['tarif'],
    });
    if (!pelanggan) {
      throw new NotFoundException('Pelanggan tidak ditemukan');
    }
    return pelanggan;
  }

  async update(
    id: string,
    updatePelangganDto: UpdatePelangganDto,
  ): Promise<Pelanggan> {
    const pelanggan = await this.findOne(id);

    // Check duplicate ID Pelanggan
    if (
      updatePelangganDto.idPelanggan &&
      updatePelangganDto.idPelanggan !== pelanggan.idPelanggan
    ) {
      const existing = await this.pelangganRepository.findOne({
        where: { idPelanggan: updatePelangganDto.idPelanggan },
      });
      if (existing) {
        throw new ConflictException('ID Pelanggan sudah terdaftar');
      }
    }

    // Check duplicate Nomor Meter
    if (
      updatePelangganDto.nomorMeter &&
      updatePelangganDto.nomorMeter !== pelanggan.nomorMeter
    ) {
      const existing = await this.pelangganRepository.findOne({
        where: { nomorMeter: updatePelangganDto.nomorMeter },
      });
      if (existing) {
        throw new ConflictException('Nomor meter sudah terdaftar');
      }
    }

    Object.assign(pelanggan, updatePelangganDto);
    return this.pelangganRepository.save(pelanggan);
  }

  async remove(id: string): Promise<{ message: string }> {
    const pelanggan = await this.findOne(id);
    await this.pelangganRepository.delete(pelanggan.id);
    return { message: 'Pelanggan berhasil dihapus' };
  }
}
