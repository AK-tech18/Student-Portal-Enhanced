import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error';
import logger from '../../config/logger';
import { env } from '../../config/env';

/**
 * Global Error Handling Middleware.
 * Catches all errors thrown in routes/controllers and formats the response.
 */
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let status = err.status || 'error';
  let errors = err.errors || undefined;

  // Log the error
  logger.error(`${statusCode} - ${message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
  if (statusCode === 500) {
    logger.error(err.stack || '');
  }

  // Handle Prisma Database Errors
  if (err.code && err.code.startsWith('P')) {
    statusCode = 400;
    status = 'fail';
    message = 'Database operation failed';
    // For unique constraint failure
    if (err.code === 'P2002') {
      statusCode = 409;
      const fields = err.meta?.target ? (err.meta.target as string[]).join(', ') : 'fields';
      message = `Unique constraint failed on: ${fields}`;
    }
  }

  res.status(statusCode).json({
    status,
    message,
    ...(errors && { errors }),
    ...(env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
