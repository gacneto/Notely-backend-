import { ConflictException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginUserDto } from '../users/dto/login-user.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private jwtService: JwtService,
        private usersService: UsersService,
    ){}

    async signUp(createUserDto: CreateUserDto): Promise<void>{
        const {username, email, password} = createUserDto;

        const salt = await bcrypt.genSalt();

        const hashedPassword = await bcrypt.hash(password, salt); // vai pegar a password do usuario e gerar uma senha criptografada

        const user = this.userRepository.create({ // só vai criar uma instancia do objeto na memoria
            username,
            email,
            password: hashedPassword,
        })

        try{
            await this.userRepository.save(user); // só salva no db se passar por esse tratamento de erro
        }catch(error){
            if(error === '23505'){
                throw new ConflictException('Este e-mail já está em uso.');
            }else{
                throw new InternalServerErrorException();
            }
        }
    }

    async signIn(loginUserDto: LoginUserDto): Promise<{accessToken: string}>{
        const {email, password} = loginUserDto;

        // const user = await this.userRepository.findOne({where: {email}});


        // A busca de usuário foi alterada para o QueryBuilder pelo seguinte motivo:
        // A entidade 'User' tem a propriedade `password` configurada com `{ select: false }`
        // para segurança, o que impede que ela seja retornada em buscas normais como `findOne`.
        // Isso causava o erro no `bcrypt.compare`, pois `user.password` chegava como `undefined`.
        const user = await this.userRepository
            .createQueryBuilder('user') // 1. Inicia uma construção de query customizada.
            .where('user.email = :email', { email }) // 2. Filtra o usuário pelo e-mail.
            .addSelect('user.password') // 3. AQUI ESTÁ A MUDANÇA: Explicitamente adicionamos a seleção do campo 'password' apenas para esta operação de login.
            .getOne(); // 4. Executa a query.

        if(user && (await bcrypt.compare(password, user.password))){ // verifica se o usuario existe e compara a senha digitada corresponde com a do db que esta criptografada
            const payload = {email: user.email, sub: user.id};

            const accessToken = this.jwtService.sign(payload); // gera um token de acesso

            return {accessToken};
        }else{
            throw new UnauthorizedException('Credenciais inválidas. Por favor, verifique seu e-mail e senha.');
        }
    }

    async validateUser(email: string, pass: string): Promise<Omit<User, 'password'> | null> {
    const user = await this.usersService.findOneWithPassword(email); 

    if (user && (await bcrypt.compare(pass, user.password))) {
        const { password, ...result } = user;
        return result;
    }
    
    return null;
    }
}
