import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTarefaDto } from './dto/create-tarefa.dto';
import { UpdateTarefaDto } from './dto/update-tarefa.dto';

@Injectable()
export class TarefasService {
  private tarefas: {
    id: number;
    titulo: string;
    descricao?: string;
    status: 'aberta' | 'em_andamento' | 'concluida';
    prioridade: number;
  }[] = [];

  listar(status?: string, prioridadeMaxima?: number) {
    let resultado = [...this.tarefas];

    if (status) {
      resultado = resultado.filter((t) => t.status === status);
    }

    if (prioridadeMaxima !== undefined) {
      resultado = resultado.filter((t) => t.prioridade <= prioridadeMaxima);
    }

    return resultado;
  }

  buscarPorId(id: number) {
    const tarefa = this.tarefas.find((t) => t.id === id);

    if (!tarefa) {
      throw new NotFoundException('Tarefa nao encontrada');
    }

    return tarefa;
  }

  criar(dados: CreateTarefaDto) {
    const duplicada = this.tarefas.some(
      (t) => t.titulo.toLowerCase() === dados.titulo.toLowerCase(),
    );

    if (duplicada) {
      throw new ConflictException('Ja existe tarefa com esse titulo');
    }

    const novoId =
      this.tarefas.length > 0
        ? Math.max(...this.tarefas.map((t) => t.id)) + 1
        : 1;

    const novaTarefa = { id: novoId, ...dados };
    this.tarefas.push(novaTarefa);

    return novaTarefa;
  }

  atualizarParcial(id: number, dados: UpdateTarefaDto) {
    const tarefa = this.buscarPorId(id);

    if (
      dados.prioridade !== undefined &&
      (dados.prioridade < 1 || dados.prioridade > 5)
    ) {
      throw new BadRequestException('Prioridade deve estar entre 1 e 5');
    }

    const atualizada = { ...tarefa, ...dados };
    this.tarefas = this.tarefas.map((t) => (t.id === id ? atualizada : t));

    return atualizada;
  }

  remover(id: number) {
    const existe = this.tarefas.some((t) => t.id === id);

    if (!existe) {
      throw new NotFoundException('Tarefa nao encontrada');
    }

    this.tarefas = this.tarefas.filter((t) => t.id !== id);
  }
}
