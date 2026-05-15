/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, FindOptionsWhere } from 'typeorm';

import { CreateBookingDto, CreateBookingPartyDto } from './dto/create-booking.dto';
import { BookingUpdateDto, UpdateBookingDto, UpdateDto } from './dto/update-booking.dto';
import { Booking, BookingStatus, PaymentStatus } from './entities/booking.entity';
import { BookingParty } from './entities/booking_party.entity';
import { AccountTransaction } from '../account_transaction/entities/account_transaction.entity';
import { AccountTransactionDetail } from '../account_transaction_details/entities/account_transaction_detail.entity';
import { AccountType } from '../master/account_type/entities/account_type.entity';
import { AccountGroup } from '../master/account_group/entities/account_group.entity';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(BookingParty)
    private readonly bookingPartyRepo: Repository<BookingParty>,
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
    private readonly dataSource: DataSource,
  ) { }
  private generateQuotationNumber(): string {
    const date = new Date();
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(1000 + Math.random() * 9000);

    return `REG${yyyy}${mm}${dd}${random}`;
  }

  // ✅ CREATE BOOKING (WITH DETAILS)
  async create(createBookingDto: CreateBookingDto) {
    try {
      const data = await this.dataSource.transaction(async (manager) => {
        const { parties, ...bookingData } = createBookingDto;

        const savedBooking = manager.create(Booking, {
          ...bookingData,
          quotation_number: this.generateQuotationNumber(),
        });
        await manager.save(Booking, savedBooking);

        // 3️⃣ Save parties
        if (parties?.length) {
          const bookingParties = parties.map((p) =>
            manager.create(BookingParty, {
              ...p,
              booking: savedBooking,
            }),
          );
          await manager.save(BookingParty, bookingParties);
        }

        return await manager.findOne(Booking, {
          where: { id: savedBooking.id },
          relations: ['parties'],
        });
      });

      return {
        status: true,
        message: 'Created successfully',
        data: data
      }
    } catch (error) {
      throw new InternalServerErrorException('Failed to Book Tours');

    }

  }

  async getBookingDetails(bookingId: string) {
    console.log('boo',bookingId)
    const response = await this.bookingRepo.findOne({
      where: { id: bookingId },
      relations: ['parties'], // ← add this

    })
    return {
      status: true,
      message: 'Party fetch successfully',
      data: response,
    };
  }

  async addParty(bookingId: string, partyDto: CreateBookingPartyDto) {
    try {
      // 1️⃣ check booking exists
      const booking = await this.bookingRepo.findOne({
        where: { id: bookingId },
      });
      if (!booking) {
        throw new NotFoundException('Booking not found');
      }

      // 2️⃣ create party
      const party = this.dataSource.manager.create(BookingParty, {
        ...partyDto,
        booking: booking,
      });

      const saved = await this.dataSource.manager.save(BookingParty, party);
      booking.number_of_travellers += 1
      await this.bookingRepo.save(booking);

      return {
        status: true,
        message: 'Party added successfully',
        data: saved,
      };
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed to add party');
    }
  }
  // ✅ GET ALL BOOKINGS
async findAll(filters?: {
  user_name?: string;
  mobile_number?: string;
  email?: string;
  document_number?: string;
  quotation_number?: string;
}) {
  const where: FindOptionsWhere<BookingParty> = {};

  if (filters?.user_name) where.user_name = filters.user_name;
  if (filters?.mobile_number) where.mobile_number = filters.mobile_number;
  if (filters?.email) where.email = filters.email;
if (filters?.quotation_number) {
    where.booking = {
      quotation_number: filters.quotation_number  // ✅ nested in booking relation
    } as FindOptionsWhere<any>;
  }  if (filters?.document_number) {
    where.documents = { document_number: filters.document_number } as FindOptionsWhere<any>; // ✅ nested relation
  }

  const parties = await this.dataSource.manager.find(BookingParty, {
    where,
    relations: {
      booking: true,
      documents: true,
    },
    order: { id: 'DESC' },
  });

  // ✅ if no filter matches, return all
  if (!parties.length) {
    return await this.dataSource.manager.find(BookingParty, {
      relations: {
        booking: true,
        documents: true,
      },
      order: { id: 'DESC' },
    });
  }

  return parties;
}
  async findPartiesByBookingId(bookingId: string) {
    const parties = await this.dataSource.manager.find(BookingParty, {
      where: { booking: { id: bookingId } },
      relations: ['booking', 'documents'], // ← add this
      order: { id: 'DESC' },
    });

    // if (!parties.length) {
    //   return await this.dataSource.manager.find(BookingParty, {
    //     relations: ['booking', 'documents'], // ← add this
    //     order: { id: 'DESC' },
    //   });
    // }

    return parties;
  }


  // ✅ GET SINGLE BOOKING
  async findOne(id: string) {
    const booking = await this.bookingRepo.findOne({
      where: { id },
      relations: ['parties'],
    });

    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    return booking;
  }
  async partyupdate(id: string, updateBookingDto: BookingUpdateDto) {
    try {
      const bookingParty = await this.bookingPartyRepo.findOne({
        where: { id },
      });

      if (!bookingParty) {
        throw new NotFoundException(`Booking party with ID ${id} not found`);
      }

      Object.assign(bookingParty, updateBookingDto);

      const updated = await this.bookingPartyRepo.save(bookingParty);
      console.log('updated', updated)
      const booking = await this.bookingRepo.findOne({
        where: { id: updated.bookingId },
        relations: ['parties'],
      });

      if (!booking) {
        throw new NotFoundException('Booking not found');
      }
      booking.total_price = booking.parties.reduce((sum, party) => sum + party.amount, 0);
      await this.bookingRepo.save(booking);

      console.log('booking', booking)
      return {
        message: 'Booking party updated successfully',
        data: updated,
      };

    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      console.error(error);
      throw new InternalServerErrorException('Failed to update booking');
    }
  }
  // ✅ UPDATE BOOKING
  async update(id: string, updateBookingDto: UpdateDto) {
    try {
      const data = await this.dataSource.transaction(async (manager) => {
        const booking = await manager.findOne(Booking, {
          where: { id },
          relations: ['parties'],
        });

        if (!booking) {
          throw new NotFoundException('Booking not found');
        }

        // 1️⃣ update booking fields
        Object.assign(booking, updateBookingDto);  // ✅ was wrongly referencing `bookingData`
        const savedBooking = await manager.save(Booking, booking);

        // 2️⃣ return updated booking
        return await manager.findOne(Booking, {
          where: { id },
        });
      });

      return {
        status: true,
        message: 'Booking updated successfully',
        data,
      };
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed to update booking');
    }
  }

  //all pending booking

  async fetchAllByStatus(status: string, paymentStatus?: string) {
    const response = await this.bookingRepo.find({
      where: {
        status: status as BookingStatus,
        ...(paymentStatus && { paymentStatus: paymentStatus as PaymentStatus }),
      },
    });

    return {
      status: true,
      message: 'Bookings fetched successfully',
      data: response,
    };
  }
}