import { SITE, whatsappUrl } from '../data/site.js'
import { Wordmark } from './Header.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink text-paper">
      <div className="frame grid grid-cols-12 gap-x-6 gap-y-12 py-16 md:py-20">
        <div className="col-span-12 md:col-span-5">
          <Wordmark />
          <p className="mt-6 max-w-sm font-serif text-2xl font-light leading-snug text-paper/85">
            Arquitectura, interiores y reformas en Buenos Aires desde {SITE.founded}.
          </p>
        </div>
        <div className="col-span-6 md:col-span-2 md:col-start-7">
          <p className="label text-paper/50">Sitio</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className="link-line" href="#/proyectos">Proyectos</a></li>
            <li><a className="link-line" href="#/estudio">Estudio</a></li>
            <li><a className="link-line" href="#/contacto">Contacto</a></li>
          </ul>
        </div>
        <div className="col-span-6 md:col-span-4">
          <p className="label text-paper/50">Taller</p>
          <address className="mt-4 space-y-2 text-sm not-italic text-paper/85">
            <p>{SITE.address.street}<br />{SITE.address.area}</p>
            <p><a className="link-line" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p><a className="link-line" href={SITE.phoneHref}>{SITE.phone}</a></p>
            <p><a className="link-line" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a> · {SITE.instagram}</p>
          </address>
        </div>
      </div>
      <div className="frame flex flex-col gap-2 border-t border-paper/15 py-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {SITE.legal}. Estudio ficticio con fines de demostración.</p>
        <p>Demo desarrollada por Facundo Lentini</p>
      </div>
    </footer>
  )
}
