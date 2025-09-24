import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ){}

  async create(createUserDto: CreateUserDto): Promise<Omit<User, 'password'>>{
    const existingUser = await this.findOneByUsername(createUserDto.username);

    if (existingUser) {
      throw new ConflictException('Este nome de usuário já está em uso.');
    }
    const salt = await bcrypt.genSalt();

    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    const newUser = this.userRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    const savedUser = await this.userRepository.save(newUser);

    const { password, ...result } = savedUser;

    return result;
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }
    return user;
  }

  async findOneByUsername(username: string): Promise<User | null> {
    return this.userRepository.findOneBy({ username });
  }

  async findOneWithPassword(email: string): Promise<User | null> {
    const user = this.userRepository
      .createQueryBuilder('user') // Inicia a busca na entidade 'user'
      .where('user.email = :email', { email }) // Filtra pelo e-mail
      .addSelect('user.password') // A parte mais importante: adiciona o campo 'password' à seleção
      .getOne(); // Retorna o usuário encontrado

      return user || null;
  }

  // async remove(id: string): Promise<void> {
  //   const user = await this.findOne(id); 
  //   await this.userRepository.remove(user);
  // }
}

