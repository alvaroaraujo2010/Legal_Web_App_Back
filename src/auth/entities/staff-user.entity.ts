import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type StaffRole = 'abogado' | 'secretaria';

@Entity('staff_users')
export class StaffUser {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 64, unique: true })
  username: string;

  @Column({ length: 120 })
  passwordHash: string;

  @Column({ type: 'varchar', length: 20 })
  role: StaffRole;
}
