export default function CoverCard({ event, index }) {
  const num = String(index + 1).padStart(2, '0')
  return (
    <a className="cover-card" href={`#/event/${event.id}`} style={{ animationDelay: `${Math.min(index, 12) * 70}ms` }}>
      <div className="cover-media">
        <img src={event.cover} alt={event.name} loading="lazy" />
        <div className="cover-shade" />
        <div className="cover-tag"><span className="tag-dot" />Коллекция {num}</div>
        <div className="cover-cta">
          <span>Открыть альбом</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </div>
      <div className="cover-body">
        <h2 className="cover-name">{event.name}</h2>
        <p className="cover-meta">
          <span>{event.date}</span>
          <span className="sep">·</span>
          <span>{event.location}</span>
          <span className="sep">·</span>
          <span>{event.photos.length} фото</span>
        </p>
      </div>
    </a>
  )
}
