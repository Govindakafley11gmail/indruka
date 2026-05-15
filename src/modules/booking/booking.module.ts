/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { Booking } from './entities/booking.entity';
import { BookingParty } from './entities/booking_party.entity';
import {      Document} from '../documents/entities/document.entity'
import { BookingSchedulerService } from './BookingSchedulerService ';
@Module({
  imports: [TypeOrmModule.forFeature([Booking, BookingParty,      Document, // 🔥 REQUIRED
])],
  controllers: [BookingController],
  providers: [BookingService,    BookingSchedulerService, // ← add
],
})
export class BookingModule {}