import { Injectable } from '@nestjs/common';
import { CreateAccountTransactionDetailDto } from './dto/create-account_transaction_detail.dto';
import { UpdateAccountTransactionDetailDto } from './dto/update-account_transaction_detail.dto';

@Injectable()
export class AccountTransactionDetailsService {
  create(createAccountTransactionDetailDto: CreateAccountTransactionDetailDto) {
    return 'This action adds a new accountTransactionDetail';
  }

  findAll() {
    return `This action returns all accountTransactionDetails`;
  }

  findOne(id: number) {
    return `This action returns a #${id} accountTransactionDetail`;
  }

  update(id: number, updateAccountTransactionDetailDto: UpdateAccountTransactionDetailDto) {
    return `This action updates a #${id} accountTransactionDetail`;
  }

  remove(id: number) {
    return `This action removes a #${id} accountTransactionDetail`;
  }
}
