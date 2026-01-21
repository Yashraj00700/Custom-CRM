import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { ActivityService } from './activity.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('activity')
@UseGuards(AuthGuard('jwt'))
export class ActivityController {
    constructor(private readonly activityService: ActivityService) { }

    @Get()
    findAll(@Request() req) {
        if (req.user.role === 'ADMIN') {
            return this.activityService.findAll();
        }
        return this.activityService.findByUser(req.user.userId);
    }
}
