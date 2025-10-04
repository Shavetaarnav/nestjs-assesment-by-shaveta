import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { USERS, GROUPS, ROLES } from '../user/data';
import { CreateUserDto,UpdateUserDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  private users = [...USERS];

  getAll() {
    return this.users;
  }

  create(dto: CreateUserDto) {
    if (!dto.name || dto.name.length > 100) {
      throw new BadRequestException('Invalid name');
    }

    dto.roles.forEach((role:any) => {
      if (!ROLES.includes(role)) throw new BadRequestException(`Invalid role: ${role}`);
    });

    dto.groups.forEach((group:any) => {
      if (!GROUPS.includes(group)) throw new BadRequestException(`Invalid group: ${group}`);
    });

    const newUser = { id: this.users.length + 1, ...dto };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, dto: UpdateUserDto) {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new NotFoundException('User not found');

    this.users[index] = { ...this.users[index], ...dto };
    return this.users[index];
  }

  delete(id: number) {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new NotFoundException('User not found');

    const deleted = this.users.splice(index, 1);
    return { message: `User with id ${id} deleted successfully.`, deleted };
  }

  getManagedUsers(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) throw new NotFoundException('User not found');

    if (!user.roles.includes('ADMIN')) return [];

    const managed = this.users.filter(u =>
      u.groups.some((g:any) => user.groups.includes(g))
    );

    return managed;
  }
}
