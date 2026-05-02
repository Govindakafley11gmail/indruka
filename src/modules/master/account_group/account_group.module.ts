import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AccountGroupService } from './account_group.service';
import { AccountGroupController } from './account_group.controller';
import { AccountGroup } from './entities/account_group.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AccountGroup])],
  controllers: [AccountGroupController],
  providers: [AccountGroupService],
  exports: [AccountGroupService], // optional but useful
})
export class AccountGroupModule {}