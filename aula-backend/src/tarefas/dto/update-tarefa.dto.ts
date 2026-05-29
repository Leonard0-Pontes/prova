import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class UpdateTarefaDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  titulo?: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsIn(['aberta', 'em_andamento', 'concluida'])
  status?: 'aberta' | 'em_andamento' | 'concluida';

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  prioridade?: number;
}
