import { useState } from 'react'
import { compressImage } from '../utils/imageUtils'

export default function Admin({ events, setEvents, goHome }) {
  const [isAuth, setIsAuth] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('Лондон')
  const [description, setDescription] = useState('')
  const [cover, setCover] = useState(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState('')

  const totalPhotosCount = events.reduce((sum, e) => sum + e.photos.length, 0)

  const handleLogin = (e) => {
    e.preventDefault()
    const hash = btoa(password + "_secure_salt_2026")
    if (hash === btoa("RidniAdmin#2026_secure_salt_2026")) {
      setIsAuth(true); setError('')
    } else { setError('Невірний пароль') }
  }

  const handleCover = async (e) => {
    const file = e.target.files[0]
    if (file) setCover(await compressImage(file, 1200))
  }

  const handlePhotos = async (e) => {
    const files = Array.from(e.target.files)
    if (!files.length) return
    
    setLoading(true)
    const newPhotos = []
    
    for (let i = 0; i < files.length; i++) {
      setProgress(`Обробка ${i + 1} з ${files.length}...`)
      const compressed = await compressImage(files[i], 1000)
      newPhotos.push({ id: `new-${Date.now()}-${i}`, src: compressed, alt: name || 'Фото' })
    }
    
    setPhotos(prev => [...prev, ...newPhotos])
    setProgress('')
    setLoading(false)
  }

  const handleClearAllPhotos = () => {
    if (confirm('Ви впевнені, що хочете видалити ВСІ фото з цього альбому?')) setPhotos([])
  }

  const resetForm = () => {
    setEditingId(null); setName(''); setDate(''); setDescription(''); setCover(null); setPhotos([]);
  }

  const startEdit = (event) => {
    setEditingId(event.id); setName(event.name); setDate(event.date); setLocation(event.location);
    setDescription(event.description); setCover(event.cover); setPhotos(event.photos);
    window.scrollTo(0, 0)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!name || !cover) return alert('Заповніть назву та додайте обкладинку')
    
    let updatedEvents = [...events]
    if (editingId) {
      updatedEvents = updatedEvents.map(ev => ev.id === editingId ? { ...ev, name, date, location, description, cover, photos } : ev)
    } else {
      updatedEvents = [{ id: `custom-${Date.now()}`, name, date, location, description, cover, photos }, ...updatedEvents]
    }
    
    setEvents(updatedEvents)
    localStorage.setItem('ridni_custom_events', JSON.stringify(updatedEvents))
    resetForm(); alert('Збережено!')
  }

  if (!isAuth) {
    return (
      <div className="admin-login">
        <form onSubmit={handleLogin} className="admin-login-box">
          <h2>RIDNI CMS</h2>
          <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} autoFocus />
          {error && <span className="admin-error">{error}</span>}
          <button type="submit" className="btn-primary">Увійти</button>
          <button type="button" onClick={goHome} className="btn-text">← На головну</button>
        </form>
      </div>
    )
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2>Керування</h2>
          <button onClick={resetForm} className="btn-add">+ Створити</button>
        </div>
        
        <div className="admin-stats">
          <div><span>{events.length}</span> Подій</div>
          <div><span>{totalPhotosCount}</span> Фото</div>
        </div>

        <div className="admin-event-list">
          {events.map(e => (
            <div key={e.id} className={`admin-event-item ${editingId === e.id ? 'active' : ''}`} onClick={() => startEdit(e)}>
              <img src={e.cover} alt="" />
              <div><strong>{e.name}</strong><span>{e.photos.length} фото</span></div>
            </div>
          ))}
        </div>
        <button onClick={goHome} className="btn-logout">На сайт →</button>
      </aside>

      <main className="admin-main">
        <form onSubmit={handleSave} className="admin-editor-form">
          <div className="admin-editor-header">
            <h2>{editingId ? 'Редагування' : 'Нова подія'}</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="submit" className="btn-primary">Зберегти зміни</button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-group">
              <label>Назва</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div className="admin-group">
              <label>Дата</label>
              <input type="text" value={date} onChange={e => setDate(e.target.value)} />
            </div>
          </div>

          <div className="admin-grid-2">
             <div className="admin-group">
              <label>Локація</label>
              <input type="text" value={location} onChange={e => setLocation(e.target.value)} />
            </div>
            <div className="admin-group">
              <label>Обкладинка</label>
              <input type="file" accept="image/*" onChange={handleCover} />
              {cover && <img src={cover} className="admin-cover-preview" alt="cover" />}
            </div>
          </div>

          <div className="admin-group">
            <label>Опис</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows="2"></textarea>
          </div>

          <div className="admin-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label>Фотографії ({photos.length})</label>
              {photos.length > 0 && <button type="button" onClick={handleClearAllPhotos} className="btn-text" style={{color: '#e11d48'}}>Очистити всі</button>}
            </div>
            
            <div className="admin-upload-zone">
              <input type="file" accept="image/*" multiple webkitdirectory="true" directory="true" onChange={handlePhotos} disabled={loading} />
              <p>{loading ? progress : 'Натисніть або перетягніть папку/файли сюди'}</p>
            </div>

            <div className="admin-photos-manager">
              {photos.map(p => (
                <div key={p.id} className="admin-photo-thumb">
                  <img src={p.src} alt="" />
                  <button type="button" onClick={() => setPhotos(prev => prev.filter(x => x.id !== p.id))}>×</button>
                </div>
              ))}
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
