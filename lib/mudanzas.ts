import { z } from 'zod'

// The moving service (/mudanzas): settings, text and the quote form's validation. Spanish only.
// Facts we can't confirm yet are empty here and show as a highlighted [PLACEHOLDER] on the page; they are left out of the
// structured data (JSON-LD) until filled in.

export const MUDANZAS = {
  /** Price per hour for 2 people, e.g. '45'. [PRECIO] */
  pricePerHour: '',
  /** Minimum hours, e.g. '2'. [HORAS] */
  minHours: '',
  /** What the insurance covers, in one sentence. [DEFINIR SEGURO] */
  insurance: '',
  /**
   * Only once it is legal for our vehicle: the words to add to the offer, e.g. 'con furgoneta propia'.
   * Until then the page makes no claim about transport. [VEHÍCULO/AUTORIZACIÓN]
   */
  vehicle: '',
  /** Only true once we work with an authorised waste manager: shows the clearance and removal service. */
  wasteRemovalAuthorized: false,
  /** Barcelona City Council page on reserving street space for a move, once verified. [LINK AL AJUNTAMENT] */
  permitUrl: '',
}

export const MOVING_WHATSAPP_TEXT = 'Hola, me gustaría pedir presupuesto para una mudanza en Barcelona.'

export type MovingCard = { title: string; body: string }
export const MOVING_SERVICES: MovingCard[] = [
  { title: 'Mudanza de piso', body: 'Carga y descarga de tus muebles y cajas, también en edificios sin ascensor: subimos y bajamos por la escalera.' },
  { title: 'Embalaje y desembalaje', body: 'Embalamos tus cosas para que viajen protegidas y, si quieres, las desembalamos y colocamos en el piso nuevo.' },
  { title: 'Desmontaje y montaje de muebles', body: 'Desmontamos camas, armarios, estanterías y mesas, y los volvemos a montar en su sitio.' },
  { title: 'Mudanza + pintura o pequeña reforma', body: 'Pintamos o reparamos el piso que dejas antes de entregar las llaves, o el nuevo antes de que entres.' },
  ...(MUDANZAS.wasteRemovalAuthorized ? [{ title: 'Vaciado y retirada de enseres', body: 'Vaciamos el piso y retiramos lo que no te llevas, a través de un gestor de residuos autorizado.' }] : []),
  { title: 'Oficinas y locales pequeños', body: 'Mudanzas de oficinas y locales pequeños: mobiliario, archivo y montaje en el nuevo espacio.' },
]

export const MOVING_STEPS = [
  { label: 'Pides presupuesto', title: 'Nos cuentas qué hay que mover', items: ['Por WhatsApp, por email o con el formulario de esta página.', 'Con fotos o una videollamada vemos qué hay que mover, en qué planta está y si hay ascensor.'] },
  { label: 'Presupuesto cerrado', title: 'Presupuesto cerrado por escrito', items: ['Te enviamos un presupuesto cerrado y por escrito.', 'Antes del día sabes qué incluye y cuánto cuesta.'] },
  { label: 'Día de la mudanza', title: 'El mismo equipo de principio a fin', items: ['Protegemos suelos, paredes y puertas en las zonas de paso.', 'Embalamos, desmontamos los muebles y cargamos.'] },
  { label: 'Entrega y revisión', title: 'Todo en su sitio', items: ['Montamos los muebles y colocamos cada cosa donde nos digas.', 'Antes de irnos revisamos contigo que todo está en su sitio.'] },
]

export const MOVING_REASONS: MovingCard[] = [
  { title: 'Oficio de reformas', body: 'Desmontamos con cuidado, protegemos suelos y paredes y, si hace falta, pintamos o reparamos después. Es nuestro trabajo de cada día.' },
  { title: 'Un solo equipo', body: 'Las mismas personas embalan, desmontan, cargan y montan. No hay que coordinar a varias empresas.' },
  { title: 'Presupuesto por escrito', body: 'Un presupuesto cerrado antes de la mudanza, para que sepas desde el principio qué se hace y cuánto cuesta.' },
]

export const BARCELONA_DISTRICTS = ['Eixample', 'Gràcia', 'Sants', 'Poblenou', 'Sant Martí', 'Les Corts', 'Sarrià-Sant Gervasi', 'Horta-Guinardó', 'Nou Barris', 'Sant Andreu']
export const NEARBY_TOWNS = ['Badalona', "L'Hospitalet de Llobregat", 'Sabadell', 'Terrassa']

/** One part of an answer: plain text, a link, or a placeholder to fill in (shown highlighted; the whole answer stays out of JSON-LD). */
export type Part = string | { text: string; href: string } | { todo: string; value?: string; href?: string }
export type Faq = { question: string; answer: Part[] }

const price: Part[] = MUDANZAS.pricePerHour && MUDANZAS.minHours
  ? [`Desde ${MUDANZAS.pricePerHour} € por hora para 2 personas, mínimo ${MUDANZAS.minHours} horas. `]
  : ['Desde ', { todo: '[PRECIO]', value: MUDANZAS.pricePerHour }, ' € por hora para 2 personas, mínimo ', { todo: '[HORAS]', value: MUDANZAS.minHours }, ' horas. ']

export const MOVING_PRICE: Part[] = price

