import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Wraps an async Express route/middleware handler to automatically catch errors and pass them to next().
 */
export const asyncHandler = (fn: any): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
