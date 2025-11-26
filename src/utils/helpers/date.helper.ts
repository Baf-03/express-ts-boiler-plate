type DayOfWeek = "SUNDAY" | "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY";

const DAYS: DayOfWeek[] = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];

/**
 * Get current date
 */
export function getCurrentDate(): Date {
  return new Date();
}

/**
 * Get current time (alias for getCurrentDate)
 */
export function getCurrentTime(): Date {
  return new Date();
}

/**
 * Get day of week from date
 */
export function getDayOfWeek(date: Date): DayOfWeek {
  return DAYS[date.getUTCDay()];
}

/**
 * Add minutes to a date
 */
export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60000);
}

/**
 * Check if date is expired
 */
export function isExpired(date: Date): boolean {
  return new Date() > date;
}

