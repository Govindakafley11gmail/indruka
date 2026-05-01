/* eslint-disable prettier/prettier */
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  // 🟢 CREATE
  @Post()
  create(@Body() createPermissionDto: CreatePermissionDto) {
    return this.permissionsService.create(createPermissionDto);
  }

  // 🟢 GET ALL
  @Get()
  findAll() {
    return this.permissionsService.findAll();
  }

  // 🟢 GET ONE
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.permissionsService.findOne(id); // ✅ FIXED
  }

  // 🟡 UPDATE
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePermissionDto: UpdatePermissionDto,
  ) {
    return this.permissionsService.update(id, updatePermissionDto); // ✅ FIXED
  }

  // 🔴 DELETE
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.permissionsService.remove(id); // ✅ FIXED
  }
}