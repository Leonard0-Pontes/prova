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
export declare class ReservasService {
    private reservas;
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
    criar(dados: CreateReservaDto): Reserva;
    atualizarParcial(id: number, dados: UpdateReservaDto): {
        integrantes: number;
        status: "ativa" | "confirmada" | "cancelada" | "encerrada";
        id: number;
        responsavel: string;
        sala: "azul" | "verde" | "vermelha";
        turno: "manha" | "tarde" | "noite";
    };
    remover(id: number): void;
}
export {};
