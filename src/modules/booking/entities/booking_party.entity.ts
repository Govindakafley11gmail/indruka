/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Booking } from './booking.entity';
import { Document } from '../../documents/entities/document.entity';

@Entity('booking_party')
export class BookingParty {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  user_name!: string;

  @Column()
  mobile_number!: string;

  @Column()
  email!: string;

  @Column({ default: 1 })
  adults!: number;

  // 🔥 FK column
  @Column()
  bookingId!: string;

  @Column({ nullable: true })
  amount!: number;  

  // 🔥 Proper relation mapping
  @ManyToOne(() => Booking, (booking) => booking.parties, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'bookingId' })
  booking!: Booking;

  @OneToMany(() => Document, (doc) => doc.party)
  documents!: Document[];
}