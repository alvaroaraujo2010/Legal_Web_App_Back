import {
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ScheduleBlockStatus } from '../entities/schedule-block.entity';

export class CreateScheduleBlockDto {
  @ApiProperty({ example: 'Consulta civil' })
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  titulo: string;

  @ApiProperty({ example: '2026-06-01', format: 'date' })
  @IsDateString()
  fecha: string;

  @ApiProperty({ example: '09:00' })
  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  @MaxLength(16)
  horaInicio: string;

  @ApiProperty({ example: '10:00' })
  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  @MaxLength(16)
  horaFin: string;

  @ApiPropertyOptional({ enum: ['disponible', 'reservado', 'bloqueado'] })
  @IsOptional()
  @IsIn(['disponible', 'reservado', 'bloqueado'])
  estado?: ScheduleBlockStatus;

  @ApiPropertyOptional({ example: 'abogado' })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  responsable?: string;

  @ApiPropertyOptional({ example: 'Bloque para consultas iniciales.' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notas?: string;
}
