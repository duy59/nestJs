import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { RolesGuard } from '@/auth/passport/roles.strategy';
import { Roles } from '@/auth/passport/roles.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    // Đặt breakpoint tại dòng này (click vào số dòng bên trái)
    const result = this.usersService.create(createUserDto);
    return result;
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  async findAll(
    @Query() query:string,
    @Query("page") page : string,
    @Query("limit") limit : string
  ) {
    return this.usersService.findAll(query, +page , +limit) ;
  }

  @Get(':id')
  findOne(
    @Param('id') id: string
  ) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string, 
    @Body() updateUserDto: UpdateUserDto
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string
  ) {
    return this.usersService.remove(id);
  }
}
