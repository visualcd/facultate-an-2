// Utility functions for data formatting

/**
 * Format date to YYYY-MM-DD string
 * @param date Date object
 * @returns Formatted date string
 */
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Format date to readable string (e.g., "14 noiembrie 2025")
 * @param date Date object
 * @param locale Locale string (default: 'ro-RO')
 * @returns Formatted date string
 */
export function formatDateReadable(date: Date, locale: string = 'ro-RO'): string {
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

/**
 * Format number to fixed decimal places
 * @param value Number to format
 * @param decimals Number of decimal places (default: 2)
 * @returns Formatted number
 */
export function formatNumber(value: number, decimals: number = 2): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

/**
 * Format macronutrients display
 * @param protein Protein in grams
 * @param carbs Carbs in grams
 * @param fats Fats in grams
 * @returns Formatted string
 */
export function formatMacros(protein: number, carbs: number, fats: number): string {
  return `P: ${formatNumber(protein)}g | C: ${formatNumber(carbs)}g | F: ${formatNumber(fats)}g`;
}

/**
 * Format calories display
 * @param calories Calories value
 * @returns Formatted string
 */
export function formatCalories(calories: number): string {
  return `${Math.round(calories)} kcal`;
}

/**
 * Format weight display
 * @param weight Weight in kg
 * @param unit Unit to display ('kg' or 'lbs')
 * @returns Formatted string
 */
export function formatWeight(weight: number, unit: 'kg' | 'lbs' = 'kg'): string {
  if (unit === 'lbs') {
    const lbs = weight * 2.20462;
    return `${formatNumber(lbs, 1)} lbs`;
  }
  return `${formatNumber(weight, 1)} kg`;
}

/**
 * Format height display
 * @param height Height in cm
 * @param unit Unit to display ('cm' or 'ft')
 * @returns Formatted string
 */
export function formatHeight(height: number, unit: 'cm' | 'ft' = 'cm'): string {
  if (unit === 'ft') {
    const totalInches = height / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return `${feet}'${inches}"`;
  }
  return `${Math.round(height)} cm`;
}

/**
 * Format BMI display
 * @param bmi BMI value
 * @returns Formatted string
 */
export function formatBMI(bmi: number): string {
  return formatNumber(bmi, 1).toString();
}

/**
 * Parse date string to Date object
 * @param dateString Date string in YYYY-MM-DD format
 * @returns Date object
 */
export function parseDate(dateString: string): Date {
  return new Date(dateString);
}

/**
 * Get date range for analytics
 * @param days Number of days to go back
 * @returns Object with start and end dates
 */
export function getDateRange(days: number): { startDate: Date; endDate: Date } {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  return { startDate, endDate };
}

/**
 * Format duration in minutes to readable string
 * @param minutes Duration in minutes
 * @returns Formatted string (e.g., "1h 30m" or "45m")
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}
