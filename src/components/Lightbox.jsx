import { useEffect, useRef } from 'react'

const getHiRes = (photo) => {
  const scale = Math.max(1, 1600 / Math.max(photo.w, photo.h))
  const w = Math.round(photo.w * scale)
  const h = Math.round(photo.h * scale)
  return photo.src.replace(/\/(\d+)\/(\d+)$/, `/${w}/${h}`)
}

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

  useEffect(() => {
    const el = thumbsRef.current?.querySelector('.lb-thumb.active')
    if (el) el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [index])

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lb-counter">{index + 1} / {photos.length}</div>
      <button className="lb-close" onClick={onClose} aria-label="Close">×</button>
      <div className="lb-stage">
        <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous">‹</button>
        <img className="lb-img" key={photo.id} src={getHiRes(photo)} alt={photo.alt} onClick={(e) => e.stopPropagation()} />
        <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next">›</button>
      </div>
      <div className="lb-thumbs" ref={thumbsRef} onClick={(e) => e.stopPropagation()}>
        {photos.map((p, i) => (
          <div key={p.id} className={`lb-thumb ${i === index ? 'active' : ''}`} onClick={() => onChange(i)}>
            <img src={p.src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  )
}
