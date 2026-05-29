import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({
    example: 'clave_actual',
    minLength: 4,
    maxLength: 128,
  })
  @IsString()
  @MinLength(4)
  @MaxLength(128)
  currentPassword: string;

  @ApiProperty({
    example: 'NuevaClaveSegura2026',
    minLength: 8,
    maxLength: 128,
  })
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  newPassword: string;
}
