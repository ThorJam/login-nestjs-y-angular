import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LogInDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config'; // Importar ConfigService

@Injectable()
export class AuthService {

  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService, 
    private readonly configService: ConfigService, // Inyectar ConfigService
  ) {}

  async getTokens(userId: string, email: string): Promise<{ token: string; refreshToken: string }> {
    const [token, refreshToken] = await Promise.all([
      this.jwtService.sign(
        { sub: userId,email },
        {
          secret: this.configService.get<string>('JWT_SECRET'), // Usar ConfigService
          expiresIn: '3s',
        },
      ),
      this.jwtService.sign(
        { sub: userId,email },
        {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'), // Usar ConfigService
          expiresIn: '7d',
        },
      ),
    ]);
    
    return {
      token,
      refreshToken,
    };
  }
  
  async logIn(logIn: LogInDto) {
    const user = await this.usersService.findByEmail(logIn.email);
    if (user && (await bcrypt.compare(logIn.password, user.password))) {
      const tokens = await this.getTokens(user._id.toString(), user.email.toString());
      return { id:user._id.toString(), email:user.email, token:tokens.token, refreshToken:tokens.refreshToken};
    }
    throw new UnauthorizedException('Please check your login credentials');
  }

  async signUp(user){    
    const newUser = await this.usersService.create({email: user.email, password: await bcrypt.hash(user.password, 10)});
    const tokens = await this.getTokens(newUser._id.toString(), newUser.email);
    return { id:newUser._id.toString(), email:newUser.email, token:tokens.token, refreshToken:tokens.refreshToken};
  }

  async refreshToken( id: string, email: string) {
    const tokens = await this.getTokens(id, email);
    return { id, email, token:tokens.token, refreshToken:tokens.refreshToken};
  }
}
