import { Controller, Get, Post, Body, Param, Delete, ParseUUIDPipe, UseGuards, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; 
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':username') 
  @ApiOperation({ summary: 'Busca o perfil público de um usuário pelo username' })
  @ApiResponse({ status: 200, description: 'Perfil do usuário.' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  async findProfile(@Param('username') username: string) {
    const user = await this.usersService.findOneByUsername(username);

    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }
    const { password, ...publicProfile } = user;

    return publicProfile;
  }
}

  // @ApiOperation({ summary: 'Cria um novo usuário (Registro)' })
  // @ApiResponse({ status: 201, description: 'Usuário criado com sucesso.' })
  // @ApiResponse({ status: 409, description: 'Nome de usuário já existe.' })
  // @Post() 
  // create(@Body() createUserDto: CreateUserDto) {
  //   return this.usersService.create(createUserDto);
  // }

  // @UseGuards(JwtAuthGuard)
  // @ApiBearerAuth()
  // @ApiOperation({ summary: 'Lista todos os usuários' })
  // @ApiResponse({ status: 200, description: 'Lista de usuários.' })
  // @Get()
  // findAll() {
  //   return this.usersService.findAll();
  // }

  // @UseGuards(JwtAuthGuard)
  // @ApiBearerAuth()
  // @ApiOperation({ summary: 'Busca um usuário pelo ID' })
  // @ApiResponse({ status: 200, description: 'Usuário encontrado.' })
  // @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  // @Get(':id')
  // findOne(@Param('id', ParseUUIDPipe) id: string) {
  //   return this.usersService.findOne(id);
  // }

  // @UseGuards(JwtAuthGuard)
  // @ApiBearerAuth()
  // @ApiOperation({ summary: 'Deleta um usuário' })
  // @ApiResponse({ status: 200, description: 'Usuário deletado com sucesso.' })
  // @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  // @Delete(':id')
  // remove(@Param('id', ParseUUIDPipe) id: string) {
  //   return this.usersService.remove(id);
  // }
