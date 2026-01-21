import { Controller, Get, Post, Body, Patch, Param, UseGuards, Request } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Prisma, TaskStatus } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'))
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Post()
    create(@Body() createTaskDto: Prisma.TaskCreateInput) {
        return this.tasksService.create(createTaskDto);
    }

    @Get()
    findAll(@Request() req) {
        return this.tasksService.findAll(req.user.userId, req.user.role);
    }

    @Patch(':id/status')
    updateStatus(@Param('id') id: string, @Body('status') status: TaskStatus) {
        return this.tasksService.updateStatus(id, status);
    }
}
