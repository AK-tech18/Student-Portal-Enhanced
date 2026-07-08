import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import path from 'path';
import routes from './routes';
import { errorHandler } from './common/middleware/error.middleware';
import { setupSwagger } from './config/swagger';
import { requestLogger } from './common/middleware/request-logger.middleware';
import { rateLimiter } from './common/middleware/rate-limiter.middleware';
import prisma from './config/db';

const app: Application = express();

// Standard middleware
app.use(helmet());
app.use(cors({
  origin: '*', // Customize this as needed for production
  credentials: true,
}));
app.use(compression());
app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup static serving for uploads
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Setup Swagger Documentation
setupSwagger(app);

// Mounting api routes
app.use('/api', rateLimiter, routes);

// Health check route
app.get('/health', async (req: Request, res: Response) => {
  let dbStatus = 'UP';
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    dbStatus = 'DOWN';
  }

  res.status(dbStatus === 'UP' ? 200 : 503).json({
    status: dbStatus === 'UP' ? 'UP' : 'DOWN',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    nodeVersion: process.version,
    uptime: process.uptime(),
    cpuUsage: process.cpuUsage(),
    memoryUsage: process.memoryUsage(),
    database: dbStatus,
  });
});

// Readiness probe
app.get('/ready', async (req: Request, res: Response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'READY' });
  } catch {
    res.status(503).json({ status: 'NOT_READY', message: 'Database connection failed' });
  }
});

// Metrics endpoint
app.get('/metrics', (req: Request, res: Response) => {
  res.status(200).json({
    uptimeSeconds: process.uptime(),
    memory: process.memoryUsage(),
    cpu: process.cpuUsage(),
    resourceUsage: process.resourceUsage ? process.resourceUsage() : null,
  });
});

// Fallback for page not found
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} does not exist`,
  });
});

// Global Error Handler
app.use(errorHandler);

export default app;
