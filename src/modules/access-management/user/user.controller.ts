/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  SetMetadata
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import type { Response } from 'express';
export const Public = () => SetMetadata('isPublic', true);
@Controller('users') // ✅ plural (REST standard)
export class UserController {
  constructor(private readonly userService: UserService) { }

  // 🟢 CREATE USER
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }
  
  @Public()
  @Post('login')
  async login(@Body() loginDto: any, @Res() res: Response) {
    const result = await this.userService.login(loginDto);

    const token = result.data?.accessToken;
    const refreshToken = result.data?.refreshToken;

    res.cookie('access_token', token, {
      httpOnly: true,      // 🔐 prevent JS access
      secure: false,       // true in production (HTTPS)
      sameSite: 'lax',     // CSRF protection
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });
    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.send({
      success: true,
      message: 'Login successful',
      data: result.data.result
    });
  }


  // 🟢 GET ALL USERS
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  // 🟢 GET SINGLE USER
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id); // ❗ no +id (UUID fix)
  }

  // 🟡 UPDATE USER
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id, updateUserDto); // UUID
  }

  // 🔴 DELETE USER
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(id); // UUID
  }
}