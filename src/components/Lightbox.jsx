import { useEffect, useRef, useState } from 'react'
import { full } from '../lib/media.js'
import { Arrow, Close } from './Icons.jsx'

// Visor de fotos accesible: teclado (← → Esc), gestos táctiles, foco atrapado y devuelto al cerrar.
export default function Lightbox({ images, index, onClose, onIndex, title }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const touch = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const img = images[index]
  const total = images.length

  const go = step => onIndex((index + step + total) % total)

  useEffect(() => {
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.body.style.overflow = prevOverflow; opener?.focus?.() }
  }, [])

  useEffect(() => {
    setLoaded(false)
    // precarga las vecinas
    ;[1, -1].forEach(s => { const i = new Image(); i.src = full(images[(index + s + total) % total].file) })
  }, [index])

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') {
        const items = [...dialogRef.current.querySelectorAll('button')]
        const i = items.indexOf(document.activeElement)
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus() }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const onTouchStart = e => { touch.current = e.touches[0].clientX }
  const onTouchEnd = e => {
    if (touch.current == null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    touch.current = null
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Galería de ${title}`}
      className="fixed inset-0 z-50 flex animate-fade flex-col bg-[#121211] text-paper"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-8">
        <p className="label text-paper/70" aria-hidden="true">
          <span className="text-paper">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
        </p>
        <p className="sr-only" aria-live="polite">Foto {index + 1} de {total}: {img.alt}</p>
        <button ref={closeRef} type="button" onClick={onClose} className="-mr-2 flex h-11 items-center gap-3 px-2 hover:text-paper/70">
          <span className="label">Cerrar</span><Close className="h-4 w-4" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
        <img
          key={img.file}
          src={full(img.file)}
          alt={img.alt}
          width={img.w}
          height={img.h}
          onLoad={() => setLoaded(true)}
          className={`max-h-full max-w-full object-contain transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-1 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-paper/70 hover:text-paper sm:left-4 sm:flex">
          <Arrow dir="left" className="h-4 w-6" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Foto siguiente" className="absolute right-1 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-paper/70 hover:text-paper sm:right-4 sm:flex">
          <Arrow className="h-4 w-6" />
        </button>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <p className="max-w-2xl text-sm text-paper/70">{img.alt}</p>
        <div className="flex gap-2 sm:hidden">
          <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="flex h-11 w-11 items-center justify-center border border-paper/30"><Arrow dir="left" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Foto siguiente" className="flex h-11 w-11 items-center justify-center border border-paper/30"><Arrow /></button>
        </div>
      </div>
    </div>
  )
}
