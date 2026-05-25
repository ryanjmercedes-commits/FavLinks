interface HeaderProps {
  count: number
}

export function Header({ count }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-icon" aria-hidden="true">
          ★
        </span>
        <div>
          <h1>FavLinks</h1>
          <p className="header-subtitle">Your personal bookmark collection</p>
        </div>
      </div>
      <span className="header-count">
        {count} {count === 1 ? 'link' : 'links'}
      </span>
    </header>
  )
}
