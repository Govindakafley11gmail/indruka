/* eslint-disable prettier/prettier */

import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { Payment, PaymentMethod } from './payment.entity';

@Entity('payment_details')
export class PaymentDetail {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Payment, (payment) => payment.details, {
    onDelete: 'CASCADE',
  })
  payment!: Payment;

  @Column('decimal', { precision: 10, scale: 2 })
  amount!: number;


  @Column({
    enum: PaymentMethod,
  })
  method!: PaymentMethod;

  @Column({ nullable: true })
  referenceNumber!: string; // cheque no / txn id

  @Column({ nullable: true })
  bankName!: string;
}