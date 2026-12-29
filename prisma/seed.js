import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
if (await prisma.task.count() === 0) {
  await prisma.task.createMany({ data: [
    { title: 'Design database schema', status: 'COMPLETED', priority: 'HIGH' },
    { title: 'Build REST API', description: 'CRUD endpoints for tasks', status: 'IN_PROGRESS', priority: 'HIGH' },
    { title: 'Prepare internship presentation', priority: 'MEDIUM', dueDate: new Date('2027-01-15') },
    { title: 'Write README', priority: 'LOW' },
  ] });
}
await prisma.$disconnect();
