import { useState } from 'react'
import { useTitle } from '../lib/hooks.js'
import { thumb } from '../lib/media.js'
import { PROJECTS, categoryLabel, findProject } from '../data/projects.js'
import Photo from '../components/Photo.jsx'
import Reveal from '../components/Reveal.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { Arrow, WhatsApp } from '../components/Icons.jsx'
import { whatsappUrl } from '../data/site.js'
import NotFound from './NotFound.jsx'

const fmt = new Intl.NumberFormat('es-AR')

// Composición de la galería según la posición de cada foto (después de la principal)
const GALLERY = [
  { cls: 'md:col-span-6', ratio: '4 / 5', sizes: '(min-width: 768px) 50vw, 100vw' },
  { cls: 'md:col-span-5 md:col-start-8 md:mt-40', ratio: '4 / 5', sizes: '(min-width: 768px) 42vw, 100vw' },
  { cls: 'md:col-span-8 md:col-start-3', ratio: '3 / 2', sizes: '(min-width: 768px) 66vw, 100vw' }
]

export default function ProjectDetail({ slug }) {
  const project = findProject(slug)
  const [open, setOpen] = useState(null)
  useTitle(project ? project.title : 'Proyecto no encontrado')
  if (!project) return <NotFound />

  const idx = PROJECTS.indexOf(project)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
  const [cover, ...rest] = project.images

  const facts = [
    ['Año', project.year],
    ['Superficie', `${fmt.format(project.area)} m²`],
    ['Ubicación', project.location],
    ['Estado', project.status]
  ]

  return (
    <article>
      <header className="frame pb-10 pt-28 md:pb-14 md:pt-40">
        <nav aria-label="Ruta de navegación" className="label animate-rise text-stone">
          <a href="#/proyectos" className="link-line">Proyectos</a>
          <span aria-hidden="true" className="mx-2">/</span>
          <a href={`#/proyectos?cat=${project.category}`} className="link-line">{categoryLabel(project.category)}</a>
        </nav>
        <div className="mt-6 grid grid-cols-12 gap-x-6 gap-y-6">
          <h1 className="col-span-12 animate-rise text-5xl leading-[0.98] sm:text-6xl lg:col-span-8 lg:text-[5.75rem]" style={{ animationDelay: '80ms' }}>
            {project.title}
          </h1>
          <p className="col-span-12 animate-rise self-end font-serif text-xl font-light italic leading-snug text-ink-soft md:col-span-8 lg:col-span-4 lg:text-2xl" style={{ animationDelay: '160ms' }}>
            {project.summary}
          </p>
        </div>
      </header>

      <div className="frame">
        <button type="button" onClick={() => setOpen(0)} className="group block w-full cursor-zoom-in text-left" aria-label={`Ampliar foto 1 de ${project.images.length}: ${cover.alt}`}>
          <Photo image={cover} ratio={false} eager sizes="(min-width: 1536px) 1440px, 100vw" className="aspect-[4/5] max-h-[78vh] w-full sm:aspect-[3/2] lg:aspect-video" imgClassName="transition-transform duration-[1.6s] ease-arch group-hover:scale-[1.015]" />
        </button>
      </div>

      <section aria-label="Ficha técnica" className="frame mt-12 md:mt-16">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/15 pt-8 md:grid-cols-4">
          {facts.map(([k, v], i) => (
            <Reveal key={k} delay={i * 60}>
              <dt className="label text-stone">{k}</dt>
              <dd className="mt-2 font-serif text-2xl font-light leading-tight md:text-[1.7rem]">{v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section aria-label="Memoria del proyecto" className="frame mt-20 md:mt-28">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <Reveal className="col-span-12 md:col-span-3">
            <p className="label text-stone">Memoria</p>
            <dl className="mt-6 space-y-4 text-sm">
              <div><dt className="text-stone">Programa</dt><dd className="mt-1">{project.client}</dd></div>
              <div><dt className="text-stone">Equipo</dt><dd className="mt-1">{project.team}</dd></div>
            </dl>
          </Reveal>
          <div className="col-span-12 space-y-6 md:col-span-8 md:col-start-5 lg:col-span-6 lg:col-start-5">
            {project.body.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 80} className={i === 0 ? 'font-serif text-2xl font-light leading-snug md:text-[1.75rem]' : 'text-[1.05rem] leading-relaxed text-ink-soft'}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Galería de fotos" className="frame mt-20 pb-24 md:mt-32 md:pb-36">
        <ul className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-y-16">
          {rest.map((image, i) => {
            const g = GALLERY[i % GALLERY.length]
            return (
              <Reveal as="li" key={image.file} className={`col-span-12 ${g.cls}`}>
                <button type="button" onClick={() => setOpen(i + 1)} className="group block w-full cursor-zoom-in overflow-hidden text-left" aria-label={`Ampliar foto ${i + 2} de ${project.images.length}: ${image.alt}`}>
                  <Photo image={image} ratio={g.ratio} sizes={g.sizes} imgClassName="transition-transform duration-[1.6s] ease-arch group-hover:scale-[1.02]" />
                </button>
                <p className="mt-3 text-xs text-stone">{String(i + 2).padStart(2, '0')} — {image.alt}</p>
              </Reveal>
            )
          })}
        </ul>
        <Reveal className="mt-16 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-8">
          <p className="mr-auto max-w-md text-ink-soft">¿Te interesa un proyecto parecido?</p>
          <a href="#/contacto" className="btn-solid">Escribinos <Arrow /></a>
          <a href={whatsappUrl(`Hola, Solar Nueve. Vi el proyecto ${project.title} y quiero consultar por algo similar.`)} target="_blank" rel="noopener noreferrer" className="btn-ghost"><WhatsApp /> WhatsApp</a>
        </Reveal>
      </section>

      <nav aria-label="Otros proyectos" className="border-t border-ink/10 bg-chalk">
        <div className="frame grid grid-cols-12 gap-x-6">
          <a href={`#/proyectos/${prev.slug}`} className="group col-span-12 flex items-center gap-5 border-b border-ink/10 py-8 md:col-span-4 md:border-b-0 md:border-r md:py-14">
            <Arrow dir="left" className="h-3.5 w-5 shrink-0 transition-transform duration-500 group-hover:-translate-x-1" />
            <span>
              <span className="label block text-stone">Anterior</span>
              <span className="mt-1 block font-serif text-xl font-light">{prev.title}</span>
            </span>
          </a>
          <a href={`#/proyectos/${next.slug}`} className="group col-span-12 flex items-center justify-between gap-6 py-8 md:col-span-8 md:py-14 md:pl-10">
            <span>
              <span className="label block text-stone">Próximo proyecto</span>
              <span className="mt-2 block font-serif text-4xl font-light leading-none md:text-6xl">{next.title}</span>
              <span className="mt-3 block text-sm text-stone">{categoryLabel(next.category)} · {next.year}</span>
            </span>
            <span className="flex shrink-0 items-center gap-6">
              <img src={thumb(next.images[0].file)} alt="" width="160" height="120" loading="lazy" className="hidden h-24 w-32 object-cover sm:block md:h-28 md:w-40" />
              <Arrow className="h-4 w-6 transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </a>
        </div>
      </nav>

      {open !== null && (
        <Lightbox images={project.images} index={open} onIndex={setOpen} onClose={() => setOpen(null)} title={project.title} />
      )}
    </article>
  )
}
