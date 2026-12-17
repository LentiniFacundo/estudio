import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useScrolled } from '../lib/hooks.js'
import { SITE, whatsappUrl } from '../data/site.js'
import { Close } from './Icons.jsx'

const NAV = [
  { path: '/proyectos', label: 'Proyectos' },
  { path: '/estudio', label: 'Estudio' },
  { path: '/contacto', label: 'Contacto' }
]

export function Wordmark({ className = '' }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 22 22" className="h-[18px] w-[18px]" aria-hidden="true">
        <path d="M1 21V1h20" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="14.5" cy="14.5" r="2.6" fill="#8e4a32" />
      </svg>
      <span className="font-serif text-[1.35rem] leading-none tracking-tight">Solar Nueve</span>
    </span>
  )
}

export default function Header({ path, overHero }) {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const panelRef = useRef(null)
  const light = overHero && !scrolled && !open

  useEffect(() => { setOpen(false) }, [path])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const first = panelRef.current?.querySelector('a')
    first?.focus()
    const onKey = e => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() }
      if (e.key === 'Tab') {
        const items = [btnRef.current, ...panelRef.current.querySelectorAll('a')]
        const i = items.indexOf(document.activeElement)
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus() }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey) }
  }, [open])

  const isActive = p => path === p || path.startsWith(p + '/')

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color] duration-500 ${
        light ? 'border-b border-transparent text-paper' : 'border-b border-ink/10 bg-paper/95 text-ink backdrop-blur-sm'
      }`}
    >
      <div className="frame flex h-16 items-center justify-between md:h-20">
        <a href="#/" className="relative z-50" aria-label="Solar Nueve, ir al inicio">
          <Wordmark />
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-10 text-[0.9rem]">
            {NAV.map(item => (
              <li key={item.path}>
                <a href={'#' + item.path} className="link-line pb-1" aria-current={isActive(item.path) ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`btn px-4 py-2 text-[0.8rem] ${light ? 'border-paper/60 hover:bg-paper hover:text-ink' : 'border-ink/80 hover:bg-ink hover:text-paper'}`}>
                Consultar proyecto
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={btnRef}
          type="button"
          className="relative z-50 -mr-2 flex h-11 items-center gap-3 px-2 md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen(o => !o)}
        >
          <span className="label">{open ? 'Cerrar' : 'Menú'}</span>
          {open ? <Close className="h-4 w-4" /> : (
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]"><span className="h-px bg-current" /><span className="h-px w-3 bg-current" /></span>
          )}
        </button>
      </div>

      {open && createPortal(
        <div id="menu-movil" ref={panelRef} className="fixed inset-0 z-30 flex animate-fade flex-col bg-paper px-5 pb-8 pt-24 text-ink md:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <nav aria-label="Principal (móvil)">
            <ul className="space-y-1">
              {[{ path: '/', label: 'Inicio' }, ...NAV].map((item, i) => (
                <li key={item.path} className="animate-rise" style={{ animationDelay: `${60 + i * 50}ms` }}>
                  <a href={'#' + item.path} className="flex items-baseline gap-4 border-b border-ink/10 py-4" aria-current={(item.path === '/' ? path === '/' : isActive(item.path)) ? 'page' : undefined}>
                    <span className="label w-6 text-stone">0{i + 1}</span>
                    <span className="font-serif text-4xl font-light">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-1 text-sm text-ink-soft">
            <p>{SITE.address.street} · {SITE.address.area}</p>
            <p><a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a></p>
            <p><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Escribinos por WhatsApp</a></p>
          </div>
        </div>,
        document.body
      )}
    </header>
  )
}
