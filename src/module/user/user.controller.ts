import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Req } from '@nestjs/common';
import { UsersService } from '../user/user.service';
import { CreateUserDto ,UpdateUserDto} from './dto/user.dto';
import { PermissionGuard } from '../../guard/permission.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(PermissionGuard('CREATE'))
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @UseGuards(PermissionGuard('VIEW'))
  @Get()
  getAll() {
    return this.usersService.getAll();
  }

  @UseGuards(PermissionGuard('EDIT'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(+id, dto);
  }

  @UseGuards(PermissionGuard('DELETE'))
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.usersService.delete(+id);
  }

  @Get('managed/:id')
  getManaged(@Param('id') id: string) {
    return this.usersService.getManagedUsers(+id);
  }
}
