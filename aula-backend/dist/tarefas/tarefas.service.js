"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TarefasService = void 0;
const common_1 = require("@nestjs/common");
let TarefasService = class TarefasService {
    tarefas = [];
    listar(status, prioridadeMaxima) {
        let resultado = [...this.tarefas];
        if (status) {
            resultado = resultado.filter((t) => t.status === status);
        }
        if (prioridadeMaxima !== undefined) {
            resultado = resultado.filter((t) => t.prioridade <= prioridadeMaxima);
        }
        return resultado;
    }
    buscarPorId(id) {
        const tarefa = this.tarefas.find((t) => t.id === id);
        if (!tarefa) {
            throw new common_1.NotFoundException('Tarefa nao encontrada');
        }
        return tarefa;
    }
    criar(dados) {
        const duplicada = this.tarefas.some((t) => t.titulo.toLowerCase() === dados.titulo.toLowerCase());
        if (duplicada) {
            throw new common_1.ConflictException('Ja existe tarefa com esse titulo');
        }
        const novoId = this.tarefas.length > 0
            ? Math.max(...this.tarefas.map((t) => t.id)) + 1
            : 1;
        const novaTarefa = { id: novoId, ...dados };
        this.tarefas.push(novaTarefa);
        return novaTarefa;
    }
    atualizarParcial(id, dados) {
        const tarefa = this.buscarPorId(id);
        if (dados.prioridade !== undefined &&
            (dados.prioridade < 1 || dados.prioridade > 5)) {
            throw new common_1.BadRequestException('Prioridade deve estar entre 1 e 5');
        }
        const atualizada = { ...tarefa, ...dados };
        this.tarefas = this.tarefas.map((t) => (t.id === id ? atualizada : t));
        return atualizada;
    }
    remover(id) {
        const existe = this.tarefas.some((t) => t.id === id);
        if (!existe) {
            throw new common_1.NotFoundException('Tarefa nao encontrada');
        }
        this.tarefas = this.tarefas.filter((t) => t.id !== id);
    }
};
exports.TarefasService = TarefasService;
exports.TarefasService = TarefasService = __decorate([
    (0, common_1.Injectable)()
], TarefasService);
//# sourceMappingURL=tarefas.service.js.map