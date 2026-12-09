import { useState } from 'react'
import Header from '../components/Header'
import CoverCard from '../components/CoverCard'
import Footer from '../components/Footer'

export default function Home({ events, favorites, setFavorites }) {
  const [imgError, setImgError] = useState(false)
  const baseUrl = import.meta.env.BASE_URL
  const allPhotos = events.flatMap(e => e.photos)

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try { await navigator.share({ title: 'RIDNI', url }) } catch {}
    } else {
      try { await navigator.clipboard.writeText(url); alert('Посилання скопійовано') }
      catch { prompt('Скопіюйте посилання:', url) }
    }
  }

  return (
    <div className="app">
      <Header onShare={share} favorites={favorites} allPhotos={allPhotos} />
      <main>
        <section className="hero-immersive">
          <div className="hero-immersive-bg">
            {!imgError && <img src={`${baseUrl}images/logo/ridni-logo.jpg`} alt="RIDNI" className="hero-img" onError={() => setImgError(true)} />}
          </div>
          <div className="hero-content-bottom">
            <h1 className="hero-title-text">Фотозвіт з подій</h1>
            <p className="hero-subtitle-text">Українська спільнота в Лондоні</p>
            <button className="hero-scroll-btn" onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>Дивитись події</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
            </button>
          </div>
        </section>

        <section className="events-section" id="events">
          <div className="section-header">
            <h2 className="section-title">Події</h2>
            <span className="section-count">{events.length} альбомів</span>
          </div>
          <div className="events-grid">
            {events.map((e, i) => <CoverCard key={e.id} event={e} index={i} />)}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
