import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class CallBack {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  contact!: string;
  @Column({nullable: true, default: 'Active'})

  status?: string;
}