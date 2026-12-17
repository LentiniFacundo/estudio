import { useRef, useState } from 'react'
import { useTitle } from '../lib/hooks.js'
import { SITE, whatsappUrl } from '../data/site.js'
import { CATEGORIES } from '../data/projects.js'
import Reveal from '../components/Reveal.jsx'
import { Arrow, WhatsApp } from '../components/Icons.jsx'

const EMPTY = { nombre: '', email: '', telefono: '', tipo: '', ubicacion: '', mensaje: '', acepto: false, web: '' }

const RULES = {
  nombre: v => (v.trim().length < 2 ? 'Ingresá tu nombre y apellido.' : ''),
  email: v => (!v.trim() ? 'Ingresá tu email.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Revisá el formato del email (ej.: nombre@mail.com).' : ''),
  telefono: v => (v.trim() && !/^[+\d][\d\s()-]{7,}$/.test(v.trim()) ? 'Ingresá un teléfono válido o dejalo vacío.' : ''),
  tipo: v => (!v ? 'Elegí el tipo de proyecto.' : ''),
  mensaje: v => (v.trim().length < 20 ? 'Contanos un poco más (al menos 20 caracteres).' : ''),
  acepto: v => (!v ? 'Necesitamos tu conformidad para responderte.' : '')
}

const validate = values => Object.fromEntries(Object.entries(RULES).map(([k, fn]) => [k, fn(values[k])]).filter(([, e]) => e))

// Envío simulado: en un sitio real, acá iría un fetch a Formspree, un endpoint propio, EmailJS, etc.
const fakeSend = () => new Promise(resolve => setTimeout(resolve, 1300))

