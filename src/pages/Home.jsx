import { useTitle } from '../lib/hooks.js'
import { full, portrait, srcSet } from '../lib/media.js'
import { FEATURED, PROJECTS, findProject } from '../data/projects.js'
import { PRESS, PRINCIPLES, SERVICES, STATS, SITE, whatsappUrl } from '../data/site.js'
import { TEAM } from '../data/team.js'
import Reveal from '../components/Reveal.jsx'
import Photo from '../components/Photo.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { Arrow, WhatsApp } from '../components/Icons.jsx'

const featured = FEATURED.map(findProject)

// Posición de cada proyecto destacado en la grilla de 12 columnas (composición asimétrica)
const LAYOUT = [
  { cls: 'md:col-span-7', ratio: '4 / 3', sizes: '(min-width: 768px) 58vw, 100vw' },
  { cls: 'md:col-span-4 md:col-start-9 md:mt-48', ratio: '4 / 5', sizes: '(min-width: 768px) 33vw, 100vw' },
  { cls: 'md:col-span-5 md:col-start-2', ratio: '4 / 5', sizes: '(min-width: 768px) 42vw, 100vw' },
  { cls: 'md:col-span-5 md:col-start-8 md:mt-32', ratio: '3 / 2', sizes: '(min-width: 768px) 42vw, 100vw' }
]

