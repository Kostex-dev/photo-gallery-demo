import { useState, useEffect } from 'react'
import { compressImage } from '../utils/imageUtils'

export default function Admin({ events, setEvents, goHome }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('Лондон')
  const [description, setDescription] = useState('')
  const [cover, setCover] = useState(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(false)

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
      photos: photos.map((src, i) => ({ id: `p-${i}`, src, alt: name }))
    }
    
    const updated = [newEvent, ...events]
    setEvents(updated)
    localStorage.setItem('ridni_events', JSON.stringify(updated))
    
    setName(''); setDate(''); setDescription(''); setCover(null); setPhotos([])
    alert('Подію створено!')
    goHome()
  }

  const deleteEvent = (id) => {
    if (confirm('Видалити цю подію?')) {
      const updated = events.filter(e => e.id !== id)
      setEvents(updated)
      localStorage.setItem('ridni_events', JSON.stringify(updated))
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Адмін-панель RIDNI</h1>
        <button onClick={goHome} className="btn">← На сайт</button>
      </div>
      
      <form onSubmit={handleSubmit} className="admin-form">
        <h2>Створити нову подію</h2>
        <input type="text" placeholder="Назва (напр. Свято Миколая)" value={name} onChange={e => setName(e.target.value)} required />
        <input type="text" placeholder="Дата (напр. 19 грудня 2026)" value={date} onChange={e => setDate(e.target.value)} />
        <input type="text" placeholder="Локація" value={location} onChange={e => setLocation(e.target.value)} />
        <textarea placeholder="Опис події" value={description} onChange={e => setDescription(e.target.value)} rows="3"></textarea>
        
        <label className="file-label">Обкладинка (1 фото):</label>
        <input type="file" accept="image/*" onChange={handleCover} required />
        {cover && <img src={cover} alt="cover preview" className="admin-preview" />}

        <label className="file-label">Фотографії в альбом (можна вибрати багато):</label>
        <input type="file" accept="image/*" multiple onChange={handlePhotos} />
        {loading && <p>Стискаємо фото... зачекайте</p>}
        {photos.length > 0 && <p>Додано фото: {photos.length}</p>}

        <button type="submit" className="btn btn-primary" style={{marginTop: 20}}>Зберегти подію</button>
      </form>

      <div className="admin-list">
        <h2>Існуючі події ({events.length})</h2>
        {events.map(e => (
          <div key={e.id} className="admin-item">
            <img src={e.cover} alt={e.name} />
            <div>
              <strong>{e.name}</strong>
              <p>{e.photos.length} фото</p>
            </div>
            <button onClick={() => deleteEvent(e.id)} className="btn">Видалити</button>
          </div>
        ))}
      </div>
    </div>
  )
}
