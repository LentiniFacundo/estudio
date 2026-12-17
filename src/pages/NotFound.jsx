import { useTitle } from '../lib/hooks.js'
import { Arrow } from '../components/Icons.jsx'

export default function NotFound() {
  useTitle('Página no encontrada')
  return (
    <section className="frame flex min-h-[70vh] flex-col justify-center pb-24 pt-36">
      <p className="label text-stone">Error 404</p>
      <h1 className="mt-5 max-w-3xl text-5xl leading-[1.02] md:text-7xl">Esta página no existe <em>(todavía).</em></h1>
      <p className="mt-6 max-w-md leading-relaxed text-ink-soft">Puede que el enlace esté mal escrito o que el proyecto ya no esté publicado.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#/" className="btn-solid">Volver al inicio <Arrow /></a>
        <a href="#/proyectos" className="btn-ghost">Ver proyectos</a>
      </div>
    </section>
  )
}
