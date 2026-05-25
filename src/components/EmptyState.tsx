interface EmptyStateProps {
  hasLinks: boolean
  isFiltered: boolean
}

export function EmptyState({ hasLinks, isFiltered }: EmptyStateProps) {
  if (isFiltered) {
    return (
      <div className="empty-state">
        <p className="empty-icon" aria-hidden="true">
          🔍
        </p>
        <h3>No matches</h3>
        <p>Try a different search term or clear your tag filter.</p>
      </div>
    )
  }

  if (!hasLinks) {
    return (
      <div className="empty-state">
        <p className="empty-icon" aria-hidden="true">
          ★
        </p>
        <h3>No links yet</h3>
        <p>Add your first favorite link using the form on the left.</p>
      </div>
    )
  }

  return null
}
