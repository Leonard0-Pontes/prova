export declare class CreateTarefaDto {
    titulo: string;
    descricao?: string;
    status: 'aberta' | 'em_andamento' | 'concluida';
    prioridade: number;
}
