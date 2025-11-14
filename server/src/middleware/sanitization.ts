import { FastifyRequest, FastifyReply } from 'fastify';
import { ValidationError } from '../types/errors';
import { securityConfig } from '../config/security';

/**
 * Sanitize string input to prevent SQL injection and XSS attacks
 * Note: This is a defense-in-depth measure. Prisma ORM already protects against SQL injection.
 */
function sanitizeString(value: string, fieldName?: string): string {
  if (typeof value !== 'string') {
    return value;
  }

  // Skip sanitization for password fields (they should be hashed anyway)
  // and notes fields (users should be able to write freely)
  const skipFields = ['password', 'notes', 'instructions'];
  if (fieldName && skipFields.includes(fieldName)) {
    return value;
  }

  // Check for SQL injection patterns (only in non-password fields)
  for (const pattern of securityConfig.sanitization.sqlInjectionPatterns) {
    if (pattern.test(value)) {
      throw new ValidationError('Invalid input detected');
    }
  }

  // Check for XSS patterns
  for (const pattern of securityConfig.sanitization.xssPatterns) {
    if (pattern.test(value)) {
      throw new ValidationError('Invalid input detected');
    }
  }

  return value;
}

/**
 * Recursively sanitize an object's string values
 */
function sanitizeObject(obj: any, parentKey?: string): any {
  if (obj === null || obj === undefined) {
    return obj;
  }

  if (typeof obj === 'string') {
    return sanitizeString(obj, parentKey);
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeObject(item, parentKey));
  }

  if (typeof obj === 'object') {
    const sanitized: any = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        sanitized[key] = sanitizeObject(obj[key], key);
      }
    }
    return sanitized;
  }

  return obj;
}

/**
 * Input Sanitization Middleware
 * Sanitizes request body, query, and params to prevent injection attacks
 * 
 * Note: Prisma ORM already provides protection against SQL injection through
 * parameterized queries, but this adds an extra layer of defense
 */
export async function sanitizationMiddleware(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    // Sanitize body
    if (request.body) {
      request.body = sanitizeObject(request.body);
    }

    // Sanitize query parameters
    if (request.query) {
      request.query = sanitizeObject(request.query);
    }

    // Sanitize URL parameters
    if (request.params) {
      request.params = sanitizeObject(request.params);
    }
  } catch (error) {
    if (error instanceof ValidationError) {
      throw error;
    }
    throw new ValidationError('Input sanitization failed');
  }
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 * Minimum 8 characters, at least one letter and one number
 */
export function isValidPassword(password: string): boolean {
  if (password.length < 8) {
    return false;
  }
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  return hasLetter && hasNumber;
}
