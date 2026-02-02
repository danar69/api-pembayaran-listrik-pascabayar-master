// src/tagihan/tagihan.service.ts

import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tagihan } from '../entities/tagihan.entity';
import { Pelanggan } from '../entities/pelanggan.entity';
import { CreateTagihanDto } from './dto/create-tagihan.dto';
import { QueryTagihanDto } from './dto/query-tagihan.dto';

@Injectable()
export class TagihanService {
  constructor(
    @InjectRepository(Tagihan)
    private tagihanRepository: Repository<Tagihan>,
    @InjectRepository(Pelanggan)
    private pelangganRepository: Repository<Pelanggan>,
  ) {}

  async create(createTagihanDto: CreateTagihanDto): Promise<Tagihan> {
    const { pelangganId, bulanTagihan, meterAwal, meterAkhir } =
      createTagihanDto;

    // Validate pelanggan
    const pelanggan = await this.pelangganRepository.findOne({
      where: { id: pelangganId },
      relations: ['tarif'],
    });

    if (!pelanggan) {
      throw new NotFoundException('Pelanggan tidak ditemukan');
    }

    if (pelanggan.status !== 'aktif') {
      throw new BadRequestException('Pelanggan tidak aktif');
    }

    // Check duplicate tagihan for same month
    const existingTagihan = await this.tagihanRepository.findOne({
      where: { pelangganId, bulanTagihan },
    });

    if (existingTagihan) {
      throw new ConflictException('Tagihan untuk bulan ini sudah ada');
    }

    // Validate meter
    if (meterAkhir < meterAwal) {
      throw new BadRequestException(
        'Meter akhir tidak boleh lebih kecil dari meter awal',
      );
    }

    // Calculate billing
    const jumlahPemakaian = meterAkhir - meterAwal;
    const tarifPerKwh = Number(pelanggan.tarif.tarifPerKwh);
    const biayaPemakaian = jumlahPemakaian * tarifPerKwh;
    const biayaAdmin = 2500;
    const denda = 0;
    const totalTagihan = biayaPemakaian + biayaAdmin + denda;

    // Calculate jatuh tempo (20th of next month)
    const [year, month] = bulanTagihan.split('-').map(Number);
    const jatuhTempo = new Date(year, month, 20); // Month is 0-indexed, so this gives us next month

    const tagihan = this.tagihanRepository.create({
      pelangganId,
      bulanTagihan,
      meterAwal,
      meterAkhir,
      jumlahPemakaian,
      tarifPerKwh,
      biayaPemakaian,
      biayaAdmin,
      denda,
      totalTagihan,
      jatuhTempo,
      statusPembayaran: 'belum_bayar',
    });

    return this.tagihanRepository.save(tagihan);
  }

  async findAll(queryDto: QueryTagihanDto) {
    const {
      page = 1,
      perPage = 10,
      search,
      pelangganId,
      bulanTagihan,
      statusPembayaran,
      startDate,
      endDate,
      orderBy = 'createdAt',
      sortDirection = 'DESC',
    } = queryDto;

    const queryBuilder = this.tagihanRepository
      .createQueryBuilder('tagihan')
      .leftJoinAndSelect('tagihan.pelanggan', 'pelanggan')
      .leftJoinAndSelect('pelanggan.tarif', 'tarif');

    // Search by ID pelanggan
    if (search) {
      queryBuilder.andWhere(
        '(pelanggan.idPelanggan LIKE :search OR pelanggan.namaPelanggan LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Filter by pelangganId
    if (pelangganId) {
      queryBuilder.andWhere('tagihan.pelangganId = :pelangganId', {
        pelangganId,
      });
    }

    // Filter by bulanTagihan
    if (bulanTagihan) {
      queryBuilder.andWhere('tagihan.bulanTagihan = :bulanTagihan', {
        bulanTagihan,
      });
    }

    // Filter by status pembayaran
    if (statusPembayaran) {
      queryBuilder.andWhere('tagihan.statusPembayaran = :statusPembayaran', {
        statusPembayaran,
      });
    }

    // Filter by date range
    if (startDate && endDate) {
      queryBuilder.andWhere(
        'tagihan.createdAt BETWEEN :startDate AND :endDate',
        {
          startDate: new Date(startDate),
          endDate: new Date(endDate + 'T23:59:59'),
        },
      );
    }

    // Sorting
    const validOrderFields = [
      'createdAt',
      'bulanTagihan',
      'totalTagihan',
      'jatuhTempo',
    ];
    const orderField = validOrderFields.includes(orderBy)
      ? orderBy
      : 'createdAt';
    queryBuilder.orderBy(`tagihan.${orderField}`, sortDirection);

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

  async findOne(id: string): Promise<Tagihan> {
    const tagihan = await this.tagihanRepository.findOne({
      where: { id },
      relations: ['pelanggan', 'pelanggan.tarif', 'pembayaran'],
    });
    if (!tagihan) {
      throw new NotFoundException('Tagihan tidak ditemukan');
    }
    return tagihan;
  }

  async findByPelanggan(idPelanggan: string): Promise<Tagihan[]> {
    const pelanggan = await this.pelangganRepository.findOne({
      where: { idPelanggan },
    });

    if (!pelanggan) {
      throw new NotFoundException('Pelanggan tidak ditemukan');
    }

    return this.tagihanRepository.find({
      where: { pelangganId: pelanggan.id },
      relations: ['pelanggan', 'pelanggan.tarif'],
      order: { bulanTagihan: 'DESC' },
    });
  }

  async findUnpaidByPelanggan(idPelanggan: string): Promise<Tagihan[]> {
    const pelanggan = await this.pelangganRepository.findOne({
      where: { idPelanggan },
    });

    if (!pelanggan) {
      throw new NotFoundException('Pelanggan tidak ditemukan');
    }

    return this.tagihanRepository.find({
      where: { pelangganId: pelanggan.id, statusPembayaran: 'belum_bayar' },
      relations: ['pelanggan', 'pelanggan.tarif'],
      order: { bulanTagihan: 'ASC' },
    });
  }

  async updateDenda(id: string): Promise<Tagihan> {
    const tagihan = await this.findOne(id);

    if (tagihan.statusPembayaran === 'lunas') {
      throw new BadRequestException('Tagihan sudah lunas');
    }

    const today = new Date();
    const jatuhTempo = new Date(tagihan.jatuhTempo);

    if (today > jatuhTempo) {
      // Calculate overdue days
      const diffTime = Math.abs(today.getTime() - jatuhTempo.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      // Denda 5% per bulan (max 3 bulan)
      const bulanTerlambat = Math.min(Math.ceil(diffDays / 30), 3);
      const dendaPersentase = 0.05 * bulanTerlambat;
      const denda = Number(tagihan.biayaPemakaian) * dendaPersentase;

      tagihan.denda = denda;
      tagihan.totalTagihan =
        Number(tagihan.biayaPemakaian) + Number(tagihan.biayaAdmin) + denda;

      return this.tagihanRepository.save(tagihan);
    }

    return tagihan;
  }

  async remove(id: string): Promise<{ message: string }> {
    const tagihan = await this.findOne(id);

    if (tagihan.statusPembayaran === 'lunas') {
      throw new BadRequestException(
        'Tagihan yang sudah lunas tidak dapat dihapus',
      );
    }

    await this.tagihanRepository.delete(id);
    return { message: 'Tagihan berhasil dihapus' };
  }
}
