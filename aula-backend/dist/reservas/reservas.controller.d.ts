import { ReservasService } from './reservas.service';
import { CreateReservaDto } from "./dto/create.reservas.dto";
import { UpdateReservaDto } from "./dto/update.reservas.dto";
export declare class ReservasController {
    private readonly reservasService;
    constructor(reservasService: ReservasService);
    listar(status?: string, integrantesMaxima?: number): {
        id: number;
        responsavel: string;
        sala: "azul" | "verde" | "vermelha";
        turno: "manha" | "tarde" | "noite";
        integrantes: number;
        status: "ativa" | "confirmada" | "cancelada" | "encerrada";
    }[];
    buscarPorId(id: number): {
        id: number;
        responsavel: string;
        sala: "azul" | "verde" | "vermelha";
        turno: "manha" | "tarde" | "noite";
        integrantes: number;
        status: "ativa" | "confirmada" | "cancelada" | "encerrada";
    };
    criar(body: CreateReservaDto): {
        id: number;
        responsavel: string;
        sala: "azul" | "verde" | "vermelha";
        turno: "manha" | "tarde" | "noite";
        integrantes: number;
        status: "ativa" | "confirmada" | "cancelada" | "encerrada";
    };
    atualizarParcial(id: number, body: UpdateReservaDto): {
        integrantes: number;
        status: "ativa" | "confirmada" | "cancelada" | "encerrada";
        id: number;
        responsavel: string;
        sala: "azul" | "verde" | "vermelha";
        turno: "manha" | "tarde" | "noite";
    };
    remover(id: number): void;
}
