import { useTitle } from '../lib/hooks.js'
import { replaceRoute } from '../lib/router.js'
import { CATEGORIES, PROJECTS } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { ContactCta } from './Home.jsx'

// Ritmo de la grilla: se repite cada 5 tarjetas para que el listado no se vea como una cuadrícula uniforme
const RHYTHM = [
  { cls: 'md:col-span-7', ratio: '3 / 2' },
  { cls: 'md:col-span-4 md:col-start-9 md:mt-28', ratio: '4 / 5' },
  { cls: 'md:col-span-4 md:col-start-1', ratio: '4 / 5' },
  { cls: 'md:col-span-7 md:col-start-6 md:mt-20', ratio: '3 / 2' },
  { cls: 'md:col-span-6 md:col-start-4', ratio: '16 / 10' }
]

export default function Projects({ category }) {
  const active = CATEGORIES.some(c => c.id === category) ? category : null
  const list = active ? PROJECTS.filter(p => p.category === active) : PROJECTS
  const label = active ? CATEGORIES.find(c => c.id === active).label : null
  useTitle(label ? `Proyectos · ${label}` : 'Proyectos')

  const setFilter = id => replaceRoute('/proyectos', { cat: id })
  const count = id => (id ? PROJECTS.filter(p => p.category === id).length : PROJECTS.length)

  return (
    <>
      <section className="frame pb-12 pt-32 md:pb-16 md:pt-44">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <p className="label col-span-12 animate-rise text-stone md:col-span-3">Archivo · {PROJECTS.length} obras</p>
          <div className="col-span-12 md:col-span-9">
            <h1 className="animate-rise text-5xl leading-none sm:text-6xl lg:text-[5.5rem]" style={{ animationDelay: '80ms' }}>Proyectos</h1>
            <p className="mt-6 max-w-xl animate-rise leading-relaxed text-ink-soft" style={{ animationDelay: '160ms' }}>
              Viviendas, espacios comerciales, interiores y reformas, proyectados y construidos entre 2022 y 2026.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-6 md:mt-16">
          <div role="group" aria-label="Filtrar por categoría" className="col-span-12 -mx-5 flex gap-1 overflow-x-auto px-5 pb-1 md:col-span-9 md:col-start-4 md:mx-0 md:flex-wrap md:px-0">
            {[{ id: null, label: 'Todos' }, ...CATEGORIES].map(c => {
              const on = active === c.id
              return (
                <button
                  key={c.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c.id)}
                  className={`shrink-0 border px-4 py-2.5 text-sm transition-colors duration-300 ${on ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink'}`}
                >
                  {c.label} <span className={`ml-1 text-xs ${on ? 'text-paper/60' : 'text-stone'}`}>{count(c.id)}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section aria-label={label ? `Proyectos de ${label}` : 'Todos los proyectos'} className="frame border-t border-ink/10 pb-28 pt-12 md:pb-40 md:pt-16">
        <p className="sr-only" aria-live="polite">{list.length} proyectos{label ? ` en ${label}` : ''}</p>
        <ul key={active || 'all'} className="grid grid-cols-12 gap-x-6 gap-y-16 md:gap-y-20">
          {list.map((p, i) => {
            const r = RHYTHM[i % RHYTHM.length]
            return (
              <li key={p.slug} className={`col-span-12 animate-rise ${r.cls}`} style={{ animationDelay: `${Math.min(i, 5) * 70}ms` }}>
                <ProjectCard project={p} index={PROJECTS.indexOf(p)} ratio={r.ratio} headingLevel="h2" eager={i < 2} sizes="(min-width: 768px) 55vw, 100vw" />
              </li>
            )
          })}
        </ul>
        {list.length === 0 && (
          <Reveal className="py-20 text-center text-stone">No hay proyectos en esta categoría todavía.</Reveal>
        )}
      </section>

      <ContactCta />
    </>
  )
}
