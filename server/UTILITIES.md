# Utilities Documentation

This document describes the utility functions available in the Fitness and Nutrition Journal application.

## Table of Contents

- [Conversion Utilities](#conversion-utilities)
- [Formatting Utilities](#formatting-utilities)
- [Seed Data](#seed-data)
- [Usage Examples](#usage-examples)

## Conversion Utilities

Located in `src/utils/conversions.ts`

### Weight Conversions

#### `kgToLbs(kg: number): number`
Converts kilograms to pounds.

```typescript
const lbs = kgToLbs(75); // 165.347
```

#### `lbsToKg(lbs: number): number`
Converts pounds to kilograms.

```typescript
const kg = lbsToKg(165); // 74.843
```

### Height Conversions

#### `cmToInches(cm: number): number`
Converts centimeters to inches.

```typescript
const inches = cmToInches(175); // 68.898
```

#### `inchesToCm(inches: number): number`
Converts inches to centimeters.

```typescript
const cm = inchesToCm(69); // 175.26
```

#### `cmToFeetInches(cm: number): { feet: number; inches: number }`
Converts centimeters to feet and inches.

```typescript
const height = cmToFeetInches(175); // { feet: 5, inches: 9 }
```

#### `feetInchesToCm(feet: number, inches: number): number`
Converts feet and inches to centimeters.

```typescript
const cm = feetInchesToCm(5, 9); // 175.26
```

## Formatting Utilities

Located in `src/utils/formatters.ts`

### Date Formatting

#### `formatDate(date: Date): string`
Formats date to YYYY-MM-DD string.

```typescript
const formatted = formatDate(new Date()); // "2025-11-14"
```

#### `formatDateReadable(date: Date, locale?: string): string`
Formats date to readable string. Default locale is 'ro-RO'.

```typescript
const readable = formatDateReadable(new Date()); // "14 noiembrie 2025"
const english = formatDateReadable(new Date(), 'en-US'); // "November 14, 2025"
```

#### `parseDate(dateString: string): Date`
Parses date string (YYYY-MM-DD) to Date object.

```typescript
const date = parseDate("2025-11-14");
```

#### `getDateRange(days: number): { startDate: Date; endDate: Date }`
Gets date range for analytics (going back N days from today).

```typescript
const range = getDateRange(7); // Last 7 days
const range30 = getDateRange(30); // Last 30 days
```

### Number Formatting

#### `formatNumber(value: number, decimals?: number): number`
Formats number to fixed decimal places (default: 2).

```typescript
const formatted = formatNumber(22.8567, 1); // 22.9
const formatted2 = formatNumber(3.14159); // 3.14
```

### Nutritional Formatting

#### `formatCalories(calories: number): string`
Formats calories display.

```typescript
const formatted = formatCalories(2345.7); // "2346 kcal"
```

#### `formatMacros(protein: number, carbs: number, fats: number): string`
Formats macronutrients display.

```typescript
const formatted = formatMacros(150, 200, 65); // "P: 150g | C: 200g | F: 65g"
```

### Body Measurements Formatting

#### `formatWeight(weight: number, unit?: 'kg' | 'lbs'): string`
Formats weight display with unit (default: 'kg').

```typescript
const kg = formatWeight(75); // "75.0 kg"
const lbs = formatWeight(75, 'lbs'); // "165.3 lbs"
```

#### `formatHeight(height: number, unit?: 'cm' | 'ft'): string`
Formats height display with unit (default: 'cm').

```typescript
const cm = formatHeight(175); // "175 cm"
const ft = formatHeight(175, 'ft'); // "5'9""
```

#### `formatBMI(bmi: number): string`
Formats BMI value to one decimal place.

```typescript
const formatted = formatBMI(22.8567); // "22.9"
```

### Duration Formatting

#### `formatDuration(minutes: number): string`
Formats duration in minutes to readable string.

```typescript
const short = formatDuration(45); // "45m"
const long = formatDuration(90); // "1h 30m"
const hours = formatDuration(120); // "2h"
```

## Seed Data

### Demo Data Seeding

Located in `src/data/seed-demo.ts`

Creates demo users with sample data for testing and demonstration purposes.

**Demo Accounts:**
- Email: `demo@example.com` / Password: `Demo123!`
- Email: `ana.popescu@example.com` / Password: `Ana123!`

**Data Created:**
- User profiles with height, weight, and goals
- 14 days of workout history (1-2 workouts per day)
- 14 days of meal history (3-4 meals per day)
- Weight progression data

**Run Seed Script:**

```bash
# Run all seeding
npm run seed

# Run demo data only
npm run seed:demo
```

### Recipe Data

Located in `src/data/seed-recipes.ts`

Contains 16 predefined meal recipes:
- 4 breakfast options
- 4 lunch options
- 4 dinner options
- 4 snack options

Each recipe includes:
- Name (in Romanian)
- Meal type
- Ingredients list
- Nutritional information (calories, protein, carbs, fats)
- Cooking instructions

**Usage in Code:**

```typescript
import { recipes, RecipeData } from './data/seed-recipes';

// Get breakfast recipes
const breakfastRecipes = recipes.filter(r => r.mealType === 'breakfast');

// Find high-protein recipes
const highProtein = recipes.filter(r => r.protein > 30);
```

## Usage Examples

### Example 1: Display User Profile with Multiple Units

```typescript
import { cmToFeetInches, kgToLbs, formatHeight, formatWeight, formatNumber } from './utils';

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
```

### Example 2: Format Meal Summary

```typescript
import { formatCalories, formatMacros } from './utils';

function displayMealSummary(
  mealName: string,
  calories: number,
  protein: number,
  carbs: number,
  fats: number
) {
  console.log(`${mealName}:`);
  console.log(`  ${formatCalories(calories)}`);
  console.log(`  ${formatMacros(protein, carbs, fats)}`);
}

displayMealSummary('Piept de pui cu orez', 520, 45, 55, 12);
// Output:
// Piept de pui cu orez:
//   520 kcal
//   P: 45g | C: 55g | F: 12g
```

### Example 3: Format Workout Summary

```typescript
import { formatWeight, formatDuration } from './utils';

function displayWorkoutSummary(
  exercise: string,
  sets: number,
  reps: number,
  weight: number | null,
  duration: number
) {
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
```

### Example 4: Analytics Date Range

```typescript
import { getDateRange, formatDate } from './utils';

function getAnalyticsData(days: number) {
  const { startDate, endDate } = getDateRange(days);
  
  console.log(`Fetching analytics from ${formatDate(startDate)} to ${formatDate(endDate)}`);
  
  // Fetch data from database using date range
  // ...
}

getAnalyticsData(7);  // Last 7 days
getAnalyticsData(30); // Last 30 days
```

### Example 5: Unit Preference System

```typescript
import { formatWeight, formatHeight, kgToLbs, cmToFeetInches } from './utils';

interface UserPreferences {
  weightUnit: 'kg' | 'lbs';
  heightUnit: 'cm' | 'ft';
}

function displayMeasurements(
  heightCm: number,
  weightKg: number,
  preferences: UserPreferences
) {
  console.log(`Height: ${formatHeight(heightCm, preferences.heightUnit)}`);
  console.log(`Weight: ${formatWeight(weightKg, preferences.weightUnit)}`);
}

// Metric user
displayMeasurements(175, 75, { weightUnit: 'kg', heightUnit: 'cm' });
// Output:
// Height: 175 cm
// Weight: 75.0 kg

// Imperial user
displayMeasurements(175, 75, { weightUnit: 'lbs', heightUnit: 'ft' });
// Output:
// Height: 5'9"
// Weight: 165.3 lbs
```

## Best Practices

1. **Always use utility functions** for conversions and formatting to ensure consistency across the application.

2. **Store data in metric units** (kg, cm) in the database and convert for display based on user preferences.

3. **Use formatters for display** - Never display raw numbers directly to users.

4. **Leverage date utilities** for consistent date handling across the application.

5. **Import from index** - Use `import { formatWeight } from './utils'` instead of importing from individual files.

## Testing

See `src/utils/examples.ts` for comprehensive examples of all utility functions.

To run the examples:

```bash
tsx src/utils/examples.ts
```

## Notes

- All formatters return user-friendly strings ready for display
- Conversion functions return raw numbers for further calculations
- Date utilities handle timezone considerations automatically
- Seed data is in Romanian to match the application locale
