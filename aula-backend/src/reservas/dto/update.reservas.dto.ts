import { IsOptional, IsNumber, IsIn, Max, Min } from 'class-validator';

export class UpdateReservaDto {
  @IsNumber()
  @IsOptional()
  @Min(1)
  @Max(5)
  integrantes!: number;

  @IsIn(['ativa', 'confirmada', 'cancelada', 'encerrada'])
  status!: 'ativa' | 'confirmada' | 'cancelada' | 'encerrada';
}
