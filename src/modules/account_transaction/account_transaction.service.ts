import { Injectable } from '@nestjs/common';
import { CreateAccountTransactionDto } from './dto/create-account_transaction.dto';
import { UpdateAccountTransactionDto } from './dto/update-account_transaction.dto';

@Injectable()
export class AccountTransactionService {
  create(createAccountTransactionDto: CreateAccountTransactionDto) {
    return 'This action adds a new accountTransaction';
  }

  findAll() {
    return `This action returns all accountTransaction`;
  }

  findOne(id: number) {
    return `This action returns a #${id} accountTransaction`;
  }

  update(id: number, updateAccountTransactionDto: UpdateAccountTransactionDto) {
    return `This action updates a #${id} accountTransaction`;
  }

  remove(id: number) {
    return `This action removes a #${id} accountTransaction`;
  }
}
