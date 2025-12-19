import type { GitHubRepository, RepositoryStats, ChartDataPoint } from '../types';
import { format, parseISO } from 'date-fns';

export function calculateStats(
  repositories: GitHubRepository[],
  getValue: (repo: GitHubRepository) => number
): RepositoryStats {
  if (repositories.length === 0) {
    return { total: 0, min: 0, max: 0, average: 0 };
  }

  const values = repositories.map(getValue);
  const total = values.reduce((sum, val) => sum + val, 0);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const average = Math.round((total / values.length) * 100) / 100;

  return { total, min, max, average };
}

export function aggregateStarsByLanguage(repositories: GitHubRepository[]): ChartDataPoint[] {
  const map = new Map<string, number>();
  
  repositories.forEach((repo) => {
    const lang = repo.language || 'Unknown';
    const stars = repo.stargazers_count || 0;
    map.set(lang, (map.get(lang) || 0) + stars);
  });

  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);
}

export function aggregateReposByDate(repositories: GitHubRepository[]): ChartDataPoint[] {
  const map = new Map<string, number>();

  repositories.forEach((repo) => {
    try {
      const date = parseISO(repo.created_at);
      const key = format(date, 'MMM yyyy');
      map.set(key, (map.get(key) || 0) + 1);
    } catch {}
  });

  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => {
      try {
        return parseISO(a.name).getTime() - parseISO(b.name).getTime();
      } catch {
        return 0;
      }
    });
}

export function normalizeRepositories(repositories: GitHubRepository[]): GitHubRepository[] {
  return repositories.map((repo) => ({
    ...repo,
    description: repo.description || '',
    language: repo.language || 'Unknown',
    stargazers_count: repo.stargazers_count || 0,
    forks_count: repo.forks_count || 0,
    open_issues_count: repo.open_issues_count || 0,
  }));
}

export { applyFilters as filterRepositories } from './filterUtils';

export function getUniqueLanguages(repositories: GitHubRepository[]): string[] {
  const languages = new Set<string>();
  repositories.forEach((repo) => {
    languages.add(repo.language || 'Unknown');
  });
  return Array.from(languages).sort();
}

