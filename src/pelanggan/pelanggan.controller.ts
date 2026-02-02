// src/pelanggan/pelanggan.controller.ts

import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { PelangganService } from './pelanggan.service';
import { CreatePelangganDto } from './dto/create-pelanggan.dto';
import { UpdatePelangganDto } from './dto/update-pelanggan.dto';
import { QueryPelangganDto } from './dto/query-pelanggan.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';

@ApiTags('Pelanggan')
@Controller('api/pelanggan')
export class PelangganController {
  constructor(private readonly pelangganService: PelangganService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Daftarkan pelanggan baru' })
  @ApiBody({ type: CreatePelangganDto })
  @ApiResponse({
    status: 201,
    description: 'Pelanggan berhasil didaftarkan',
    schema: {
      example: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        idPelanggan: '551234567890',
        namaPelanggan: 'John Doe',
        alamat: 'Jl. Merdeka No. 123',
        nomorTelepon: '+628123456789',
        nomorMeter: '12345678',
        tarifId: '123e4567-e89b-12d3-a456-426614174000',
        status: 'aktif',
        createdAt: '2025-01-28T10:30:00Z',
      },
    },
  })
  @ApiResponse({
    status: 409,
    description: 'ID Pelanggan atau Nomor Meter sudah terdaftar',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() createPelangganDto: CreatePelangganDto) {
    return this.pelangganService.create(createPelangganDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get semua pelanggan dengan pagination dan filter' })
  @ApiResponse({
    status: 200,
    description: 'List pelanggan',
    schema: {
      example: {
        data: [
          {
            id: '123e4567-e89b-12d3-a456-426614174000',
            idPelanggan: '551234567890',
            namaPelanggan: 'John Doe',
            alamat: 'Jl. Merdeka No. 123',
            nomorTelepon: '+628123456789',
            nomorMeter: '12345678',
            status: 'aktif',
            tarif: {
              id: '...',
              kodeTarif: 'R1',
              deskripsi: 'Rumah Tangga Kecil',
              tarifPerKwh: 1352,
              daya: 450,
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
  async findAll(@Query() query: QueryPelangganDto) {
    return this.pelangganService.findAll(query);
  }

  @Get('cek/:idPelanggan')
  @ApiOperation({ summary: 'Cek pelanggan berdasarkan ID Pelanggan PLN' })
  @ApiParam({
    name: 'idPelanggan',
    description: 'ID Pelanggan PLN (12 digit)',
    example: '551234567890',
  })
  @ApiResponse({
    status: 200,
    description: 'Data pelanggan ditemukan',
  })
  @ApiResponse({ status: 404, description: 'Pelanggan tidak ditemukan' })
  async findByIdPelanggan(@Param('idPelanggan') idPelanggan: string) {
    return this.pelangganService.findByIdPelanggan(idPelanggan);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get pelanggan by ID' })
  @ApiParam({ name: 'id', description: 'Pelanggan ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Detail pelanggan',
  })
  @ApiResponse({ status: 404, description: 'Pelanggan tidak ditemukan' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Param('id') id: string) {
    return this.pelangganService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update pelanggan by ID' })
  @ApiParam({ name: 'id', description: 'Pelanggan ID (UUID)' })
  @ApiBody({ type: UpdatePelangganDto })
  @ApiResponse({
    status: 200,
    description: 'Pelanggan berhasil diupdate',
  })
  @ApiResponse({ status: 404, description: 'Pelanggan tidak ditemukan' })
  @ApiResponse({
    status: 409,
    description: 'ID Pelanggan atau Nomor Meter sudah terdaftar',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Param('id') id: string,
    @Body() updatePelangganDto: UpdatePelangganDto,
  ) {
    return this.pelangganService.update(id, updatePelangganDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Hapus pelanggan by ID' })
  @ApiParam({ name: 'id', description: 'Pelanggan ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Pelanggan berhasil dihapus',
    schema: {
      example: { message: 'Pelanggan berhasil dihapus' },
    },
  })
  @ApiResponse({ status: 404, description: 'Pelanggan tidak ditemukan' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async remove(@Param('id') id: string) {
    return this.pelangganService.remove(id);
  }
}
