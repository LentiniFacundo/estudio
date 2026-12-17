// Datos del estudio (ficticio). Editá acá contacto, redes y textos generales.
export const SITE = {
  name: 'Solar Nueve',
  legal: 'Solar Nueve Arquitectura',
  tagline: 'Estudio de arquitectura · Buenos Aires',
  founded: 2011,
  address: { street: 'Gorriti 5480, 1.º piso', area: 'Palermo, C1414 CABA', city: 'Buenos Aires, Argentina' },
  email: 'hola@solarnueve.com.ar',
  phone: '+54 11 5468-9149',
  phoneHref: 'tel:+541154689149',
  // Número de WhatsApp en formato internacional sin "+" ni espacios (demo: reemplazalo por el real)
  whatsapp: '5491154689149',
  whatsappText: 'Hola, Solar Nueve. Quiero consultar por un proyecto.',
  hours: 'Lunes a viernes, de 9 a 18 h. Visitas con cita previa.',
  instagram: '@solarnueve.arq',
  map: {
    lat: -34.58585,
    lon: -58.4361,
    bbox: [-58.4441, -34.5904, -58.4281, -34.5813]
  }
}

export const whatsappUrl = (text = SITE.whatsappText) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

export const STATS = [
  { value: '15', label: 'años de práctica' },
  { value: '84', label: 'obras terminadas' },
  { value: '6', label: 'personas en el taller' }
]

export const SERVICES = [
  {
    n: '01',
    title: 'Vivienda',
    text: 'Casas nuevas en la ciudad, el conurbano y la costa. Partimos del terreno, la orientación y la forma de vivir de cada familia, no de una tipología.',
    scope: 'Anteproyecto · Proyecto ejecutivo · Permisos · Dirección de obra'
  },
  {
    n: '02',
    title: 'Comercial y oficinas',
    text: 'Locales gastronómicos, tiendas y espacios de trabajo pensados para operar desde el primer día: circulación, acústica, instalaciones y una imagen que dure más que una temporada.',
    scope: 'Programa · Habilitaciones · Diseño de equipamiento · Obra en plazos cortos'
  },
  {
    n: '03',
    title: 'Interiorismo',
    text: 'Departamentos, baños, cocinas y estudios. Trabajamos la luz, los materiales y el mobiliario a medida con carpinteros y marmoleros de confianza.',
    scope: 'Relevamiento · Documentación de detalle · Selección de materiales · Compras'
  },
  {
    n: '04',
    title: 'Reformas y reciclajes',
    text: 'PH, casas chorizo y edificios existentes. Conservamos lo que vale la pena, como ladrillos, pinotea o patios, y actualizamos estructura, instalaciones y eficiencia energética.',
    scope: 'Diagnóstico · Cómputo y presupuesto · Etapas de obra con la casa habitada'
  }
]

export const PRINCIPLES = [
  {
    title: 'La luz antes que la forma',
    text: 'Estudiamos el sol y las vistas de cada lote antes de dibujar una sola planta. La mayoría de nuestras decisiones salen de ahí.'
  },
  {
    title: 'Materiales que envejecen bien',
    text: 'Hormigón, ladrillo, madera y piedra, usados con franqueza. Preferimos lo que mejora con el uso a lo que solo luce el día de la entrega.'
  },
  {
    title: 'Obra acompañada',
    text: 'El mismo equipo que proyecta dirige la obra. Visitamos cada obra al menos dos veces por semana y compartimos un informe con avances y costos.'
  }
]

export const PROCESS = [
  { n: '01', title: 'Escucha', text: 'Primera reunión sin cargo, visita al lugar y definición del programa y el presupuesto de referencia.' },
  { n: '02', title: 'Anteproyecto', text: 'Plantas, maquetas y una estimación de costos para decidir juntos el rumbo del proyecto.' },
  { n: '03', title: 'Proyecto ejecutivo', text: 'Documentación completa, pliegos, cómputo y presentación ante el municipio.' },
  { n: '04', title: 'Obra', text: 'Licitación entre constructoras, dirección de obra y seguimiento de cada certificado hasta la entrega de llaves.' }
]

// Prensa y premios: medios y distinciones FICTICIOS, como el estudio.
export const PRESS = [
  { year: '2025', kind: 'Premio', title: 'Premio Bienal Plano Sur, primera mención en vivienda unifamiliar', project: 'Casa Ombú' },
  { year: '2025', kind: 'Publicación', title: 'Revista Umbral, n.º 58: «Cinco cocinas porteñas»', project: 'Departamento Libertador' },
  { year: '2024', kind: 'Premio', title: 'Concurso Habitar el Patio, segundo premio', project: 'PH Villa Crespo' },
  { year: '2024', kind: 'Publicación', title: 'Suplemento Casa & Ciudad: «Restaurantes que se quedan»', project: 'Almacén Fitz Roy' },
  { year: '2023', kind: 'Exposición', title: 'Muestra Arquitectura Joven del Río de la Plata, seleccionados', project: 'Casa Cariló' },
  { year: '2022', kind: 'Publicación', title: 'Anuario Obra Reciente 2022', project: 'Casa Belgrano R' }
]
