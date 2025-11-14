import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthenticationError } from '../types/errors';

// Define JWT payload type
export interface JWTPayload {
  id: string;
  email: string;
}

// Extend @fastify/jwt types
declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: JWTPayload;
    user: JWTPayload;
  }
}

/**
 * JWT Authentication Middleware
 * Verifies JWT token and attaches user info to request
 */
export async function jwtAuthMiddleware(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    // Verify JWT token
    await request.jwtVerify();
    
    // Token payload is automatically attached to request.user by @fastify/jwt
    // The payload should contain { id, email }
    if (!request.user) {
      throw new AuthenticationError('Invalid token payload');
    }
  } catch (error) {
    throw new AuthenticationError('Invalid or expired token');
  }
}
