import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { workoutService, WorkoutInput, WorkoutUpdate, WorkoutFilters } from '../services/workoutService';
import { jwtAuthMiddleware, JWTPayload } from '../middleware/jwtAuth';
import { workoutSchemas } from '../validation/schemas';
import { ValidationError } from '../types/errors';

// Authenticated request type
interface AuthenticatedRequest extends FastifyRequest {
  user: JWTPayload;
}

interface CreateWorkoutBody {
  date: string;
  exerciseName: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  notes?: string;
}

interface UpdateWorkoutBody {
  date?: string;
  exerciseName?: string;
  sets?: number;
  reps?: number;
  weight?: number;
  duration?: number;
  notes?: string;
}

interface GetWorkoutsQuery {
  startDate?: string;
  endDate?: string;
  exerciseName?: string;
}

interface GetStatsQuery {
  startDate?: string;
  endDate?: string;
}

interface WorkoutParams {
  id: string;
}

export async function workoutRoutes(server: FastifyInstance) {
  /**
   * GET /api/workouts
   * Get all workouts for the authenticated user
   */
  server.get<{ Querystring: GetWorkoutsQuery }>(
    '/api/workouts',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Querystring: GetWorkoutsQuery }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { startDate, endDate, exerciseName } = request.query;

      const filters: WorkoutFilters = {};
      if (startDate) filters.startDate = startDate;
      if (endDate) filters.endDate = endDate;
      if (exerciseName) filters.exerciseName = exerciseName;

      const workouts = await workoutService.getWorkouts(userId, filters);

      return reply.code(200).send({ workouts });
    }
  );

  /**
   * POST /api/workouts
   * Create a new workout
   */
  server.post<{ Body: CreateWorkoutBody }>(
    '/api/workouts',
    {
      preHandler: jwtAuthMiddleware,
      schema: workoutSchemas.create,
    },
    async (
      request: FastifyRequest<{ Body: CreateWorkoutBody }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const data = request.body;

      // Additional validation
      if (!data.date || !data.exerciseName || !data.sets || !data.reps) {
        throw new ValidationError('Câmpurile obligatorii lipsesc');
      }

      const workout = await workoutService.createWorkout(userId, data);

      return reply.code(201).send({ workout });
    }
  );

  /**
   * GET /api/workouts/:id
   * Get a specific workout by ID
   */
  server.get<{ Params: WorkoutParams }>(
    '/api/workouts/:id',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Params: WorkoutParams }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { id } = request.params;

      const workout = await workoutService.getWorkoutById(id, userId);

      return reply.code(200).send({ workout });
    }
  );

  /**
   * PUT /api/workouts/:id
   * Update a workout
   */
  server.put<{ Params: WorkoutParams; Body: UpdateWorkoutBody }>(
    '/api/workouts/:id',
    {
      preHandler: jwtAuthMiddleware,
      schema: workoutSchemas.update,
    },
    async (
      request: FastifyRequest<{ Params: WorkoutParams; Body: UpdateWorkoutBody }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { id } = request.params;
      const data = request.body;

      const workout = await workoutService.updateWorkout(id, userId, data);

      return reply.code(200).send({ workout });
    }
  );

  /**
   * DELETE /api/workouts/:id
   * Delete a workout
   */
  server.delete<{ Params: WorkoutParams }>(
    '/api/workouts/:id',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Params: WorkoutParams }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { id } = request.params;

      await workoutService.deleteWorkout(id, userId);

      return reply.code(200).send({ 
        status: 'success',
        message: 'Workout deleted successfully' 
      });
    }
  );

  /**
   * GET /api/workouts/stats
   * Get workout statistics for the authenticated user
   */
  server.get<{ Querystring: GetStatsQuery }>(
    '/api/workouts/stats',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Querystring: GetStatsQuery }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { startDate, endDate } = request.query;

      let dateRange;
      if (startDate && endDate) {
        dateRange = {
          startDate: new Date(startDate),
          endDate: new Date(endDate),
        };
      }

      const stats = await workoutService.getStats(userId, dateRange);

      return reply.code(200).send({ stats });
    }
  );
}
