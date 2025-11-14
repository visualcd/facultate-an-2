import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { authService } from '../services/authService';
import { jwtAuthMiddleware, JWTPayload } from '../middleware/jwtAuth';
import { AuthResponse } from '../types';
import { authSchemas } from '../validation/schemas';
import { ValidationError } from '../types/errors';

interface RegisterBody {
  email: string;
  password: string;
}

interface LoginBody {
  email: string;
  password: string;
}

// Authenticated request type
interface AuthenticatedRequest extends FastifyRequest {
  user: JWTPayload;
}

export async function authRoutes(server: FastifyInstance) {
  /**
   * POST /api/auth/register
   * Register a new user
   */
  server.post<{ Body: RegisterBody }>(
    '/api/auth/register',
    {
      schema: authSchemas.register,
      config: {
        rateLimit: {
          max: 5,
          timeWindow: '15 minutes',
        },
      },
    },
    async (request: FastifyRequest<{ Body: RegisterBody }>, reply: FastifyReply) => {
      const { email, password } = request.body;

      // Additional validation
      if (!email || !password) {
        throw new ValidationError('Email și parola sunt obligatorii');
      }

      // Register user
      const user = await authService.register(email, password);

      // Generate JWT token
      const token = server.jwt.sign(
        { id: user.id, email: user.email },
        { expiresIn: '7d' }
      );

      const response: AuthResponse = {
        token,
        user,
      };

      return reply.code(201).send(response);
    }
  );

  /**
   * POST /api/auth/login
   * Login user
   */
  server.post<{ Body: LoginBody }>(
    '/api/auth/login',
    {
      schema: authSchemas.login,
      config: {
        rateLimit: {
          max: 5,
          timeWindow: '15 minutes',
        },
      },
    },
    async (request: FastifyRequest<{ Body: LoginBody }>, reply: FastifyReply) => {
      const { email, password } = request.body;

      // Additional validation
      if (!email || !password) {
        throw new ValidationError('Email și parola sunt obligatorii');
      }

      // Login user
      const user = await authService.login(email, password);

      // Generate JWT token
      const token = server.jwt.sign(
        { id: user.id, email: user.email },
        { expiresIn: '7d' }
      );

      const response: AuthResponse = {
        token,
        user,
      };

      return reply.code(200).send(response);
    }
  );

  /**
   * GET /api/auth/me
   * Get current authenticated user
   */
  server.get(
    '/api/auth/me',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (request: AuthenticatedRequest, reply: FastifyReply) => {
      // User is already attached to request by jwtAuthMiddleware
      const userId = request.user.id;

      // Get user details
      const user = await authService.getUserById(userId);

      if (!user) {
        return reply.code(404).send({
          status: 'error',
          message: 'User not found',
        });
      }

      return reply.code(200).send({ user });
    }
  );

  /**
   * POST /api/auth/logout
   * Logout user (client-side token removal)
   */
  server.post(
    '/api/auth/logout',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (request: AuthenticatedRequest, reply: FastifyReply) => {
      // JWT tokens are stateless, so logout is handled client-side
      // This endpoint exists for consistency and future enhancements
      return reply.code(200).send({
        status: 'success',
        message: 'Logged out successfully',
      });
    }
  );
}
