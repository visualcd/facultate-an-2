import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { analyticsService, DateRange } from '../services/analyticsService';
import { jwtAuthMiddleware, JWTPayload } from '../middleware/jwtAuth';

interface AnalyticsQuery {
  startDate?: string;
  endDate?: string;
}

export async function analyticsRoutes(server: FastifyInstance) {
  /**
   * GET /api/analytics/weight
   * Get weight progress data for the authenticated user
   */
  server.get<{ Querystring: AnalyticsQuery }>(
    '/api/analytics/weight',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Querystring: AnalyticsQuery }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { startDate, endDate } = request.query;

      let dateRange: DateRange | undefined;
      if (startDate && endDate) {
        dateRange = analyticsService.validateDateRange(startDate, endDate);
      }

      const weightData = await analyticsService.getWeightProgress(userId, dateRange);

      return reply.code(200).send({ data: weightData });
    }
  );

  /**
   * GET /api/analytics/calories
   * Get calorie progress data for the authenticated user
   */
  server.get<{ Querystring: AnalyticsQuery }>(
    '/api/analytics/calories',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Querystring: AnalyticsQuery }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { startDate, endDate } = request.query;

      let dateRange: DateRange | undefined;
      if (startDate && endDate) {
        dateRange = analyticsService.validateDateRange(startDate, endDate);
      }

      const calorieData = await analyticsService.getCalorieProgress(userId, dateRange);

      return reply.code(200).send({ data: calorieData });
    }
  );

  /**
   * GET /api/analytics/workouts
   * Get workout analytics for the authenticated user
   */
  server.get<{ Querystring: AnalyticsQuery }>(
    '/api/analytics/workouts',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Querystring: AnalyticsQuery }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { startDate, endDate } = request.query;

      let dateRange: DateRange | undefined;
      if (startDate && endDate) {
        dateRange = analyticsService.validateDateRange(startDate, endDate);
      }

      const workoutAnalytics = await analyticsService.getWorkoutAnalytics(userId, dateRange);

      return reply.code(200).send({ analytics: workoutAnalytics });
    }
  );
}
