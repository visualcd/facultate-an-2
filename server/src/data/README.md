# Data Directory

This directory contains seed data and data-related utilities for the Fitness and Nutrition Journal application.

## Files

### seed-recipes.ts
Contains predefined meal recipes used for meal suggestions. Includes:
- **Breakfast** (Mic dejun): 4 recipes
- **Lunch** (Prânz): 4 recipes  
- **Dinner** (Cină): 4 recipes
- **Snack** (Gustare): 4 recipes

Each recipe includes:
- Name (in Romanian)
- Meal type
- Ingredients list
- Nutritional information (calories, protein, carbs, fats)
- Cooking instructions

The recipes are imported by `mealService.ts` and used in the `getSuggestions()` method to provide personalized meal recommendations based on user's target macros.

### seed-demo.ts
Script for seeding demo data including:
- Demo user accounts with profiles
- Sample workouts for the past 14 days
- Sample meals for the past 14 days
- Weight progression data

Demo accounts created:
- `demo@example.com` / `Demo123!`
- `ana.popescu@example.com` / `Ana123!`

### seed.ts
Main seed script that orchestrates all seeding operations.

## Usage

### Seed Demo Data

```bash
# Run the main seed script
npm run seed

# Or run demo data seeding directly
tsx src/data/seed-demo.ts
```

### Using Recipes in Code

```typescript
import { recipes, RecipeData } from './data/seed-recipes';

// Get all breakfast recipes
const breakfastRecipes = recipes.filter(r => r.mealType === 'breakfast');

// Find recipes matching macro targets
const highProteinRecipes = recipes.filter(r => r.protein > 30);
```

## Utilities

The application also includes utility functions in the `utils` directory:

### conversions.ts
Unit conversion utilities:
- `kgToLbs(kg)` / `lbsToKg(lbs)` - Weight conversions
- `cmToInches(cm)` / `inchesToCm(inches)` - Height conversions
- `cmToFeetInches(cm)` - Convert cm to feet and inches
- `feetInchesToCm(feet, inches)` - Convert feet/inches to cm

### formatters.ts
Data formatting utilities:
- `formatDate(date)` - Format date to YYYY-MM-DD
- `formatDateReadable(date)` - Format date to readable string
- `formatNumber(value, decimals)` - Format numbers with decimals
- `formatMacros(protein, carbs, fats)` - Format macro display
- `formatCalories(calories)` - Format calorie display
- `formatWeight(weight, unit)` - Format weight with unit
- `formatHeight(height, unit)` - Format height with unit
- `formatBMI(bmi)` - Format BMI value
- `formatDuration(minutes)` - Format duration (e.g., "1h 30m")
- `getDateRange(days)` - Get date range for analytics

## Notes

- All seed data is in Romanian language to match the application locale
- Demo passwords are hashed using bcrypt before storage
- Seed scripts can be run multiple times (will create duplicate data)
- For production, consider adding a cleanup script to remove demo data
- To add new recipes, add objects to the `recipes` array following the `RecipeData` interface
