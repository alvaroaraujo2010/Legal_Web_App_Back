import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export type ContactMessageStatus = 'nuevo' | 'leido' | 'respondido';

@Entity('contact_messages')
export class ContactMessage {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Maria Perez' })
  @Column({ length: 160 })
  nombreCompleto: string;

  @ApiPropertyOptional({ example: '+57 300 123 4567', nullable: true })
  @Column({ type: 'varchar', length: 32, nullable: true })
  telefono: string | null;

  @ApiProperty({ example: 'maria.perez@example.com' })
  @Column({ length: 160 })
  email: string;

  @ApiProperty({ example: 'Consulta general' })
  @Column({ length: 180 })
  asunto: string;

  @ApiProperty({ example: 'Quiero informacion sobre servicios.' })
  @Column({ type: 'text' })
  mensaje: string;

  @ApiProperty({ enum: ['nuevo', 'leido', 'respondido'], example: 'nuevo' })
  @Column({ type: 'varchar', length: 24, default: 'nuevo' })
  estado: ContactMessageStatus;

  @ApiPropertyOptional({ example: 'Responder por WhatsApp.', nullable: true })
  @Column({ type: 'text', nullable: true })
  notasInternas: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
