import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SettingsService } from './settings.service';
import { CreateSiteSettingDto } from './dto/create-site-setting.dto';
import { UpdateSiteSettingDto } from './dto/update-site-setting.dto';
import { SiteSetting } from './entities/site-setting.entity';

@ApiTags('admin settings')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('admin/settings')
export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  @Get()
  @ApiOkResponse({ type: [SiteSetting] })
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @ApiCreatedResponse({ type: SiteSetting })
  create(@Body() dto: CreateSiteSettingDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiOkResponse({ type: SiteSetting })
  update(@Param('id') id: string, @Body() dto: UpdateSiteSettingDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