export default function Contact() {
  useTitle('Contacto')
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const formRef = useRef(null)
  const doneRef = useRef(null)

  const set = (name, value) => {
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) setErrors(validate(next))
  }
  const blur = name => { setTouched(t => ({ ...t, [name]: true })); setErrors(validate(values)) }

  const submit = async e => {
    e.preventDefault()
    if (values.web) return // trampa para bots
    const errs = validate(values)
    setErrors(errs)
    setTouched(Object.fromEntries(Object.keys(RULES).map(k => [k, true])))
    if (Object.keys(errs).length) {
      formRef.current.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus()
      return
    }
    setStatus('sending')
    await fakeSend()
    setStatus('sent')
    setTimeout(() => doneRef.current?.focus(), 50)
  }

  const err = name => (touched[name] ? errors[name] : '')
  const fieldProps = name => ({
    id: name,
    name,
    value: values[name],
    onChange: e => set(name, e.target.value),
    onBlur: () => blur(name),
    'aria-invalid': err(name) ? 'true' : 'false',
    'aria-describedby': err(name) ? `${name}-error` : undefined
  })
  const FieldError = ({ name }) => (err(name) ? <p id={`${name}-error`} className="field-error">{err(name)}</p> : null)

  const { lat, lon, bbox } = SITE.map
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox.join('%2C')}&layer=mapnik&marker=${lat}%2C${lon}`
  const mapLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`

  return (
    <>
      <section className="frame pb-12 pt-32 md:pb-20 md:pt-44">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <p className="label col-span-12 animate-rise text-stone md:col-span-3">Contacto</p>
          <div className="col-span-12 md:col-span-9">
            <h1 className="animate-rise text-5xl leading-[1] sm:text-6xl lg:text-[5.5rem]" style={{ animationDelay: '80ms' }}>
              Hablemos de tu proyecto.
            </h1>
            <p className="mt-6 max-w-xl animate-rise leading-relaxed text-ink-soft" style={{ animationDelay: '160ms' }}>
              La primera reunión es sin cargo. Respondemos todas las consultas dentro de las 48 horas hábiles.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Formulario y datos de contacto" className="frame border-t border-ink/10 pb-24 pt-12 md:pb-32 md:pt-16">
        <div className="grid grid-cols-12 gap-x-6 gap-y-16">
          <aside className="col-span-12 md:col-span-4 lg:col-span-3">
            <dl className="space-y-8 text-[0.95rem]">
              <div>
                <dt className="label text-stone">Taller</dt>
                <dd className="mt-2 leading-relaxed">{SITE.address.street}<br />{SITE.address.area}</dd>
              </div>
              <div>
                <dt className="label text-stone">Horario</dt>
                <dd className="mt-2 leading-relaxed">{SITE.hours}</dd>
              </div>
              <div>
                <dt className="label text-stone">Escribinos</dt>
                <dd className="mt-2 space-y-1">
                  <a className="link-line block w-fit" href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  <a className="link-line block w-fit" href={SITE.phoneHref}>{SITE.phone}</a>
                </dd>
              </div>
            </dl>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-solid mt-10 w-full justify-center sm:w-auto">
              <WhatsApp /> Escribir por WhatsApp
            </a>
            <p className="mt-3 text-xs text-stone">Se abre WhatsApp con un mensaje listo para enviar.</p>
          </aside>

          <div className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
            {status === 'sent' ? (
              <div ref={doneRef} tabIndex={-1} role="status" className="animate-rise border-t border-ink pt-8 outline-none">
                <p className="label text-stone">Mensaje enviado</p>
                <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Gracias, {values.nombre.trim().split(' ')[0]}.</h2>
                <p className="mt-5 max-w-lg leading-relaxed text-ink-soft">
                  Recibimos tu consulta y te vamos a escribir a <strong className="font-medium text-ink">{values.email.trim()}</strong> dentro de las 48 horas hábiles.
                </p>
                <p className="mt-3 text-sm text-stone">(Demo: el envío es simulado y no se guardó ningún dato.)</p>
                <button type="button" className="btn-ghost mt-10" onClick={() => { setValues(EMPTY); setTouched({}); setErrors({}); setStatus('idle') }}>
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate aria-label="Formulario de contacto" className="grid grid-cols-2 gap-x-6 gap-y-9">
                {Object.keys(errors).length > 0 && Object.keys(touched).length >= Object.keys(RULES).length && (
                  <p role="alert" className="col-span-2 border-l-2 border-oxide pl-4 text-sm text-oxide">
                    Revisá los campos marcados antes de enviar.
                  </p>
                )}
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="nombre" className="field-label">Nombre y apellido *</label>
                  <input type="text" autoComplete="name" required className="field" {...fieldProps('nombre')} />
                  <FieldError name="nombre" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="email" className="field-label">Email *</label>
                  <input type="email" autoComplete="email" inputMode="email" required className="field" {...fieldProps('email')} />
                  <FieldError name="email" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="telefono" className="field-label">Teléfono <span className="normal-case tracking-normal">(opcional)</span></label>
                  <input type="tel" autoComplete="tel" inputMode="tel" placeholder="11 5555-5555" className="field" {...fieldProps('telefono')} />
                  <FieldError name="telefono" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="tipo" className="field-label">Tipo de proyecto *</label>
                  <select required className={`field ${values.tipo ? '' : 'text-stone-light'}`} {...fieldProps('tipo')}>
                    <option value="">Elegí una opción</option>
                    {CATEGORIES.map(c => <option key={c.id} value={c.id} className="text-ink">{c.label}</option>)}
                    <option value="otro" className="text-ink">Otro / no estoy seguro</option>
                  </select>
                  <FieldError name="tipo" />
                </div>
                <div className="col-span-2">
                  <label htmlFor="ubicacion" className="field-label">Ubicación de la obra <span className="normal-case tracking-normal">(opcional)</span></label>
                  <input type="text" placeholder="Barrio o localidad" className="field" {...fieldProps('ubicacion')} />
                </div>
                <div className="col-span-2">
                  <label htmlFor="mensaje" className="field-label">Contanos tu proyecto *</label>
                  <textarea rows={5} required placeholder="Qué querés hacer, superficie aproximada, plazos…" className="field resize-y" {...fieldProps('mensaje')} />
                  <div className="flex justify-between gap-4">
                    <FieldError name="mensaje" />
                    <span className="ml-auto mt-2 text-xs text-stone" aria-hidden="true">{values.mensaje.trim().length} caracteres</span>
                  </div>
                </div>
                {/* Campo trampa para bots: oculto para personas y lectores de pantalla */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="web">Sitio web</label>
                  <input id="web" name="web" tabIndex={-1} autoComplete="off" value={values.web} onChange={e => set('web', e.target.value)} />
                </div>
                <div className="col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
                    <input
                      type="checkbox"
                      name="acepto"
                      checked={values.acepto}
                      onChange={e => { set('acepto', e.target.checked); setTouched(t => ({ ...t, acepto: true })) }}
                      aria-invalid={err('acepto') ? 'true' : 'false'}
                      aria-describedby={err('acepto') ? 'acepto-error' : undefined}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded-none border-ink/40 accent-ink"
                    />
                    Acepto que Solar Nueve use estos datos solo para responder mi consulta.
                  </label>
                  <FieldError name="acepto" />
                </div>
                <div className="col-span-2 flex flex-wrap items-center gap-5">
                  <button type="submit" className="btn-solid disabled:cursor-wait disabled:opacity-70" disabled={status === 'sending'}>
                    {status === 'sending' ? (
                      <><span aria-hidden="true" className="h-3 w-3 animate-spin rounded-full border border-paper/40 border-t-paper" /> Enviando…</>
                    ) : (<>Enviar consulta <Arrow /></>)}
                  </button>
                  <p className="text-xs text-stone">* Campos obligatorios</p>
                </div>
                <p className="sr-only" aria-live="polite">{status === 'sending' ? 'Enviando consulta' : ''}</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section aria-label="Mapa de ubicación" className="border-t border-ink/10">
        <Reveal className="relative bg-[#e4e1da]">
          <iframe
            title={`Mapa: ${SITE.address.street}, ${SITE.address.area}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[420px] w-full border-0 grayscale-[85%] contrast-[1.05] md:h-[520px]"
          />
          <div className="frame pointer-events-none absolute inset-x-0 bottom-0 pb-6">
            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="pointer-events-auto inline-flex items-center gap-3 bg-paper px-4 py-3 text-sm shadow-sm">
              Abrir en OpenStreetMap <Arrow />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
