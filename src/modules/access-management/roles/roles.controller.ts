import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  // 🟢 CREATE ROLE
  @Post()
  create(@Body() createRoleDto: CreateRoleDto) {
    return this.rolesService.create(createRoleDto);
  }

  // 🟢 GET ALL ROLES
  @Get()
  findAll() {
    return this.rolesService.findAll();
  }

  // 🟢 GET ONE ROLE
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rolesService.findOne(id); // ✅ FIXED
  }

  // 🟡 UPDATE ROLE
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto) {
    return this.rolesService.update(id, updateRoleDto); // ✅ FIXED
  }

  // 🔴 DELETE ROLE
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rolesService.remove(id); // ✅ FIXED
  }
}
