import type { GitHubRepository, ChartDataPoint } from '../types';
import { format, parseISO } from 'date-fns';


 //Groups items by a key and sums a value

export function groupByAndSum<T>(
  items: T[],
  getKey: (item: T) => string,
  getValue: (item: T) => number,
  limit?: number
): ChartDataPoint[] {
  const map = new Map<string, number>();

  items.forEach((item) => {
    const key = getKey(item);
    const value = getValue(item);
    const current = map.get(key) || 0;
    map.set(key, current + value);
  });

  const result = Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  return limit ? result.slice(0, limit) : result;
}

// Groups items by date and counts them

export function groupByDate(
  items: GitHubRepository[],
  dateField: 'created_at' | 'updated_at' | 'pushed_at',
  dateFormat: string = 'MMM yyyy'
): ChartDataPoint[] {
  const map = new Map<string, number>();

  items.forEach((item) => {
    try {
      const date = parseISO(item[dateField]);
      const key = format(date, dateFormat);
      const current = map.get(key) || 0;
      map.set(key, current + 1);
    } catch {
      // Skip invalid dates
    }
  });

  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => {
      try {
        const dateA = parseISO(a.name);
        const dateB = parseISO(b.name);
        return dateA.getTime() - dateB.getTime();
      } catch {
        return 0;
      }
    });
}

