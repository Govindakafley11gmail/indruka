/* eslint-disable prettier/prettier */
import { BookingParty } from 'src/modules/booking/entities/booking_party.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';

export enum DocumentType {
    PASSPORT = 'PASSPORT',
    VISA = 'VISA',
    OTHER = 'OTHER',
}

@Entity('traveller_document')
export class Document {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({
        type: 'enum',
        enum: DocumentType,
    })
    type!: DocumentType;

    @Column()
    file!: string;

    @Column({ nullable: true })
    document_number!: string;

    @Column({ nullable: true })
    expiry_date!: Date;

    @Column({ default: 'PENDING' })
    status!: 'PENDING' | 'VERIFIED' | 'REJECTED';

   @Column({ nullable: true })
partyId!: string; // ← explicit FK column, camelCase

@ManyToOne(() => BookingParty, (party) => party.documents, {
  onDelete: 'CASCADE',
})
@JoinColumn({ name: 'partyId' }) // ← must match the @Column name above
party!: BookingParty;
}