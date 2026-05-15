import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AccountTransactionDetailsService } from './account_transaction_details.service';
import { AccountTransactionDetailsController } from './account_transaction_details.controller';

import { AccountTransactionDetail } from './entities/account_transaction_detail.entity';
import { AccountTransaction } from '../account_transaction/entities/account_transaction.entity';
import { AccountGroup } from '../master/account_group/entities/account_group.entity';
import { AccountType } from '../master/account_type/entities/account_type.entity';


@Module({
  imports: [
    TypeOrmModule.forFeature([
      AccountTransactionDetail,
      AccountTransaction,
      AccountGroup,
      AccountType,
    ]),
  ],
  controllers: [AccountTransactionDetailsController],
  providers: [AccountTransactionDetailsService],
})
export class AccountTransactionDetailsModule {}