export default function Home() {
  useTitle(null)
  return (
    <>
      <Hero />

      {/* Presentación */}
      <section aria-labelledby="intro-title" className="frame pb-24 pt-24 md:pb-36 md:pt-36">
        <div className="grid grid-cols-12 gap-x-6">
          <Reveal className="col-span-12 mb-8 md:col-span-3 md:mb-0">
            <p className="label text-stone">Desde {SITE.founded}</p>
          </Reveal>
          <Reveal delay={80} className="col-span-12 md:col-span-9 lg:col-span-8">
            <h2 id="intro-title" className="sr-only">El estudio</h2>
            <p className="font-serif text-[1.85rem] font-light leading-[1.22] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.18]">
              Somos un estudio chico a propósito. Las mismas seis personas proyectan y dirigen cada obra,{' '}
              <em className="text-stone">desde la primera visita al terreno hasta la entrega de llaves.</em>
            </p>
          </Reveal>
        </div>
        <dl className="mt-16 grid grid-cols-12 gap-x-6 md:mt-24">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className={`col-span-4 border-t border-ink/15 pt-5 md:col-span-2 ${i === 0 ? 'md:col-start-4' : ''}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-serif text-4xl font-light md:text-5xl">{s.value}</span>
                <span className="mt-2 block text-sm text-stone" aria-hidden="true">{s.label}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Proyectos seleccionados */}
      <section aria-labelledby="sel-title" className="frame pb-28 md:pb-40">
        <SectionHead n="01" label="Proyectos seleccionados" title="Obras recientes" id="sel-title" />
        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-16 md:mt-20 md:gap-y-24">
          {featured.map((p, i) => (
            <Reveal key={p.slug} className={`col-span-12 ${LAYOUT[i].cls}`}>
              <ProjectCard project={p} index={i} ratio={LAYOUT[i].ratio} sizes={LAYOUT[i].sizes} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-20 flex justify-start md:justify-end">
          <a href="#/proyectos" className="btn-ghost">Ver los {PROJECTS.length} proyectos <Arrow /></a>
        </Reveal>
      </section>

      {/* Servicios */}
      <section aria-labelledby="serv-title" className="border-t border-ink/10 bg-chalk">
        <div className="frame py-24 md:py-36">
          <SectionHead n="02" label="Servicios" title="Del primer croquis a la entrega de llaves." id="serv-title">
            Trabajamos en cuatro escalas. En todas nos ocupamos del proyecto completo y de la dirección de obra.
          </SectionHead>
          <ol className="mt-16 md:mt-24">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 60} className="group grid grid-cols-12 gap-x-6 gap-y-3 border-t border-ink/15 py-8 last:border-b md:py-10">
                <span className="label col-span-2 pt-2 text-stone md:col-span-1 md:col-start-1">{s.n}</span>
                <h3 className="col-span-10 font-serif text-[1.75rem] font-light leading-tight md:col-span-3 md:text-[2rem]">
                  {s.title}
                  <span aria-hidden="true" className="ml-3 inline-block h-1.5 w-1.5 -translate-y-1.5 rounded-full bg-oxide opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </h3>
                <p className="col-span-12 leading-relaxed text-ink-soft md:col-span-5 md:col-start-6">{s.text}</p>
                <p className="col-span-12 text-sm text-stone md:col-span-5 md:col-start-6">{s.scope}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Estudio / filosofía */}
      <section aria-labelledby="fil-title" className="bg-ink text-paper">
        <div className="frame grid grid-cols-12 gap-x-6 gap-y-14 py-24 md:py-36">
          <Reveal className="col-span-12 md:col-span-6 lg:col-span-7">
            <div className="overflow-hidden">
              <img
                src={full('estudio-taller')}
                srcSet={srcSet('estudio-taller', 1600)}
                sizes="(min-width: 768px) 55vw, 100vw"
                width="1600" height="900" loading="lazy" decoding="async"
                alt="Arquitecto dibujando un plano a mano con lápiz y regla sobre una mesa de madera"
                className="aspect-[4/3] w-full object-cover grayscale-[35%]"
              />
            </div>
            <p className="mt-3 text-xs text-paper/50">El taller, en Palermo Hollywood.</p>
          </Reveal>
          <div className="col-span-12 md:col-span-6 md:col-start-7 lg:col-span-4 lg:col-start-9">
            <Reveal className="flex items-baseline gap-4">
              <span className="label text-paper/50">03</span><span className="label">Filosofía</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="fil-title" className="mt-6 text-4xl leading-[1.1] md:text-5xl">Pocas ideas, bien construidas.</h2>
            </Reveal>
            <ul className="mt-10 space-y-8">
              {PRINCIPLES.map((p, i) => (
                <Reveal as="li" key={p.title} delay={120 + i * 80} className="border-t border-paper/15 pt-5">
                  <h3 className="font-sans text-base font-medium tracking-normal">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-paper/70">{p.text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={200} className="mt-10">
              <a href="#/estudio" className="btn-light">Conocé el estudio <Arrow /></a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section aria-labelledby="team-title" className="frame py-24 md:py-36">
        <SectionHead n="04" label="Equipo" title="Las personas detrás de cada obra." id="team-title" />
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:mt-20 md:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal as="li" key={m.id} delay={i * 80} className={i % 2 ? 'md:mt-20' : ''}>
              <div className="overflow-hidden bg-ink/5">
                <img
                  src={portrait(m.id, true)}
                  srcSet={`${portrait(m.id, true)} 480w, ${portrait(m.id)} 900w`}
                  sizes="(min-width: 768px) 22vw, 46vw"
                  width="480" height="600" loading="lazy" decoding="async" alt={m.alt}
                  className="aspect-[4/5] w-full object-cover grayscale transition duration-700 hover:grayscale-0"
                />
              </div>
              <h3 className="mt-4 font-serif text-xl font-light md:text-2xl">{m.name}</h3>
              <p className="mt-1 text-sm text-stone">{m.role}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Prensa y premios */}
      <section aria-labelledby="press-title" className="frame pb-24 md:pb-36">
        <SectionHead n="05" label="Prensa y premios" title="Lo que se dijo de nuestras obras." id="press-title" />
        <ul className="mt-14 md:mt-20">
          {PRESS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 50} className="grid grid-cols-12 gap-x-6 gap-y-1 border-t border-ink/15 py-6 last:border-b">
              <span className="col-span-3 font-serif text-xl font-light md:col-span-1">{item.year}</span>
              <span className="label col-span-9 self-center text-stone md:col-span-2">{item.kind}</span>
              <span className="col-span-12 md:col-span-6">{item.title}</span>
              <span className="col-span-12 text-sm text-stone md:col-span-3 md:text-right">{item.project}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      <ContactCta />
    </>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative flex h-[100svh] min-h-[600px] items-end overflow-hidden bg-ink text-paper">
      <img
        src={full('hero-patio')}
        srcSet={`${full('hero-patio').replace('/full/', '/thumb/')} 800w, ${full('hero-patio')} 2000w`}
        sizes="100vw"
        width="2000" height="1333"
        alt="Volúmenes de hormigón visto recortados contra el cielo"
        fetchpriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full animate-settle object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/25" />
      <div className="frame relative pb-10 md:pb-14">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <div className="col-span-12 lg:col-span-9">
            <p className="label animate-rise text-paper/80" style={{ animationDelay: '200ms' }}>{SITE.tagline}</p>
            <h1 id="hero-title" className="mt-5 animate-rise text-[2.9rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.6rem]" style={{ animationDelay: '320ms' }}>
              Casas, comercios e interiores <em className="font-light">pensados para durar.</em>
            </h1>
          </div>
          <div className="col-span-12 flex animate-rise flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:col-span-3 lg:flex-col lg:items-start lg:justify-end" style={{ animationDelay: '480ms' }}>
            <p className="max-w-xs text-[0.95rem] leading-relaxed text-paper/85">
              Proyecto y dirección de obra en Buenos Aires, el conurbano y la costa atlántica.
            </p>
            <a href="#/proyectos" className="btn-light">Ver proyectos <Arrow /></a>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between border-t border-paper/25 pt-4 text-xs text-paper/70">
          <span>34°35′ S · 58°26′ O</span>
          <span className="hidden sm:inline">Palermo, Buenos Aires</span>
        </div>
      </div>
    </section>
  )
}

export function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-ink/10 bg-chalk">
      <div className="frame grid grid-cols-12 gap-x-6 gap-y-10 py-24 md:py-32">
        <Reveal className="col-span-12 md:col-span-3">
          <p className="label text-stone">Contacto</p>
        </Reveal>
        <Reveal delay={80} className="col-span-12 md:col-span-9 lg:col-span-8">
          <h2 id="cta-title" className="text-4xl leading-[1.08] sm:text-5xl lg:text-[4rem]">
            ¿Tenés un terreno, un local o una casa para repensar?
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-ink-soft">
            Contanos en pocas líneas qué tenés en mente. La primera reunión es sin cargo y te respondemos dentro de las 48 horas hábiles.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#/contacto" className="btn-solid">Escribinos <Arrow /></a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost"><WhatsApp /> WhatsApp</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
