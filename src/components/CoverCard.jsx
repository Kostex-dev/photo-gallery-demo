export default function CoverCard({ event }) {
  return (
    <a className="event-card" href={`#/event/${event.id}`}>
      <div className="event-img-box">
        <img src={event.cover} alt={event.name} loading="lazy" />
      </div>
      <div className="event-content">
        <div className="event-meta-top">
          <span>{event.date}</span>
          <span className="dot">•</span>
          <span>{event.location}</span>
        </div>
        <h3 className="event-title">{event.name}</h3>
        <div className="event-footer">
          <span className="event-count">{event.photos.length} фотографій</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </a>
  )
}
