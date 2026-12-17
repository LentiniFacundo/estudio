# Solar Nueve · Sitio institucional de un estudio de arquitectura

Demo de portfolio: sitio institucional para **Solar Nueve**, un estudio de arquitectura **ficticio** de Buenos Aires. Hecho con **React 18 + Vite 5 + Tailwind CSS 3**, sin librerías de UI ni de animación: todo el código está escrito desde cero.

> El estudio, su equipo, sus obras, los premios y los medios citados son inventados. Las fotos son reales, de Unsplash y Pexels (licencias libres, sin atribución obligatoria), y están descargadas y optimizadas dentro del proyecto. No se cargan desde servidores externos.

## Qué incluye

- **Inicio**: hero a pantalla completa con foto, presentación y cifras, proyectos seleccionados en una grilla asimétrica, servicios, filosofía del estudio, equipo, prensa y premios, y llamada a la acción de contacto.
- **Proyectos** (`#/proyectos`): 8 obras con **filtro por categoría** (Viviendas, Comercial, Interiorismo, Reformas). El filtro se refleja en la URL (`#/proyectos?cat=reformas`), así que se puede compartir.
- **Detalle de proyecto** (`#/proyectos/casa-ombu`): ficha técnica (año, m², ubicación, estado), memoria, programa y equipo, galería y **lightbox** (teclado ← → Esc, gestos táctiles, foco atrapado, contador y pie de foto), CTA y navegación anterior/siguiente.
- **Estudio** (`#/estudio`): presentación, filosofía, equipo con biografías, proceso de trabajo en 4 etapas e historia.
- **Contacto** (`#/contacto`): formulario con **validación** en español (al salir de cada campo y al enviar, mensajes asociados con `aria-describedby`, foco en el primer error y campo trampa para bots), **envío simulado**, botón de **WhatsApp** con mensaje precargado y **mapa de OpenStreetMap** embebido (iframe, sin API key).
- Página 404 propia.

### Detalles técnicos

- **Ruteo por hash** (`#/...`) hecho a mano (`src/lib/router.js`): funciona en GitHub Pages sin redirecciones ni `404.html`.
- **Imágenes**: 32 fotos de arquitectura e interiores, más 4 retratos, todas en WebP: versión grande de 1600 px (hero de 2000 px), miniatura de 800 px y retratos de 900×1125 y 480×600. Se usan con `srcset`/`sizes`, `width`/`height` (sin saltos de layout), `loading="lazy"` y precarga del hero.
- **Tipografías self-hosted** con Fontsource: Newsreader (serif editorial, eje óptico) e Inter Tight.
- **Movimiento sutil**: aparición al hacer scroll con `IntersectionObserver`, cortina al descubrir las fotos y zoom leve al pasar el mouse. Todo se desactiva con `prefers-reduced-motion`.
- **Accesibilidad**: enlace “Saltar al contenido”, foco gestionado al cambiar de página, menú móvil con `aria-expanded` y foco atrapado, filtros con `aria-pressed`, textos alternativos descriptivos, contraste AA y título de documento por página.
- **Responsive** mobile-first con menú a pantalla completa en móvil.

## Estructura

```
estudio-arquitectura/
├── public/
│   ├── img/full/      # fotos de 1600 px (WebP)
│   ├── img/thumb/     # miniaturas de 800 px (WebP)
│   └── img/team/      # retratos del equipo
├── notes/
│   └── fuentes-imagenes.md   # nota interna con la URL de origen de cada foto (no se publica)
└── src/
    ├── data/          # site.js (contacto, servicios, prensa), projects.js, team.js
    ├── lib/           # router (hash), hooks (reveal, título, scroll), media (rutas de imágenes)
    ├── components/    # Header, Footer, Photo, ProjectCard, Lightbox, Reveal, SectionHead, Icons
    └── pages/         # Home, Projects, ProjectDetail, Studio, Contact, NotFound
```

## Correr en local

Requisitos: Node 18 o superior.

```bash
npm install
npm run dev
```

Abrí http://localhost:5173.

## Build

```bash
npm run build      # genera dist/ con rutas relativas (./): sirve en casi cualquier hosting estático
npm run preview    # sirve dist/ en http://localhost:4173 para probar el build
```

La base es configurable:

| Comando | Base | Uso |
|---|---|---|
| `npm run build` | `./` | Netlify, Vercel, un subdirectorio cualquiera, abrir desde un servidor local |
| `npm run build:gh` | `/estudio/` | GitHub Pages en `https://<usuario>.github.io/estudio/` |
| `BASE_PATH=/otra-ruta/ npm run build` | `/otra-ruta/` | Cualquier otra subruta |

## Deploy

### GitHub Pages

1. Creá un repositorio llamado `estudio` y subí el código.
2. Ejecutá `npm run build:gh`.
3. Publicá el contenido de `dist/`. Una opción simple es el paquete `gh-pages`:
   ```bash
   npm i -D gh-pages
   npx gh-pages -d dist
   ```
   y en **Settings → Pages** elegí la rama `gh-pages`.
   Otra opción es un workflow de GitHub Actions que corra `npm ci && npm run build:gh` y publique `dist/` con `actions/deploy-pages`.

Si el repositorio tiene otro nombre, usá `BASE_PATH=/<nombre-del-repo>/ npm run build`.

### Netlify / Vercel

- Comando de build: `npm run build`
- Carpeta de salida: `dist`

Como el ruteo es por hash, no hace falta configurar redirecciones.

## Personalizar

- **Datos del estudio** (nombre, dirección, email, teléfono, número de WhatsApp, coordenadas del mapa): `src/data/site.js`. El número de WhatsApp de la demo (`5491100000000`) es un marcador: reemplazalo por el real en formato internacional, sin `+` ni espacios.
- **Proyectos**: `src/data/projects.js`. Cada imagen lleva archivo, ancho, alto y texto alternativo.
- **Equipo**: `src/data/team.js` y los retratos en `public/img/team/`.
- **Formulario real**: reemplazá `fakeSend()` en `src/pages/Contact.jsx` por un `fetch` a Formspree, EmailJS o un endpoint propio.
- **Colores y tipografías**: `tailwind.config.js`.

## Créditos

Demo desarrollada por **Facundo Lentini**. Fotografías de Unsplash y Pexels: el detalle de cada una está en `notes/fuentes-imagenes.md`.
