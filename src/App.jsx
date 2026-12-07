import { useEffect, useState } from 'react'
import Home from './pages/Home'
import Album from './pages/Album'
import { events, getEventById } from './data/events'
import './styles/main.css'

const parseHash = () => {
  const h = window.location.hash.replace(/^#\/?/, '')
  const parts = h.split('/').filter(Boolean)
  if (parts[0] === 'event' && parts[1]) return { page: 'album', id: parts[1] }
  return { page: 'home' }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  useEffect(() => {
    const onHash = () => { setRoute(parseHash()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  if (route.page === 'album') {
    const event = getEventById(route.id)
    if (event) return <Album event={event} />
  }
  return <Home events={events} />
}
