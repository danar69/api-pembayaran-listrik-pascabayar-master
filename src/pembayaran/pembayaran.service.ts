// src/pembayaran/pembayaran.service.ts

import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pembayaran } from '../entities/pembayaran.entity';
import { Tagihan } from '../entities/tagihan.entity';
import { CreatePembayaranDto } from './dto/create-pembayaran.dto';
import { QueryPembayaranDto } from './dto/query-pembayaran.dto';

@Injectable()
export class PembayaranService {
  constructor(
    @InjectRepository(Pembayaran)
    private pembayaranRepository: Repository<Pembayaran>,
    @InjectRepository(Tagihan)
    private tagihanRepository: Repository<Tagihan>,
  ) {}

  private generateNomorTransaksi(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, '0');
    return `TRX-${year}${month}${day}-${random}`;
  }

  async create(
    createPembayaranDto: CreatePembayaranDto,
    userId: string,
  ): Promise<Pembayaran> {
    const { tagihanId, metodePembayaran, namaBank, nomorReferensi } =
      createPembayaranDto;

    // Validate tagihan
    const tagihan = await this.tagihanRepository.findOne({
      where: { id: tagihanId },
      relations: ['pelanggan'],
    });

    if (!tagihan) {
      throw new NotFoundException('Tagihan tidak ditemukan');
    }

    if (tagihan.statusPembayaran === 'lunas') {
      throw new BadRequestException('Tagihan sudah lunas');
    }

    // Validate bank for transfer methods
    if (
      ['transfer_bank', 'virtual_account'].includes(metodePembayaran) &&
      !namaBank
    ) {
      throw new BadRequestException(
        'Nama bank wajib diisi untuk metode pembayaran ini',
      );
    }

    // Create pembayaran
    const pembayaran = this.pembayaranRepository.create({
      tagihanId,
      userId,
      nomorTransaksi: this.generateNomorTransaksi(),
      totalBayar: tagihan.totalTagihan,
      metodePembayaran,
      namaBank,
      nomorReferensi,
      statusTransaksi: 'success',
    });

    const savedPembayaran = await this.pembayaranRepository.save(pembayaran);

    // Update tagihan status
    tagihan.statusPembayaran = 'lunas';
    await this.tagihanRepository.save(tagihan);

    return this.findOne(savedPembayaran.id);
  }

  async findAll(queryDto: QueryPembayaranDto) {
    const {
      page = 1,
      perPage = 10,
      search,
      metodePembayaran,
      statusTransaksi,
      startDate,
      endDate,
      orderBy = 'tanggalPembayaran',
      sortDirection = 'DESC',
    } = queryDto;

    const queryBuilder = this.pembayaranRepository
      .createQueryBuilder('pembayaran')
      .leftJoinAndSelect('pembayaran.tagihan', 'tagihan')
      .leftJoinAndSelect('tagihan.pelanggan', 'pelanggan')
      .leftJoinAndSelect('pembayaran.user', 'user');

    // Search by nomor transaksi
    if (search) {
      queryBuilder.andWhere(
        '(pembayaran.nomorTransaksi LIKE :search OR pelanggan.idPelanggan LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Filter by metode pembayaran
    if (metodePembayaran) {
      queryBuilder.andWhere('pembayaran.metodePembayaran = :metodePembayaran', {
        metodePembayaran,
      });
    }

    // Filter by status transaksi
    if (statusTransaksi) {
      queryBuilder.andWhere('pembayaran.statusTransaksi = :statusTransaksi', {
        statusTransaksi,
      });
    }

    // Filter by date range
    if (startDate && endDate) {
      queryBuilder.andWhere(
        'pembayaran.tanggalPembayaran BETWEEN :startDate AND :endDate',
        {
          startDate: new Date(startDate),
          endDate: new Date(endDate + 'T23:59:59'),
        },
      );
    }

    // Sorting
    const validOrderFields = [
      'tanggalPembayaran',
      'totalBayar',
      'nomorTransaksi',
    ];
    const orderField = validOrderFields.includes(orderBy)
      ? orderBy
      : 'tanggalPembayaran';
    queryBuilder.orderBy(`pembayaran.${orderField}`, sortDirection);

    // Pagination
    const skip = (page - 1) * perPage;
    queryBuilder.skip(skip).take(perPage);

    const [data, total] = await queryBuilder.getManyAndCount();

    // Remove password from user data
    const sanitizedData = data.map((p) => {
      if (p.user) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...userWithoutPassword } = p.user;
        return { ...p, user: userWithoutPassword };
      }
      return p;
    });

    return {
      data: sanitizedData,
      total,
      page,
      perPage,
      lastPage: Math.ceil(total / perPage),
    };
  }

  async findOne(id: string): Promise<Pembayaran> {
    const pembayaran = await this.pembayaranRepository.findOne({
      where: { id },
      relations: [
        'tagihan',
        'tagihan.pelanggan',
        'tagihan.pelanggan.tarif',
        'user',
      ],
    });

    if (!pembayaran) {
      throw new NotFoundException('Pembayaran tidak ditemukan');
    }

    // Remove password from user
    if (pembayaran.user) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...userWithoutPassword } = pembayaran.user;
      pembayaran.user = userWithoutPassword as any;
    }

    return pembayaran;
  }

  async findByNomorTransaksi(nomorTransaksi: string): Promise<Pembayaran> {
    const pembayaran = await this.pembayaranRepository.findOne({
      where: { nomorTransaksi },
      relations: [
        'tagihan',
        'tagihan.pelanggan',
        'tagihan.pelanggan.tarif',
        'user',
      ],
    });

    if (!pembayaran) {
      throw new NotFoundException('Pembayaran tidak ditemukan');
    }

    return pembayaran;
  }

  async getStruk(id: string) {
    const pembayaran = await this.findOne(id);
    const tagihan = pembayaran.tagihan;
    const pelanggan = tagihan.pelanggan;

    return {
      struk: {
        nomorTransaksi: pembayaran.nomorTransaksi,
        tanggalPembayaran: pembayaran.tanggalPembayaran,
        metodePembayaran: pembayaran.metodePembayaran,
        namaBank: pembayaran.namaBank,
        pelanggan: {
          idPelanggan: pelanggan.idPelanggan,
          namaPelanggan: pelanggan.namaPelanggan,
          alamat: pelanggan.alamat,
          tarif: pelanggan.tarif?.kodeTarif,
          daya: pelanggan.tarif?.daya,
        },
        tagihan: {
          bulanTagihan: tagihan.bulanTagihan,
          meterAwal: tagihan.meterAwal,
          meterAkhir: tagihan.meterAkhir,
          jumlahPemakaian: tagihan.jumlahPemakaian,
          tarifPerKwh: tagihan.tarifPerKwh,
          biayaPemakaian: tagihan.biayaPemakaian,
          biayaAdmin: tagihan.biayaAdmin,
          denda: tagihan.denda,
          totalTagihan: tagihan.totalTagihan,
        },
        totalBayar: pembayaran.totalBayar,
        statusTransaksi: pembayaran.statusTransaksi,
        kasir: pembayaran.user?.fullName || 'System',
      },
    };
  }

  async getLaporanHarian(tanggal: string) {
    const startDate = new Date(tanggal);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(tanggal);
    endDate.setHours(23, 59, 59, 999);

    const pembayaran = await this.pembayaranRepository
      .createQueryBuilder('pembayaran')
      .leftJoinAndSelect('pembayaran.tagihan', 'tagihan')
      .leftJoinAndSelect('tagihan.pelanggan', 'pelanggan')
      .where('pembayaran.tanggalPembayaran BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      })
      .andWhere('pembayaran.statusTransaksi = :status', { status: 'success' })
      .getMany();

    const totalTransaksi = pembayaran.length;
    const totalPendapatan = pembayaran.reduce(
      (sum, p) => sum + Number(p.totalBayar),
      0,
    );

    return {
      tanggal,
      totalTransaksi,
      totalPendapatan,
      pembayaran,
    };
  }
}
