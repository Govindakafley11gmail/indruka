/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prettier/prettier */
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { BookingParty } from './booking_party.entity';
import { Payment } from 'src/modules/payment/entities/payment.entity';

export enum BookingStatus {
    PENDING = 'PENDING',
    ONGOING = 'ONGOING',
    CONFIRMED = 'CONFIRMED',
    CANCELLED = 'CANCELLED',
}

export enum PaymentStatus {
    PENDING = 'PENDING',
    PARTIAL = 'PARTIAL',
    PAID = 'PAID',
}

@Entity('booking')
export class Booking {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    number_of_travellers!: number;

    @Column()
    trip_name!: string;

    @Column()
    country!: string;

    @Column({ type: 'date' })
    start_date!: Date;

    @Column({ type: 'date' })
    end_date!: Date;

    @Column({ type: 'decimal', nullable: true })
    total_price!: number;

    @Column({ type: 'decimal', default: 0 })
    paid_amount!: number;

    @Column({ type: 'decimal', default: 0 })
    due_amount!: number;

    @Column({ unique: true })
    quotation_number!: string;
    @Column({
        type: 'enum',
        enum: BookingStatus,
        default: BookingStatus.PENDING,
    })
    status!: BookingStatus;

    @Column({
        type: 'enum',
        enum: PaymentStatus,
        default: PaymentStatus.PENDING,
    })
    payment_status!: PaymentStatus;
    @OneToMany(() => BookingParty, (party) => party.booking)
    parties!: BookingParty[];

    @OneToMany(() => Payment, (payment) => payment.booking)
    payments!: Payment[];

}