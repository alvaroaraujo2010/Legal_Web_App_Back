import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Appointment } from './appointments/entities/appointment.entity';
import { AppointmentsModule } from './appointments/appointments.module';
import { StaffUser } from './auth/entities/staff-user.entity';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { Client } from './clients/entities/client.entity';
import { ClientsModule } from './clients/clients.module';
import { ScheduleBlock } from './schedule/entities/schedule-block.entity';
import { ScheduleModule } from './schedule/schedule.module';
import { ContactMessage } from './messages/entities/contact-message.entity';
import { MessagesModule } from './messages/messages.module';
import { SiteSetting } from './settings/entities/site-setting.entity';
import { SettingsModule } from './settings/settings.module';

function envFilePaths(): string[] {
  const cwd = process.cwd();
  const rootEnv = join(cwd, '.env');
  const monorepoBackendEnv = join(cwd, 'backend', '.env');
  if (existsSync(monorepoBackendEnv)) {
    return [monorepoBackendEnv, rootEnv];
  }
  return [rootEnv];
}

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: envFilePaths() }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: parseInt(config.get<string>('DB_PORT', '3306'), 10),
        username: config.get<string>('DB_USERNAME', 'root'),
        password: config.get<string>('DB_PASSWORD', ''),
        database: config.get<string>('DB_DATABASE', 'legal_web_app'),
        entities: [Appointment, StaffUser, Client, ScheduleBlock, ContactMessage, SiteSetting],
        synchronize: config.get<string>('DB_SYNC', 'false') === 'true',
        logging: config.get<string>('DB_LOGGING', 'false') === 'true',
      }),
    }),
    AuthModule,
    AppointmentsModule,
    AdminModule,
    ClientsModule,
    ScheduleModule,
    MessagesModule,
    SettingsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
