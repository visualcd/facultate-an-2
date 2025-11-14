import prisma from '../utils/prisma';
import { ValidationError, NotFoundError } from '../types/errors';
import { UserProfile, BMIResult, MacroResult } from '../types';
import { createLogger } from '../utils/logger';

// Create logger instance for profile service
const logger = createLogger('ProfileService');

export class ProfileService {
  /**
   * Get user profile by user ID
   */
  async getProfile(userId: string): Promise<UserProfile | null> {
    logger.debug({ userId }, 'Fetching user profile');

    const profile = await prisma.userProfile.findUnique({
      where: { userId },
    });

    if (profile) {
      logger.info({ userId, profileId: profile.id }, 'Profile retrieved successfully');
    } else {
      logger.info({ userId }, 'No profile found for user');
    }

    return profile;
  }

  /**
   * Create or update user profile
   */
  async upsertProfile(
    userId: string,
    data: {
      height: number;
      currentWeight: number;
      targetWeight: number;
      age?: number;
      gender?: string;
      activityLevel?: string;
    }
  ): Promise<UserProfile> {
    logger.info({ userId, data: { ...data, height: data.height, currentWeight: data.currentWeight } }, 'Upserting user profile');

    // Validate input
    this.validateProfileData(data);

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      logger.warn({ userId }, 'Profile upsert failed: user not found');
      throw new NotFoundError('User');
    }

    // Upsert profile (create or update)
    const profile = await prisma.userProfile.upsert({
      where: { userId },
      update: {
        height: data.height,
        currentWeight: data.currentWeight,
        targetWeight: data.targetWeight,
        age: data.age,
        gender: data.gender,
        activityLevel: data.activityLevel,
      },
      create: {
        userId,
        height: data.height,
        currentWeight: data.currentWeight,
        targetWeight: data.targetWeight,
        age: data.age,
        gender: data.gender,
        activityLevel: data.activityLevel,
      },
    });

    logger.info({ userId, profileId: profile.id }, 'Profile upserted successfully');

    return profile;
  }

  /**
   * Calculate BMI (Body Mass Index)
   * Formula: weight(kg) / (height(m))²
   */
  calculateBMI(height: number, weight: number): BMIResult {
    // Validate input
    if (height <= 0 || weight <= 0) {
      throw new ValidationError('Height and weight must be positive numbers');
    }

    // Convert height from cm to meters
    const heightInMeters = height / 100;

    // Calculate BMI
    const bmi = weight / (heightInMeters * heightInMeters);

    // Classify BMI
    let category: 'underweight' | 'normal' | 'overweight' | 'obese';
    if (bmi < 18.5) {
      category = 'underweight';
    } else if (bmi < 25) {
      category = 'normal';
    } else if (bmi < 30) {
      category = 'overweight';
    } else {
      category = 'obese';
    }

    return {
      value: Math.round(bmi * 100) / 100, // Round to 2 decimal places
      category,
    };
  }

  /**
   * Calculate daily macronutrients using Mifflin-St Jeor formula
   * BMR = 10 × weight(kg) + 6.25 × height(cm) - 5 × age + s
   * s = 5 for males, -161 for females
   */
  calculateMacros(profile: UserProfile): MacroResult {
    // Validate profile data
    if (!profile.height || !profile.currentWeight || !profile.targetWeight) {
      throw new ValidationError('Profile must have height, current weight, and target weight');
    }

    // Default values if not provided
    const age = profile.age || 30;
    const gender = profile.gender || 'male';
    const activityLevel = profile.activityLevel || 'moderate';

    // Calculate BMR using Mifflin-St Jeor formula
    const genderConstant = gender.toLowerCase() === 'female' ? -161 : 5;
    const bmr =
      10 * profile.currentWeight +
      6.25 * profile.height -
      5 * age +
      genderConstant;

    // Activity level multipliers
    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };

    const activityMultiplier = activityMultipliers[activityLevel] || 1.55;

    // Calculate TDEE (Total Daily Energy Expenditure)
    let tdee = bmr * activityMultiplier;

    // Adjust calories based on weight goal
    const weightDifference = profile.targetWeight - profile.currentWeight;
    
    if (weightDifference < 0) {
      // Weight loss: create caloric deficit (500 cal/day for ~0.5kg/week)
      tdee -= 500;
    } else if (weightDifference > 0) {
      // Weight gain: create caloric surplus (300 cal/day for ~0.3kg/week)
      tdee += 300;
    }

    // Ensure minimum calories
    const calories = Math.max(tdee, 1200);

    // Calculate macronutrients
    // Protein: 2g per kg of body weight (for muscle maintenance/growth)
    const protein = profile.currentWeight * 2;

    // Fat: 25% of total calories (1g fat = 9 calories)
    const fats = (calories * 0.25) / 9;

    // Carbs: remaining calories (1g carb = 4 calories)
    const carbCalories = calories - (protein * 4 + fats * 9);
    const carbs = carbCalories / 4;

    return {
      calories: Math.round(calories),
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fats: Math.round(fats),
    };
  }

  /**
   * Validate profile data
   */
  private validateProfileData(data: {
    height: number;
    currentWeight: number;
    targetWeight: number;
    age?: number;
    gender?: string;
    activityLevel?: string;
  }): void {
    if (data.height <= 0) {
      throw new ValidationError('Height must be a positive number');
    }

    if (data.currentWeight <= 0) {
      throw new ValidationError('Current weight must be a positive number');
    }

    if (data.targetWeight <= 0) {
      throw new ValidationError('Target weight must be a positive number');
    }

    if (data.age !== undefined && data.age <= 0) {
      throw new ValidationError('Age must be a positive number');
    }

    if (data.gender && !['male', 'female'].includes(data.gender.toLowerCase())) {
      throw new ValidationError('Gender must be either "male" or "female"');
    }

    const validActivityLevels = ['sedentary', 'light', 'moderate', 'active', 'veryActive'];
    if (data.activityLevel && !validActivityLevels.includes(data.activityLevel)) {
      throw new ValidationError(
        `Activity level must be one of: ${validActivityLevels.join(', ')}`
      );
    }
  }
}

export const profileService = new ProfileService();
