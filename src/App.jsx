import { useEffect, useRef } from 'react'
import { useHashRoute } from './lib/router.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Studio from './pages/Studio.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const route = useHashRoute()
  const mainRef = useRef(null)
  const first = useRef(true)
  const [section, slug] = route.segments

  // Al cambiar de página: volver arriba y mover el foco al contenido (lectores de pantalla)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [route.path])

  let page
  if (!section) page = <Home />
  else if (section === 'proyectos' && slug) page = <ProjectDetail slug={slug} />
  else if (section === 'proyectos') page = <Projects category={route.params.cat} />
  else if (section === 'estudio') page = <Studio />
  else if (section === 'contacto') page = <Contact />
  else page = <NotFound />

  const skip = e => { e.preventDefault(); mainRef.current?.focus() }

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#contenido" onClick={skip} className="sr-only z-50 bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Saltar al contenido
      </a>
      <Header path={route.path} overHero={!section} />
      <main id="contenido" ref={mainRef} tabIndex={-1} className="flex-1 outline-none" key={route.path}>
        {page}
      </main>
      <Footer />
    </div>
  )
}
