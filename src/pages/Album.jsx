import { useState } from 'react'
import Header from '../components/Header'
import Gallery from '../components/Gallery'
import Lightbox from '../components/Lightbox'
import ReviewSection from '../components/ReviewSection'
import Footer from '../components/Footer'

export default function Album({ event, favorites, setFavorites }) {
  const [active, setActive] = useState(null)

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  }

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try { await navigator.share({ title: event.name, url }) } catch {}
    } else {
      try { await navigator.clipboard.writeText(url); alert('Посилання скопійовано') }
      catch { prompt('Скопіюйте посилання:', url) }
    }
  }

  return (
    <div className="app">
      <Header onShare={share} favorites={favorites} showBack onBack={() => window.location.hash = '#/'} allPhotos={event.photos} />
      <main>
        <section className="album-hero">
          <div className="album-meta">
            <span>{event.date}</span><span className="dot">•</span><span>{event.location}</span><span className="dot">•</span><span>{event.photos.length} фото</span>
          </div>
          <h1 className="album-title">{event.name}</h1>
          <p className="album-desc">{event.description}</p>
        </section>
        <Gallery photos={event.photos} onOpen={setActive} favorites={favorites} onToggleFavorite={toggleFavorite} />
        <ReviewSection />
      </main>
      <Footer />
      {active !== null && <Lightbox photos={event.photos} index={active} onClose={() => setActive(null)} onChange={setActive} />}
    </div>
  )
}
