export default function Gallery({ photos, onOpen, favorites, onToggleFavorite }) {
  return (
    <section className="gallery">
      <div className="gallery-grid">
        {photos.map((p, i) => (
          <figure className="photo" key={p.id} onClick={() => onOpen(i)}>
            <img src={p.src} alt={p.alt} loading="lazy" />
            <button 
              className={`fav ${favorites.includes(p.id) ? 'is-fav' : ''}`} 
              onClick={(e) => { e.stopPropagation(); onToggleFavorite(p.id) }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={favorites.includes(p.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
            </button>
          </figure>
        ))}
      </div>
    </section>
  )
}
