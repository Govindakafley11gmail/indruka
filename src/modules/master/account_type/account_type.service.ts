import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AccountType } from './entities/account_type.entity';
import { AccountGroup } from '../account_group/entities/account_group.entity';

import { CreateAccountTypeDto } from './dto/create-account_type.dto';
import { UpdateAccountTypeDto } from './dto/update-account_type.dto';

@Injectable()
export class AccountTypeService {
  constructor(
    @InjectRepository(AccountType)
    private readonly accountTypeRepo: Repository<AccountType>,

    @InjectRepository(AccountGroup)
    private readonly groupRepo: Repository<AccountGroup>,
  ) {}

  // ✅ CREATE
  async create(dto: CreateAccountTypeDto) {
    try {
      // 🔥 check group exists
      const group = await this.groupRepo.findOneBy({
        id: dto.groupId,
      });

      if (!group) {
        throw new NotFoundException('Account group not found');
      }

      const type = this.accountTypeRepo.create({
        name: dto.name,
        group, // ✅ relation assigned correctly
      });

      const saved = await this.accountTypeRepo.save(type);

      return {
        status: true,
        message: 'Account type created successfully',
        data: saved,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to create account type',
      );
    }
  }

  // ✅ GET ALL
  async findAll() {
    try {
      const types = await this.accountTypeRepo.find({
        relations: ['group'], // 🔥 FIXED (was groups)
      });

      return {
        status: true,
        message: 'Account types fetched successfully',
        data: types,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to fetch account types',
      );
    }
  }

  // ✅ GET ONE
  async findOne(id: string) {
    try {
      const type = await this.accountTypeRepo.findOne({
        where: { id },
        relations: ['group'], // 🔥 FIXED
      });

      if (!type) {
        throw new NotFoundException('Account type not found');
      }

      return {
        status: true,
        message: 'Account type fetched successfully',
        data: type,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to fetch account type',
      );
    }
  }

  // ✅ UPDATE
  async update(id: string, dto: UpdateAccountTypeDto) {
    try {
      const type = await this.accountTypeRepo.findOne({
        where: { id },
        relations: ['group'],
      });

      if (!type) {
        throw new NotFoundException('Account type not found');
      }

      type.name = dto.name ?? type.name;

      // optional: update group if provided
      if (dto.groupId) {
        const group = await this.groupRepo.findOneBy({
          id: dto.groupId,
        });

        if (!group) {
          throw new NotFoundException('Account group not found');
        }

        type.group = group;
      }

      const updated = await this.accountTypeRepo.save(type);

      return {
        status: true,
        message: 'Account type updated successfully',
        data: updated,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to update account type',
      );
    }
  }

  // ✅ DELETE
  async remove(id: string) {
    try {
      const type = await this.accountTypeRepo.findOneBy({ id });

      if (!type) {
        throw new NotFoundException('Account type not found');
      }

      await this.accountTypeRepo.remove(type);

      return {
        status: true,
        message: 'Account type deleted successfully',
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to delete account type',
      );
    }
  }
}