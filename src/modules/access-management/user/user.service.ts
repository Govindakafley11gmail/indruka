/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable prettier/prettier */

import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtService } from '@nestjs/jwt';
import { Role } from '../roles/entities/role.entity';
import { Permission } from '../permissions/entities/permission.entity';
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService
  ) { }

  // 🟢 CREATE USER
async create(createUserDto: CreateUserDto) {
  try {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const { roles, permissions, ...userData } = createUserDto;

    // 🔥 fetch roles
    let roleEntities: Role[] = [];
    if (roles?.length) {
      roleEntities = await this.userRepository.manager.findBy(Role, {
        id: In(roles),
      });
    }

    // 🔥 fetch permissions
    let permissionEntities: Permission[] = [];
    if (permissions?.length) {
      permissionEntities = await this.userRepository.manager.findBy(
        Permission,
        {
          id: In(permissions),
        },
      );
    }

    const user = this.userRepository.create({
      ...userData,
      password: hashedPassword,
      roles: roleEntities,
      permissions: permissionEntities,
    });

    const savedUser = await this.userRepository.save(user);

    const { password, ...result } = savedUser;

    return {
      success: true,
      message: 'User created successfully',
      data: result,
    };
  } catch (error) {
    throw new InternalServerErrorException('Failed to create user');
  }
}

  // 🟢 GET ALL USERS
  async findAll() {
    try {
      const users = await this.userRepository.find();

      const safeUsers = users.map(({ password, ...rest }) => rest);

      return {
        success: true,
        message: 'Users fetched successfully',
        data: safeUsers,
      };
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch users');
    }
  }

  // 🟢 GET ONE USER
  async findOne(id: string) {
    try {
      const user = await this.userRepository.findOne({
        where: { id },
      });

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      const { password, ...result } = user;

      return {
        success: true,
        message: 'User fetched successfully',
        data: result,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;

      throw new InternalServerErrorException('Failed to fetch user');
    }
  }

  // 🟡 UPDATE USER
async update(id: string, updateUserDto: UpdateUserDto) {
  try {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['roles', 'permissions'],
    });

    if (!user) {
      throw new NotFoundException(`User not found`);
    }

    const { roles, permissions, password, ...rest } = updateUserDto;

    // 🔐 hash password if updated
    let hashedPassword: string | undefined;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    // 🔥 fetch roles
    let roleEntities: Role[] = [];
    if (roles?.length) {
      roleEntities = await this.userRepository.manager.findBy(Role, {
        id: In(roles),
      });
    }

    // 🔥 fetch permissions
    let permissionEntities: Permission[] = [];
    if (permissions?.length) {
      permissionEntities = await this.userRepository.manager.findBy(
        Permission,
        {
          id: In(permissions),
        },
      );
    }

    // 🔥 merge data
    Object.assign(user, {
      ...rest,
      ...(hashedPassword && { password: hashedPassword }),
      roles: roles ? roleEntities : user.roles,
      permissions: permissions ? permissionEntities : user.permissions,
    });

    const updatedUser = await this.userRepository.save(user);

    const { password: _, ...result } = updatedUser;

    return {
      success: true,
      message: `User updated successfully`,
      data: result,
    };
  } catch (error) {
    if (error instanceof NotFoundException) throw error;

    throw new InternalServerErrorException('Failed to update user');
  }
}

  // 🔴 DELETE USER
  async remove(id: string) {
    try {
      const user = await this.userRepository.findOne({
        where: { id },
      });

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      await this.userRepository.delete(id);

      return {
        success: true,
        message: `User ${id} deleted successfully`,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;

      throw new InternalServerErrorException('Failed to delete user');
    }

  }
  async login(loginDto: any) {
    const { employee_id, password } = loginDto;
    const user = await this.userRepository.findOne({
      where: { employee_id, is_active: true },
    });

    if (!user) {
      throw new NotFoundException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new NotFoundException('Invalid email or password');
    }

    const { password: _, ...result } = user;

    const payload = {
      email: user.email,
      employee_id: user.employee_id,
      name: user.name,
      identification_no: user.identification_no,
      is_verified: user.is_verified,
      is_active: user.is_active,
    };

    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_ACCESS_SECRET,
      expiresIn: '1600m',
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: '7d',
    });
    return {
      success: true,
      message: 'Login successful',
      data: {result, accessToken, refreshToken},
    };
  }


}