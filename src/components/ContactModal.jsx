export default function ContactModal({ isOpen, onClose }) {
  if (!isOpen) return null
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content contact-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Зв'язатися з нами</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <p>Маєте питання щодо фотографій або хочете замовити зйомку?</p>
        <div className="contact-links">
          <a href="mailto:hello@ridni.london" className="btn-primary">Написати на Email</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn-outline">Instagram RIDNI</a>
        </div>
      </div>
    </div>
  )
}
