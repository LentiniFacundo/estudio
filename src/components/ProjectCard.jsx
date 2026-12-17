import Photo from './Photo.jsx'
import { categoryLabel } from '../data/projects.js'
import { Arrow } from './Icons.jsx'

export default function ProjectCard({ project, index, ratio, sizes, headingLevel: H = 'h3', eager = false }) {
  const cover = project.images[0]
  return (
    <a href={`#/proyectos/${project.slug}`} className="group block" aria-label={`${project.title}, ${categoryLabel(project.category)}, ${project.year}`}>
      <div className="overflow-hidden">
        <Photo image={cover} ratio={ratio} sizes={sizes} eager={eager} small imgClassName="transition-transform duration-[1.4s] ease-arch group-hover:scale-[1.03]" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-6">
        <div>
          <H className="font-serif text-2xl font-light leading-tight md:text-[1.7rem]">
            {index != null && <span className="mr-3 align-top font-sans text-label text-stone">{String(index + 1).padStart(2, '0')}</span>}
            {project.title}
          </H>
          <p className="mt-1 text-sm text-stone">{categoryLabel(project.category)} · {project.location.split(',')[0]} · {project.year}</p>
        </div>
        <span className="mt-2 shrink-0 -translate-x-2 opacity-0 transition duration-500 ease-arch group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Arrow />
        </span>
      </div>
    </a>
  )
}
