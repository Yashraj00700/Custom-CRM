import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma, TaskStatus } from '@prisma/client';

@Injectable()
export class TasksService {
    constructor(private prisma: PrismaService) { }

    async create(data: Prisma.TaskCreateInput) {
        return this.prisma.task.create({ data });
    }

    async findAll(userId: string, role: string) {
        if (role === 'ADMIN' || role === 'HR') {
            return this.prisma.task.findMany({
                include: { assignedTo: true },
                orderBy: { createdAt: 'desc' },
            });
        }
        return this.prisma.task.findMany({
            where: { assignedToId: userId },
            include: { assignedTo: true },
            orderBy: { createdAt: 'desc' },
        });
    }

    async updateStatus(id: string, status: TaskStatus) {
        return this.prisma.task.update({
            where: { id },
            data: { status },
        });
    }
}
