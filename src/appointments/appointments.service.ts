import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentFiltersDto } from './dto/appointment-filters.dto';
import { UpdateAppointmentAdminDto } from './dto/update-appointment-admin.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private readonly repo: Repository<Appointment>,
  ) {}

  create(dto: CreateAppointmentDto, ipSolicitud?: string | null) {
    const row = this.repo.create({
      nombreCompleto: dto.nombreCompleto.trim(),
      telefono: dto.telefono.trim(),
      email: dto.email.trim().toLowerCase(),
      motivoConsulta: dto.motivoConsulta.trim(),
      area: dto.area,
      fechaPreferida: dto.fechaPreferida.slice(0, 10),
      horaPreferida: dto.horaPreferida?.trim() || null,
      estado: 'pendiente',
      origen: 'web',
      consentimientoDatos: dto.consentimientoDatos,
      ipSolicitud: ipSolicitud || null,
    });
    return this.repo.save(row);
  }

  findAll(filters: AppointmentFiltersDto = {}) {
    const qb = this.repo
      .createQueryBuilder('appointment')
      .leftJoinAndSelect('appointment.client', 'client');

    if (filters.estado) {
      qb.andWhere('appointment.estado = :estado', { estado: filters.estado });
    }

    if (filters.area) {
      qb.andWhere('appointment.area = :area', { area: filters.area });
    }

    if (filters.fechaDesde) {
      qb.andWhere('appointment.fechaPreferida >= :fechaDesde', {
        fechaDesde: filters.fechaDesde.slice(0, 10),
      });
    }

    if (filters.fechaHasta) {
      qb.andWhere('appointment.fechaPreferida <= :fechaHasta', {
        fechaHasta: filters.fechaHasta.slice(0, 10),
      });
    }

    const search = filters.search?.trim();
    if (search) {
      qb.andWhere(
        '(LOWER(appointment.nombreCompleto) LIKE :search OR appointment.telefono LIKE :search OR LOWER(appointment.email) LIKE :search)',
        { search: `%${search.toLowerCase()}%` },
      );
    }

    return qb.orderBy('appointment.createdAt', 'DESC').getMany();
  }

  async updateAdmin(id: string, dto: UpdateAppointmentAdminDto) {
    const row = await this.repo.findOne({ where: { id } });
    if (!row) {
      throw new NotFoundException('Cita no encontrada');
    }

    if (dto.estado) {
      row.estado = dto.estado;
    }
    if (dto.area) {
      row.area = dto.area;
    }
    if (dto.notasInternas !== undefined) {
      const notas = dto.notasInternas.trim();
      row.notasInternas = notas || null;
    }
    if (dto.clientId !== undefined) {
      row.clientId = dto.clientId?.trim() || null;
    }

    return this.repo.save(row);
  }

  async exportCsv(filters: AppointmentFiltersDto = {}) {
    const rows = await this.findAll(filters);
    const headers = [
      'fecha_registro',
      'nombre',
      'telefono',
      'email',
      'area',
      'fecha_preferida',
      'hora_preferida',
      'estado',
      'origen',
      'cliente',
      'motivo',
      'notas_internas',
    ];
    const lines = rows.map((row) =>
      [
        row.createdAt?.toISOString() ?? '',
        row.nombreCompleto,
        row.telefono,
        row.email,
        row.area,
        row.fechaPreferida,
        row.horaPreferida ?? '',
        row.estado,
        row.origen,
        row.client?.nombreCompleto ?? '',
        row.motivoConsulta,
        row.notasInternas ?? '',
      ]
        .map((value) => this.csvValue(value))
        .join(','),
    );

    return [headers.join(','), ...lines].join('\r\n');
  }

  private csvValue(value: string) {
    return `"${value.replace(/"/g, '""')}"`;
  }
}
