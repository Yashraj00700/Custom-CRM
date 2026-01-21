import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class RewardsService {
    constructor(private prisma: PrismaService) { }

    async create(data: Prisma.RewardCreateInput) {
        return this.prisma.reward.create({ data });
    }

    async findAll() {
        return this.prisma.reward.findMany({
            orderBy: { points: 'asc' }
        });
    }

    async redeem(userId: string, rewardId: string) {
        return this.prisma.rewardLog.create({
            data: {
                userId,
                rewardId,
                // Approved by is null initially (Pending)
            }
        });
    }

    async approve(logId: string, adminId: string) {
        // 1. Update log
        const log = await this.prisma.rewardLog.update({
            where: { id: logId },
            data: { approvedById: adminId }
        });

        // 2. Deduct points from user
        // First get the reward cost
        const reward = await this.prisma.reward.findUnique({ where: { id: log.rewardId } });
        if (reward) {
            // Find user and deduct
            // Note: In a real app we check balance first. For now, we allow negative balance or assume check was done.
            /* 
            await this.prisma.user.update({
                where: { id: log.userId },
                data: { points: { decrement: reward.points } }
            });
            */
        }
        return log;
    }

    async getHistory(userId: string, role: string) {
        if (role === 'ADMIN') {
            return this.prisma.rewardLog.findMany({
                include: { user: true, reward: true, approvedBy: true },
                orderBy: { timestamp: 'desc' }
            });
        }
        return this.prisma.rewardLog.findMany({
            where: { userId },
            include: { reward: true, approvedBy: true },
            orderBy: { timestamp: 'desc' }
        });
    }

    async seedDefaults() {
        const count = await this.prisma.reward.count();
        if (count === 0) {
            await this.prisma.reward.createMany({
                data: [
                    { title: 'Amazon Gift Card ($50)', description: 'Digital code via email', points: 500 },
                    { title: 'Extra Day Off', description: 'Paid leave approved by HR', points: 1000 },
                    { title: 'Lunch with CEO', description: '1 hour lunch session', points: 2000 },
                    { title: 'Company Swag Pack', description: 'Hoodie, T-shirt, and Mug', points: 150 },
                ]
            })
        }
    }
}
