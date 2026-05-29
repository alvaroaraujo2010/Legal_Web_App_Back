import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export type ClientStatus = 'consulta' | 'en_tramite' | 'cerrado';

@Entity('clients')
export class Client {
  @ApiProperty({ example: 'd64f9f70-28d2-459c-a8d0-6a9615a7eec7' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Maria Perez' })
  @Column({ length: 160 })
  nombreCompleto: string;

  @ApiProperty({ example: '+57 300 123 4567' })
  @Column({ length: 32 })
  telefono: string;

  @ApiPropertyOptional({ example: 'maria.perez@example.com', nullable: true })
  @Column({ type: 'varchar', length: 160, nullable: true })
  email: string | null;

  @ApiProperty({ enum: ['consulta', 'en_tramite', 'cerrado'], example: 'consulta' })
  @Column({ type: 'varchar', length: 24, default: 'consulta' })
  estado: ClientStatus;

  @ApiPropertyOptional({ example: 'abogado', nullable: true })
  @Column({ type: 'varchar', length: 80, nullable: true })
  abogadoAsignado: string | null;

  @ApiPropertyOptional({ example: 'Cliente interesado en proceso civil.', nullable: true })
  @Column({ type: 'text', nullable: true })
  notas: string | null;

  @ApiProperty({ example: '2026-05-29T17:00:00.000Z' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ example: '2026-05-29T17:00:00.000Z' })
  @UpdateDateColumn()
  updatedAt: Date;
}
