import {
  Injectable,
  Logger,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { StaffUser } from './entities/staff-user.entity';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/change-password.dto';

@Injectable()
export class AuthService implements OnModuleInit {
  private readonly log = new Logger(AuthService.name);

  constructor(
    @InjectRepository(StaffUser)
    private readonly users: Repository<StaffUser>,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async onModuleInit() {
    await this.seedStaffIfEmpty();
  }

  private async seedStaffIfEmpty() {
    const n = await this.users.count();
    if (n > 0) return;

    const pairs: { username: string | undefined; password: string | undefined; role: StaffUser['role'] }[] = [
      {
        username: this.config.get<string>('SEED_ABOGADO_USERNAME'),
        password: this.config.get<string>('SEED_ABOGADO_PASSWORD'),
        role: 'abogado',
      },
      {
        username: this.config.get<string>('SEED_SECRETARIA_USERNAME'),
        password: this.config.get<string>('SEED_SECRETARIA_PASSWORD'),
        role: 'secretaria',
      },
    ];

    for (const p of pairs) {
      if (!p.username?.trim() || !p.password) continue;
      const passwordHash = await bcrypt.hash(p.password, 10);
      await this.users.save(
        this.users.create({
          username: p.username.trim().toLowerCase(),
          passwordHash,
          role: p.role,
        }),
      );
    }

    const after = await this.users.count();
    if (after === 0) {
      this.log.warn(
        'Tabla staff_users vacía: no hay SEED_* en el .env cargado o credenciales incompletas. ' +
          'Revise backend/.env y reinicie el API (si usa npm run dev desde la raíz del repo, el .env debe estar en backend/.env).',
      );
    } else {
      this.log.log(`Usuarios staff listos (${after}). Login en POST /api/auth/login`);
    }
  }

  async login(dto: LoginDto) {
    const username = dto.username.trim().toLowerCase();
    const user = await this.users.findOne({ where: { username } });
    if (!user) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }
    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }
    const payload = { sub: user.id, username: user.username, role: user.role };
    const access_token = await this.jwt.signAsync(payload);
    return {
      access_token,
      username: user.username,
      role: user.role,
    };
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.users.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('Sesion invalida');
    }

    const ok = await bcrypt.compare(dto.currentPassword, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('La contrasena actual no es correcta');
    }

    const samePassword = await bcrypt.compare(dto.newPassword, user.passwordHash);
    if (samePassword) {
      throw new UnauthorizedException('La nueva contrasena debe ser diferente');
    }

    user.passwordHash = await bcrypt.hash(dto.newPassword, 10);
    await this.users.save(user);

    return { message: 'Contrasena actualizada correctamente' };
  }
}
