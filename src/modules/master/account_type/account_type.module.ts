import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AccountTypeService } from './account_type.service';
import { AccountTypeController } from './account_type.controller';

import { AccountType } from './entities/account_type.entity';
import { AccountGroup } from '../account_group/entities/account_group.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AccountType, AccountGroup])],
  controllers: [AccountTypeController],
  providers: [AccountTypeService],
})
export class AccountTypeModule {}