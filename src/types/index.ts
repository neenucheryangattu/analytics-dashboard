export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  size: number;
  watchers_count: number;
  default_branch: string;
}

export interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
}

export interface RepositoryStats {
  total: number;
  min: number;
  max: number;
  average: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  date?: string;
}

export interface DashboardFilters {
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  language: string | null; 
  repositoryId: number | null; 
}

export interface DashboardData {
  repositories: GitHubRepository[];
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
}

