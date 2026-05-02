import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { AccountGroup } from '../../account_group/entities/account_group.entity';

@Entity('account_type')
export class AccountType {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  // 📌 Type name: ASSET, LIABILITY, INCOME, EXPENSE
  @Column({ unique: true })
  name!: string;

  // 🔗 One type → many groups
  @ManyToOne(() => AccountGroup, (group) => group.type, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'group_id' })
  group!: AccountGroup;
}