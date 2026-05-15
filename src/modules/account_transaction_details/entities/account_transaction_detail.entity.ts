import { AccountTransaction } from 'src/modules/account_transaction/entities/account_transaction.entity';
import { AccountGroup } from 'src/modules/master/account_group/entities/account_group.entity';
import { AccountType } from 'src/modules/master/account_type/entities/account_type.entity';


import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('account_transaction_detail')
export class AccountTransactionDetail {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  // 🔗 Transaction
  @ManyToOne(() => AccountTransaction, (txn) => txn.details, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'transaction_id' })
  transaction!: AccountTransaction;

  // 🔗 Account Group (RELATION)
  @ManyToOne(() => AccountGroup)
  @JoinColumn({ name: 'account_group_id' })
  account_group!: AccountGroup;

  // 🔗 Account Type (RELATION)
  @ManyToOne(() => AccountType)
  @JoinColumn({ name: 'account_type_id' })
  account_type!: AccountType;

  // 💰 Debit
  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    default: 0,
    transformer: {
      to: (v: number) => v,
      from: (v: string) => parseFloat(v),
    },
  })
  debit!: number;

  // 💰 Credit
  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
    default: 0,
    transformer: {
      to: (v: number) => v,
      from: (v: string) => parseFloat(v),
    },
  })
  credit!: number;

  @CreateDateColumn()
  created_at!: Date;
}