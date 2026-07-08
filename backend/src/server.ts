import app from './app';
import { env } from './config/env';
import logger from './config/logger';

const PORT = env.PORT || 5000;

const server = app.listen(PORT, () => {
  logger.info(`[Server]: Server is running in ${env.NODE_ENV} mode at http://localhost:${PORT}`);
});

// Handle graceful shutdown
const gracefulShutdown = () => {
  logger.info('[Server]: Shutdown signal received. Closing server...');
  server.close(() => {
    logger.info('[Server]: Server closed successfully.');
    process.exit(0);
  });

  // Force close after 10s if connections persist
  setTimeout(() => {
    logger.error('[Server]: Forcefully shutting down because connections did not close in time.');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

export default server;
