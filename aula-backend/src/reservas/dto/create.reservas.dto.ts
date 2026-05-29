import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsIn,
  Min,
  Max,
} from 'class-validator';

export class CreateReservaDto {
  @IsString()
  @IsNotEmpty()
  responsavel!: string;

  @IsIn(['azul', 'verde', 'vermelha'])
  sala!: 'azul' | 'verde' | 'vermelha';

  @IsIn(['manha', 'tarde', 'noite'])
  turno!: 'manha' | 'tarde' | 'noite';

  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  @Max(5)
  integrantes!: number;
}
