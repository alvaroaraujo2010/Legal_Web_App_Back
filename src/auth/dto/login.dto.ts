import { IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    example: 'abogado',
    minLength: 2,
    maxLength: 64,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(64)
  username: string;

  @ApiProperty({
    example: 'cambiar_abogado',
    minLength: 4,
    maxLength: 128,
  })
  @IsString()
  @MinLength(4)
  @MaxLength(128)
  password: string;
}
