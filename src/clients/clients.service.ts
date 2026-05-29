import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CrudService } from '../common/crud.service';
import { Client } from './entities/client.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService extends CrudService<Client> {
  constructor(@InjectRepository(Client) repo: Repository<Client>) {
    super(repo);
  }

  override create(dto: CreateClientDto) {
    return super.create(this.normalize(dto));
  }

  override update(id: string, dto: UpdateClientDto) {
    return super.update(id, this.normalize(dto));
  }

  private normalize(dto: CreateClientDto | UpdateClientDto) {
    return {
      ...dto,
      nombreCompleto: dto.nombreCompleto?.trim(),
      telefono: dto.telefono?.trim(),
      email: dto.email?.trim().toLowerCase() || null,
      abogadoAsignado: dto.abogadoAsignado?.trim() || null,
      notas: dto.notas?.trim() || null,
    };
  }
}
