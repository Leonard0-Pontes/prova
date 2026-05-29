import {
  Body,
  Controller,
  Param,
  Patch,
  Post,
  ParseIntPipe,
  Get,
  Query,
  DefaultValuePipe,
  Delete,
  HttpCode,
} from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { CreateReservaDto } from 'src/reservas/dto/create.reservas.dto';
import { UpdateReservaDto } from 'src/reservas/dto/update.reservas.dto';

@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  @Get()
  listar(
    @Query('status') status?: string,
    @Query('integrantes', new DefaultValuePipe(6), ParseIntPipe)
    integrantesMaxima?: number,
  ) {
    return this.reservasService.listar(status, integrantesMaxima);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.reservasService.buscarPorId(id);
  }

  @Post()
  criar(
    @Body()
    body: CreateReservaDto,
  ) {
    return this.reservasService.criar(body);
  }

  @Patch(':id')
  atualizarParcial(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateReservaDto,
  ) {
    return this.reservasService.atualizarParcial(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number) {
    this.reservasService.remover(id);
  }
}
