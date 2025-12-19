import { useMemo } from 'react';
import {
  calculateStats,
  aggregateStarsByLanguage,
  aggregateReposByDate,
  filterRepositories,
  getUniqueLanguages,
} from '../utils/transformers';
import type { GitHubRepository, DashboardFilters, RepositoryStats, ChartDataPoint } from '../types';

interface DashboardData {
  filteredRepos: GitHubRepository[];
  stats: {
    totalRepos: RepositoryStats;
    stars: RepositoryStats;
    forks: RepositoryStats;
    issues: RepositoryStats;
  };
  chartData: {
    starsByLanguage: ChartDataPoint[];
    reposByDate: ChartDataPoint[];
  };
  availableLanguages: string[];
}

export function useDashboardData(
  repositories: GitHubRepository[],
  filters: DashboardFilters
): DashboardData {
  const filteredRepos = useMemo(() => {
    return filterRepositories(repositories, filters);
  }, [repositories, filters]);

  const availableLanguages = useMemo(() => {
    return getUniqueLanguages(repositories);
  }, [repositories]);

  const stats = useMemo(() => {
    function getRepoCount(): number {
      return 1;
    }
    function getStarCount(repo: GitHubRepository): number {
      return repo.stargazers_count;
    }
    function getForkCount(repo: GitHubRepository): number {
      return repo.forks_count;
    }
    function getIssueCount(repo: GitHubRepository): number {
      return repo.open_issues_count;
    }

    return {
      totalRepos: calculateStats(filteredRepos, getRepoCount),
      stars: calculateStats(filteredRepos, getStarCount),
      forks: calculateStats(filteredRepos, getForkCount),
      issues: calculateStats(filteredRepos, getIssueCount),
    };
  }, [filteredRepos]);

  const chartData = useMemo(() => {
    return {
      starsByLanguage: aggregateStarsByLanguage(filteredRepos),
      reposByDate: aggregateReposByDate(filteredRepos),
    };
  }, [filteredRepos]);

  return {
    filteredRepos,
    stats,
    chartData,
    availableLanguages,
  };
}

