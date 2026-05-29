import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CrudService } from '../common/crud.service';
import { ContactMessage } from './entities/contact-message.entity';
import { CreateContactMessageDto } from './dto/create-contact-message.dto';
import { UpdateContactMessageDto } from './dto/update-contact-message.dto';

@Injectable()
export class MessagesService extends CrudService<ContactMessage> {
  constructor(@InjectRepository(ContactMessage) repo: Repository<ContactMessage>) {
    super(repo);
  }

  override create(dto: CreateContactMessageDto) {
    return super.create(this.normalize(dto));
  }

  override update(id: string, dto: UpdateContactMessageDto) {
    return super.update(id, this.normalize(dto));
  }

  private normalize(dto: CreateContactMessageDto | UpdateContactMessageDto) {
    return {
      ...dto,
      nombreCompleto: dto.nombreCompleto?.trim(),
      telefono: dto.telefono?.trim() || null,
      email: dto.email?.trim().toLowerCase(),
      asunto: dto.asunto?.trim(),
      mensaje: dto.mensaje?.trim(),
      notasInternas: dto.notasInternas?.trim() || null,
    };
  }
}
