import { IsDateString, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { AppointmentArea, AppointmentStatus } from '../entities/appointment.entity';

export class AppointmentFiltersDto {
  @ApiPropertyOptional({ example: 'maria' })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  search?: string;

  @ApiPropertyOptional({
    enum: ['pendiente', 'confirmada', 'cancelada'],
    example: 'pendiente',
  })
  @IsOptional()
  @IsIn(['pendiente', 'confirmada', 'cancelada'])
  estado?: AppointmentStatus;

  @ApiPropertyOptional({
    enum: ['civil', 'laboral', 'familia', 'comercial', 'administrativo', 'otro'],
    example: 'civil',
  })
  @IsOptional()
  @IsIn(['civil', 'laboral', 'familia', 'comercial', 'administrativo', 'otro'])
  area?: AppointmentArea;

  @ApiPropertyOptional({ example: '2026-06-01', format: 'date' })
  @IsOptional()
  @IsDateString()
  fechaDesde?: string;

  @ApiPropertyOptional({ example: '2026-06-30', format: 'date' })
  @IsOptional()
  @IsDateString()
  fechaHasta?: string;
}
