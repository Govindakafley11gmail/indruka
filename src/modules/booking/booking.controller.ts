/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  SetMetadata,
} from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto, CreateBookingPartyDto } from './dto/create-booking.dto';
import { BookingUpdateDto, UpdateBookingDto, UpdateDto } from './dto/update-booking.dto';
import { BookingStatus } from './entities/booking.entity';
export const Public = () => SetMetadata('isPublic', true);

@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) { }
@Public()
  // ✅ CREATE BOOKING (with parties)
  @Post()
  create(@Body() createBookingDto: CreateBookingDto) {
    return this.bookingService.create(createBookingDto);
  }

  // ✅ ADD PARTY TO BOOKING
  @Post(':bookingId/party')
  addParty(
    @Param('bookingId') bookingId: string,
    @Body() body: CreateBookingPartyDto,
  ) {
    return this.bookingService.addParty(bookingId, body);
  }

  // ✅ GET ALL BOOKINGS (with optional filters)
  @Get()
  async findAll(
    @Query('bookingId') bookingId?: string,
    @Query('name') user_name?: string,
    @Query('mobile_number') mobile_number?: string,
    @Query('email') email?: string,
    @Query('document_number') document_number?: string,
    @Query('registration_number') quotation_number?: string,  // ✅ renamed

  ) {
    if (bookingId) {
      const data = await this.bookingService.findPartiesByBookingId(bookingId);
      console.log('data', data);
      return data;
    }
    return await this.bookingService.findAll({
      user_name,
      mobile_number,
      email,
      document_number,
      quotation_number
    });
  }

  @Get('status/:status')
  async fetchAllByStatus(
    @Param('status') status: string,
    @Query('paymentStatus') paymentStatus?: string,
  ) {
    return this.bookingService.fetchAllByStatus(status, paymentStatus);
  }

  @Get(':id/booking')
async getBookingDetails(@Param('id') id: string) {
  return this.bookingService.getBookingDetails(id);
}
  // ✅ GET SINGLE BOOKING — generic :id route comes LAST among GETs
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingService.findOne(id);
  }

  // ✅ SPECIFIC PATCH ROUTES — must come BEFORE :id to avoid shadowing
  @Patch('party/:id')
  updateParty(
    @Param('id') id: string,
    @Body() updateBookingDto: BookingUpdateDto,
  ) {
    return this.bookingService.partyupdate(id, updateBookingDto);
  }

  // ✅ UPDATE BOOKING — generic :id route comes LAST among PATCHes
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateBookingDto: UpdateDto,
  ) {
    return this.bookingService.update(id, updateBookingDto);
  }
}