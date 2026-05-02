import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';

import { AccountTypeService } from './account_type.service';
import { CreateAccountTypeDto } from './dto/create-account_type.dto';
import { UpdateAccountTypeDto } from './dto/update-account_type.dto';

@Controller('account-type')
export class AccountTypeController {
  constructor(private readonly accountTypeService: AccountTypeService) {}

  // ✅ CREATE
  @Post()
  create(@Body() dto: CreateAccountTypeDto) {
    return this.accountTypeService.create(dto);
  }

  // ✅ GET ALL
  @Get()
  findAll() {
    return this.accountTypeService.findAll();
  }

  // ✅ GET ONE
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.accountTypeService.findOne(id);
  }

  // ✅ UPDATE
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateAccountTypeDto,
  ) {
    return this.accountTypeService.update(id, dto);
  }

  // ✅ DELETE
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.accountTypeService.remove(id);
  }
}