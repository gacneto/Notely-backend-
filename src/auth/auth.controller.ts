import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginUserDto } from '../users/dto/login-user.dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { Request } from '@nestjs/common';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService
    ){}

    @Post('signup')
    signUp(@Body() createUserDto: CreateUserDto): Promise<void>{
        return this.authService.signUp(createUserDto);
    }

    @Post('signin')
    signIn(@Body() loginUserDto: LoginUserDto): Promise<{accessToken:string}>{
        return this.authService.signIn(loginUserDto);
    }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Get('me')
    @ApiOperation({ summary: 'Obtém os dados do usuário logado' })
    getProfile(@Request() req) {
        // req.user foi anexado pelo JwtAuthGuard
        // A senha já foi removida da entidade User quando ela foi carregada
        // na JwtStrategy, então é seguro retornar o objeto user.
        return req.user;
    }
}
