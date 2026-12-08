import { useEffect, useRef } from 'react'

export default function Lightbox({ photos, index, onClose, onChange }) {
  const photo = photos[index]
  const thumbsRef = useRef(null)

  const prev = () => onChange((index - 1 + photos.length) % photos.length)
  const next = () => onChange((index + 1) % photos.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index])

  // Автоматичне прокручування стрічки до активного фото
  useEffect(() => {
    const el = thumbsRef.current?.querySelector('.lb-thumb.active')
    if (el) el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [index])

  return (
    <div className="lightbox">
      <div className="lb-top-bar">
        <span className="lb-counter">{index + 1} / {photos.length}</span>
        <button className="lb-close" onClick={onClose}>×</button>
      </div>

      <div className="lb-stage">
        <button className="lb-nav lb-prev" onClick={prev}>‹</button>
        <img className="lb-img" src={photo.src} alt={photo.alt} />
        <button className="lb-nav lb-next" onClick={next}>›</button>
      </div>

      <div className="lb-thumbs" ref={thumbsRef}>
        {photos.map((p, i) => (
          <div 
            key={p.id} 
            className={`lb-thumb ${i === index ? 'active' : ''}`} 
            onClick={() => onChange(i)}
          >
            <img src={p.src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  )
}
