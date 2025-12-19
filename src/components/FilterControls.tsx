import type { DashboardFilters } from '../types';
import { FilterInput } from './FilterInput';
import { FilterSelect } from './FilterSelect';

interface FilterControlsProps {
  filters: DashboardFilters;
  onFiltersChange: (filters: DashboardFilters) => void;
  availableLanguages: string[];
}

const DEFAULT_FILTERS: DashboardFilters = {
  dateRange: { start: null, end: null },
  language: null,
  repositoryId: null,
};

export function FilterControls({
  filters,
  onFiltersChange,
  availableLanguages,
}: FilterControlsProps) {
  const updateDate = (field: 'start' | 'end', value: string) => {
    onFiltersChange({
      ...filters,
      dateRange: {
        ...filters.dateRange,
        [field]: value ? new Date(value) : null,
      },
    });
  };

  const updateLanguage = (value: string) => {
    onFiltersChange({
      ...filters,
      language: value === 'all' ? null : value,
    });
  };

  const updateRepositoryId = (value: string) => {
    const numValue = value === '' ? null : parseInt(value, 10);
    onFiltersChange({
      ...filters,
      repositoryId: numValue && !isNaN(numValue) ? numValue : null,
    });
  };

  const languageOptions = [
    { value: 'all', label: 'All Languages' },
    ...availableLanguages.map((lang) => ({ value: lang, label: lang })),
  ];

  return (
    <div className="filter-controls">
      <h3>Filters</h3>
      <div className="filter-grid">
        <FilterInput
          id="start-date"
          label="Start Date"
          type="date"
          value={filters.dateRange.start?.toISOString().split('T')[0] || ''}
          onChange={(value) => updateDate('start', value)}
        />

        <FilterInput
          id="end-date"
          label="End Date"
          type="date"
          value={filters.dateRange.end?.toISOString().split('T')[0] || ''}
          onChange={(value) => updateDate('end', value)}
        />

        <FilterSelect
          id="language"
          label="Category (Language)"
          value={filters.language || 'all'}
          onChange={updateLanguage}
          options={languageOptions}
        />

        <FilterInput
          id="repository-id"
          label="Repository ID"
          type="number"
          value={filters.repositoryId ?? ''}
          onChange={updateRepositoryId}
          placeholder="Enter ID"
          min={1}
        />

        <div className="filter-group">
          <button className="reset-button" onClick={() => onFiltersChange(DEFAULT_FILTERS)}>
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}

