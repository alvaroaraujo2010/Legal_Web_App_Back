import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('site_settings')
export class SiteSetting {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'promo_home' })
  @Column({ length: 120, unique: true })
  clave: string;

  @ApiProperty({ example: 'Promo principal' })
  @Column({ length: 160 })
  titulo: string;

  @ApiProperty({ example: '20 % de descuento este mes en su primer servicio' })
  @Column({ type: 'text' })
  valor: string;

  @ApiPropertyOptional({ example: 'Texto visible en la barra superior.', nullable: true })
  @Column({ type: 'text', nullable: true })
  descripcion: string | null;

  @ApiProperty({ example: true })
  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
