/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { CategoryModule } from './category/category.module';
import { AccountGroupModule } from './account_group/account_group.module';
import { AccountTypeModule } from './account_type/account_type.module';

@Module({
  imports: [CategoryModule, AccountGroupModule, AccountTypeModule]
})
export class MasterModule {}
