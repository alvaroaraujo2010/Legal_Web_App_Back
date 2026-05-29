import {
  Body,
  Controller,
  Get,
  Header,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AppointmentsService } from '../appointments/appointments.service';
import { AppointmentFiltersDto } from '../appointments/dto/appointment-filters.dto';
import { UpdateAppointmentAdminDto } from '../appointments/dto/update-appointment-admin.dto';
import { Appointment } from '../appointments/entities/appointment.entity';

@ApiTags('admin')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({ description: 'Token JWT ausente o invalido.' })
@Controller('admin')
@UseGuards(JwtAuthGuard)
export class AdminController {
  constructor(private readonly appointments: AppointmentsService) {}

  @Get('appointments')
  @ApiOkResponse({
    description: 'Listado de citas para administracion.',
    type: [Appointment],
  })
  list(@Query() filters: AppointmentFiltersDto) {
    return this.appointments.findAll(filters);
  }

  @Get('appointments/export.csv')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  @Header('Content-Disposition', 'attachment; filename="citas.csv"')
  @ApiOkResponse({
    description: 'Exportacion CSV de citas filtradas.',
    content: { 'text/csv': { schema: { type: 'string' } } },
  })
  exportCsv(@Query() filters: AppointmentFiltersDto) {
    return this.appointments.exportCsv(filters);
  }

  @Patch('appointments/:id')
  @ApiParam({ name: 'id', description: 'ID UUID de la cita.' })
  @ApiOkResponse({
    description: 'Estado de la cita actualizado.',
    type: Appointment,
  })
  updateEstado(@Param('id') id: string, @Body() dto: UpdateAppointmentAdminDto) {
    return this.appointments.updateAdmin(id, dto);
  }
}
