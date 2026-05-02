import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateAccountGroupDto } from './dto/create-account_group.dto';
import { UpdateAccountGroupDto } from './dto/update-account_group.dto';
import { AccountGroup } from './entities/account_group.entity';

@Injectable()
export class AccountGroupService {
  constructor(
    @InjectRepository(AccountGroup)
    private readonly accountGroupRepo: Repository<AccountGroup>,
  ) {}

  // ✅ CREATE
async create(dto: CreateAccountGroupDto) {
  try {
    // 1️⃣ Get last group by code (safe ordering)
    const lastGroup = await this.accountGroupRepo
      .createQueryBuilder('accountGroup')
      .orderBy('accountGroup.code', 'DESC')
      .getOne();

    let nextNumber = 1;

    if (lastGroup?.code) {
      const match = lastGroup.code.match(/\d+$/); // extract last numbers safely

      if (match) {
        nextNumber = parseInt(match[0]) + 1;
      }
    }

    // 2️⃣ Generate code
    const code = `INDRUK${nextNumber.toString().padStart(4, '0')}`;

    // 3️⃣ Create group
    const group = this.accountGroupRepo.create({
      name: dto.name,
      code,
    });

    const saved = await this.accountGroupRepo.save(group);

    return {
      status: true,
      message: 'Account group created successfully',
      data: saved,
    };
  } catch (error) {
    throw new InternalServerErrorException(
      error || 'Failed to create account group',
    );
  }
}
  // ✅ GET ALL
  async findAll() {
    try {
      const groups = await this.accountGroupRepo.find({
        relations: ['type'],
      });

      return {
        status: true,
        message: 'Account groups fetched successfully',
        data: groups,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to fetch account groups',
      );
    }
  }

  // ✅ GET ONE
  async findOne(id: string) {
    try {
      const group = await this.accountGroupRepo.findOne({
        where: { id },
        relations: ['type'],
      });

      if (!group) {
        throw new NotFoundException('Account group not found');
      }

      return {
        status: true,
        message: 'Account group fetched successfully',
        data: group,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to fetch account group',
      );
    }
  }

  // ✅ UPDATE
  async update(id: string, dto: UpdateAccountGroupDto) {
    try {
      const group = await this.accountGroupRepo.findOneBy({ id });

      if (!group) {
        throw new NotFoundException('Account group not found');
      }

      Object.assign(group, {
        name: dto.name ?? group.name,
      });

      const updated = await this.accountGroupRepo.save(group);

      return {
        status: true,
        message: 'Account group updated successfully',
        data: updated,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to update account group',
      );
    }
  }

  // ✅ DELETE
  async remove(id: string) {
    try {
      const group = await this.accountGroupRepo.findOneBy({ id });

      if (!group) {
        throw new NotFoundException('Account group not found');
      }

      await this.accountGroupRepo.remove(group);

      return {
        status: true,
        message: 'Account group deleted successfully',
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error || 'Failed to delete account group',
      );
    }
  }
}