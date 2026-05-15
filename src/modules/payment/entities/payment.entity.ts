import { Booking } from 'src/modules/booking/entities/booking.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { PaymentDetail } from './paymentdetails.entity';

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  BANK_TRANSFER = 'BANK_TRANSFER',
  MOBILE_PAYMENT = 'MOBILE_PAYMENT',
}
export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}
@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  // 🔗 Booking relation
  @ManyToOne(() => Booking, (booking) => booking.payments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'booking_id' })
  booking!: Booking;

  @Column()
  booking_id!: string;

  // 💰 total amount for this payment transaction
  @Column('decimal', { precision: 10, scale: 2 })
  collection_amount!: number;

  // 📅 actual payment date
  @Column({ type: 'timestamp', nullable: true })
  collection_date!: Date;
  @Column()
  registration_no!: string;
  // 📊 payment status
  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PAID,
  })
  status!: PaymentStatus;

  // 🔥 NEW: payment breakdown (cash + cheque + card etc.)
  @OneToMany(() => PaymentDetail, (detail) => detail.payment, {
    cascade: true,
    eager: true,
  })
  details!: PaymentDetail[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
