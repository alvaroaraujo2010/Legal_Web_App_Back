import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Client } from '../../clients/entities/client.entity';

export type AppointmentStatus = 'pendiente' | 'confirmada' | 'cancelada';
export type AppointmentArea =
  | 'civil'
  | 'laboral'
  | 'familia'
  | 'comercial'
  | 'administrativo'
  | 'otro';

@Entity('appointments')
export class Appointment {
  @ApiProperty({ example: '2f9a0a8c-3f91-4d84-9f7c-ef5f2e705a3b' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Maria Perez' })
  @Column({ length: 160 })
  nombreCompleto: string;

  @ApiProperty({ example: '+57 300 123 4567' })
  @Column({ length: 32 })
  telefono: string;

  @ApiProperty({ example: 'maria.perez@example.com' })
  @Column({ length: 160 })
  email: string;

  @ApiProperty({
    example: 'Necesito asesoria para revisar un contrato de arrendamiento.',
  })
  @Column({ type: 'text' })
  motivoConsulta: string;

  @ApiPropertyOptional({
    example: 'd64f9f70-28d2-459c-a8d0-6a9615a7eec7',
    nullable: true,
  })
  @Column({ type: 'varchar', length: 36, nullable: true })
  clientId: string | null;

  @ApiPropertyOptional({ type: () => Client, nullable: true })
  @ManyToOne(() => Client, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'clientId' })
  client: Client | null;

  @ApiProperty({
    enum: ['civil', 'laboral', 'familia', 'comercial', 'administrativo', 'otro'],
    example: 'civil',
  })
  @Column({ type: 'varchar', length: 32, default: 'otro' })
  area: AppointmentArea;

  @ApiProperty({ example: '2026-06-01', format: 'date' })
  @Column({ type: 'date' })
  fechaPreferida: string;

  @ApiPropertyOptional({ example: '14:30', nullable: true })
  @Column({ type: 'varchar', length: 16, nullable: true })
  horaPreferida: string | null;

  @ApiProperty({
    enum: ['pendiente', 'confirmada', 'cancelada'],
    example: 'pendiente',
  })
  @Column({ type: 'varchar', length: 24, default: 'pendiente' })
  estado: AppointmentStatus;

  @ApiPropertyOptional({
    example: 'Cliente pidio llamada despues de las 2 p. m.',
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  notasInternas: string | null;

  @ApiProperty({ example: 'web' })
  @Column({ type: 'varchar', length: 24, default: 'web' })
  origen: string;

  @ApiProperty({ example: true })
  @Column({ type: 'boolean', default: false })
  consentimientoDatos: boolean;

  @ApiPropertyOptional({ example: '127.0.0.1', nullable: true })
  @Column({ type: 'varchar', length: 64, nullable: true })
  ipSolicitud: string | null;

  @ApiProperty({ example: '2026-05-29T17:00:00.000Z' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ example: '2026-05-29T17:00:00.000Z' })
  @UpdateDateColumn()
  updatedAt: Date;
}
