import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors';
import { logger } from '../../config/logger';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof AppError) {
    logger.warn(`AppError: ${error.message}`, {
      statusCode: error.statusCode,
      path: req.path,
      method: req.method,
    });

    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
    });
  }

  // Erro de validação do Zod
  if (error.name === 'ZodError') {
    logger.warn(`ValidationError: ${error.message}`, {
      path: req.path,
      method: req.method,
    });

    return res.status(422).json({
      success: false,
      message: 'Dados inválidos',
      errors: (error as any).errors,
    });
  }

  // Erro do Prisma
  if (error.name === 'PrismaClientKnownRequestError') {
    const prismaError = error as any;
    
    if (prismaError.code === 'P2002') {
      logger.warn(`DuplicateError: ${error.message}`, {
        path: req.path,
        method: req.method,
      });

      return res.status(409).json({
        success: false,
        message: 'Dados já existem no sistema',
      });
    }

    if (prismaError.code === 'P2025') {
      logger.warn(`NotFoundError: ${error.message}`, {
        path: req.path,
        method: req.method,
      });

      return res.status(404).json({
        success: false,
        message: 'Recurso não encontrado',
      });
    }
  }

  // Erro genérico
  logger.error(`UnexpectedError: ${error.message}`, {
    stack: error.stack,
    path: req.path,
    method: req.method,
  });

  return res.status(500).json({
    success: false,
    message: 'Erro interno do servidor',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  });
};
