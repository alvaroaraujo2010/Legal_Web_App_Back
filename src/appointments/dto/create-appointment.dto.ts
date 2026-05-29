import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AppointmentArea } from '../entities/appointment.entity';

export class CreateAppointmentDto {
  @ApiProperty({
    example: 'Maria Perez',
    minLength: 3,
    maxLength: 160,
  })
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  nombreCompleto: string;

  @ApiProperty({
    example: '+57 300 123 4567',
    minLength: 6,
    maxLength: 32,
  })
  @IsString()
  @MinLength(6)
  @MaxLength(32)
  telefono: string;

  @ApiProperty({
    example: 'maria.perez@example.com',
    maxLength: 160,
  })
  @IsEmail()
  @MaxLength(160)
  email: string;

  @ApiProperty({
    example: 'Necesito asesoria para revisar un contrato de arrendamiento.',
    minLength: 10,
    maxLength: 4000,
  })
  @IsString()
  @MinLength(10)
  @MaxLength(4000)
  motivoConsulta: string;

  @ApiProperty({
    enum: ['civil', 'laboral', 'familia', 'comercial', 'administrativo', 'otro'],
    example: 'civil',
  })
  @IsIn(['civil', 'laboral', 'familia', 'comercial', 'administrativo', 'otro'])
  area: AppointmentArea;

  @ApiProperty({
    example: '2026-06-01',
    format: 'date',
  })
  @IsDateString()
  fechaPreferida: string;

  @ApiPropertyOptional({
    example: '14:30',
    maxLength: 16,
  })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  horaPreferida?: string;

  @ApiProperty({
    example: true,
    description: 'Aceptacion de tratamiento de datos personales.',
  })
  @IsBoolean()
  consentimientoDatos: boolean;
}
