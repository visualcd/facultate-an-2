import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { mealService, MealInput, MealUpdate, MealFilters } from '../services/mealService';
import { jwtAuthMiddleware, JWTPayload } from '../middleware/jwtAuth';
import { mealSchemas } from '../validation/schemas';
import { ValidationError } from '../types/errors';

// Authenticated request type
interface AuthenticatedRequest extends FastifyRequest {
  user: JWTPayload;
}

interface CreateMealBody {
  date: string;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  notes?: string;
}

interface UpdateMealBody {
  date?: string;
  name?: string;
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  notes?: string;
}

interface GetMealsQuery {
  startDate?: string;
  endDate?: string;
  mealType?: string;
}

interface MealParams {
  id: string;
}

interface DailyParams {
  date: string;
}

interface SuggestionsQuery {
  calories?: string;
  protein?: string;
  carbs?: string;
  fats?: string;
}

export async function mealRoutes(server: FastifyInstance) {
  /**
   * GET /api/meals
   * Get all meals for the authenticated user
   */
  server.get<{ Querystring: GetMealsQuery }>(
    '/api/meals',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Querystring: GetMealsQuery }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { startDate, endDate, mealType } = request.query;

      const filters: MealFilters = {};
      if (startDate) filters.startDate = startDate;
      if (endDate) filters.endDate = endDate;
      if (mealType) filters.mealType = mealType;

      const meals = await mealService.getMeals(userId, filters);

      return reply.code(200).send({ meals });
    }
  );

  /**
   * POST /api/meals
   * Create a new meal
   */
  server.post<{ Body: CreateMealBody }>(
    '/api/meals',
    {
      preHandler: jwtAuthMiddleware,
      schema: mealSchemas.create,
    },
    async (
      request: FastifyRequest<{ Body: CreateMealBody }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const data = request.body;

      // Additional validation
      if (!data.date || !data.name || !data.mealType) {
        throw new ValidationError('Câmpurile obligatorii lipsesc');
      }
      if (data.calories < 0 || data.protein < 0 || data.carbs < 0 || data.fats < 0) {
        throw new ValidationError('Valorile nutriționale trebuie să fie pozitive');
      }

      const meal = await mealService.createMeal(userId, data);

      return reply.code(201).send({ meal });
    }
  );

  /**
   * GET /api/meals/:id
   * Get a specific meal by ID
   */
  server.get<{ Params: MealParams }>(
    '/api/meals/:id',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Params: MealParams }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { id } = request.params;

      const meal = await mealService.getMealById(id, userId);

      return reply.code(200).send({ meal });
    }
  );

  /**
   * PUT /api/meals/:id
   * Update a meal
   */
  server.put<{ Params: MealParams; Body: UpdateMealBody }>(
    '/api/meals/:id',
    {
      preHandler: jwtAuthMiddleware,
      schema: mealSchemas.update,
    },
    async (
      request: FastifyRequest<{ Params: MealParams; Body: UpdateMealBody }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { id } = request.params;
      const data = request.body;

      const meal = await mealService.updateMeal(id, userId, data);

      return reply.code(200).send({ meal });
    }
  );

  /**
   * DELETE /api/meals/:id
   * Delete a meal
   */
  server.delete<{ Params: MealParams }>(
    '/api/meals/:id',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Params: MealParams }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { id } = request.params;

      await mealService.deleteMeal(id, userId);

      return reply.code(200).send({ 
        status: 'success',
        message: 'Meal deleted successfully' 
      });
    }
  );

  /**
   * GET /api/meals/daily/:date
   * Get daily summary for a specific date
   */
  server.get<{ Params: DailyParams }>(
    '/api/meals/daily/:date',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Params: DailyParams }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const userId = request.user.id;
      const { date } = request.params;

      const summary = await mealService.getDailySummary(userId, date);

      return reply.code(200).send({ summary });
    }
  );

  /**
   * GET /api/meals/suggestions
   * Get meal suggestions based on target macros
   */
  server.get<{ Querystring: SuggestionsQuery }>(
    '/api/meals/suggestions',
    {
      preHandler: jwtAuthMiddleware,
    },
    async (
      request: FastifyRequest<{ Querystring: SuggestionsQuery }> & { user: JWTPayload },
      reply: FastifyReply
    ) => {
      const { calories, protein, carbs, fats } = request.query;

      let targetMacros;
      if (calories && protein && carbs && fats) {
        targetMacros = {
          calories: parseFloat(calories),
          protein: parseFloat(protein),
          carbs: parseFloat(carbs),
          fats: parseFloat(fats),
        };
      }

      const suggestions = await mealService.getSuggestions(targetMacros);

      return reply.code(200).send({ suggestions });
    }
  );
}
