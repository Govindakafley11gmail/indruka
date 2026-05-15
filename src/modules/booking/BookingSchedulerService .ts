// booking-scheduler.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, LessThanOrEqual } from 'typeorm';
import { Booking, BookingStatus } from './entities/booking.entity';
import { AccountTransaction } from '../account_transaction/entities/account_transaction.entity';
import { AccountTransactionDetail } from '../account_transaction_details/entities/account_transaction_detail.entity';
import { AccountType } from '../master/account_type/entities/account_type.entity';


@Injectable()
export class BookingSchedulerService {
  private readonly logger = new Logger(BookingSchedulerService.name);

  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async autoTransitionToJourney() {
    this.logger.log('Running booking → JOURNEY transition job...');

    await this.dataSource.transaction(async (manager) => {
      const bookingRepo      = manager.getRepository(Booking);
      const accTxnRepo       = manager.getRepository(AccountTransaction);
      const accDetailRepo    = manager.getRepository(AccountTransactionDetail);
      const accountTypeRepo  = manager.getRepository(AccountType);

      // ─── 1. Find eligible bookings ───────────────────────────────────────
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const bookings = await bookingRepo.find({
        where: {
          status: BookingStatus.CONFIRMED,
          start_date: LessThanOrEqual(today),
        },
      });

      if (!bookings.length) {
        this.logger.log('No bookings to transition.');
        return;
      }

      // ─── 2. Load account types ONCE (shared across all bookings) ─────────
      const [receivableType, journeyExpenseType] = await Promise.all([
        accountTypeRepo.findOne({
          where: { name: 'RECEIVABLE' },
          relations: ['group'],
        }),
        accountTypeRepo.findOne({
          // Swap to whatever account type fits your chart of accounts
          // e.g. 'JOURNEY_EXPENSE', 'COST_OF_GOODS_SOLD', 'DEFERRED_REVENUE'
          where: { name: 'REVENUE' },
          relations: ['group'],
        }),
      ]);

      if (!receivableType || !journeyExpenseType) {
        this.logger.error('Required account types not found. Aborting.');
        throw new Error('Account types missing');
      }

      // ─── 3. Process each booking ─────────────────────────────────────────
      for (const booking of bookings) {
        const totalAmount = Number(booking.total_price || 0);

        // 3a. Update booking status
        booking.status = BookingStatus.ONGOING;
        await bookingRepo.save(booking);

        // 3b. Create accounting transaction
        const txn = accTxnRepo.create({
          date:         new Date(),
          reference:    booking.id,
          total_amount: totalAmount,
          description:  `Journey started - Booking ${booking.id}`,
        });
        const savedTxn = await accTxnRepo.save(txn);

        // 3c. Create double-entry accounting details
        //
        //   On journey start:
        //   DEBIT  → Journey Expense  (cost is now being incurred)
        //   CREDIT → Receivable       (no longer just a receivable, service is rendering)
        //
        const details = [
          accDetailRepo.create({
            transaction:   savedTxn,
            account_group: journeyExpenseType.group,
            account_type:  journeyExpenseType,
            debit:         totalAmount,
            credit:        0,
          }),
          accDetailRepo.create({
            transaction:   savedTxn,
            account_group: receivableType.group,
            account_type:  receivableType,
            debit:         0,
            credit:        totalAmount,
          }),
        ];

        await accDetailRepo.save(details);

        this.logger.log(
          `Booking ${booking.id} → JOURNEY | Txn: ${savedTxn.id} | Amount: ${totalAmount}`,
        );
      }

      this.logger.log(`Transitioned ${bookings.length} booking(s) to JOURNEY.`);
    });
  }
}