const BASE = import.meta.env.BASE_URL

export const full = file => `${BASE}img/full/${file}.webp`
export const thumb = file => `${BASE}img/thumb/${file}.webp`
export const portrait = (id, small) => `${BASE}img/team/equipo-${id}${small ? '-sm' : ''}.webp`

// srcset con miniatura (800 px) y versión grande
export const srcSet = (file, w) => `${thumb(file)} 800w, ${full(file)} ${w}w`
