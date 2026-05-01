/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { CategoryModule } from './category/category.module';

@Module({
  imports: [CategoryModule]
})
export class MasterModule {}
