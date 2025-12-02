import { Body, Controller, Post, UseGuards, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './decorators/public.decorator';
import { JwtRefreshGuard } from './guards/jwt-refresh.guard';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {}
    

    @Post('sign-up')
    @Public()
    async signUp(@Body() user) {
        return await this.authService.signUp(user);
    }

    @Post('log-in')
    @Public()
    async login(@Body() user) {
        return await this.authService.logIn(user);
    }

    @Post('log-out')
    @HttpCode(HttpStatus.OK)
    async logOut() {
        return { message: 'Logged out successfully' };
    }

    @Post('refresh')
    @Public()
    @UseGuards(JwtRefreshGuard)
    async refresh(@Body() body) {
        return await this.authService.refreshToken(body.id, body.email);
    }

}