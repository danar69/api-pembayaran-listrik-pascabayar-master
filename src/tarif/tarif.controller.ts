// src/tarif/tarif.controller.ts

import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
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
import { TarifService } from './tarif.service';
import { CreateTarifDto } from './dto/create-tarif.dto';
import { UpdateTarifDto } from './dto/update-tarif.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';

@ApiTags('Tarif')
@Controller('api/tarif')
export class TarifController {
  constructor(private readonly tarifService: TarifService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Buat tarif baru' })
  @ApiBody({ type: CreateTarifDto })
  @ApiResponse({
    status: 201,
    description: 'Tarif berhasil dibuat',
    schema: {
      example: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        kodeTarif: 'R1',
        deskripsi: 'Rumah Tangga Kecil',
        tarifPerKwh: 1352,
        daya: 450,
        createdAt: '2025-01-28T10:30:00Z',
        updatedAt: '2025-01-28T10:30:00Z',
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Kode tarif sudah ada' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() createTarifDto: CreateTarifDto) {
    return this.tarifService.create(createTarifDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get semua tarif' })
  @ApiResponse({
    status: 200,
    description: 'List semua tarif',
    schema: {
      example: [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          kodeTarif: 'R1',
          deskripsi: 'Rumah Tangga Kecil',
          tarifPerKwh: 1352,
          daya: 450,
          createdAt: '2025-01-28T10:30:00Z',
          updatedAt: '2025-01-28T10:30:00Z',
        },
      ],
    },
  })
  async findAll() {
    return this.tarifService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get tarif by ID' })
  @ApiParam({ name: 'id', description: 'Tarif ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Detail tarif',
  })
  @ApiResponse({ status: 404, description: 'Tarif tidak ditemukan' })
  async findOne(@Param('id') id: string) {
    return this.tarifService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update tarif by ID' })
  @ApiParam({ name: 'id', description: 'Tarif ID (UUID)' })
  @ApiBody({ type: UpdateTarifDto })
  @ApiResponse({
    status: 200,
    description: 'Tarif berhasil diupdate',
  })
  @ApiResponse({ status: 404, description: 'Tarif tidak ditemukan' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Param('id') id: string,
    @Body() updateTarifDto: UpdateTarifDto,
  ) {
    return this.tarifService.update(id, updateTarifDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Hapus tarif by ID' })
  @ApiParam({ name: 'id', description: 'Tarif ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Tarif berhasil dihapus',
    schema: {
      example: { message: 'Tarif berhasil dihapus' },
    },
  })
  @ApiResponse({ status: 404, description: 'Tarif tidak ditemukan' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async remove(@Param('id') id: string) {
    return this.tarifService.remove(id);
  }
}
