import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AccountTransactionService } from './account_transaction.service';
import { CreateAccountTransactionDto } from './dto/create-account_transaction.dto';
import { UpdateAccountTransactionDto } from './dto/update-account_transaction.dto';

@Controller('account-transaction')
export class AccountTransactionController {
  constructor(private readonly accountTransactionService: AccountTransactionService) {}

  @Post()
  create(@Body() createAccountTransactionDto: CreateAccountTransactionDto) {
    return this.accountTransactionService.create(createAccountTransactionDto);
  }

  @Get()
  findAll() {
    return this.accountTransactionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.accountTransactionService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAccountTransactionDto: UpdateAccountTransactionDto) {
    return this.accountTransactionService.update(+id, updateAccountTransactionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.accountTransactionService.remove(+id);
  }
}
