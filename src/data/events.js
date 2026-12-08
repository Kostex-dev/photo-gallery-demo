const makePhotos = (prefix, count) => {
  const sizes = [[900,1200],[1100,800],[1000,1000],[1000,1400],[1200,800],[1000,1100],[1000,900],[1100,1600]]
  return Array.from({ length: count }, (_, i) => {
    const [w, h] = sizes[i % sizes.length]
    return { 
      id: `${prefix}-${i + 1}`, 
      src: `https://picsum.photos/seed/ridni-${prefix}-${i + 1}/${w}/${h}`, 
      alt: `Фото з події ${prefix}`, 
      w, h 
    }
  })
}

const coverSizes = [[1400,1000],[1000,1400],[1400,900],[900,1400],[1400,1200],[1200,1400],[1400,1050],[1000,1300]]
const cover = (seed, i) => {
  const [w, h] = coverSizes[i % coverSizes.length]
  return `https://picsum.photos/seed/ridni-cover-${seed}/${w}/${h}`
}

const base = [
  { id:'ukrainian-cinema-night', name:'Український кіновечір', date:'12 липня 2026', location:'Лондон', description:'Перегляд сучасного українського кіно та обговорення з режисерами.', photos:makePhotos('cinema', 24) },
  { id:'cultural-exchange', name:'Культурний обмін', date:'5 червня 2026', location:'Лондон', description:'Вечір української культури, музики та традицій.', photos:makePhotos('culture', 20) },
  { id:'charity-fair', name:'Благодійний ярмарок', date:'21 серпня 2026', location:'Лондон', description:'Ярмарок на підтримку українських родин у Великій Британії.', photos:makePhotos('charity', 22) },
  { id:'literary-readings', name:'Літературні читання', date:'3 травня 2026', location:'Лондон', description:'Сучасна українська поезія та проза у виконанні авторів.', photos:makePhotos('literature', 18) },
  { id:'music-evening', name:'Музичний вечір', date:'18 вересня 2026', location:'Лондон', description:'Живий виступ українських музикантів у Лондоні.', photos:makePhotos('music', 24) },
  { id:'art-exhibition', name:'Виставка мистецтва', date:'9 квітня 2026', location:'Лондон', description:'Роботи українських художників та скульпторів.', photos:makePhotos('art', 20) },
  { id:'dance-workshop', name:'Танцювальний майстер-клас', date:'27 червня 2026', location:'Лондон', description:'Українські народні танці для всіх охочих.', photos:makePhotos('dance', 16) },
  { id:'culinary-evening', name:'Кулінарний вечір', date:'14 серпня 2026', location:'Лондон', description:'Приготування традиційних українських страв разом.', photos:makePhotos('culinary', 18) },
  { id:'photo-session', name:'Фотосесія спільноти', date:'22 вересня 2026', location:'Лондон', description:'Професійні портрети членів української спільноти.', photos:makePhotos('photo', 22) },
  { id:'volunteer-action', name:'Волонтерська акція', date:'8 грудня 2026', location:'Лондон', description:'Збір допомоги та підтримка переселенців.', photos:makePhotos('volunteer', 16) },
  { id:'festive-concert', name:'Святковий концерт', date:'16 липня 2026', location:'Лондон', description:'Святкування українських традицій та музики.', photos:makePhotos('concert', 26) },
  { id:'film-festival', name:'Кінофестиваль', date:'11 жовтня 2026', location:'Лондон', description:'Показ українських короткометражних фільмів.', photos:makePhotos('festival', 20) }
]

export const events = base.map((e, i) => ({ 
  ...e, 
  photographer: 'RIDNI London', 
  cover: cover(e.id, i) 
}))

export const getEventById = (id) => events.find(e => e.id === id)
