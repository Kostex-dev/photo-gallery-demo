import { useState } from 'react'
import Header from '../components/Header'
import Gallery from '../components/Gallery'
import Lightbox from '../components/Lightbox'
import ReviewSection from '../components/ReviewSection'
import Footer from '../components/Footer'

export default function Album({ event }) {
  const [active, setActive] = useState(null)
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('favs-all') || '[]') } catch { return [] }
  })

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
      localStorage.setItem('favs-all', JSON.stringify(next))
      return next
    })
  }

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try { await navigator.share({ title: event.name, url }) } catch {}
    } else {
      try { await navigator.clipboard.writeText(url); alert('Ссылка скопирована') }
      catch { prompt('Скопируйте ссылку:', url) }
    }
  }

  const goBack = () => { window.location.hash = '#/' }

  return (
    <div className="app">
      <Header onShare={share} favoritesCount={favorites.length} showBack onBack={goBack} />
      <main>
        <section className="hero">
          <h1 className="hero-title">{event.name}</h1>
          <p className="hero-sub">{event.date} · {event.location} · {event.photos.length} фото · {event.photographer}</p>
          <p className="hero-desc">{event.description}</p>
        </section>
        <Gallery photos={event.photos} onOpen={setActive} favorites={favorites} onToggleFavorite={toggleFavorite} />
        <ReviewSection />
      </main>
      <Footer />
      {active !== null && (
        <Lightbox photos={event.photos} index={active} onClose={() => setActive(null)} onChange={setActive} />
      )}
    </div>
  )
}
