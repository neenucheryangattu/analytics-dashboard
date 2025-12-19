import { parseISO, startOfDay, endOfDay, isWithinInterval, isBefore, isAfter } from 'date-fns';

export function isDateInRange(
  dateString: string,
  startDate: Date | null,
  endDate: Date | null
): boolean {
  try {
    const repoDate = parseISO(dateString);
    const repoDateOnly = startOfDay(repoDate);
    
    // Normalize filter dates to start/end of day
    const start = startDate ? startOfDay(startDate) : null;
    const end = endDate ? endOfDay(endDate) : null;

    if (start && end) {
      return isWithinInterval(repoDateOnly, { start, end });
    }

    if (start) {
      return !isBefore(repoDateOnly, start);
    }

    if (end) {
      return !isAfter(repoDateOnly, end);
    }

    return true;
  } catch (error) {
    console.warn('Date parsing error:', dateString, error);
    return false;
  }
}

