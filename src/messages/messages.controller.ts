import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { MessagesService } from './messages.service';
import { CreateContactMessageDto } from './dto/create-contact-message.dto';
import { UpdateContactMessageDto } from './dto/update-contact-message.dto';
import { ContactMessage } from './entities/contact-message.entity';

@ApiTags('admin messages')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('admin/messages')
export class MessagesController {
  constructor(private readonly service: MessagesService) {}

  @Get()
  @ApiOkResponse({ type: [ContactMessage] })
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @ApiCreatedResponse({ type: ContactMessage })
  create(@Body() dto: CreateContactMessageDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiOkResponse({ type: ContactMessage })
  update(@Param('id') id: string, @Body() dto: UpdateContactMessageDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
