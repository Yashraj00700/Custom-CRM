import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ActivityService {
    constructor(private prisma: PrismaService) { }

    async log(userId: string, action: string, details?: string, entityId?: string) {
        return this.prisma.activity.create({
            data: {
                userId,
                action,
                details,
                entityId,
            },
        });
    }

    async findAll() {
        return this.prisma.activity.findMany({
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { name: true, email: true } } },
            take: 50,
        });
    }

    async findByUser(userId: string) {
        return this.prisma.activity.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 20,
        });
    }
}
