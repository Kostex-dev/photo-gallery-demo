import Header from '../components/Header'
import CoverCard from '../components/CoverCard'
import Footer from '../components/Footer'

export default function Home({ events }) {
  const totalPhotos = events.reduce((s, e) => s + e.photos.length, 0)
  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try { await navigator.share({ title: 'Event Galleries', url }) } catch {}
    } else {
      try { await navigator.clipboard.writeText(url); alert('Ссылка скопирована') }
      catch { prompt('Скопируйте ссылку:', url) }
    }
  }
  return (
    <div className="app">
      <Header onShare={share} favoritesCount={0} />
      <main>
        <section className="hero">
          <div className="hero-inner">
            <span className="hero-eyebrow">Моменты · Серия 2026</span>
            <h1 className="hero-title">
              Истории,<br />
              <em>которые остаются</em>
            </h1>
            <p className="hero-sub">Кураторская коллекция событий — снятых с вниманием к свету, деталям и людям.</p>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>{String(events.length).padStart(2, '0')}</strong>
                <span>коллекций</span>
              </div>
              <div className="hero-divider" />
              <div className="hero-stat">
                <strong>{totalPhotos}</strong>
                <span>фотографий</span>
              </div>
              <div className="hero-divider" />
              <div className="hero-stat">
                <strong>2026</strong>
                <span>сезон</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-head-wrap">
          <div className="section-head">
            <h2 className="section-title">Коллекции</h2>
            <p className="section-sub">Нажмите на событие, чтобы открыть альбом</p>
          </div>
        </section>

        <section className="covers">
          <div className="covers-grid">
            {events.map((e, i) => <CoverCard key={e.id} event={e} index={i} />)}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
