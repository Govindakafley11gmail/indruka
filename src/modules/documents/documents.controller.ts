/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFile,
  UseInterceptors,
  Res,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { DocumentsService } from './documents.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { multerConfig } from 'src/multer/multer.config';
import { existsSync, createReadStream } from 'fs';
import { join } from 'path';
import type { Response } from 'express';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) { }

  // 📤 UPLOAD FILE + SAVE DOCUMENT
  @Post()
  @UseInterceptors(FileInterceptor('file', multerConfig))
  uploadDocument(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: CreateDocumentDto,
  ) {
      const normalizedPath = file.path.replace(/\\/g, '/'); // ✅ FIX

    return this.documentsService.create(body, normalizedPath);

  }
 
  // 📄 GET ALL
  @Get()
  findAll() {
    return this.documentsService.findAll();
  }

  @Get('party:partyId')
  findAllByParty(@Param('partyId') partyId: string) {
    return this.documentsService.findAllByPartyId(partyId);
  }

  @Get(':id/download')
  async downloadFile(@Param('id') id: string, @Res() res: Response) {
    const doc = await this.documentsService.findOne(id);

    if (!doc || !doc.data.file) {
      return res.status(404).json({ message: 'File not found in DB' });
    }

    const filePath = join(process.cwd(), doc.data.file);

    if (!existsSync(filePath)) {
      return res.status(404).json({ message: 'File not found in storage' });
    }

    const fileStream = createReadStream(filePath);

    res.set({
      'Content-Disposition': `attachment`,
      'Content-Type': 'application/octet-stream',
    });

    fileStream.pipe(res);
  
  }

  // 📄 GET ONE
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.documentsService.findOne(id);
  }

  // ✏️ UPDATE
  @Patch(':id')
  @UseInterceptors(FileInterceptor('file', multerConfig))
  update(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any,
  ) {
    return this.documentsService.update(id, body, file);

  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.documentsService.remove(id);
  }
}