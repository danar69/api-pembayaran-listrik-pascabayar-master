// src/tagihan/tagihan.controller.ts

import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Patch,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { TagihanService } from './tagihan.service';
import { CreateTagihanDto } from './dto/create-tagihan.dto';
import { QueryTagihanDto } from './dto/query-tagihan.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';

@ApiTags('Tagihan')
@Controller('api/tagihan')
export class TagihanController {
  constructor(private readonly tagihanService: TagihanService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Buat tagihan baru' })
  @ApiBody({ type: CreateTagihanDto })
  @ApiResponse({
    status: 201,
    description: 'Tagihan berhasil dibuat',
    schema: {
      example: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        pelangganId: '...',
        bulanTagihan: '2025-01',
        meterAwal: 1500,
        meterAkhir: 1650,
        jumlahPemakaian: 150,
        tarifPerKwh: 1352,
        biayaPemakaian: 202800,
        biayaAdmin: 2500,
        denda: 0,
        totalTagihan: 205300,
        statusPembayaran: 'belum_bayar',
        jatuhTempo: '2025-02-20',
        createdAt: '2025-01-28T10:30:00Z',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Pelanggan tidak ditemukan' })
  @ApiResponse({
    status: 409,
    description: 'Tagihan untuk bulan ini sudah ada',
  })
  @ApiResponse({ status: 400, description: 'Validasi gagal' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() createTagihanDto: CreateTagihanDto) {
    return this.tagihanService.create(createTagihanDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get semua tagihan dengan pagination dan filter' })
  @ApiResponse({
    status: 200,
    description: 'List tagihan',
    schema: {
      example: {
        data: [
          {
            id: '123e4567-e89b-12d3-a456-426614174000',
            pelanggan: {
              idPelanggan: '551234567890',
              namaPelanggan: 'John Doe',
            },
            bulanTagihan: '2025-01',
            jumlahPemakaian: 150,
            totalTagihan: 205300,
            statusPembayaran: 'belum_bayar',
            jatuhTempo: '2025-02-20',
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
  async findAll(@Query() query: QueryTagihanDto) {
    return this.tagihanService.findAll(query);
  }

  @Get('cek/:idPelanggan')
  @ApiOperation({ summary: 'Cek tagihan berdasarkan ID Pelanggan PLN' })
  @ApiParam({
    name: 'idPelanggan',
    description: 'ID Pelanggan PLN (12 digit)',
    example: '551234567890',
  })
  @ApiResponse({
    status: 200,
    description: 'List tagihan pelanggan',
  })
  @ApiResponse({ status: 404, description: 'Pelanggan tidak ditemukan' })
  async findByPelanggan(@Param('idPelanggan') idPelanggan: string) {
    return this.tagihanService.findByPelanggan(idPelanggan);
  }

  @Get('cek/:idPelanggan/belum-bayar')
  @ApiOperation({
    summary: 'Cek tagihan yang belum dibayar berdasarkan ID Pelanggan',
  })
  @ApiParam({
    name: 'idPelanggan',
    description: 'ID Pelanggan PLN (12 digit)',
    example: '551234567890',
  })
  @ApiResponse({
    status: 200,
    description: 'List tagihan yang belum dibayar',
  })
  @ApiResponse({ status: 404, description: 'Pelanggan tidak ditemukan' })
  async findUnpaidByPelanggan(@Param('idPelanggan') idPelanggan: string) {
    return this.tagihanService.findUnpaidByPelanggan(idPelanggan);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get tagihan by ID' })
  @ApiParam({ name: 'id', description: 'Tagihan ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Detail tagihan',
  })
  @ApiResponse({ status: 404, description: 'Tagihan tidak ditemukan' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Param('id') id: string) {
    return this.tagihanService.findOne(id);
  }

  @Patch(':id/denda')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update denda tagihan yang terlambat' })
  @ApiParam({ name: 'id', description: 'Tagihan ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Denda berhasil diupdate',
  })
  @ApiResponse({ status: 404, description: 'Tagihan tidak ditemukan' })
  @ApiResponse({ status: 400, description: 'Tagihan sudah lunas' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async updateDenda(@Param('id') id: string) {
    return this.tagihanService.updateDenda(id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Hapus tagihan by ID' })
  @ApiParam({ name: 'id', description: 'Tagihan ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Tagihan berhasil dihapus',
    schema: {
      example: { message: 'Tagihan berhasil dihapus' },
    },
  })
  @ApiResponse({ status: 404, description: 'Tagihan tidak ditemukan' })
  @ApiResponse({
    status: 400,
    description: 'Tagihan yang sudah lunas tidak dapat dihapus',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async remove(@Param('id') id: string) {
    return this.tagihanService.remove(id);
  }
}
