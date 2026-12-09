import { useState, useEffect } from 'react'
import FavoritesModal from './FavoritesModal'
import ContactModal from './ContactModal'

export default function Header({ onShare, favorites, showBack, onBack, allPhotos }) {
  const [scrolled, setScrolled] = useState(false)
  const [showFavs, setShowFavs] = useState(false)
  const [showContacts, setShowContacts] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const favPhotos = allPhotos ? allPhotos.filter(p => favorites.includes(p.id)) : []

  const NavButtons = () => (
    <>
      <button className="btn-minimal" onClick={onShare}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
        <span>Поділитися</span>
      </button>
      <button className="btn-minimal" onClick={() => setShowFavs(true)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        <span>Обране {favorites.length > 0 && `(${favorites.length})`}</span>
      </button>
      <button className="btn-minimal btn-solid" onClick={() => setShowContacts(true)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
        <span>Контакти</span>
      </button>
    </>
  )

  const MobileNavButtons = () => (
    <>
      <button className="mobile-nav-btn" onClick={onShare}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
        <span>Поділитися</span>
      </button>
      <button className="mobile-nav-btn" onClick={() => setShowFavs(true)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        <span>Обране</span>
      </button>
      <button className="mobile-nav-btn" onClick={() => setShowContacts(true)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
        <span>Контакти</span>
      </button>
    </>
  )

  return (
    <>
      <header className={`header ${(!scrolled && !showBack) ? 'header-transparent' : 'scrolled'}`}>
        <div className="header-inner">
          {showBack ? (
            <button className="back-btn" onClick={onBack}>← Усі події</button>
          ) : (
            <a className="logo-mini-text" href="#/">RIDNI</a>
          )}
          
          <div className="header-actions">
            <NavButtons />
          </div>
        </div>
      </header>

      <div className="mobile-bottom-nav">
        <MobileNavButtons />
      </div>

      <FavoritesModal isOpen={showFavs} onClose={() => setShowFavs(false)} photos={favPhotos} />
      <ContactModal isOpen={showContacts} onClose={() => setShowContacts(false)} />
    </>
  )
}
