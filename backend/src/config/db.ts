import { PrismaClient } from '@prisma/client';
import logger from './logger';

// Instantiate the Prisma Client with custom logging events
const prisma = new PrismaClient({
  log: [
    { emit: 'event', level: 'query' },
    { emit: 'event', level: 'error' },
    { emit: 'event', level: 'info' },
    { emit: 'event', level: 'warn' },
  ],
});

// Bind Prisma events to our winston logger
prisma.$on('query' as any, (e: any) => {
  logger.debug(`Query: ${e.query} | Duration: ${e.duration}ms`);
});

prisma.$on('error' as any, (e: any) => {
  logger.error(`Prisma Error: ${e.message}`);
});

prisma.$on('info' as any, (e: any) => {
  logger.info(`Prisma Info: ${e.message}`);
});

prisma.$on('warn' as any, (e: any) => {
  logger.warn(`Prisma Warning: ${e.message}`);
});

export default prisma;
