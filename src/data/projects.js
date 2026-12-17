// Proyectos del estudio (ficticios). Las fotos son de Unsplash / Pexels, descargadas en public/img.
// Cada imagen: [archivo, ancho, alto, texto alternativo]. El ancho/alto evita saltos de layout.

export const CATEGORIES = [
  { id: 'viviendas', label: 'Viviendas' },
  { id: 'comercial', label: 'Comercial' },
  { id: 'interiorismo', label: 'Interiorismo' },
  { id: 'reformas', label: 'Reformas' }
]

export const categoryLabel = id => CATEGORIES.find(c => c.id === id)?.label ?? id

const img = (file, w, h, alt) => ({ file, w, h, alt })

export const PROJECTS = [
  {
    slug: 'casa-ombu',
    title: 'Casa Ombú',
    category: 'viviendas',
    year: 2024,
    area: 420,
    location: 'San Isidro, Buenos Aires',
    status: 'Terminado',
    client: 'Familia privada',
    team: 'Inés Arrieta, Martín Okada, Tomás Bello',
    summary: 'Una casa blanca de volúmenes simples que se abre a un jardín con un ombú centenario.',
    body: [
      'El terreno tenía una sola condición innegociable: el ombú del fondo. La casa se organiza como una secuencia de volúmenes bajos que se corren para dejarle aire al árbol y abrir cada ambiente a su sombra.',
      'Planta baja continua para la vida social, con cocina integrada y galería; arriba, tres dormitorios que miran al norte. Los muros de 30 cm de ladrillo revocado y los aleros profundos resuelven buena parte del confort térmico sin depender del aire acondicionado.'
    ],
    images: [
      img('ombu-1', 1600, 1600, 'Casa blanca de dos plantas con volúmenes cúbicos y jardín al frente'),
      img('ombu-2', 1200, 1800, 'Encuentro de dos volúmenes blancos recortados contra el cielo azul'),
      img('ombu-3', 1350, 1800, 'Muro de hormigón visto con luz rasante y sombras marcadas'),
      img('ombu-4', 1600, 1068, 'Cocina blanca con mesada clara y estantes de madera')
    ]
  },
  {
    slug: 'almacen-fitz-roy',
    title: 'Almacén Fitz Roy',
    category: 'comercial',
    year: 2024,
    area: 180,
    location: 'Palermo Hollywood, CABA',
    status: 'Terminado',
    client: 'Grupo gastronómico',
    team: 'Tomás Bello, Lucía Ferreyra',
    summary: 'Restaurante de barrio con revestimientos de madera, luz cálida y una barra que ordena todo el salón.',
    body: [
      'Un antiguo taller mecánico convertido en restaurante de 70 cubiertos. Conservamos la nave y la cubierta original, y sumamos un forro de listones de madera que corrige la acústica y le da escala al salón.',
      'La obra se hizo en once semanas para llegar a la apertura de temporada. Todo el equipamiento, desde las mesas hasta la barra, se diseñó en el estudio y se fabricó en talleres de Villa Martelli.'
    ],
    images: [
      img('fitzroy-1', 1013, 1800, 'Salón de restaurante con paredes revestidas en listones de madera iluminados'),
      img('fitzroy-2', 1201, 1800, 'Mesas de madera y sillas tapizadas junto a un ventanal'),
      img('fitzroy-3', 1600, 1066, 'Banquetas negras contra una pared de ladrillo pintado de blanco')
    ]
  },
  {
    slug: 'departamento-libertador',
    title: 'Departamento Libertador',
    category: 'interiorismo',
    year: 2025,
    area: 145,
    location: 'Núñez, CABA',
    status: 'Terminado',
    client: 'Pareja con un hijo',
    team: 'Lucía Ferreyra, Inés Arrieta',
    summary: 'Interiorismo integral de un departamento de los años setenta: paleta neutra, piezas a medida y mucha luz.',
    body: [
      'El departamento estaba compartimentado en siete ambientes pequeños. Demolimos tabiques para unir living, comedor y cocina en un solo espacio frente al río, y concentramos los servicios en un núcleo de madera que funciona como placard, biblioteca y lavadero.',
      'La paleta es deliberadamente corta: piso de roble aceitado, paredes cal, piedra gris en la cocina. El mobiliario fijo lo dibujamos nosotros y el suelto se eligió con los clientes entre diseñadores locales.'
    ],
    images: [
      img('libertador-1', 1600, 1067, 'Ambiente luminoso con cama baja, butaca de cuero y ventanal al jardín'),
      img('libertador-2', 1440, 1800, 'Living en tonos grises con estantes empotrados y butaca curva'),
      img('libertador-3', 1600, 1123, 'Mesa oscura con computadora frente a un ventanal con cortinas negras'),
      img('libertador-4', 1200, 1800, 'Cocina blanca con alacenas hasta el techo y mesada de piedra clara')
    ]
  },
  {
    slug: 'ph-villa-crespo',
    title: 'PH Villa Crespo',
    category: 'reformas',
    year: 2022,
    area: 210,
    location: 'Villa Crespo, CABA',
    status: 'Terminado',
    client: 'Vivienda y taller de cerámica',
    team: 'Martín Okada, Tomás Bello',
    summary: 'Reciclaje de un PH de 1930: ladrillo a la vista, patios recuperados y un taller en planta alta.',
    body: [
      'Recibimos un PH con dos patios tapados y humedad en todos los muros. Retiramos agregados de los años ochenta, recuperamos los patios y dejamos a la vista el ladrillo original, limpio e hidrofugado.',
      'La obra se hizo en tres etapas para que la familia pudiera seguir viviendo en la casa. En la terraza sumamos un taller de cerámica liviano, en estructura de madera, que no carga sobre los muros existentes.'
    ],
    images: [
      img('crespo-1', 1600, 1066, 'Comedor con mesa de madera, estanterías y pared de ladrillo a la vista'),
      img('crespo-2', 1600, 1068, 'Living con sillón gris, alfombra y muro de ladrillo con luz cálida'),
      img('crespo-3', 1600, 1060, 'Loft en obra con paredes de ladrillo pintado y grandes ventanas')
    ]
  },
  {
    slug: 'casa-carilo',
    title: 'Casa Cariló',
    category: 'viviendas',
    year: 2023,
    area: 260,
    location: 'Cariló, Buenos Aires',
    status: 'Terminado',
    client: 'Casa de fin de semana',
    team: 'Inés Arrieta, Tomás Bello',
    summary: 'Una casa entre pinos, de techos a dos aguas y madera, pensada para usarse todo el año.',
    body: [
      'El código del barrio exige preservar cada árbol, así que la casa se parte en dos volúmenes que esquivan los pinos y se unen con una galería vidriada. La pileta queda en el único claro del lote, donde llega sol toda la tarde.',
      'Estructura de madera laminada, cubiertas de chapa oscura y revestimientos de pino tratado. Una casa liviana, rápida de construir y fácil de mantener lejos de la ciudad.'
    ],
    images: [
      img('carilo-1', 1200, 1800, 'Casa oscura entre árboles con una pileta en primer plano'),
      img('carilo-2', 1200, 1800, 'Casas con techos a dos aguas muy inclinados junto a una pileta'),
      img('carilo-3', 1600, 1067, 'Interior bajo un techo de madera a dos aguas con living y ventanal'),
      img('carilo-4', 1200, 1800, 'Detalle de vigas de madera bajo un cielorraso blanco')
    ]
  },
  {
    slug: 'oficinas-dorrego',
    title: 'Oficinas Dorrego',
    category: 'comercial',
    year: 2025,
    area: 640,
    location: 'Colegiales, CABA',
    status: 'En obra',
    client: 'Empresa de software',
    team: 'Martín Okada, Lucía Ferreyra',
    summary: 'Dos plantas de oficinas abiertas para 80 personas, con salas silenciosas y un patio de luz central.',
    body: [
      'El edificio, una ex imprenta, tenía buena altura pero poca luz. Abrimos un patio central con un lucernario de madera y organizamos alrededor los puestos de trabajo, salas de reunión vidriadas y cabinas para llamadas.',
      'El proyecto prioriza flexibilidad: tabiques desmontables, piso técnico y una red de instalaciones a la vista que permite reconfigurar la planta sin obra húmeda.'
    ],
    images: [
      img('dorrego-3', 1600, 1200, 'Atrio con cielorraso de listones de madera y pasarelas de hormigón'),
      img('dorrego-1', 1600, 1066, 'Oficina abierta con escritorios blancos largos y estanterías al fondo'),
      img('dorrego-2', 1600, 1142, 'Sala de reuniones vidriada con sillas azules y plantas'),
      img('dorrego-4', 1014, 1800, 'Lucernario visto desde abajo, enmarcado por planos de madera')
    ]
  },
  {
    slug: 'casa-belgrano-r',
    title: 'Casa Belgrano R',
    category: 'interiorismo',
    year: 2023,
    area: 95,
    location: 'Belgrano R, CABA',
    status: 'Terminado',
    client: 'Familia privada',
    team: 'Lucía Ferreyra',
    summary: 'Baños, estudio y vestidor de una casa de 1940, resueltos con piedra, madera y luz indirecta.',
    body: [
      'Un encargo acotado pero minucioso: renovar dos baños, el estudio y el vestidor sin tocar la fachada protegida. Trabajamos con piedra natural, madera de guatambú y luz indirecta para que cada ambiente se sienta más amplio.',
      'Cada pieza, desde las griferías hasta las manijas, se documentó en escala 1:5. La obra duró cuatro meses con la casa habitada.'
    ],
    images: [
      img('belgrano-1', 1254, 1800, 'Estudio con cielorraso de madera, cortinas blancas y luz cálida'),
      img('belgrano-2', 1135, 1800, 'Baño con mesada de mármol, espejo iluminado y puerta de madera'),
      img('belgrano-3', 1201, 1800, 'Baño en piedra gris oscura con inodoro suspendido'),
      img('belgrano-4', 1012, 1800, 'Ducha revestida en piedra natural con banco de madera')
    ]
  },
  {
    slug: 'edificio-parana',
    title: 'Edificio Paraná',
    category: 'reformas',
    year: 2026,
    area: 1250,
    location: 'Recoleta, CABA',
    status: 'En proyecto',
    client: 'Consorcio de propietarios',
    team: 'Inés Arrieta, Martín Okada, Tomás Bello',
    summary: 'Puesta en valor de un edificio de renta de 1928 y nueva fachada para el contrafrente.',
    body: [
      'El edificio conserva su fachada academicista casi intacta. El proyecto restaura molduras y carpinterías y resuelve, por detrás, un contrafrente nuevo con parasoles verticales que protegen del sol de la tarde.',
      'Incluye la renovación de las instalaciones comunes, una nueva escalera de servicio en hormigón y la adaptación de la planta baja para accesibilidad.'
    ],
    images: [
      img('parana-1', 1200, 1800, 'Fachada blanca de un edificio de renta de principios del siglo XX'),
      img('parana-2', 1010, 1800, 'Fachada blanca con parasoles verticales y una puerta de servicio'),
      img('parana-3', 1385, 1800, 'Escalera de hormigón con sombras rayadas de una baranda')
    ]
  }
]

export const FEATURED = ['casa-ombu', 'almacen-fitz-roy', 'departamento-libertador', 'ph-villa-crespo']

export const findProject = slug => PROJECTS.find(p => p.slug === slug)
