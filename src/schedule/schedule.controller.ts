import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ScheduleService } from './schedule.service';
import { CreateScheduleBlockDto } from './dto/create-schedule-block.dto';
import { UpdateScheduleBlockDto } from './dto/update-schedule-block.dto';
import { ScheduleBlock } from './entities/schedule-block.entity';

@ApiTags('admin schedule')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('admin/schedule')
export class ScheduleController {
  constructor(private readonly service: ScheduleService) {}

  @Get()
  @ApiOkResponse({ type: [ScheduleBlock] })
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @ApiCreatedResponse({ type: ScheduleBlock })
  create(@Body() dto: CreateScheduleBlockDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiOkResponse({ type: ScheduleBlock })
  update(@Param('id') id: string, @Body() dto: UpdateScheduleBlockDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
