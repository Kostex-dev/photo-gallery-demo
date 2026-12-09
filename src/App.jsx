import { useEffect, useState } from 'react'
import Home from './pages/Home'
import Album from './pages/Album'
import Admin from './pages/Admin'
import { events as defaultEvents } from './data/events'
import './styles/main.css'

const parseHash = () => {
  const h = window.location.hash.replace(/^#\/?/, '')
  const parts = h.split('/').filter(Boolean)
  
  // Секретний маршрут для адмінки
  if (parts[0] === 'secure-panel-99') return { page: 'admin' }
  
  if (parts[0] === 'event' && parts[1]) return { page: 'album', id: parts[1] }
  return { page: 'home' }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('ridni_custom_events')
    return saved ? JSON.parse(saved) : defaultEvents
  })

  useEffect(() => {
    const onHash = () => { setRoute(parseHash()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (route.page === 'admin') {
    return <Admin events={events} setEvents={setEvents} goHome={() => window.location.hash = '#/'} />
  }
  
  if (route.page === 'album') {
    const event = events.find(e => e.id === route.id)
    if (event) return <Album event={event} />
  }
  
  return <Home events={events} />
}
