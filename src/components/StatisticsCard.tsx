import type { RepositoryStats } from '../types';

interface StatisticsCardProps {
  title: string;
  stats: RepositoryStats;
  icon?: string;
}

export function StatisticsCard({ title, stats, icon }: StatisticsCardProps) {
  return (
    <div className="statistics-card">
      <div className="statistics-header">
        {icon && <span className="statistics-icon">{icon}</span>}
        <h3>{title}</h3>
      </div>
      <div className="statistics-grid">
        <div className="stat-item">
          <span className="stat-label">Total</span>
          <span className="stat-value">{stats.total.toLocaleString()}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Average</span>
          <span className="stat-value">{stats.average.toLocaleString()}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Min</span>
          <span className="stat-value">{stats.min.toLocaleString()}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Max</span>
          <span className="stat-value">{stats.max.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

