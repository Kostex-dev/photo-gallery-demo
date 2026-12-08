import { useState, useEffect } from 'react'

export default function Header({ onShare, favoritesCount, showBack, onBack }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${!scrolled && !showBack ? 'header-transparent' : ''}`}>
      <div className="header-inner">
        {showBack ? (
          <button className="back-btn" onClick={onBack}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Усі події
          </button>
        ) : (
          <a className="logo-mini-text" href="#/">
            RIDNI
          </a>
        )}
        <div className="header-actions">
          <button className="btn-minimal" onClick={onShare}>Поділитися</button>
          <button className="btn-minimal">Обране {favoritesCount > 0 && `(${favoritesCount})`}</button>
          <a href="mailto:hello@ridni.london" className="btn-minimal btn-solid">Контакти</a>
        </div>
      </div>
    </header>
  )
}
