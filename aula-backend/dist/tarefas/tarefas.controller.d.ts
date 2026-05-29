import { CreateTarefaDto } from './dto/create-tarefa.dto';
import { UpdateTarefaDto } from './dto/update-tarefa.dto';
import { TarefasService } from './tarefas.service';
export declare class TarefasController {
    private readonly tarefasService;
    constructor(tarefasService: TarefasService);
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
    criar(body: CreateTarefaDto): {
        titulo: string;
        descricao?: string;
        status: "aberta" | "em_andamento" | "concluida";
        prioridade: number;
        id: number;
    };
    atualizarParcial(id: number, body: UpdateTarefaDto): {
        titulo: string;
        descricao?: string;
        status: "aberta" | "em_andamento" | "concluida";
        prioridade: number;
        id: number;
    };
    remover(id: number): void;
}
