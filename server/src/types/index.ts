// Common types for the application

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
  age: number | null;
  gender: string | null;
  activityLevel: string | null;
  createdAt: Date;
  updatedAt: Date;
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
  weight: number | null;
  duration: number | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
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
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface DailySummary {
  date: Date;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  meals: Meal[];
}
