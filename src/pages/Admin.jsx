import { useState } from 'react'
import { compressImage } from '../utils/imageUtils'
import { events as defaultEvents } from '../data/events'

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

  const handleLogin = (e) => {
    e.preventDefault()
    if (btoa(password + "_secure_salt_2026") === btoa("RidniAdmin#2026_secure_salt_2026")) {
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
    let updated = [...events]
    if (editingId) {
      updated = updated.map(ev => ev.id === editingId ? { ...ev, name, date, location, description, cover, photos } : ev)
    } else {
      updated = [{ id: `custom-${Date.now()}`, name, date, location, description, cover, photos }, ...updated]
    }
    setEvents(updated)
    localStorage.setItem('ridni_custom_events', JSON.stringify(updated))
    resetForm(); alert('Збережено!')
  }

  const resetToDefault = () => {
    if (confirm('УВАГА! Це видалить усі ваші зміни і поверне стандартні фото. Продовжити?')) {
      localStorage.removeItem('ridni_custom_events')
      setEvents(defaultEvents)
      resetForm()
    }
  }

  if (!isAuth) {
    return (
      <div className="admin-login">
        <form onSubmit={handleLogin} className="admin-login-box">
          <h2>RIDNI CMS</h2>
          <input type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} autoFocus />
          {error && <p style={{color: 'red', fontSize: '12px'}}>{error}</p>}
          <button type="submit" className="btn-primary" style={{width: '100%', marginTop: '16px'}}>Увійти</button>
          <button type="button" onClick={goHome} className="back-btn" style={{marginTop: '16px', width: '100%', justifyContent: 'center'}}>← На головну</button>
        </form>
      </div>
    )
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '16px' }}>Події</h2>
          <button onClick={resetForm} className="btn-primary" style={{ padding: '4px 12px', fontSize: '12px' }}>+ Нова</button>
        </div>
        <div className="admin-event-list" style={{ flex: 1, overflowY: 'auto' }}>
          {events.map(e => (
            <div key={e.id} className={`admin-event-item ${editingId === e.id ? 'active' : ''}`} onClick={() => startEdit(e)}>
              <img src={e.cover} alt="" />
              <div><strong>{e.name}</strong><br/><span style={{ fontSize: '11px', color: 'var(--muted)' }}>{e.photos.length} фото</span></div>
            </div>
          ))}
        </div>
        <div style={{ padding: '20px', borderTop: '1px solid var(--border)' }}>
          <button onClick={resetToDefault} style={{ width: '100%', padding: '10px', marginBottom: '10px', background: 'transparent', border: '1px solid red', color: 'red', cursor: 'pointer', fontSize: '12px' }}>Скинути до стандартних</button>
          <button onClick={goHome} style={{ width: '100%', padding: '10px', background: 'var(--ink)', color: '#fff', border: 'none', cursor: 'pointer' }}>На сайт →</button>
        </div>
      </aside>

      <main className="admin-main">
        <form onSubmit={handleSave} className="admin-editor-form">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
            <h2 style={{ fontFamily: 'var(--serif)' }}>{editingId ? 'Редагування' : 'Нова подія'}</h2>
            <button type="submit" className="btn-primary">Зберегти</button>
          </div>

          <div className="admin-group"><label>Назва</label><input type="text" value={name} onChange={e => setName(e.target.value)} required /></div>
          <div className="admin-group"><label>Дата</label><input type="text" value={date} onChange={e => setDate(e.target.value)} /></div>
          <div className="admin-group"><label>Локація</label><input type="text" value={location} onChange={e => setLocation(e.target.value)} /></div>
          <div className="admin-group"><label>Опис</label><textarea value={description} onChange={e => setDescription(e.target.value)} rows="2"></textarea></div>
          
          <div className="admin-group">
            <label>Обкладинка</label>
            <input type="file" accept="image/*" onChange={handleCover} />
            {cover && <img src={cover} style={{ height: '80px', marginTop: '10px' }} alt="cover" />}
          </div>

          <div className="admin-group">
            <label>Фотографії в альбом ({photos.length})</label>
            <div className="admin-upload-zone">
              <input type="file" accept="image/*" multiple webkitdirectory="true" directory="true" onChange={handlePhotos} disabled={loading} />
              <p>{loading ? progress : 'Натисніть, щоб вибрати папку або багато файлів'}</p>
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
