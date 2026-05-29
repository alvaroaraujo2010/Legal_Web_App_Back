import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export type ScheduleBlockStatus = 'disponible' | 'reservado' | 'bloqueado';

@Entity('schedule_blocks')
export class ScheduleBlock {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Consulta civil' })
  @Column({ length: 160 })
  titulo: string;

  @ApiProperty({ example: '2026-06-01' })
  @Column({ type: 'date' })
  fecha: string;

  @ApiProperty({ example: '09:00' })
  @Column({ length: 16 })
  horaInicio: string;

  @ApiProperty({ example: '10:00' })
  @Column({ length: 16 })
  horaFin: string;

  @ApiProperty({ enum: ['disponible', 'reservado', 'bloqueado'], example: 'disponible' })
  @Column({ type: 'varchar', length: 24, default: 'disponible' })
  estado: ScheduleBlockStatus;

  @ApiPropertyOptional({ example: 'abogado', nullable: true })
  @Column({ type: 'varchar', length: 80, nullable: true })
  responsable: string | null;

  @ApiPropertyOptional({ example: 'Bloque para consultas iniciales.', nullable: true })
  @Column({ type: 'text', nullable: true })
  notas: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
