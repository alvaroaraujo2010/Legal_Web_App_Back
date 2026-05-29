import { IsEmail, IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ClientStatus } from '../entities/client.entity';

export class CreateClientDto {
  @ApiProperty({ example: 'Maria Perez', minLength: 3, maxLength: 160 })
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  nombreCompleto: string;

  @ApiProperty({ example: '+57 300 123 4567', minLength: 6, maxLength: 32 })
  @IsString()
  @MinLength(6)
  @MaxLength(32)
  telefono: string;

  @ApiPropertyOptional({ example: 'maria.perez@example.com', maxLength: 160 })
  @IsOptional()
  @IsEmail()
  @MaxLength(160)
  email?: string;

  @ApiPropertyOptional({ enum: ['consulta', 'en_tramite', 'cerrado'], example: 'consulta' })
  @IsOptional()
  @IsIn(['consulta', 'en_tramite', 'cerrado'])
  estado?: ClientStatus;

  @ApiPropertyOptional({ example: 'abogado', maxLength: 80 })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  abogadoAsignado?: string;

  @ApiPropertyOptional({ example: 'Cliente interesado en proceso civil.', maxLength: 3000 })
  @IsOptional()
  @IsString()
  @MaxLength(3000)
  notas?: string;
}
