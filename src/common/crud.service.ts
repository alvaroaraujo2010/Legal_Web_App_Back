import { NotFoundException } from '@nestjs/common';
import { DeepPartial, Repository } from 'typeorm';

export abstract class CrudService<T extends { id: string }> {
  protected constructor(private readonly repo: Repository<T>) {}

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' } as any });
  }

  async findOne(id: string) {
    const row = await this.repo.findOne({ where: { id } as any });
    if (!row) throw new NotFoundException('Registro no encontrado');
    return row;
  }

  create(dto: DeepPartial<T>) {
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: string, dto: DeepPartial<T>) {
    const row = await this.findOne(id);
    Object.assign(row, dto);
    return this.repo.save(row);
  }

  async remove(id: string) {
    const row = await this.findOne(id);
    await this.repo.remove(row);
    return { ok: true };
  }
}
