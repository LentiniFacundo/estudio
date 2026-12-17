import Reveal from './Reveal.jsx'

// Encabezado de sección: número + etiqueta a la izquierda, título a la derecha (grilla asimétrica)
export default function SectionHead({ n, label, title, children, id }) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-6">
      <Reveal className="col-span-12 flex items-baseline gap-4 md:col-span-3">
        <span className="label text-stone">{n}</span>
        <span className="label">{label}</span>
      </Reveal>
      <Reveal delay={80} className="col-span-12 md:col-span-9 lg:col-span-8">
        <h2 id={id} className="text-[2.1rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem]">{title}</h2>
        {children && <div className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">{children}</div>}
      </Reveal>
    </div>
  )
}
