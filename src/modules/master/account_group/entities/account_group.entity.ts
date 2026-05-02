import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from 'typeorm';
import { AccountType } from '../../account_type/entities/account_type.entity';


@Entity('account_group')
export class AccountGroup {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    // 📌 Group name (Cash, Bank, Receivable, Revenue, etc.)
    @Column()
    name!: string;
    @Column({ unique: true })
    code!: string;

    @OneToMany(() => AccountType, (type) => type.group)
    type!: AccountType;
}