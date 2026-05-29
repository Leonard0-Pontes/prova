import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { CreateReservaDto } from './dto/create.reservas.dto';
import { UpdateReservaDto } from './dto/update.reservas.dto';

type Reserva = {
  id: number;
  responsavel: string;
  sala: 'azul' | 'verde' | 'vermelha';
  turno: 'manha' | 'tarde' | 'noite';
  integrantes: number;
  status: 'ativa' | 'confirmada' | 'cancelada' | 'encerrada';
};

@Injectable()
export class ReservasService {
  private reservas: {
    id: number;
    responsavel: string;
    sala: 'azul' | 'verde' | 'vermelha';
    turno: 'manha' | 'tarde' | 'noite';
    integrantes: number;
    status: 'ativa' | 'confirmada' | 'cancelada' | 'encerrada';
  }[] = [];

  listar(status?: string, integrantesMaxima?: number) {
    let resultado = [...this.reservas];

    if (status) {
      resultado = resultado.filter((r) => r.status === status);
    }

    if (integrantesMaxima !== undefined) {
      resultado = resultado.filter((r) => r.integrantes <= integrantesMaxima);
    }

    return resultado;
  }

  buscarPorId(id: number) {
    const reserva = this.reservas.find((r) => r.id === id);

    if (!reserva) {
      throw new NotFoundException('Reserva nao encontrada');
    }

    return reserva;
  }

  criar(dados: CreateReservaDto) {
    const duplicada = this.reservas.some(
      (r) => r.responsavel.toLowerCase() === dados.responsavel.toLowerCase(),
    );

    if (duplicada) {
      throw new ConflictException('Ja existe reserva com esse responsavel');
    }

    const novoId =
      this.reservas.length > 0
        ? Math.max(...this.reservas.map((r) => r.id)) + 1
        : 1;

    const novaReserva: Reserva = {
      id: novoId,
      ...dados,
      status: 'ativa',
    };
    this.reservas.push(novaReserva);

    return novaReserva;
  }

  atualizarParcial(id: number, dados: UpdateReservaDto) {
    const reserva = this.buscarPorId(id);

    if (reserva.status === 'cancelada' || reserva.status === 'encerrada') {
      throw new ForbiddenException(
        `Não é possível alterar uma reserva com status "${reserva.status}"`,
      );
    }

    if (dados.integrantes !== undefined) {
      if (dados.integrantes < 1 || dados.integrantes > 6) {
        throw new BadRequestException('Integrantes deve estar entre 1 e 6');
      }
    }

    const atualizada = { ...reserva, ...dados };
    this.reservas = this.reservas.map((r) => (r.id === id ? atualizada : r));

    return atualizada;
  }

  remover(id: number) {
    const existe = this.reservas.some((r) => r.id === id);

    if (!existe) {
      throw new NotFoundException('Reserva nao encontrada');
    }

    this.reservas = this.reservas.filter((r) => r.id !== id);
  }
}
