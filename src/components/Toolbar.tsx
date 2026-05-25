import type { SortOption } from '../types'

interface ToolbarProps {
  search: string
  onSearchChange: (value: string) => void
  sort: SortOption
  onSortChange: (value: SortOption) => void
  tags: string[]
  activeTag: string | null
  onTagChange: (tag: string | null) => void
}

export function Toolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  tags,
  activeTag,
  onTagChange,
}: ToolbarProps) {
  return (
    <div className="toolbar">
      <input
        type="search"
        className="search-input"
        placeholder="Search links, tags, or URLs…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search links"
      />

      <select
        className="sort-select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        aria-label="Sort links"
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="title">Title A–Z</option>
      </select>

      {tags.length > 0 && (
        <div className="tag-filters">
          <button
            type="button"
            className={`tag-filter ${activeTag === null ? 'active' : ''}`}
            onClick={() => onTagChange(null)}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`tag-filter ${activeTag === tag ? 'active' : ''}`}
              onClick={() => onTagChange(activeTag === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
