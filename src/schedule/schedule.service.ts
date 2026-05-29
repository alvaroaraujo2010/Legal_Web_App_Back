import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CrudService } from '../common/crud.service';
import { ScheduleBlock } from './entities/schedule-block.entity';
import { CreateScheduleBlockDto } from './dto/create-schedule-block.dto';
import { UpdateScheduleBlockDto } from './dto/update-schedule-block.dto';

@Injectable()
export class ScheduleService extends CrudService<ScheduleBlock> {
  constructor(
    @InjectRepository(ScheduleBlock)
    private readonly scheduleRepo: Repository<ScheduleBlock>,
  ) {
    const repo = scheduleRepo;
    super(repo);
  }

  override async create(dto: CreateScheduleBlockDto) {
    const normalized = this.normalize(dto);
    await this.ensureAvailableSlot(normalized);
    return super.create(normalized);
  }

  override async update(id: string, dto: UpdateScheduleBlockDto) {
    const current = await this.findOne(id);
    const normalized = this.normalize(dto);
    await this.ensureAvailableSlot({ ...current, ...normalized }, id);
    return super.update(id, normalized);
  }

  private normalize(dto: CreateScheduleBlockDto | UpdateScheduleBlockDto) {
    return {
      ...dto,
      titulo: dto.titulo?.trim(),
      fecha: dto.fecha?.slice(0, 10),
      horaInicio: dto.horaInicio?.trim(),
      horaFin: dto.horaFin?.trim(),
      responsable: dto.responsable?.trim() || null,
      notas: dto.notas?.trim() || null,
    };
  }

  private async ensureAvailableSlot(
    dto: Partial<ScheduleBlock>,
    currentId?: string,
  ) {
    if (!dto.fecha || !dto.horaInicio || !dto.horaFin) return;
    if (dto.horaInicio >= dto.horaFin) {
      throw new BadRequestException('La hora de inicio debe ser menor que la hora de fin');
    }

    const estado = dto.estado ?? 'disponible';
    if (estado === 'disponible') return;

    const qb = this.scheduleRepo
      .createQueryBuilder('block')
      .where('block.fecha = :fecha', { fecha: String(dto.fecha).slice(0, 10) })
      .andWhere('block.estado != :disponible', { disponible: 'disponible' })
      .andWhere('block.horaInicio < :horaFin', { horaFin: dto.horaFin })
      .andWhere('block.horaFin > :horaInicio', { horaInicio: dto.horaInicio });

    if (dto.responsable) {
      qb.andWhere('(block.responsable = :responsable OR block.responsable IS NULL)', {
        responsable: dto.responsable,
      });
    }

    if (currentId) {
      qb.andWhere('block.id != :currentId', { currentId });
    }

    const conflict = await qb.getOne();
    if (conflict) {
      throw new BadRequestException('Ya existe una reserva o bloqueo en ese horario');
    }
  }
}
