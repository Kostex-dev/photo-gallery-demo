import { useState, useEffect } from 'react'
import { compressImage } from '../utils/imageUtils'

export default function Admin({ events, setEvents, goHome }) {
  const [isAuth, setIsAuth] = useState(false)
  const [password, setPassword] = useState('')
  
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('Лондон')
  const [description, setDescription] = useState('')
  const [cover, setCover] = useState(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === 'ridni2026') { // Пароль для входу
      setIsAuth(true)
    } else {
      alert('Невірний пароль')
    }
  }

  const handleCover = async (e) => {
    const file = e.target.files[0]
    if (file) setCover(await compressImage(file))
  }

  const handlePhotos = async (e) => {
    const files = Array.from(e.target.files)
    setLoading(true)
    const compressed = await Promise.all(files.map(f => compressImage(f, 1000)))
    setPhotos(prev => [...prev, ...compressed])
    setLoading(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !cover) return alert('Введіть назву та додайте обкладинку')
    
    const newEvent = {
      id: `custom-${Date.now()}`,
      name,
      date,
      location,
      description,
      cover,
      photos: photos.map((src, i) => ({ id: `p-${Date.now()}-${i}`, src, alt: name }))
    }
    
    const updated = [newEvent, ...events]
    setEvents(updated)
    localStorage.setItem('ridni_custom_events', JSON.stringify(updated))
    
    setName(''); setDate(''); setDescription(''); setCover(null); setPhotos([])
    alert('Подію успішно створено! Вона з\'явилась на головній сторінці.')
  }

  const deleteEvent = (id) => {
    if (confirm('Ви впевнені, що хочете видалити цю подію?')) {
      const updated = events.filter(e => e.id !== id)
      setEvents(updated)
      localStorage.setItem('ridni_custom_events', JSON.stringify(updated))
    }
  }

  if (!isAuth) {
    return (
      <div className="admin-login">
        <form onSubmit={handleLogin} className="admin-login-box">
          <h2>Вхід для адміна</h2>
          <p>Введіть пароль для керування галереєю</p>
          <input 
            type="password" 
            placeholder="Пароль (ridni2026)" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
          />
          <button type="submit" className="btn-primary">Увійти</button>
          <button type="button" onClick={goHome} className="btn-text">← На головну</button>
        </form>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Керування подіями</h1>
        <button onClick={goHome} className="btn-minimal">← На сайт</button>
      </div>
      
      <form onSubmit={handleSubmit} className="admin-form">
        <h3>Створити нову подію</h3>
        <input type="text" placeholder="Назва події" value={name} onChange={e => setName(e.target.value)} required />
        <input type="text" placeholder="Дата (напр. 19 грудня 2026)" value={date} onChange={e => setDate(e.target.value)} />
        <input type="text" placeholder="Локація" value={location} onChange={e => setLocation(e.target.value)} />
        <textarea placeholder="Короткий опис події" value={description} onChange={e => setDescription(e.target.value)} rows="3"></textarea>
        
        <label className="file-label">Обкладинка (1 фото):</label>
        <input type="file" accept="image/*" onChange={handleCover} required />
        {cover && <img src={cover} alt="preview" className="admin-preview" />}

        <label className="file-label">Фотографії в альбом (можна вибрати відразу багато):</label>
        <input type="file" accept="image/*" multiple onChange={handlePhotos} />
        {loading && <p className="admin-info">Стискаємо фото... зачекайте...</p>}
        {photos.length > 0 && <p className="admin-info">Готово до завантаження фото: {photos.length}</p>}

        <button type="submit" className="btn-primary" style={{marginTop: '20px'}}>Зберегти подію</button>
      </form>

      <div className="admin-list">
        <h3>Твої додані події ({events.length})</h3>
        {events.map(e => (
          <div key={e.id} className="admin-item">
            <img src={e.cover} alt={e.name} />
            <div>
              <strong>{e.name}</strong>
              <p>{e.photos.length} фото</p>
            </div>
            <button onClick={() => deleteEvent(e.id)} className="btn-delete">Видалити</button>
          </div>
        ))}
      </div>
    </div>
  )
}
