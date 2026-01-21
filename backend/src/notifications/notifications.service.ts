import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { RealtimeGateway } from '../realtime/realtime.gateway';

@Injectable()
export class NotificationsService {
    constructor(
        private prisma: PrismaService,
        private realtimeGateway: RealtimeGateway,
    ) { }

    async create(userId: string, title: string, message: string, type: string = 'info') {
        const notification = await this.prisma.notification.create({
            data: { userId, title, message, type },
        });

        // Broadcast to user's room (assuming room name is userId)
        this.realtimeGateway.sendToRoom(userId, 'notification', notification);
        return notification;
    }

    async findAllForUser(userId: string) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async markAsRead(id: string) {
        return this.prisma.notification.update({
            where: { id },
            data: { read: true },
        });
    }
}
