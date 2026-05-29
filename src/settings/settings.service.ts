import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CrudService } from '../common/crud.service';
import { SiteSetting } from './entities/site-setting.entity';
import { CreateSiteSettingDto } from './dto/create-site-setting.dto';
import { UpdateSiteSettingDto } from './dto/update-site-setting.dto';

@Injectable()
export class SettingsService extends CrudService<SiteSetting> {
  constructor(@InjectRepository(SiteSetting) repo: Repository<SiteSetting>) {
    super(repo);
  }

  override create(dto: CreateSiteSettingDto) {
    return super.create(this.normalize(dto));
  }

  override update(id: string, dto: UpdateSiteSettingDto) {
    return super.update(id, this.normalize(dto));
  }

  private normalize(dto: CreateSiteSettingDto | UpdateSiteSettingDto) {
    return {
      ...dto,
      clave: dto.clave?.trim(),
      titulo: dto.titulo?.trim(),
      valor: dto.valor?.trim(),
      descripcion: dto.descripcion?.trim() || null,
    };
  }
}
