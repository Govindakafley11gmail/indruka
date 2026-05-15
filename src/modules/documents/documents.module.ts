/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DocumentsService } from './documents.service';
import { DocumentsController } from './documents.controller';
import { Document } from './entities/document.entity';
import { BookingParty } from '../booking/entities/booking_party.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Document, BookingParty])],
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}