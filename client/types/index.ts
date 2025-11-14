// Common types for the client application

export interface User {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface UserProfile {
  id: string;
  userId: string;
  height: number;
  currentWeight: number;
  targetWeight: number;
  age?: number;
  gender?: string;
  activityLevel?: string;
}

export interface BMIResult {
  value: number;
  category: 'underweight' | 'normal' | 'overweight' | 'obese';
}

export interface MacroResult {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface Workout {
  id: string;
  userId: string;
  date: Date;
  exerciseName: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  notes?: string;
}

export interface Meal {
  id: string;
  userId: string;
  date: Date;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  notes?: string;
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

// Analytics types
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

export interface DateRange {
  startDate: string;
  endDate: string;
}
