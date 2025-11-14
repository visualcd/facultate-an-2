// Examples of using utility functions
// This file demonstrates how to use the conversion and formatting utilities

import {
  kgToLbs,
  lbsToKg,
  cmToInches,
  inchesToCm,
  cmToFeetInches,
  feetInchesToCm,
  formatDate,
  formatDateReadable,
  formatNumber,
  formatMacros,
  formatCalories,
  formatWeight,
  formatHeight,
  formatBMI,
  formatDuration,
  getDateRange
} from './index';

// ============================================
// CONVERSION EXAMPLES
// ============================================

// Weight conversions
const weightInKg = 75;
const weightInLbs = kgToLbs(weightInKg);
console.log(`${weightInKg} kg = ${formatNumber(weightInLbs, 1)} lbs`);
// Output: 75 kg = 165.3 lbs

const weightInPounds = 165;
const weightInKilos = lbsToKg(weightInPounds);
console.log(`${weightInPounds} lbs = ${formatNumber(weightInKilos, 1)} kg`);
// Output: 165 lbs = 74.8 kg

// Height conversions
const heightInCm = 175;
const heightInInches = cmToInches(heightInCm);
console.log(`${heightInCm} cm = ${formatNumber(heightInInches, 1)} inches`);
// Output: 175 cm = 68.9 inches

const heightInFeetInches = cmToFeetInches(175);
console.log(`175 cm = ${heightInFeetInches.feet}' ${heightInFeetInches.inches}"`);
// Output: 175 cm = 5' 9"

const heightFromFeet = feetInchesToCm(5, 9);
console.log(`5' 9" = ${Math.round(heightFromFeet)} cm`);
// Output: 5' 9" = 175 cm

// ============================================
// FORMATTING EXAMPLES
// ============================================

// Date formatting
const today = new Date();
console.log(`ISO Date: ${formatDate(today)}`);
// Output: ISO Date: 2025-11-14

console.log(`Readable Date: ${formatDateReadable(today)}`);
// Output: Readable Date: 14 noiembrie 2025

console.log(`English Date: ${formatDateReadable(today, 'en-US')}`);
// Output: English Date: November 14, 2025

// Number formatting
const bmiValue = 22.8567;
console.log(`BMI: ${formatBMI(bmiValue)}`);
// Output: BMI: 22.9

const calorieValue = 2345.7;
console.log(`Calories: ${formatCalories(calorieValue)}`);
// Output: Calories: 2346 kcal

// Macro formatting
const protein = 150.5;
const carbs = 200.3;
const fats = 65.8;
console.log(`Macros: ${formatMacros(protein, carbs, fats)}`);
// Output: Macros: P: 150.5g | C: 200.3g | F: 65.8g

// Weight and height formatting
console.log(`Weight (kg): ${formatWeight(75, 'kg')}`);
// Output: Weight (kg): 75.0 kg

console.log(`Weight (lbs): ${formatWeight(75, 'lbs')}`);
// Output: Weight (lbs): 165.3 lbs

console.log(`Height (cm): ${formatHeight(175, 'cm')}`);
// Output: Height (cm): 175 cm

console.log(`Height (ft): ${formatHeight(175, 'ft')}`);
// Output: Height (ft): 5'9"

// Duration formatting
console.log(`Duration: ${formatDuration(45)}`);
// Output: Duration: 45m

console.log(`Duration: ${formatDuration(90)}`);
// Output: Duration: 1h 30m

console.log(`Duration: ${formatDuration(120)}`);
// Output: Duration: 2h

// Date range for analytics
const last7Days = getDateRange(7);
console.log(`Last 7 days: ${formatDate(last7Days.startDate)} to ${formatDate(last7Days.endDate)}`);
// Output: Last 7 days: 2025-11-07 to 2025-11-14

const last30Days = getDateRange(30);
console.log(`Last 30 days: ${formatDate(last30Days.startDate)} to ${formatDate(last30Days.endDate)}`);
// Output: Last 30 days: 2025-10-15 to 2025-11-14

// ============================================
// PRACTICAL USE CASES
// ============================================

// Example 1: Display user profile with both metric and imperial units
function displayUserProfile(heightCm: number, weightKg: number) {
  const heightFt = cmToFeetInches(heightCm);
  const weightLbs = kgToLbs(weightKg);
  
  console.log('User Profile:');
  console.log(`  Height: ${formatHeight(heightCm, 'cm')} (${heightFt.feet}'${heightFt.inches}")`);
  console.log(`  Weight: ${formatWeight(weightKg, 'kg')} (${formatNumber(weightLbs, 1)} lbs)`);
}

displayUserProfile(175, 75);
// Output:
// User Profile:
//   Height: 175 cm (5'9")
//   Weight: 75.0 kg (165.3 lbs)

// Example 2: Format meal summary
function displayMealSummary(mealName: string, calories: number, protein: number, carbs: number, fats: number) {
  console.log(`${mealName}:`);
  console.log(`  ${formatCalories(calories)}`);
  console.log(`  ${formatMacros(protein, carbs, fats)}`);
}

displayMealSummary('Piept de pui cu orez', 520, 45, 55, 12);
// Output:
// Piept de pui cu orez:
//   520 kcal
//   P: 45g | C: 55g | F: 12g

// Example 3: Format workout summary
function displayWorkoutSummary(exercise: string, sets: number, reps: number, weight: number | null, duration: number) {
  console.log(`${exercise}:`);
  console.log(`  ${sets} sets × ${reps} reps`);
  if (weight) {
    console.log(`  Weight: ${formatWeight(weight, 'kg')}`);
  }
  console.log(`  Duration: ${formatDuration(duration)}`);
}

displayWorkoutSummary('Bench Press', 4, 10, 70, 20);
// Output:
// Bench Press:
//   4 sets × 10 reps
//   Weight: 70.0 kg
//   Duration: 20m

export {};
