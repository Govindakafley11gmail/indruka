/* eslint-disable prettier/prettier */
import { Injectable, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentDetail } from './entities/paymentdetails.entity';
import { Booking, BookingStatus, PaymentStatus } from '../booking/entities/booking.entity';
import { AccountTransaction } from '../account_transaction/entities/account_transaction.entity';
import { AccountTransactionDetail } from '../account_transaction_details/entities/account_transaction_detail.entity';
import { AccountType } from '../master/account_type/entities/account_type.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,

    private readonly dataSource: DataSource,
  ) { }

  private success(message: string, data: any = null) {
    return { status: 'success', message, data };
  }

  private failure(message: string, error?: any) {
    return {
      status: 'error',
      message,
      data: null,
      ...(error && { error: error?.message || error }),
    };
  }

  async create(dto: CreatePaymentDto) {
    try {
      const data = await this.dataSource.transaction(async (manager) => {
        const paymentRepo = manager.getRepository(Payment);
        const detailRepo = manager.getRepository(PaymentDetail);
        const bookingRepo = manager.getRepository(Booking);
        const txnRepo = manager.getRepository(AccountTransaction);
        const txnDetailRepo = manager.getRepository(AccountTransactionDetail);
        const accountTypeRepo = manager.getRepository(AccountType);

        // 1️⃣ Calculate total
        const totalAmount = dto.transactionDetails.reduce(
          (sum, d) => sum + Number(d.amount),
          0,
        );

        // 2️⃣ Get booking
        const booking = await bookingRepo.findOne({
          where: { id: dto.booking_id },
        });

        if (!booking) throw new Error('Booking not found');

        // 3️⃣ Create Payment
        const payment = paymentRepo.create({
          booking: { id: dto.booking_id },
          collection_amount: totalAmount,
          collection_date: dto.collection_date,
          registration_no: dto.registration_no,
        });

        const savedPayment = await paymentRepo.save(payment);

        // 4️⃣ Save payment details
        const details = dto.transactionDetails.map((d) =>
          detailRepo.create({
            payment: savedPayment,
            amount: Number(d.amount),
            method: d.collection_mode,
            referenceNumber: d.referenceNumber,
            bankName: d.bankName,
          }),
        );

        await detailRepo.save(details);

        // 5️⃣ Update booking
        const currentPaid = Number(booking.paid_amount || 0);
        booking.paid_amount = currentPaid + totalAmount;
        booking.due_amount = Number(booking.total_price) - booking.paid_amount;

        if (booking.paid_amount === 0) {
          booking.payment_status = PaymentStatus.PENDING;
        } else if (booking.paid_amount < Number(booking.total_price)) {
          booking.status = BookingStatus.CONFIRMED;

          booking.payment_status = PaymentStatus.PARTIAL;
        } else {
          booking.status = BookingStatus.CONFIRMED;

          booking.payment_status = PaymentStatus.PAID;
        }
        await bookingRepo.save(booking);

        // 6️⃣ Accounting Transaction
        const txn = txnRepo.create({
          reference: savedPayment.id,
          description: `Payment received for booking ${booking.id}`,
          total_amount: totalAmount,
        });

        const savedTxn = await txnRepo.save(txn);

        // 7️⃣ Get Accounts
        const [cashType, receivableType] = await Promise.all([
          accountTypeRepo.findOne({ where: { name: 'CASH' }, relations: ['group'] }),
          accountTypeRepo.findOne({ where: { name: 'RECEIVABLE' }, relations: ['group'] }),
        ]);

        if (!cashType || !receivableType) {
          throw new Error('Account types not found: CASH or RECEIVABLE missing');
        }

        // 8️⃣ Double Entry
        const accDetails = [
          txnDetailRepo.create({
            transaction: savedTxn,
            account_group: cashType.group,
            account_type: cashType,
            debit: totalAmount,
            credit: 0,
          }),
          txnDetailRepo.create({
            transaction: savedTxn,
            account_group: receivableType.group,
            account_type: receivableType,
            debit: 0,
            credit: totalAmount,
          }),
        ];

        await txnDetailRepo.save(accDetails);

        // 9️⃣ Return final payment record
        return await paymentRepo.findOne({
          where: { id: savedPayment.id },
          relations: ['details', 'booking'],
        });
      });

      return this.success('Payment created successfully', data);
    } catch (error) {
      return this.failure('Failed to create payment', error);
    }
  }

async findByBookingId(bookingId: string) {
  try {
    const data = await this.paymentRepo.find({
      where: { booking: { id: bookingId } },
    });

    if (!data.length) {
      return this.failure('No payments found for this booking');
    }

    return this.success('Payments fetched successfully', data);
  } catch (error) {
    return this.failure('Failed to fetch payments', error);
  }
}

  async findOne(id: string) {
    try {
      const data = await this.paymentRepo.findOne({
        where: { id },
        relations: ['booking', 'details'],
      });

      if (!data) return this.failure(`Payment with ID "${id}" not found`);

      return this.success('Payment fetched successfully', data);
    } catch (error) {
      return this.failure('Failed to fetch payment', error);
    }
  }
  async findAll(search: string, page: number = 1, limit: number = 10) {
  try {
    const skip = (page - 1) * limit;

    const [data, total] = await this.paymentRepo.findAndCount({
      where: search
        ? { booking: { id: search } }   // or any other searchable field
        : {},
      relations: {
        booking: true,
        details: true,
      },
      skip,
      take: limit,
    });

    return this.success('Payments fetched successfully', {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return this.failure('Failed to fetch payments', error);
  }
}
}