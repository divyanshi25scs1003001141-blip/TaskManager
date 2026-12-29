import { PrismaClient } from '@prisma/client';
export const prisma = new PrismaClient();

export const list = ({ search, status, priority }) => prisma.task.findMany({
  where: { status, priority, title: search ? { contains: search, mode: 'insensitive' } : undefined },
  orderBy: { createdAt: 'desc' },
});
export const get = (id) => prisma.task.findUniqueOrThrow({ where: { id } });
export const create = (data) => prisma.task.create({ data });
export const update = (id, data) => prisma.task.update({ where: { id }, data });
export const remove = (id) => prisma.task.delete({ where: { id } });
