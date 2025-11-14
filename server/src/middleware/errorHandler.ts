import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { AppError, ValidationError, DatabaseError, ConflictError } from '../types/errors';

interface PrismaError extends Error {
  code?: string;
  meta?: {
    target?: string[];
    cause?: string;
  };
}

export const errorHandler = (
  error: FastifyError | Error,
  request: FastifyRequest,
  reply: FastifyReply
) => {
  // Log error with context
  request.log.error({
    err: error,
    url: request.url,
    method: request.method,
    userId: (request as any).user?.id,
  }, 'Request error');

  // Handle custom application errors
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      status: 'error',
      message: error.message,
      ...(error.details && { details: error.details }),
    });
  }

  // Handle Prisma errors
  const prismaError = error as PrismaError;
  if (prismaError.name === 'PrismaClientKnownRequestError') {
    switch (prismaError.code) {
      case 'P2002':
        // Unique constraint violation
        const target = prismaError.meta?.target?.[0] || 'câmp';
        return reply.status(409).send({
          status: 'error',
          message: `Există deja o înregistrare cu acest ${target}`,
        });
      
      case 'P2025':
        // Record not found
        return reply.status(404).send({
          status: 'error',
          message: 'Înregistrarea nu a fost găsită',
        });
      
      case 'P2003':
        // Foreign key constraint violation
        return reply.status(400).send({
          status: 'error',
          message: 'Operația nu poate fi completată din cauza dependențelor',
        });
      
      default:
        return reply.status(400).send({
          status: 'error',
          message: 'Operația cu baza de date a eșuat',
        });
    }
  }

  if (prismaError.name === 'PrismaClientValidationError') {
    return reply.status(400).send({
      status: 'error',
      message: 'Date invalide furnizate',
    });
  }

  // Handle Fastify validation errors
  if ('validation' in error && error.validation) {
    return reply.status(400).send({
      status: 'error',
      message: 'Validare eșuată',
      details: error.validation,
    });
  }

  // Handle rate limit errors
  if ('statusCode' in error && error.statusCode === 429) {
    return reply.status(429).send({
      statusCode: 429,
      error: 'Too Many Requests',
      message: error.message || 'Rate limit exceeded. Please try again later.',
      ...(('retryAfter' in error) && { retryAfter: error.retryAfter }),
    });
  }

  // Handle JWT errors
  if (error.name === 'JsonWebTokenError') {
    return reply.status(401).send({
      status: 'error',
      message: 'Token invalid',
    });
  }

  if (error.name === 'TokenExpiredError') {
    return reply.status(401).send({
      status: 'error',
      message: 'Token expirat. Vă rugăm autentificați-vă din nou.',
    });
  }

  // Log unexpected errors
  if (!(error instanceof AppError)) {
    request.log.error({
      err: error,
      stack: error.stack,
    }, 'Unexpected error');
  }

  // Default error response
  return reply.status(500).send({
    status: 'error',
    message: 'A apărut o eroare internă. Vă rugăm încercați din nou.',
  });
};
