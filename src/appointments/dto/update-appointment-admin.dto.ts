import { IsIn, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { AppointmentArea, AppointmentStatus } from '../entities/appointment.entity';

export class UpdateAppointmentAdminDto {
  @ApiPropertyOptional({
    enum: ['pendiente', 'confirmada', 'cancelada'],
    example: 'confirmada',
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

  @ApiPropertyOptional({
    example: 'Llamar manana para confirmar documentos.',
    maxLength: 2000,
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notasInternas?: string;

  @ApiPropertyOptional({
    example: 'd64f9f70-28d2-459c-a8d0-6a9615a7eec7',
    nullable: true,
  })
  @IsOptional()
  @IsUUID()
  clientId?: string;
}
