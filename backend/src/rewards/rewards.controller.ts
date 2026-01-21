import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { RewardsService } from './rewards.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';

@Controller('rewards')
@UseGuards(AuthGuard('jwt'))
export class RewardsController {
    constructor(private readonly rewardsService: RewardsService) { }

    @Post()
    create(@Body() createRewardDto: Prisma.RewardCreateInput) {
        // In real app, check if user is ADMIN here
        return this.rewardsService.create(createRewardDto);
    }

    @Get()
    findAll() {
        return this.rewardsService.findAll();
    }

    @Post(':id/redeem')
    redeem(@Request() req, @Param('id') id: string) {
        return this.rewardsService.redeem(req.user.userId, id);
    }

    @Post(':id/approve')
    approve(@Request() req, @Param('id') id: string) {
        // Check if admin inside service or guard, here passing ID
        return this.rewardsService.approve(id, req.user.userId);
    }

    @Get('history')
    getHistory(@Request() req) {
        return this.rewardsService.getHistory(req.user.userId, req.user.role);
    }

    @Post('seed')
    seed() {
        return this.rewardsService.seedDefaults();
    }
}
