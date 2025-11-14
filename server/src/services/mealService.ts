import prisma from '../utils/prisma';
import { ValidationError, NotFoundError, AuthorizationError } from '../types/errors';
import { Meal } from '../types';
import { recipes, RecipeData } from '../data/seed-recipes';
import { createLogger } from '../utils/logger';

// Create logger instance for meal service
const logger = createLogger('MealService');

export interface MealInput {
  date: Date | string;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  notes?: string;
}

export interface MealUpdate {
  date?: Date | string;
  name?: string;
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  notes?: string;
}

export interface MealFilters {
  startDate?: Date | string;
  endDate?: Date | string;
  mealType?: string;
}

export interface DailySummary {
  date: Date;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  meals: Meal[];
}

export interface MealSuggestion {
  name: string;
  mealType: string;
  ingredients: string[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  instructions?: string;
}

export interface TargetMacros {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export class MealService {
  /**
   * Create a new meal
   */
  async createMeal(userId: string, data: MealInput): Promise<Meal> {
    logger.info({ userId, mealName: data.name, mealType: data.mealType }, 'Creating new meal');

    // Validate input
    this.validateMealData(data);

    // Convert date string to Date object if needed
    const mealDate = typeof data.date === 'string' ? new Date(data.date) : data.date;

    const meal = await prisma.meal.create({
      data: {
        userId,
        date: mealDate,
        name: data.name,
        mealType: data.mealType,
        calories: data.calories,
        protein: data.protein,
        carbs: data.carbs,
        fats: data.fats,
        notes: data.notes ?? null,
      },
    });

    logger.info({ userId, mealId: meal.id, mealName: meal.name }, 'Meal created successfully');

    return meal as Meal;
  }

  /**
   * Get meals for a user with optional filters
   * Returns meals in reverse chronological order
   */
  async getMeals(userId: string, filters?: MealFilters): Promise<Meal[]> {
    logger.debug({ userId, filters }, 'Fetching meals');

    const where: any = { userId };

    // Apply filters
    if (filters) {
      if (filters.startDate || filters.endDate) {
        where.date = {};
        if (filters.startDate) {
          where.date.gte = typeof filters.startDate === 'string' 
            ? new Date(filters.startDate) 
            : filters.startDate;
        }
        if (filters.endDate) {
          where.date.lte = typeof filters.endDate === 'string' 
            ? new Date(filters.endDate) 
            : filters.endDate;
        }
      }

      if (filters.mealType) {
        where.mealType = filters.mealType;
      }
    }

    const meals = await prisma.meal.findMany({
      where,
      orderBy: {
        date: 'desc', // Reverse chronological order
      },
    });

    return meals as Meal[];
  }

  /**
   * Get a single meal by ID
   */
  async getMealById(id: string, userId: string): Promise<Meal> {
    const meal = await prisma.meal.findUnique({
      where: { id },
    });

    if (!meal) {
      throw new NotFoundError('Meal');
    }

    // Verify authorization
    if (meal.userId !== userId) {
      throw new AuthorizationError('You do not have permission to access this meal');
    }

    return meal as Meal;
  }

  /**
   * Update a meal
   */
  async updateMeal(
    id: string,
    userId: string,
    data: MealUpdate
  ): Promise<Meal> {
    logger.info({ mealId: id, userId }, 'Updating meal');

    // Check if meal exists and user is authorized
    await this.getMealById(id, userId);

    // Validate update data
    if (Object.keys(data).length > 0) {
      this.validateMealData(data, true);
    }

    // Convert date string to Date object if needed
    const updateData: any = { ...data };
    if (updateData.date) {
      updateData.date = typeof updateData.date === 'string' 
        ? new Date(updateData.date) 
        : updateData.date;
    }

    const meal = await prisma.meal.update({
      where: { id },
      data: updateData,
    });

    logger.info({ mealId: id, userId }, 'Meal updated successfully');

    return meal as Meal;
  }

  /**
   * Delete a meal
   */
  async deleteMeal(id: string, userId: string): Promise<void> {
    logger.info({ mealId: id, userId }, 'Deleting meal');

    // Check if meal exists and user is authorized
    await this.getMealById(id, userId);

    await prisma.meal.delete({
      where: { id },
    });

    logger.info({ mealId: id, userId }, 'Meal deleted successfully');
  }

  /**
   * Get daily summary for a specific date
   * Calculates total calories and macronutrients for the day
   */
  async getDailySummary(userId: string, date: Date | string): Promise<DailySummary> {
    logger.debug({ userId, date }, 'Fetching daily meal summary');

    const targetDate = typeof date === 'string' ? new Date(date) : date;
    
    // Set time to start and end of day for accurate filtering
    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);

