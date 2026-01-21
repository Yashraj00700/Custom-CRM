import { Controller, Post, Body, UseGuards, Get, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Prisma } from '@prisma/client';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    async login(@Body() req) {
        return this.authService.login(req);
    }

    @Post('register')
    async register(@Body() userData: Prisma.UserCreateInput) {
        return this.authService.register(userData);
    }
}
