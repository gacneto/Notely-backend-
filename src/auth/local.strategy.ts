import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User } from '../users/entities/user.entity';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    // Aqui, podemos customizar os nomes dos campos que o Passport espera.
    // Por padrão, ele espera "username" e "password".
    // Como estamos usando email, informamos isso aqui.
    super({ usernameField: 'email' });
  }

  /**
   * Este método é chamado automaticamente pelo Passport quando o AuthGuard('local') é acionado.
   * Ele recebe os campos (neste caso, 'email' e 'password') do corpo da requisição.
   * @param email O e-mail enviado pelo usuário.
   * @param password A senha em texto puro enviada pelo usuário.
   * @returns O objeto do usuário se a validação for bem-sucedida.
   * @throws UnauthorizedException se as credenciais forem inválidas.
   */
  async validate(email: string, password: string): Promise<Omit<User, 'password'>> {
    // Usamos o método do nosso AuthService que criamos para validar as credenciais.
    // No seu caso, a lógica está dentro do `signIn`, vamos adaptá-la aqui.
    const user = await this.authService.validateUser(email, password); // Você precisará ter este método no seu AuthService

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }
    
    // O que for retornado aqui será anexado ao objeto `req.user` pelo Passport.
    return user;
  }
}