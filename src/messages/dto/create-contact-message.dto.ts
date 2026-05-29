import { IsEmail, IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContactMessageStatus } from '../entities/contact-message.entity';

export class CreateContactMessageDto {
  @ApiProperty({ example: 'Maria Perez' })
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  nombreCompleto: string;

  @ApiPropertyOptional({ example: '+57 300 123 4567' })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  telefono?: string;

  @ApiProperty({ example: 'maria.perez@example.com' })
  @IsEmail()
  @MaxLength(160)
  email: string;

  @ApiProperty({ example: 'Consulta general' })
  @IsString()
  @MinLength(3)
  @MaxLength(180)
  asunto: string;

  @ApiProperty({ example: 'Quiero informacion sobre servicios.' })
  @IsString()
  @MinLength(10)
  @MaxLength(4000)
  mensaje: string;

  @ApiPropertyOptional({ enum: ['nuevo', 'leido', 'respondido'] })
  @IsOptional()
  @IsIn(['nuevo', 'leido', 'respondido'])
  estado?: ContactMessageStatus;

  @ApiPropertyOptional({ example: 'Responder por WhatsApp.' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notasInternas?: string;
}
