import { useTitle } from '../lib/hooks.js'
import { full, portrait, srcSet } from '../lib/media.js'
import { PRINCIPLES, PROCESS, SITE, STATS } from '../data/site.js'
import { TEAM } from '../data/team.js'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { ContactCta } from './Home.jsx'

const TIMELINE = [
  { year: '2011', text: 'Inés Arrieta abre el estudio en un PH de Villa Crespo, con dos reformas como primeros encargos.' },
  { year: '2015', text: 'Se suma Martín Okada como socio y el estudio empieza a dirigir sus propias obras.' },
  { year: '2018', text: 'Mudanza al taller actual de Palermo. Primeros proyectos comerciales y de oficinas.' },
  { year: '2022', text: 'Se crea el área de interiorismo y mobiliario, a cargo de Lucía Ferreyra.' },
  { year: '2025', text: 'Primera mención en la Bienal Plano Sur por la Casa Ombú.' }
]

export default function Studio() {
  useTitle('Estudio y equipo')
  return (
    <>
      <section className="frame pb-16 pt-32 md:pb-24 md:pt-44">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <p className="label col-span-12 animate-rise text-stone md:col-span-3">El estudio</p>
          <div className="col-span-12 md:col-span-9">
            <h1 className="animate-rise text-5xl leading-[1] sm:text-6xl lg:text-[5.5rem]" style={{ animationDelay: '80ms' }}>
              Un taller de arquitectura, <em>no una oficina de planos.</em>
            </h1>
          </div>
        </div>
      </section>

      <section aria-label="Presentación" className="frame">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <Reveal className="col-span-12 md:col-span-5">
            <img
              src={full('estudio-escalera')}
              srcSet={srcSet('estudio-escalera', 1012)}
              sizes="(min-width: 768px) 40vw, 100vw"
              width="1012" height="1800" alt="Escalera de hormigón con luz de sol y sombras diagonales"
              className="aspect-[4/5] w-full object-cover" decoding="async"
            />
          </Reveal>
          <div className="col-span-12 md:col-span-6 md:col-start-7 md:pt-24">
            <Reveal as="p" className="font-serif text-[1.7rem] font-light leading-snug md:text-[2.1rem]">
              {SITE.name} nace en {SITE.founded} con una idea simple: que quien proyecta una obra también la construya.
            </Reveal>
            <Reveal as="p" delay={80} className="mt-8 leading-relaxed text-ink-soft">
              Somos seis personas entre arquitectos, una diseñadora de interiores y una administradora. Tomamos pocos proyectos por año para poder seguirlos de cerca: cada cliente trabaja con los socios desde la primera reunión hasta el final de la obra.
            </Reveal>
            <Reveal as="p" delay={140} className="mt-5 leading-relaxed text-ink-soft">
              Trabajamos en la Ciudad de Buenos Aires, el conurbano y la costa atlántica, con una red estable de constructoras, carpinteros, herreros e instaladores que conocemos hace años.
            </Reveal>
            <dl className="mt-12 grid grid-cols-3 gap-x-6">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 80} className="border-t border-ink/15 pt-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd><span className="block font-serif text-4xl font-light">{s.value}</span><span className="mt-1 block text-sm text-stone" aria-hidden="true">{s.label}</span></dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="princ-title" className="frame py-24 md:py-36">
        <SectionHead n="01" label="Filosofía" title="Lo que guía cada decisión." id="princ-title" />
        <ol className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 md:mt-20 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 90} className="border-t border-ink pt-6">
              <span className="label text-stone">0{i + 1}</span>
              <h3 className="mt-4 text-[1.9rem] leading-tight">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-ink-soft">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="equipo-title" className="border-t border-ink/10 bg-chalk">
        <div className="frame py-24 md:py-36">
          <SectionHead n="02" label="Equipo" title="Quiénes somos." id="equipo-title" />
          <ul className="mt-14 md:mt-20">
            {TEAM.map((m, i) => (
              <Reveal as="li" key={m.id} className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-ink/15 py-10 last:border-b md:py-12">
                <div className="col-span-5 sm:col-span-4 md:col-span-3">
                  <img
                    src={portrait(m.id, true)}
                    srcSet={`${portrait(m.id, true)} 480w, ${portrait(m.id)} 900w`}
                    sizes="(min-width: 768px) 22vw, 40vw"
                    width="480" height="600" loading="lazy" decoding="async" alt={m.alt}
                    className="aspect-[4/5] w-full object-cover grayscale"
                  />
                </div>
                <div className="col-span-7 sm:col-span-8 md:col-span-4 md:col-start-5">
                  <span className="label text-stone">0{i + 1}</span>
                  <h3 className="mt-3 text-3xl leading-tight md:text-4xl">{m.name}</h3>
                  <p className="mt-2 text-sm text-stone">{m.role}</p>
                </div>
                <p className="col-span-12 leading-relaxed text-ink-soft md:col-span-4 md:col-start-9 md:pt-9">{m.bio}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal as="p" className="mt-8 text-sm text-stone">Completan el equipo Paula Sosa (administración) y Joaquín Rey (arquitecto junior).</Reveal>
        </div>
      </section>

      <section aria-labelledby="proc-title" className="frame py-24 md:py-36">
        <SectionHead n="03" label="Cómo trabajamos" title="Cuatro etapas, un mismo equipo." id="proc-title" />
        <ol className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 80} className={`border-t border-ink/15 pt-6 ${i % 2 ? 'lg:mt-16' : ''}`}>
              <span aria-hidden="true" className="font-serif text-5xl font-light text-stone-light">{s.n}</span>
              <h3 className="mt-4 font-sans text-lg font-medium tracking-normal">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="hist-title" className="frame pb-24 md:pb-36">
        <SectionHead n="04" label="Historia" title="Quince años de obras." id="hist-title" />
        <ol className="mt-14 md:mt-20">
          {TIMELINE.map((t, i) => (
            <Reveal as="li" key={t.year} delay={i * 50} className="grid grid-cols-12 gap-x-6 border-t border-ink/15 py-6 last:border-b">
              <span className="col-span-3 font-serif text-2xl font-light md:col-span-2 md:col-start-4">{t.year}</span>
              <span className="col-span-9 leading-relaxed text-ink-soft md:col-span-6">{t.text}</span>
            </Reveal>
          ))}
        </ol>
      </section>

      <ContactCta />
    </>
  )
}
