import { CreateTarefaDto } from './dto/create-tarefa.dto';
import { UpdateTarefaDto } from './dto/update-tarefa.dto';
export declare class TarefasService {
    private tarefas;
    listar(status?: string, prioridadeMaxima?: number): {
        id: number;
        titulo: string;
        descricao?: string;
        status: "aberta" | "em_andamento" | "concluida";
        prioridade: number;
    }[];
    buscarPorId(id: number): {
        id: number;
        titulo: string;
        descricao?: string;
        status: "aberta" | "em_andamento" | "concluida";
        prioridade: number;
    };
    criar(dados: CreateTarefaDto): {
        titulo: string;
        descricao?: string;
        status: "aberta" | "em_andamento" | "concluida";
        prioridade: number;
        id: number;
    };
    atualizarParcial(id: number, dados: UpdateTarefaDto): {
        titulo: string;
        descricao?: string;
        status: "aberta" | "em_andamento" | "concluida";
        prioridade: number;
        id: number;
    };
    remover(id: number): void;
}
