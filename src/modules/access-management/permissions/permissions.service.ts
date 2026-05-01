/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Permission } from './entities/permission.entity';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private permissionRepo: Repository<Permission>,
  ) {}

  // 🟢 CREATE
  async create(createPermissionDto: CreatePermissionDto) {
    try {
      const permission = this.permissionRepo.create(createPermissionDto);
      const saved = await this.permissionRepo.save(permission);

      return {
        success: true,
        message: 'Permission created successfully',
        data: saved,
      };
    } catch (error: any) {
      throw new InternalServerErrorException('Failed to create permission');
    }
  }

  // 🟢 GET ALL
  async findAll() {
    try {
      const data = await this.permissionRepo.find();

      return {
        success: true,
        data,
      };
    } catch (error: any) {
      throw new InternalServerErrorException('Failed to fetch permissions');
    }
  }

  // 🟢 GET ONE
  async findOne(id: string) {
    try {
      const permission = await this.permissionRepo.findOne({
        where: { id },
      });

      if (!permission) {
        throw new NotFoundException('Permission not found');
      }

      return {
        success: true,
        data: permission,
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to fetch permission');
    }
  }

  // 🟡 UPDATE
  async update(id: string, updatePermissionDto: UpdatePermissionDto) {
    try {
      const permission = await this.permissionRepo.findOne({
        where: { id },
      });

      if (!permission) {
        throw new NotFoundException('Permission not found');
      }

      await this.permissionRepo.update(id, updatePermissionDto);

      return {
        success: true,
        message: 'Permission updated successfully',
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to update permission');
    }
  }

  // 🔴 DELETE
  async remove(id: string) {
    try {
      const permission = await this.permissionRepo.findOne({
        where: { id },
      });

      if (!permission) {
        throw new NotFoundException('Permission not found');
      }

      await this.permissionRepo.delete(id);

      return {
        success: true,
        message: 'Permission deleted successfully',
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to delete permission');
    }
  }
}