export const MOVING_FAQ: Faq[] = [
  { question: '¿Cómo se calcula el precio?', answer: ['Por horas de trabajo y número de personas. ', ...price, 'Cada mudanza se presupuesta según el volumen, las plantas, si hay ascensor y la distancia, y te damos un presupuesto cerrado por escrito antes del día.'] },
  { question: '¿Trabajáis en edificios sin ascensor?', answer: ['Sí. Subimos y bajamos por la escalera. Indica en qué planta está cada piso y si hay ascensor cuando pidas presupuesto, para tenerlo en cuenta.'] },
  { question: '¿Necesito un permiso para ocupar la calle en Barcelona?', answer: ['Si hace falta parar un vehículo o dejar muebles en la vía pública, puede ser necesario pedir una reserva de espacio al Ajuntament de Barcelona con antelación ', { todo: '[VERIFICAR]' }, '. Información oficial: ', { todo: '[LINK AL AJUNTAMENT]', value: MUDANZAS.permitUrl, href: MUDANZAS.permitUrl }, '. Al preparar el presupuesto vemos contigo si te hace falta.'] },
  { question: '¿Qué tengo que preparar?', answer: ['Separa lo que vas a llevar tú (documentos, llaves, medicación y objetos de valor), vacía los cajones de objetos sueltos, avisa a la comunidad y, si el edificio lo pide, reserva el ascensor. Si nosotros embalamos, no hace falta que prepares cajas.'] },
  { question: '¿Desmontáis y volvéis a montar los muebles?', answer: ['Sí: camas, armarios, estanterías y mesas. Si hay muebles a medida, empotrados o muy delicados, dínoslo al pedir presupuesto y lo vemos antes.'] },
  { question: '¿Con cuánta antelación debo reservar en diciembre?', answer: ['Cuanto antes, mejor. Alrededor de las fiestas y a final de mes se concentran muchas mudanzas, y además hay días festivos. Pide presupuesto en cuanto tengas la fecha; también tienes una ', { text: 'guía para mudarse en diciembre en Barcelona', href: '/blog/mudanza-diciembre-barcelona' }, '.'] },
  { question: '¿Hay seguro?', answer: [{ todo: '[DEFINIR SEGURO]', value: MUDANZAS.insurance }] },
  { question: '¿Hacéis mudanzas fuera de Barcelona?', answer: ['Trabajamos en Barcelona y su área: Barcelonès, Baix Llobregat, Vallès y Maresme. Si te mudas a otra ciudad de España, pregúntanos y lo hablamos. No hacemos mudanzas internacionales.'] },
]

/** True when an answer still has a placeholder without its value. */
export const hasTodo = (parts: Part[]) => parts.some(part => typeof part !== 'string' && 'todo' in part && !part.value)
/** The answer as plain text (for JSON-LD). */
export const partsText = (parts: Part[]) => parts.map(part => typeof part === 'string' ? part : 'text' in part ? part.text : part.value ?? part.todo).join('')

// ---------- Quote form ----------

export const MOVING_SIZES = ['Estudio', '1-2 habitaciones', '3-4 habitaciones', 'Oficina o local'] as const
export const MOVING_EXTRAS = ['Embalaje y desembalaje', 'Desmontaje y montaje de muebles', 'Pintura o reparaciones', ...(MUDANZAS.wasteRemovalAuthorized ? ['Vaciado y retirada de enseres'] : [])] as const

const clickId = z.string().trim().max(200).regex(/^[\w-]*$/).optional().transform(value => value || null)
const floor = z.string().trim().max(20)
const lift = z.enum(['si', 'no', ''])

export const MovingInput = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre.').max(100),
  phone: z.string().trim().min(6, 'Escribe un teléfono o WhatsApp de contacto.').max(30).regex(/^[+\d\s().-]+$/, 'El teléfono no parece correcto.'),
  from: z.string().trim().min(2, 'Indica desde qué zona te mudas.').max(100),
  to: z.string().trim().min(2, 'Indica a qué zona te mudas.').max(100),
  fromFloor: floor, fromLift: lift, toFloor: floor, toLift: lift,
  size: z.enum(MOVING_SIZES, 'Elige el tamaño aproximado.'),
  date: z.string().trim().max(20).regex(/^(\d{4}-\d{2}-\d{2})?$/, 'La fecha no parece correcta.'),
  extras: z.array(z.enum(MOVING_EXTRAS)).max(MOVING_EXTRAS.length),
  details: z.string().trim().max(3000),
  gclid: clickId, gbraid: clickId, wbraid: clickId,
  source: z.string().trim().max(60).regex(/^[\w.-]*$/).optional().transform(value => value || null),
})
export type MovingInput = z.infer<typeof MovingInput>

/** The request as text, for the lead's description and the email. */
export function movingSummary(lead: MovingInput) {
  const place = (floor: string, lift: string) => [floor ? `planta ${floor}` : 'planta sin indicar', lift === 'si' ? 'con ascensor' : lift === 'no' ? 'sin ascensor' : 'ascensor sin indicar'].join(', ')
  return [
    `Mudanza: ${lead.size}`,
    `Desde: ${lead.from} (${place(lead.fromFloor, lead.fromLift)})`,
    `Hasta: ${lead.to} (${place(lead.toFloor, lead.toLift)})`,
    `Fecha: ${lead.date || 'sin fecha'}`,
    `Extras: ${lead.extras.length ? lead.extras.join(', ') : 'ninguno'}`,
    ...(lead.details ? [`Detalles: ${lead.details}`] : []),
  ].join('\n')
}
