interface EmptyStateProps {
  icon?: string;
  title?: string;
  message?: string;
}

export function EmptyState({ 
  icon = '📊', 
  title = 'No Data Available', 
  message = 'No data matches the current criteria. Try adjusting your filters.' 
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}

