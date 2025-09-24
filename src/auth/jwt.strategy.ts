import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly usersService: UsersService, 
  ) {
    const secret = configService.get<string>('JWT_SECRET');

    // Verifica se a chave foi realmente encontrada.
    if (!secret) {
      throw new Error('Chave secreta JWT (JWT_SECRET) não foi encontrada no arquivo .env');
    }

    // Passa a variável 'secret' (que agora sabemos que é uma string) para a configuração.
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret, 
    });

  }

  /**
   * Este método é chamado pelo Passport DEPOIS que ele verifica com sucesso
   * que o token é válido e não expirou.
   * O 'payload' são os dados que colocamos dentro do token quando o criamos (no método `signIn`).
   * @param payload O conteúdo decodificado do token JWT. Ex: { email: 'user@email.com', sub: 'uuid-do-usuario' }
   * @returns O objeto do usuário que será anexado ao `req.user`.
   * @throws UnauthorizedException se o usuário do token não for encontrado.
   */
  async validate(payload: { sub: string; email: string }): Promise<User> {
    // Usamos o ID do usuário (geralmente chamado de 'sub' no payload do JWT)
    // para buscar o usuário no banco de dados.
    const user = await this.usersService.findOne(payload.sub);

    if (!user) {
      // Se o usuário não existe mais (ex: foi deletado), o token não é mais válido.
      throw new UnauthorizedException('Token inválido ou usuário não existe mais.');
    }

    // O objeto retornado aqui será o `req.user` em todos os seus controllers protegidos.
    // A senha já foi removida pelo `select: false` da entidade.
    return user;
  }
}