import { Response } from 'express';

/**
 * Standard API Response structure helper for Express.
 */
export class ApiResponse {
  /**
   * Send a successful JSON response.
   */
  static success<T>(res: Response, message: string, data?: T, statusCode = 200): Response {
    return res.status(statusCode).json({
      status: 'success',
      message,
      ...(data !== undefined && { data }),
    });
  }

  /**
   * Send an error JSON response (primarily for manually intercepted client issues).
   */
  static error(res: Response, message: string, statusCode = 400, errors?: any): Response {
    return res.status(statusCode).json({
      status: 'error',
      message,
      ...(errors && { errors }),
    });
  }
}
