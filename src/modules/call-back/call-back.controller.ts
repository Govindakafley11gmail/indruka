import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, Res, SetMetadata } from '@nestjs/common';
import type { Response } from 'express';
import { CallBackService } from './call-back.service';
import { CreateCallBackDto } from './dto/create-call-back.dto';
import { UpdateCallBackDto } from './dto/update-call-back.dto';
export const Public = () => SetMetadata('isPublic', true);

@Controller('call-back')
export class CallBackController {
  constructor(private readonly callBackService: CallBackService) { }
  @Public()
  @Post()
  async create(@Body() createCallBackDto: CreateCallBackDto, @Res() res: Response) {
    const response = await this.callBackService.create(createCallBackDto);
    return res.status(response.status).json(response);
  }

  @Get()
  async findAll(@Res() res: Response) {
    const response = await this.callBackService.findAll();
    return res.status(response.status).json(response);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    const response = await this.callBackService.findOne(+id);
    return res.status(response.status).json(response);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateCallBackDto: UpdateCallBackDto, @Res() res: Response) {
    const response = await this.callBackService.update(+id, updateCallBackDto);
    return res.status(response.status).json(response);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    const response = await this.callBackService.remove(+id);
    return res.status(response.status).json(response);
  }
}