import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSiteSettingDto {
  @ApiProperty({ example: 'promo_home' })
  @IsString()
  @MinLength(3)
  @MaxLength(120)
  clave: string;

  @ApiProperty({ example: 'Promo principal' })
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  titulo: string;

  @ApiProperty({ example: '20 % de descuento este mes en su primer servicio' })
  @IsString()
  @MinLength(1)
  @MaxLength(4000)
  valor: string;

  @ApiPropertyOptional({ example: 'Texto visible en la barra superior.' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  descripcion?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
