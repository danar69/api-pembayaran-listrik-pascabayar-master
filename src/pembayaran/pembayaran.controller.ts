// src/pembayaran/pembayaran.controller.ts

import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { PembayaranService } from './pembayaran.service';
import { CreatePembayaranDto } from './dto/create-pembayaran.dto';
import { QueryPembayaranDto } from './dto/query-pembayaran.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';

@ApiTags('Pembayaran')
@Controller('api/pembayaran')
export class PembayaranController {
  constructor(private readonly pembayaranService: PembayaranService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Proses pembayaran tagihan' })
  @ApiBody({ type: CreatePembayaranDto })
  @ApiResponse({
    status: 201,
    description: 'Pembayaran berhasil diproses',
    schema: {
      example: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        tagihanId: '...',
        userId: '...',
        nomorTransaksi: 'TRX-20250128-0001',
        totalBayar: 205300,
        metodePembayaran: 'transfer_bank',
        namaBank: 'BCA',
        nomorReferensi: 'REF123456789',
        tanggalPembayaran: '2025-01-28T10:30:00Z',
        statusTransaksi: 'success',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Tagihan tidak ditemukan' })
  @ApiResponse({
    status: 400,
    description: 'Tagihan sudah lunas atau validasi gagal',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() createPembayaranDto: CreatePembayaranDto, @Req() req) {
    return this.pembayaranService.create(createPembayaranDto, req.user.id);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Get semua pembayaran dengan pagination dan filter',
  })
  @ApiResponse({
    status: 200,
    description: 'List pembayaran',
    schema: {
      example: {
        data: [
          {
            id: '123e4567-e89b-12d3-a456-426614174000',
            nomorTransaksi: 'TRX-20250128-0001',
            totalBayar: 205300,
            metodePembayaran: 'transfer_bank',
            tanggalPembayaran: '2025-01-28T10:30:00Z',
            statusTransaksi: 'success',
            tagihan: {
              bulanTagihan: '2025-01',
              pelanggan: {
                idPelanggan: '551234567890',
                namaPelanggan: 'John Doe',
              },
            },
          },
        ],
        total: 100,
        page: 1,
        perPage: 10,
        lastPage: 10,
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll(@Query() query: QueryPembayaranDto) {
    return this.pembayaranService.findAll(query);
  }

  @Get('laporan-harian')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get laporan pembayaran harian' })
  @ApiQuery({
    name: 'tanggal',
    description: 'Tanggal laporan (format: YYYY-MM-DD)',
    example: '2025-01-28',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Laporan pembayaran harian',
    schema: {
      example: {
        tanggal: '2025-01-28',
        totalTransaksi: 50,
        totalPendapatan: 10265000,
        pembayaran: [],
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getLaporanHarian(@Query('tanggal') tanggal: string) {
    return this.pembayaranService.getLaporanHarian(tanggal);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get pembayaran by ID' })
  @ApiParam({ name: 'id', description: 'Pembayaran ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Detail pembayaran',
  })
  @ApiResponse({ status: 404, description: 'Pembayaran tidak ditemukan' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Param('id') id: string) {
    return this.pembayaranService.findOne(id);
  }

  @Get(':id/struk')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get struk pembayaran' })
  @ApiParam({ name: 'id', description: 'Pembayaran ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Struk pembayaran',
    schema: {
      example: {
        struk: {
          nomorTransaksi: 'TRX-20250128-0001',
          tanggalPembayaran: '2025-01-28T10:30:00Z',
          metodePembayaran: 'transfer_bank',
          namaBank: 'BCA',
          pelanggan: {
            idPelanggan: '551234567890',
            namaPelanggan: 'John Doe',
            alamat: 'Jl. Merdeka No. 123',
            tarif: 'R1',
            daya: 450,
          },
          tagihan: {
            bulanTagihan: '2025-01',
            meterAwal: 1500,
            meterAkhir: 1650,
            jumlahPemakaian: 150,
            tarifPerKwh: 1352,
            biayaPemakaian: 202800,
            biayaAdmin: 2500,
            denda: 0,
            totalTagihan: 205300,
          },
          totalBayar: 205300,
          statusTransaksi: 'success',
          kasir: 'Admin',
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Pembayaran tidak ditemukan' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getStruk(@Param('id') id: string) {
    return this.pembayaranService.getStruk(id);
  }

  @Get('transaksi/:nomorTransaksi')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get pembayaran by nomor transaksi' })
  @ApiParam({
    name: 'nomorTransaksi',
    description: 'Nomor transaksi',
    example: 'TRX-20250128-0001',
  })
  @ApiResponse({
    status: 200,
    description: 'Detail pembayaran',
  })
  @ApiResponse({ status: 404, description: 'Pembayaran tidak ditemukan' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findByNomorTransaksi(@Param('nomorTransaksi') nomorTransaksi: string) {
    return this.pembayaranService.findByNomorTransaksi(nomorTransaksi);
  }
}
