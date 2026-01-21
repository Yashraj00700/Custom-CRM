import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CustomersService {
    constructor(private prisma: PrismaService) { }

    async create(data: Prisma.CustomerCreateInput) {
        return this.prisma.customer.create({ data });
    }

    async findAll() {
        return this.prisma.customer.findMany({
            orderBy: { updatedAt: 'desc' }
        });
    }

    async findByStage(stage: string) {
        return this.prisma.customer.findMany({
            where: { journeyStage: stage },
            orderBy: { updatedAt: 'desc' }
        });
    }

    async updateStage(id: string, stage: string) {
        return this.prisma.customer.update({
            where: { id },
            data: { journeyStage: stage }
        });
    }

    // Helper to seed data if empty
    async seedDefaults() {
        const count = await this.prisma.customer.count();
        if (count === 0) {
            const customers = [
                { name: 'Acme Corp', email: 'contact@acme.com', journeyStage: 'Awareness' },
                { name: 'Globex Inc', email: 'info@globex.com', journeyStage: 'Consideration' },
                { name: 'Soylent Corp', email: 'sales@soylent.com', journeyStage: 'Decision' },
                { name: 'Initech', email: 'support@initech.com', journeyStage: 'Retention' },
                { name: 'Umbrella Corp', email: 'secure@umbrella.com', journeyStage: 'Awareness' },
            ];

            for (const c of customers) {
                await this.prisma.customer.create({ data: c });
            }
        }
    }
}
