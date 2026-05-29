import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { ScheduleBlock } from './entities/schedule-block.entity';
import { ScheduleController } from './schedule.controller';
import { ScheduleService } from './schedule.service';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([ScheduleBlock])],
  controllers: [ScheduleController],
  providers: [ScheduleService],
})
export class ScheduleModule {}
