import { useState } from 'react'
import { compressImage } from '../utils/imageUtils'

export default function Admin({ events, setEvents, goHome }) {
  const [isAuth, setIsAuth] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Стан форми
  const [editingId, setEditingId] = useState(null)
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('Лондон')
  const [description, setDescription] = useState('')
  const [cover, setCover] = useState(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(false)

  // Захист пароля (Base64 + Salt). Пароль: RidniAdmin#2026
  const handleLogin = (e) => {
    e.preventDefault()
    const hash = btoa(password + "_secure_salt_2026")
    const validHash = btoa("RidniAdmin#2026_secure_salt_2026")
    
    if (hash === validHash) {
      setIsAuth(true)
      setError('')
    } else {
      setError('Невірний пароль доступу')
    }
  }

  const handleCover = async (e) => {
    const file = e.target.files[0]
    if (file) setCover(await compressImage(file, 1400))
  }

  const handlePhotos = async (e) => {
    const files = Array.from(e.target.files)
    setLoading(true)
    const compressed = await Promise.all(files.map(f => compressImage(f, 1200)))
    setPhotos(prev => [...prev, ...compressed.map((src, i) => ({ id: `new-${Date.now()}-${i}`, src, alt: name || 'Фото' }))])
    setLoading(false)
  }

  const resetForm = () => {
    setEditingId(null)
    setName(''); setDate(''); setDescription(''); setCover(null); setPhotos([]);
  }

  const startEdit = (event) => {
    setEditingId(event.id)
    setName(event.name)
    setDate(event.date)
    setLocation(event.location)
    setDescription(event.description)
    setCover(event.cover)
    setPhotos(event.photos)
    window.scrollTo(0, 0)
  }

  const removePhotoFromList = (photoId) => {
    setPhotos(prev => prev.filter(p => p.id !== photoId))
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!name || !cover) return alert('Заповніть назву та додайте обкладинку')
    
    let updatedEvents = [...events]
    
    if (editingId) {
      // Редагування існуючої
      updatedEvents = updatedEvents.map(ev => 
        ev.id === editingId 
          ? { ...ev, name, date, location, description, cover, photos } 
          : ev
      )
    } else {
      // Створення нової
      const newEvent = {
        id: `custom-${Date.now()}`,
        name, date, location, description, cover, photos
      }
      updatedEvents = [newEvent, ...updatedEvents]
    }
    
    setEvents(updatedEvents)
    localStorage.setItem('ridni_custom_events', JSON.stringify(updatedEvents))
    resetForm()
    alert('Зміни успішно збережено!')
  }

  const deleteEvent = (id) => {
    if (confirm('Ви впевнені, що хочете видалити цю подію назавжди?')) {
      const updated = events.filter(e => e.id !== id)
      setEvents(updated)
      localStorage.setItem('ridni_custom_events', JSON.stringify(updated))
      if (editingId === id) resetForm()
    }
  }

  // ЕКРАН ВХОДУ
  if (!isAuth) {
    return (
      <div className="admin-login">
        <form onSubmit={handleLogin} className="admin-login-box">
          <h2>RIDNI CMS</h2>
          <p>Введіть код доступу</p>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            autoFocus
          />
          {error && <span className="admin-error">{error}</span>}
          <button type="submit" className="btn-primary">Увійти</button>
          <button type="button" onClick={goHome} className="btn-text">← На головну</button>
        </form>
      </div>
    )
  }

  // ІНТЕРФЕЙС АДМІНКИ
  return (
    <div className="admin-layout">
      {/* ЛІВА ПАНЕЛЬ - СПИСОК ПОДІЙ */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2>Події ({events.length})</h2>
          <button onClick={resetForm} className="btn-add">+ Нова</button>
        </div>
        <div className="admin-event-list">
          {events.map(e => (
            <div 
              key={e.id} 
              className={`admin-event-item ${editingId === e.id ? 'active' : ''}`}
              onClick={() => startEdit(e)}
            >
              <img src={e.cover} alt="" />
              <div>
                <strong>{e.name}</strong>
                <span>{e.photos.length} фото</span>
              </div>
            </div>
          ))}
        </div>
        <button onClick={goHome} className="btn-logout">На сайт →</button>
      </aside>

      {/* ПРАВА ПАНЕЛЬ - РЕДАКТОР */}
      <main className="admin-main">
        <form onSubmit={handleSave} className="admin-editor-form">
          <div className="admin-editor-header">
            <h2>{editingId ? 'Редагувати подію' : 'Створити подію'}</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              {editingId && (
                <button type="button" onClick={() => deleteEvent(editingId)} className="btn-delete">
                  Видалити подію
                </button>
              )}
              <button type="submit" className="btn-primary">Зберегти</button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-group">
              <label>Назва події</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div className="admin-group">
              <label>Дата</label>
              <input type="text" value={date} onChange={e => setDate(e.target.value)} placeholder="напр. 19 грудня 2026" />
            </div>
          </div>

          <div className="admin-group">
            <label>Локація</label>
            <input type="text" value={location} onChange={e => setLocation(e.target.value)} />
          </div>

          <div className="admin-group">
            <label>Опис</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows="3"></textarea>
          </div>

          <div className="admin-group">
            <label>Обкладинка</label>
            <div className="admin-upload-row">
              <input type="file" accept="image/*" onChange={handleCover} />
              {cover && <img src={cover} alt="cover" className="admin-cover-preview" />}
            </div>
          </div>

          <div className="admin-group">
            <label>Фотографії в альбомі ({photos.length})</label>
            <div className="admin-photos-manager">
              {photos.map(p => (
                <div key={p.id} className="admin-photo-thumb">
                  <img src={p.src} alt="" />
                  <button type="button" onClick={() => removePhotoFromList(p.id)}>×</button>
                </div>
              ))}
              <label className="admin-add-photo">
                {loading ? '...' : '+'}
                <input type="file" accept="image/*" multiple onChange={handlePhotos} disabled={loading} />
              </label>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
