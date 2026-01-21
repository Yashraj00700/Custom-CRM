import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';

const connectionString = process.env.DATABASE_URL || 'postgresql://admin:password123@localhost:5432/crm_db';
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    // Clear existing data
    await prisma.rewardLog.deleteMany();
    await prisma.task.deleteMany();
    await prisma.reward.deleteMany();
    await prisma.customer.deleteMany();
    await prisma.user.deleteMany();

    console.log('Seeding database...');

    // Create Admin User
    const hashedPassword = await bcrypt.hash('password123', 10);
    const adminUser = await prisma.user.create({
        data: {
            email: 'admin@test.com',
            password: hashedPassword,
            name: 'Admin User',
            role: 'ADMIN',
            points: 5000,
        },
    });

    // Create Employee Users
    const employee1 = await prisma.user.create({
        data: {
            email: 'john@test.com',
            password: hashedPassword,
            name: 'John Smith',
            role: 'EMPLOYEE',
            points: 1200,
        },
    });

    const employee2 = await prisma.user.create({
        data: {
            email: 'sarah@test.com',
            password: hashedPassword,
            name: 'Sarah Johnson',
            role: 'EMPLOYEE',
            points: 850,
        },
    });

    const employee3 = await prisma.user.create({
        data: {
            email: 'mike@test.com',
            password: hashedPassword,
            name: 'Mike Davis',
            role: 'EMPLOYEE',
            points: 2100,
        },
    });

    console.log('Created users');

    // Create Customers
    const customers = await prisma.customer.createMany({
        data: [
            {
                name: 'Acme Corporation',
                email: 'contact@acme.com',
                phone: '+1-555-0100',
                status: 'Customer',
                journeyStage: 'Retention',
            },
            {
                name: 'TechStart Inc',
                email: 'hello@techstart.io',
                phone: '+1-555-0101',
                status: 'Prospect',
                journeyStage: 'Decision',
            },
            {
                name: 'Global Solutions Ltd',
                email: 'info@globalsolutions.com',
                phone: '+1-555-0102',
                status: 'Lead',
                journeyStage: 'Awareness',
            },
            {
                name: 'Innovation Labs',
                email: 'team@innolabs.net',
                phone: '+1-555-0103',
                status: 'Prospect',
                journeyStage: 'Consideration',
            },
            {
                name: 'Enterprise Systems',
                email: 'sales@enterprise.com',
                phone: '+1-555-0104',
                status: 'Customer',
                journeyStage: 'Retention',
            },
            {
                name: 'Digital Ventures',
                email: 'contact@digitalv.io',
                phone: '+1-555-0105',
                status: 'Lead',
                journeyStage: 'Awareness',
            },
        ],
    });

    console.log(`Created ${customers.count} customers`);

    // Create Rewards
    const reward1 = await prisma.reward.create({
        data: {
            title: 'Amazon Gift Card ($50)',
            description: 'Digital code delivered via email',
            points: 500,
        },
    });

    const reward2 = await prisma.reward.create({
        data: {
            title: 'Extra Day Off',
            description: 'Paid leave approved by HR',
            points: 1000,
        },
    });

    const reward3 = await prisma.reward.create({
        data: {
            title: 'Lunch with CEO',
            description: '1-hour lunch session with CEO',
            points: 2000,
        },
    });

    const reward4 = await prisma.reward.create({
        data: {
            title: 'Company Swag Pack',
            description: 'Hoodie, T-shirt, Mug, and Stickers',
            points: 150,
        },
    });

    console.log('Created rewards');

    // Create Reward Logs
    await prisma.rewardLog.create({
        data: {
            userId: employee1.id,
            rewardId: reward1.id,
            approvedById: adminUser.id,
        },
    });

    await prisma.rewardLog.create({
        data: {
            userId: employee2.id,
            rewardId: reward4.id,
            // Pending approval (no approvedById)
        },
    });

    console.log('Created reward logs');

    // Create Tasks
    await prisma.task.createMany({
        data: [
            {
                title: 'Review Q1 Sales Report',
                description: 'Analyze Q1 performance metrics and prepare summary',
                assignedToId: employee1.id,
                status: 'IN_PROGRESS',
                dueDate: new Date('2026-02-15'),
            },
            {
                title: 'Update Customer Database',
                description: 'Verify and update contact information for all active clients',
                assignedToId: employee2.id,
                status: 'PENDING',
                dueDate: new Date('2026-02-20'),
            },
            {
                title: 'Prepare Marketing Materials',
                description: 'Design new brochures and update website content',
                assignedToId: employee3.id,
                status: 'COMPLETED',
                dueDate: new Date('2026-01-31'),
            },
            {
                title: 'Client Follow-up Call',
                description: 'Schedule and conduct follow-up calls with recent leads',
                assignedToId: employee1.id,
                status: 'PENDING',
                dueDate: new Date('2026-02-10'),
            },
            {
                title: 'Team Training Session',
                description: 'Organize and lead CRM training for new employees',
                assignedToId: adminUser.id,
                status: 'IN_PROGRESS',
                dueDate: new Date('2026-02-25'),
            },
        ],
    });

    console.log('Created tasks');
    console.log('✅ Database seeded successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
