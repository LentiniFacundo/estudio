import { useEffect, useState } from 'react'

// Ruteo por hash (#/proyectos/casa-ombu): funciona en GitHub Pages y cualquier hosting estático
// sin configurar redirecciones.
function read() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [path, qs = ''] = raw.split('?')
  const clean = '/' + path.split('/').filter(Boolean).join('/')
  return {
    path: clean,
    segments: clean.split('/').filter(Boolean),
    params: Object.fromEntries(new URLSearchParams(qs))
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const update = () => setRoute(read())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return route
}

export function href(path, params) {
  const qs = params ? new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString() : ''
  return '#' + path + (qs ? '?' + qs : '')
}

// Cambia la URL sin sumar una entrada al historial (útil para filtros)
export function replaceRoute(path, params) {
  const next = href(path, params)
  if (window.location.hash === next) return
  history.replaceState(null, '', next)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}
