import prisma from '../utils/prisma';
import { ValidationError } from '../types/errors';
import { createLogger } from '../utils/logger';

// Create logger instance for analytics service
const logger = createLogger('AnalyticsService');

export interface DateRange {
  startDate: Date;
  endDate: Date;
}

export interface WeightDataPoint {
  date: Date;
  weight: number;
}

export interface CalorieDataPoint {
  date: Date;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface WorkoutAnalytics {
  totalWorkouts: number;
  totalDuration: number;
  averageDuration: number;
  exerciseBreakdown: Record<string, number>;
  weeklyFrequency: number;
  mostFrequentExercise: string | null;
}

export class AnalyticsService {
  /**
   * Get weight progress data for a user
   * Extracts weight data from user profile updates over time
   */
  async getWeightProgress(userId: string, dateRange?: DateRange): Promise<WeightDataPoint[]> {
    logger.debug({ userId, dateRange }, 'Fetching weight progress data');

    // Get user profile with weight history
    const profile = await prisma.userProfile.findUnique({
      where: { userId },
    });

    if (!profile) {
      logger.info({ userId }, 'No profile found for weight progress');
      return [];
    }

    // For now, we'll return the current weight as a single data point
    // In a production app, you'd track weight changes over time in a separate table
    const dataPoints: WeightDataPoint[] = [
      {
        date: profile.updatedAt,
        weight: profile.currentWeight,
      },
    ];

    // Filter by date range if provided
    if (dateRange) {
      return dataPoints.filter(
        (point) => point.date >= dateRange.startDate && point.date <= dateRange.endDate
      );
    }

    return dataPoints;
  }

  /**
   * Get calorie progress data for a user
   * Extracts daily calorie intake from meals
   */
  async getCalorieProgress(userId: string, dateRange?: DateRange): Promise<CalorieDataPoint[]> {
    logger.debug({ userId, dateRange }, 'Fetching calorie progress data');

    const where: any = { userId };

    // Apply date range filter
    if (dateRange) {
      where.date = {
        gte: dateRange.startDate,
        lte: dateRange.endDate,
      };
    }

    // Get all meals for the user
    const meals = await prisma.meal.findMany({
      where,
      orderBy: {
        date: 'asc',
      },
    });

    // Group meals by date and calculate daily totals
    const dailyData = new Map<string, CalorieDataPoint>();

    meals.forEach((meal) => {
      // Normalize date to start of day
      const dateKey = new Date(meal.date);
      dateKey.setHours(0, 0, 0, 0);
      const dateString = dateKey.toISOString();

      if (!dailyData.has(dateString)) {
        dailyData.set(dateString, {
          date: dateKey,
          calories: 0,
          protein: 0,
          carbs: 0,
          fats: 0,
        });
      }

      const dayData = dailyData.get(dateString)!;
      dayData.calories += meal.calories;
      dayData.protein += meal.protein;
      dayData.carbs += meal.carbs;
      dayData.fats += meal.fats;
    });

    // Convert map to array and sort by date
    return Array.from(dailyData.values()).sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  /**
   * Get workout analytics for a user
   * Provides statistics about workout frequency, duration, and exercise types
   */
  async getWorkoutAnalytics(userId: string, dateRange?: DateRange): Promise<WorkoutAnalytics> {
    const where: any = { userId };

    // Apply date range filter
    if (dateRange) {
      where.date = {
        gte: dateRange.startDate,
        lte: dateRange.endDate,
      };
    }

    // Get all workouts for the user
    const workouts = await prisma.workout.findMany({
      where,
      orderBy: {
        date: 'asc',
      },
    });

    // Calculate statistics
    const totalWorkouts = workouts.length;
    const totalDuration = workouts.reduce((sum, w) => sum + (w.duration || 0), 0);
    const averageDuration = totalWorkouts > 0 ? totalDuration / totalWorkouts : 0;

    // Exercise breakdown - count occurrences of each exercise
    const exerciseBreakdown: Record<string, number> = {};
    workouts.forEach((workout) => {
      const exercise = workout.exerciseName;
      exerciseBreakdown[exercise] = (exerciseBreakdown[exercise] || 0) + 1;
    });

    // Find most frequent exercise
    let mostFrequentExercise: string | null = null;
    let maxCount = 0;
    Object.entries(exerciseBreakdown).forEach(([exercise, count]) => {
      if (count > maxCount) {
        maxCount = count;
        mostFrequentExercise = exercise;
      }
    });

    // Calculate weekly frequency
    let weeklyFrequency = 0;
    if (workouts.length > 0) {
      const firstDate = workouts[0].date;
      const lastDate = workouts[workouts.length - 1].date;
      const daysDiff = Math.max(
        1,
        (lastDate.getTime() - firstDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      const weeks = Math.max(1, daysDiff / 7);
      weeklyFrequency = Math.round((totalWorkouts / weeks) * 10) / 10;
    }

    return {
      totalWorkouts,
      totalDuration,
      averageDuration: Math.round(averageDuration * 10) / 10,
      exerciseBreakdown,
      weeklyFrequency,
      mostFrequentExercise,
    };
  }

  /**
   * Validate date range
   */
  validateDateRange(startDate: string, endDate: string): DateRange {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime())) {
      throw new ValidationError('Invalid start date format');
    }

    if (isNaN(end.getTime())) {
      throw new ValidationError('Invalid end date format');
    }

    if (start > end) {
      throw new ValidationError('Start date must be before end date');
    }

    return { startDate: start, endDate: end };
  }
}

export const analyticsService = new AnalyticsService();
