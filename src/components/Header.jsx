export default function Header({ onShare, favoritesCount, showBack, onBack }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          {showBack ? (
            <button className="back-link" onClick={onBack}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              Все события
            </button>
          ) : (
            <a className="logo" href="#/">Moments Studio</a>
          )}
        </div>
        <div className="actions">
          <button className="btn" onClick={onShare}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="10.5" x2="15.4" y2="6.5"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/></svg>
            Поделиться
          </button>
          <button className="btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
            Избранное{favoritesCount > 0 ? <span className="btn-count">{favoritesCount}</span> : ''}
          </button>
          <a href="mailto:hello@moments.studio" className="btn btn-dark">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
            Контакты
          </a>
        </div>
      </div>
    </header>
  )
}
