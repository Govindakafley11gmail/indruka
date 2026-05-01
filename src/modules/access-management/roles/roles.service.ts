/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import { Role } from './entities/role.entity';
import { Permission } from '../permissions/entities/permission.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private roleRepo: Repository<Role>,

    @InjectRepository(Permission)
    private permissionRepo: Repository<Permission>,
  ) {}

  // 🟢 CREATE ROLE
  async create(createRoleDto: CreateRoleDto) {
    try {
      const { permissions, ...roleData } = createRoleDto;

      let permissionEntities: Permission[] = [];

      if (permissions && permissions.length > 0) {
        permissionEntities = await this.permissionRepo.find({
          where: { id: In(permissions) },
        });
      }

      const role = this.roleRepo.create({
        ...roleData,
        permissions: permissionEntities,
      });

      const saved = await this.roleRepo.save(role);

      return {
        success: true,
        message: 'Role created successfully',
        data: saved,
      };
    } catch (error: any) {
      throw new InternalServerErrorException('Failed to create role');
    }
  }

  // 🟢 GET ALL
  async findAll() {
    try {
      const roles = await this.roleRepo.find({
        relations: ['permissions'],
      });

      return {
        success: true,
        data: roles,
      };
    } catch (error: any) {
      throw new InternalServerErrorException('Failed to fetch roles');
    }
  }

  // 🟢 GET ONE
  async findOne(id: string) {
    try {
      const role = await this.roleRepo.findOne({
        where: { id },
        relations: ['permissions'],
      });

      if (!role) {
        throw new NotFoundException('Role not found');
      }

      return {
        success: true,
        data: role,
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to fetch role');
    }
  }

  // 🟡 UPDATE
  async update(id: string, updateRoleDto: UpdateRoleDto) {
    try {
      const role = await this.roleRepo.findOne({ where: { id } });

      if (!role) {
        throw new NotFoundException('Role not found');
      }

      const { permissions, ...roleData } = updateRoleDto;

      let permissionEntities: Permission[] = [];

      if (permissions && permissions.length > 0) {
        permissionEntities = await this.permissionRepo.find({
          where: { id: In(permissions) },
        });
      }

      await this.roleRepo.save({
        ...role,
        ...roleData,
        permissions: permissionEntities,
      });

      return {
        success: true,
        message: 'Role updated successfully',
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to update role');
    }
  }

  // 🔴 DELETE
  async remove(id: string) {
    try {
      const role = await this.roleRepo.findOne({ where: { id } });

      if (!role) {
        throw new NotFoundException('Role not found');
      }

      await this.roleRepo.delete(id);

      return {
        success: true,
        message: 'Role deleted successfully',
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to delete role');
    }
  }
}