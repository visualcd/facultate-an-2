import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { profileService } from '../services/profileService';
import { jwtAuthMiddleware, JWTPayload } from '../middleware/jwtAuth';
import { profileSchemas } from '../validation/schemas';
import { ValidationError } from '../types/errors';

interface UpdateProfileBody {
  height: number;
  currentWeight: number;
  targetWeight: number;
  age?: number;
  gender?: string;
  activityLevel?: string;
}

// Authenticated request type
interface AuthenticatedRequest extends FastifyRequest {
  user: JWTPayload;
}

export async function profileRoutes(server: FastifyInstance) {
  /**
   * GET /api/profile
   * Get user profile
   */
  server.get(
    '/api/profile',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (request: AuthenticatedRequest, reply: FastifyReply) => {
      const userId = request.user.id;

      const profile = await profileService.getProfile(userId);

      if (!profile) {
        return reply.code(404).send({
          status: 'error',
          message: 'Profile not found',
        });
      }

      return reply.code(200).send({ profile });
    }
  );

  /**
   * PUT /api/profile
   * Create or update user profile
   */
  server.put<{ Body: UpdateProfileBody }>(
    '/api/profile',
    {
      preHandler: jwtAuthMiddleware,
      schema: profileSchemas.update,
    },
    async (
      request: FastifyRequest<{ Body: UpdateProfileBody }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const data = request.body;

      // Additional validation
      if (data.height && data.height <= 0) {
        throw new ValidationError('Înălțimea trebuie să fie un număr pozitiv');
      }
      if (data.currentWeight && data.currentWeight <= 0) {
        throw new ValidationError('Greutatea actuală trebuie să fie un număr pozitiv');
      }
      if (data.targetWeight && data.targetWeight <= 0) {
        throw new ValidationError('Greutatea dorită trebuie să fie un număr pozitiv');
      }

      const profile = await profileService.upsertProfile(userId, data);

      return reply.code(200).send({ profile });
    }
  );

  /**
   * GET /api/profile/bmi
   * Calculate BMI for current user
   */
  server.get(
    '/api/profile/bmi',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (request: AuthenticatedRequest, reply: FastifyReply) => {
      const userId = request.user.id;

      const profile = await profileService.getProfile(userId);

      if (!profile) {
        return reply.code(404).send({
          status: 'error',
          message: 'Profile not found. Please create a profile first.',
        });
      }

      const bmiResult = profileService.calculateBMI(
        profile.height,
        profile.currentWeight
      );

      return reply.code(200).send({ bmi: bmiResult });
    }
  );

  /**
   * GET /api/profile/macros
   * Calculate daily macronutrients for current user
   */
  server.get(
    '/api/profile/macros',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (request: AuthenticatedRequest, reply: FastifyReply) => {
      const userId = request.user.id;

      const profile = await profileService.getProfile(userId);

      if (!profile) {
        return reply.code(404).send({
          status: 'error',
          message: 'Profile not found. Please create a profile first.',
        });
      }

      const macroResult = profileService.calculateMacros(profile);

      return reply.code(200).send({ macros: macroResult });
    }
  );
}
