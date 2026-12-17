import { useInView } from '../lib/hooks.js'
import { full, srcSet, thumb } from '../lib/media.js'

// Imagen con proporción fija (sin saltos de layout), carga diferida y cortina opcional al entrar en pantalla.
export default function Photo({ image, sizes = '100vw', ratio, eager = false, curtain = true, className = '', imgClassName = '', small = false }) {
  const [ref, inView] = useInView()
  const aspect = ratio === false ? undefined : ratio || `${image.w} / ${image.h}`
  return (
    <div ref={ref} className={`${curtain ? 'curtain' : ''} ${inView ? 'is-in' : ''} bg-ink/5 ${className}`} style={aspect ? { aspectRatio: aspect } : undefined}>
      <img
        src={small ? thumb(image.file) : full(image.file)}
        srcSet={srcSet(image.file, image.w)}
        sizes={sizes}
        width={image.w}
        height={image.h}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
