import type { GitHubRepository, DashboardFilters } from '../types';
import { isDateInRange } from './dateUtils';


 //Applies all filters to repositories

export function applyFilters(
  repositories: GitHubRepository[],
  filters: DashboardFilters
): GitHubRepository[] {
  const filtered = repositories.filter((repo) => {
    // Date range filter
    if (filters.dateRange.start || filters.dateRange.end) {
      const inDateRange = isDateInRange(repo.created_at, filters.dateRange.start, filters.dateRange.end);
      if (!inDateRange) {
        return false;
      }
    }

    // Language filter
    if (filters.language) {
      const repoLanguage = repo.language || 'Unknown';
      if (repoLanguage !== filters.language) {
        return false;
      }
    }

    // Repository ID filter
    if (filters.repositoryId !== null && filters.repositoryId > 0) {
      if (repo.id !== filters.repositoryId) {
        return false;
      }
    }

    return true;
  });

  // Debug logging
  if (filters.dateRange.start || filters.dateRange.end) {
    console.log('Date Filter:', {
      start: filters.dateRange.start?.toISOString().split('T')[0],
      end: filters.dateRange.end?.toISOString().split('T')[0],
      totalRepos: repositories.length,
      filteredRepos: filtered.length
    });
  }

  return filtered;
}

