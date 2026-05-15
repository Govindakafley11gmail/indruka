import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('contacts')
export class Contact {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  firstName!: string;          // "First Name *"

  @Column({ length: 100 })
  lastName!: string;           // "Last Name *"

  @Column({ length: 150 })
  email!: string;              // "Email Address *"

  @Column({ length: 20, nullable: true })
  phone!: string;              // "Phone / WhatsApp"

  @Column({ type: 'int', nullable: true })
  numberOfTravellers!: number; // "Number of Travellers" (Select dropdown)

  @Column({ type: 'int', nullable: true })
  tripDuration!: number;       // "Trip Duration" (Select dropdown)

  @Column({ type: 'date', nullable: true })
  plannedArrivalDate!: Date;   // "Planned Arrival Date" dd/mm/yyyy

  @Column({ type: 'text' })
  message!: string;  
            // "Your Message *"
  @Column({ type: 'text', nullable: true })
  status!: string;      

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}