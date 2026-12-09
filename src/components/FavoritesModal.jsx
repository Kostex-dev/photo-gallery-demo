export default function FavoritesModal({ isOpen, onClose, photos }) {
  if (!isOpen) return null
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Ваше обране</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        {photos.length === 0 ? (
          <p className="modal-empty">Ви ще не додали жодного фото в обране.</p>
        ) : (
          <div className="modal-grid">
            {photos.map(p => (
              <img key={p.id} src={p.src} alt="fav" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
