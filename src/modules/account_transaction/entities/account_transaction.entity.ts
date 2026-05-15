import { AccountTransactionDetail } from 'src/modules/account_transaction_details/entities/account_transaction_detail.entity';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
    CreateDateColumn,
} from 'typeorm';

@Entity('account_transaction')
export class AccountTransaction {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

     @Column({
    type: 'date',
    default: () => 'CURRENT_DATE',
  })
  date!: Date;



    @Column({ nullable: true })
    reference!: string;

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
    total_amount!: number;

    @Column({ nullable: true })
    description!: string;

    @CreateDateColumn()
    created_at!: Date;

    @OneToMany(
        () => AccountTransactionDetail,
        (detail) => detail.transaction,
        { cascade: true },
    )
    details!: AccountTransactionDetail[];
}