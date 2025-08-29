import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors';
import { logger } from '../../config/logger';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Zod validation error
  if (error instanceof ZodError) {
    const details = error.errors.map(e => ({
      path: e.path.join('.'),
      message: e.message,
    }));
    logger.warn('ValidationError', { path: req.path, method: req.method, details });
    return res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      errors: details,
    });
  }

  // Domain/app errors
  if (error instanceof AppError) {
    logger.warn(`AppError: ${error.message}`, {
      statusCode: error.statusCode,
      path: req.path,
      method: req.method,
    });
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  // Fallback
  logger.error(`UnexpectedError: ${error?.message || error}`, {
    stack: error?.stack,
    path: req.path,
    method: req.method,
  });

  return res.status(500).json({
    success: false,
    message: 'Erro interno do servidor',
    ...(process.env.NODE_ENV === 'development' && { stack: error?.stack }),
  });
};
