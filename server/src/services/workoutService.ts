import prisma from '../utils/prisma';
import { ValidationError, NotFoundError, AuthorizationError } from '../types/errors';
import { Workout } from '../types';
import { createLogger } from '../utils/logger';

// Create logger instance for workout service
const logger = createLogger('WorkoutService');

export interface WorkoutInput {
  date: Date | string;
  exerciseName: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  notes?: string;
}

export interface WorkoutUpdate {
  date?: Date | string;
  exerciseName?: string;
  sets?: number;
  reps?: number;
  weight?: number;
  duration?: number;
  notes?: string;
}

export interface WorkoutFilters {
  startDate?: Date | string;
  endDate?: Date | string;
  exerciseName?: string;
}

export interface WorkoutStats {
  totalWorkouts: number;
  totalDuration: number;
  exerciseBreakdown: Record<string, number>;
  weeklyFrequency: number;
}

export class WorkoutService {
  /**
   * Create a new workout
   */
  async createWorkout(userId: string, data: WorkoutInput): Promise<Workout> {
    logger.info({ userId, exerciseName: data.exerciseName }, 'Creating new workout');

    // Validate input
    this.validateWorkoutData(data);

    // Convert date string to Date object if needed
    const workoutDate = typeof data.date === 'string' ? new Date(data.date) : data.date;

    const workout = await prisma.workout.create({
      data: {
        userId,
        date: workoutDate,
        exerciseName: data.exerciseName,
        sets: data.sets,
        reps: data.reps,
        weight: data.weight ?? null,
        duration: data.duration ?? null,
        notes: data.notes ?? null,
      },
    });

    logger.info({ userId, workoutId: workout.id, exerciseName: workout.exerciseName }, 'Workout created successfully');

    return workout;
  }

  /**
   * Get workouts for a user with optional filters
   * Returns workouts in reverse chronological order
   */
  async getWorkouts(userId: string, filters?: WorkoutFilters): Promise<Workout[]> {
    logger.debug({ userId, filters }, 'Fetching workouts');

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

      if (filters.exerciseName) {
        where.exerciseName = {
          contains: filters.exerciseName,
          mode: 'insensitive',
        };
      }
    }

    const workouts = await prisma.workout.findMany({
      where,
      orderBy: {
        date: 'desc', // Reverse chronological order
      },
    });

    return workouts;
  }

  /**
   * Get a single workout by ID
   */
  async getWorkoutById(id: string, userId: string): Promise<Workout> {
    const workout = await prisma.workout.findUnique({
      where: { id },
    });

    if (!workout) {
      throw new NotFoundError('Workout');
    }

    // Verify authorization
    if (workout.userId !== userId) {
      throw new AuthorizationError('You do not have permission to access this workout');
    }

    return workout;
  }

  /**
   * Update a workout
   */
  async updateWorkout(
    id: string,
    userId: string,
    data: WorkoutUpdate
  ): Promise<Workout> {
    logger.info({ workoutId: id, userId }, 'Updating workout');

    // Check if workout exists and user is authorized
    await this.getWorkoutById(id, userId);

    // Validate update data
    if (Object.keys(data).length > 0) {
      this.validateWorkoutData(data, true);
    }

    // Convert date string to Date object if needed
    const updateData: any = { ...data };
    if (updateData.date) {
      updateData.date = typeof updateData.date === 'string' 
        ? new Date(updateData.date) 
        : updateData.date;
    }

    const workout = await prisma.workout.update({
      where: { id },
      data: updateData,
    });

    logger.info({ workoutId: id, userId }, 'Workout updated successfully');

    return workout;
  }

  /**
   * Delete a workout
   */
  async deleteWorkout(id: string, userId: string): Promise<void> {
    logger.info({ workoutId: id, userId }, 'Deleting workout');

    // Check if workout exists and user is authorized
    await this.getWorkoutById(id, userId);

    await prisma.workout.delete({
      where: { id },
    });

    logger.info({ workoutId: id, userId }, 'Workout deleted successfully');
  }

  /**
   * Get workout statistics for a user
   */
  async getStats(userId: string, dateRange?: { startDate: Date; endDate: Date }): Promise<WorkoutStats> {
    const where: any = { userId };

    // Apply date range filter
    if (dateRange) {
      where.date = {
        gte: dateRange.startDate,
        lte: dateRange.endDate,
      };
    }

    const workouts = await prisma.workout.findMany({
      where,
      orderBy: {
        date: 'asc',
      },
    });

    // Calculate statistics
    const totalWorkouts = workouts.length;
    const totalDuration = workouts.reduce((sum, w) => sum + (w.duration || 0), 0);

    // Exercise breakdown
    const exerciseBreakdown: Record<string, number> = {};
    workouts.forEach((workout) => {
      const exercise = workout.exerciseName;
      exerciseBreakdown[exercise] = (exerciseBreakdown[exercise] || 0) + 1;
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
      const weeks = daysDiff / 7;
      weeklyFrequency = Math.round((totalWorkouts / weeks) * 10) / 10;
    }

    return {
      totalWorkouts,
      totalDuration,
      exerciseBreakdown,
      weeklyFrequency,
    };
  }

  /**
   * Validate workout data
   */
  private validateWorkoutData(
    data: Partial<WorkoutInput>,
    isUpdate: boolean = false
  ): void {
    if (!isUpdate) {
      // Required fields for creation
      if (!data.date) {
        throw new ValidationError('Date is required');
      }
      if (!data.exerciseName || data.exerciseName.trim() === '') {
        throw new ValidationError('Exercise name is required');
      }
      if (data.sets === undefined || data.sets === null) {
        throw new ValidationError('Sets is required');
      }
      if (data.reps === undefined || data.reps === null) {
        throw new ValidationError('Reps is required');
      }
    }

    // Validate numeric fields
    if (data.sets !== undefined && (data.sets <= 0 || !Number.isInteger(data.sets))) {
      throw new ValidationError('Sets must be a positive integer');
    }

    if (data.reps !== undefined && (data.reps <= 0 || !Number.isInteger(data.reps))) {
      throw new ValidationError('Reps must be a positive integer');
    }

    if (data.weight !== undefined && data.weight !== null && data.weight < 0) {
      throw new ValidationError('Weight must be a non-negative number');
    }

    if (data.duration !== undefined && data.duration !== null && data.duration <= 0) {
      throw new ValidationError('Duration must be a positive number');
    }

    // Validate date
    if (data.date) {
      const date = typeof data.date === 'string' ? new Date(data.date) : data.date;
      if (isNaN(date.getTime())) {
        throw new ValidationError('Invalid date format');
      }
    }

    // Validate exercise name
    if (data.exerciseName !== undefined && data.exerciseName.trim() === '') {
      throw new ValidationError('Exercise name cannot be empty');
    }
  }
}

export const workoutService = new WorkoutService();
