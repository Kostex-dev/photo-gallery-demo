const makePhotos = (prefix, count) => {
  const sizes = [[900,1200],[1100,800],[1000,1000],[1000,1400],[1200,800],[1000,1100],[1000,900],[1100,1600]]
  return Array.from({ length: count }, (_, i) => {
    const [w, h] = sizes[i % sizes.length]
    return { id: `${prefix}-${i + 1}`, src: `https://picsum.photos/seed/${prefix}-${i + 1}/${w}/${h}`, alt: `${prefix} photo ${i + 1}`, w, h }
  })
}

const coverSizes = [[1400,1000],[1000,1400],[1400,900],[900,1400],[1400,1200],[1200,1400],[1400,1050],[1000,1300]]
const cover = (seed, i) => {
  const [w, h] = coverSizes[i % coverSizes.length]
  return `https://picsum.photos/seed/${seed}/${w}/${h}`
}

const base = [
  { id:'summer-memories-2026', name:'Summer Memories 2026', date:'12 июля 2026', location:'Barcelona', description:'Summer celebration and unforgettable moments.', photos:makePhotos('summer-memories', 30) },
  { id:'garden-wedding-2026', name:'Garden Wedding 2026', date:'5 июня 2026', location:'Tuscany', description:'A celebration of love in a blooming garden.', photos:makePhotos('garden-wedding', 24) },
  { id:'city-night-party', name:'City Night Party', date:'21 августа 2026', location:'Berlin', description:'Neon lights and rhythms of the night.', photos:makePhotos('city-night', 24) },
  { id:'coastal-elopement', name:'Coastal Elopement', date:'3 мая 2026', location:'Amalfi', description:'Two hearts, one horizon, endless sea.', photos:makePhotos('coastal-elopement', 22) },
  { id:'golden-hour-festival', name:'Golden Hour Festival', date:'18 сентября 2026', location:'Lisbon', description:'Music and light at the edge of summer.', photos:makePhotos('golden-festival', 26) },
  { id:'forest-engagement', name:'Forest Engagement', date:'9 апреля 2026', location:'Black Forest', description:'Quiet love among ancient trees.', photos:makePhotos('forest-engage', 20) },
  { id:'rooftop-celebration', name:'Rooftop Celebration', date:'27 июня 2026', location:'New York', description:'Skyline views and summer toasts.', photos:makePhotos('rooftop', 24) },
  { id:'desert-sunset-shoot', name:'Desert Sunset Shoot', date:'14 августа 2026', location:'Marrakech', description:'Golden dunes and effortless elegance.', photos:makePhotos('desert-sunset', 22) },
  { id:'vineyard-story', name:'Vineyard Story', date:'22 сентября 2026', location:'Bordeaux', description:'Romance among rolling vines.', photos:makePhotos('vineyard', 20) },
  { id:'winter-family-portrait', name:'Winter Family Portrait', date:'8 декабря 2026', location:'Oslo', description:'Warm moments in the cold season.', photos:makePhotos('winter-family', 18) },
  { id:'harbor-wedding', name:'Harbor Wedding', date:'16 июля 2026', location:'Santorini', description:'Seaside vows under white and blue.', photos:makePhotos('harbor-wedding', 26) },
  { id:'urban-anniversary', name:'Urban Anniversary', date:'11 октября 2026', location:'Tokyo', description:'A decade of love in neon city.', photos:makePhotos('urban-anniv', 20) }
]

export const events = base.map((e, i) => ({ ...e, photographer: 'Moments Studio', cover: cover(`ev-${e.id}`, i) }))
export const getEventById = (id) => events.find(e => e.id === id)
