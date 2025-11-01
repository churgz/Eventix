import { PrismaClient } from '../generated/prisma';

const globalForPrisma = global as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['error', 'warn']
  });

if (!globalForPrisma.prisma) {
  globalForPrisma.prisma = prisma;
}