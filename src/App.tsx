import { useState, useEffect, useMemo } from 'react';
import { fetchPopularRepositories } from './api/githubClient';
import { normalizeRepositories, filterRepositories, calculateStats, aggregateStarsByLanguage, aggregateReposByDate, getUniqueLanguages } from './utils/transformers';
import { StatisticsCard } from './components/StatisticsCard';
import { ChartCard } from './components/ChartCard';
import { StarsByLanguageChart } from './components/StarsByLanguageChart';
import { ReposByDateChart } from './components/ReposByDateChart';
import { FilterControls } from './components/FilterControls';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';
import { EmptyState } from './components/EmptyState';
import type { DashboardFilters, GitHubRepository } from './types';
import './App.css';

const DEFAULT_FILTERS: DashboardFilters = {
  dateRange: { start: null, end: null },
  language: null,
  repositoryId: null,
};

function App() {
  const [filters, setFilters] = useState<DashboardFilters>(DEFAULT_FILTERS);
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading('loading');
      setError(null);
      try {
        const data = await fetchPopularRepositories();
        const normalized = normalizeRepositories(data);
        setRepositories(normalized);
        setLoading('success');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
        setLoading('error');
      }
    };
    loadData();
  }, []);

  const filteredRepos = useMemo(() => filterRepositories(repositories, filters), [repositories, filters]);
  const availableLanguages = useMemo(() => getUniqueLanguages(repositories), [repositories]);

  const stats = useMemo(() => ({
    totalRepos: calculateStats(filteredRepos, () => 1),
    stars: calculateStats(filteredRepos, (repo) => repo.stargazers_count),
    forks: calculateStats(filteredRepos, (repo) => repo.forks_count),
    issues: calculateStats(filteredRepos, (repo) => repo.open_issues_count),
  }), [filteredRepos]);

  const chartData = useMemo(() => ({
    starsByLanguage: aggregateStarsByLanguage(filteredRepos),
    reposByDate: aggregateReposByDate(filteredRepos),
  }), [filteredRepos]);

  if (loading === 'loading') {
    return (
      <div className="app">
        <header className="app-header">
          <h1>GitHub Analytics Dashboard</h1>
        </header>
        <main className="dashboard">
          <LoadingState message="Loading repository data..." />
        </main>
      </div>
    );
  }

  if (loading === 'error') {
    return (
      <div className="app">
        <header className="app-header">
          <h1>GitHub Analytics Dashboard</h1>
        </header>
        <main className="dashboard">
          <ErrorState message={error || 'Unknown error'} onRetry={() => window.location.reload()} />
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>GitHub Analytics Dashboard</h1>
      </header>

      <main className="dashboard">
        <FilterControls
          filters={filters}
          onFiltersChange={setFilters}
          availableLanguages={availableLanguages}
        />

        {filteredRepos.length === 0 ? (
          <EmptyState
            title="No Repositories Found"
            message="No repositories match the current filters. Try adjusting your filter criteria."
          />
        ) : (
          <>
            <div className="statistics-section">
              <StatisticsCard title="Repositories" stats={stats.totalRepos} icon="📦" />
              <StatisticsCard title="Stars" stats={stats.stars} icon="⭐" />
              <StatisticsCard title="Forks" stats={stats.forks} icon="🍴" />
              <StatisticsCard title="Open Issues" stats={stats.issues} icon="🐛" />
            </div>

            <div className="charts-section">
              <ChartCard title="Total Stars by Programming Language">
                <StarsByLanguageChart data={chartData.starsByLanguage} name="Total Stars" color="#8884d8" />
              </ChartCard>

              <ChartCard title="Repositories Created Over Time">
                <ReposByDateChart data={chartData.reposByDate} name="Repositories" color="#82ca9d" />
              </ChartCard>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
