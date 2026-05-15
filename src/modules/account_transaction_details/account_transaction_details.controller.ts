import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AccountTransactionDetailsService } from './account_transaction_details.service';
import { CreateAccountTransactionDetailDto } from './dto/create-account_transaction_detail.dto';
import { UpdateAccountTransactionDetailDto } from './dto/update-account_transaction_detail.dto';

@Controller('account-transaction-details')
export class AccountTransactionDetailsController {
  constructor(private readonly accountTransactionDetailsService: AccountTransactionDetailsService) {}

  @Post()
  create(@Body() createAccountTransactionDetailDto: CreateAccountTransactionDetailDto) {
    return this.accountTransactionDetailsService.create(createAccountTransactionDetailDto);
  }

  @Get()
  findAll() {
    return this.accountTransactionDetailsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.accountTransactionDetailsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAccountTransactionDetailDto: UpdateAccountTransactionDetailDto) {
    return this.accountTransactionDetailsService.update(+id, updateAccountTransactionDetailDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.accountTransactionDetailsService.remove(+id);
  }
}