    // Get all meals for the specified date
    const mealsData = await prisma.meal.findMany({
      where: {
        userId,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      orderBy: {
        date: 'asc',
      },
    });

    const meals = mealsData as Meal[];

    // Calculate totals
    const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
    const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0);
    const totalCarbs = meals.reduce((sum, meal) => sum + meal.carbs, 0);
    const totalFats = meals.reduce((sum, meal) => sum + meal.fats, 0);

    return {
      date: targetDate,
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFats,
      meals,
    };
  }

  /**
   * Get meal suggestions based on target macros
   * Returns at least 3 options per category (breakfast, lunch, dinner)
   */
  async getSuggestions(targetMacros?: TargetMacros): Promise<MealSuggestion[]> {
    logger.info({ targetMacros }, 'Fetching meal suggestions');

    // If no target macros provided, return all recipes
    if (!targetMacros) {
      logger.debug('No target macros provided, returning all recipes');
      return this.ensureMinimumSuggestions(recipes);
    }

    // Calculate tolerance (20% variance from target)
    const tolerance = 0.2;

    // Filter recipes based on target macros
    const filteredRecipes = recipes.filter((recipe) => {
      const calorieMatch = Math.abs(recipe.calories - targetMacros.calories / 3) <= (targetMacros.calories / 3) * tolerance;
      const proteinMatch = Math.abs(recipe.protein - targetMacros.protein / 3) <= (targetMacros.protein / 3) * tolerance;
      const carbsMatch = Math.abs(recipe.carbs - targetMacros.carbs / 3) <= (targetMacros.carbs / 3) * tolerance;
      const fatsMatch = Math.abs(recipe.fats - targetMacros.fats / 3) <= (targetMacros.fats / 3) * tolerance;

      // Recipe matches if at least 2 out of 4 macros are within tolerance
      const matches = [calorieMatch, proteinMatch, carbsMatch, fatsMatch].filter(Boolean).length;
      return matches >= 2;
    });

    // If we have enough filtered results, use them; otherwise, use all recipes
    const suggestionsToUse = filteredRecipes.length >= 9 ? filteredRecipes : recipes;

    return this.ensureMinimumSuggestions(suggestionsToUse);
  }

  /**
   * Ensure at least 3 suggestions per meal type category
   */
  private ensureMinimumSuggestions(recipeList: RecipeData[]): MealSuggestion[] {
    const categories: ('breakfast' | 'lunch' | 'dinner')[] = ['breakfast', 'lunch', 'dinner'];
    const result: MealSuggestion[] = [];

    categories.forEach((category) => {
      const categoryRecipes = recipeList.filter((r) => r.mealType === category);
      
      // Take at least 3 recipes per category, or all if less than 3
      const recipesToAdd = categoryRecipes.slice(0, Math.max(3, categoryRecipes.length));
      result.push(...recipesToAdd);
    });

    // Add snacks (all available)
    const snacks = recipeList.filter((r) => r.mealType === 'snack');
    result.push(...snacks);

    return result;
  }

  /**
   * Validate meal data
   */
  private validateMealData(
    data: Partial<MealInput>,
    isUpdate: boolean = false
  ): void {
    if (!isUpdate) {
      // Required fields for creation
      if (!data.date) {
        throw new ValidationError('Date is required');
      }
      if (!data.name || data.name.trim() === '') {
        throw new ValidationError('Meal name is required');
      }
      if (!data.mealType) {
        throw new ValidationError('Meal type is required');
      }
      if (data.calories === undefined || data.calories === null) {
        throw new ValidationError('Calories is required');
      }
      if (data.protein === undefined || data.protein === null) {
        throw new ValidationError('Protein is required');
      }
      if (data.carbs === undefined || data.carbs === null) {
        throw new ValidationError('Carbs is required');
      }
      if (data.fats === undefined || data.fats === null) {
        throw new ValidationError('Fats is required');
      }
    }

    // Validate meal type
    if (data.mealType) {
      const validMealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];
      if (!validMealTypes.includes(data.mealType)) {
        throw new ValidationError('Meal type must be one of: breakfast, lunch, dinner, snack');
      }
    }

    // Validate numeric fields
    if (data.calories !== undefined && data.calories < 0) {
      throw new ValidationError('Calories must be a non-negative number');
    }

    if (data.protein !== undefined && data.protein < 0) {
      throw new ValidationError('Protein must be a non-negative number');
    }

    if (data.carbs !== undefined && data.carbs < 0) {
      throw new ValidationError('Carbs must be a non-negative number');
    }

    if (data.fats !== undefined && data.fats < 0) {
      throw new ValidationError('Fats must be a non-negative number');
    }

    // Validate date
    if (data.date) {
      const date = typeof data.date === 'string' ? new Date(data.date) : data.date;
      if (isNaN(date.getTime())) {
        throw new ValidationError('Invalid date format');
      }
    }

    // Validate meal name
    if (data.name !== undefined && data.name.trim() === '') {
      throw new ValidationError('Meal name cannot be empty');
    }
  }
}

export const mealService = new MealService();
