"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservasService = void 0;
const common_1 = require("@nestjs/common");
let ReservasService = class ReservasService {
    reservas = [];
    listar(status, integrantesMaxima) {
        let resultado = [...this.reservas];
        if (status) {
            resultado = resultado.filter((r) => r.status === status);
        }
        if (integrantesMaxima !== undefined) {
            resultado = resultado.filter((r) => r.integrantes <= integrantesMaxima);
        }
        return resultado;
    }
    buscarPorId(id) {
        const reserva = this.reservas.find((r) => r.id === id);
        if (!reserva) {
            throw new common_1.NotFoundException('Reserva nao encontrada');
        }
        return reserva;
    }
    criar(dados) {
        const duplicada = this.reservas.some((r) => r.responsavel.toLowerCase() === dados.responsavel.toLowerCase());
        if (duplicada) {
            throw new common_1.ConflictException('Ja existe reserva com esse responsavel');
        }
        const novoId = this.reservas.length > 0
            ? Math.max(...this.reservas.map((r) => r.id)) + 1
            : 1;
        const novaReserva = {
            id: novoId,
            ...dados,
            status: 'ativa',
        };
        this.reservas.push(novaReserva);
        return novaReserva;
    }
    atualizarParcial(id, dados) {
        const reserva = this.buscarPorId(id);
        if (reserva.status === 'cancelada' || reserva.status === 'encerrada') {
            throw new common_1.ForbiddenException(`Não é possível alterar uma reserva com status "${reserva.status}"`);
        }
        if (dados.integrantes !== undefined) {
            if (dados.integrantes < 1 || dados.integrantes > 6) {
                throw new common_1.BadRequestException('Integrantes deve estar entre 1 e 6');
            }
        }
        const atualizada = { ...reserva, ...dados };
        this.reservas = this.reservas.map((r) => (r.id === id ? atualizada : r));
        return atualizada;
    }
    remover(id) {
        const existe = this.reservas.some((r) => r.id === id);
        if (!existe) {
            throw new common_1.NotFoundException('Reserva nao encontrada');
        }
        this.reservas = this.reservas.filter((r) => r.id !== id);
    }
};
exports.ReservasService = ReservasService;
exports.ReservasService = ReservasService = __decorate([
    (0, common_1.Injectable)()
], ReservasService);
//# sourceMappingURL=reservas.service.js.map