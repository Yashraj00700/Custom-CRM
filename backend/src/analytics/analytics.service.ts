import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AnalyticsService {
    constructor(private prisma: PrismaService) { }

    async getDashboardStats() {
        // In a real app, these would be aggregate queries
        const totalUsers = await this.prisma.user.count();
        const totalRewards = await this.prisma.reward.count();
        const activeTasks = await this.prisma.task.count({ where: { status: 'IN_PROGRESS' } });

        // Mock revenue for now as we don't have a payments module
        const revenue = 45231.89;

        return {
            stats: [
                { label: 'Total Revenue', value: `$${revenue.toLocaleString()}`, change: '+20.1%', positive: true },
                { label: 'Total Users', value: totalUsers.toString(), change: '+12%', positive: true },
                { label: 'Active Tasks', value: activeTasks.toString(), change: '-5%', positive: false },
                { label: 'Available Rewards', value: totalRewards.toString(), change: '+2', positive: true },
            ]
        };
    }
}
