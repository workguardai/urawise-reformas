import type { Metadata } from 'next'
import { MovingContactButtons } from '@/app/contact-buttons'
import { MovingForm } from '@/app/moving-form'
import { Arrow, Check, Hero, Highlight, Kicker, SiteFooter, TopBand } from '@/app/parts'
import { Tabs } from '@/app/tabs'
import { pageMetadata, serviceJsonLd } from '@/lib/seo'
import { JsonLd } from '@/app/json-ld'
import { BARCELONA_DISTRICTS, hasTodo, MOVING_FAQ, MOVING_PRICE, MOVING_REASONS, MOVING_SERVICES, MOVING_STEPS, MUDANZAS, NEARBY_TOWNS, partsText, type Part } from '@/lib/mudanzas'

// The moving service: labour-based (packing, carrying, dismantling and assembling furniture, stairs without a lift),
// plus painting and repairs. No transport claim until MUDANZAS.vehicle is filled in.

export const metadata: Metadata = pageMetadata({
  title: 'Mudanzas en Barcelona | Embalaje y montaje | Urawise',
  description: 'Mudanzas en Barcelona: embalaje, carga, desmontaje y montaje de muebles, también sin ascensor, y pintura del piso. Presupuesto cerrado por escrito.',
  path: '/mudanzas', shareTitle: 'Mudanzas en Barcelona sin complicaciones', image: '/mudanzas/opengraph-image',
})

/** An answer or sentence with links and highlighted placeholders. */
export function Parts({ parts }: { parts: Part[] }) {
  return <>{parts.map((part, index) => typeof part === 'string' ? part
    : 'text' in part ? <a key={index} className="text-link" href={part.href}>{part.text}</a>
    : part.value ? (part.href ? <a key={index} className="text-link" href={part.href}>{part.value}</a> : part.value)
    : <mark key={index} className="todo">{part.todo}</mark>)}</>
}

export default function MudanzasPage() {
  return <>
    <TopBand formHref="#presupuesto-mudanza">
      <Hero title="Mudanzas en Barcelona sin complicaciones" breadcrumbs={[{ name: 'Inicio', href: '/' }, { name: 'Mudanzas', href: '/mudanzas' }]}
        lead={<>Embalamos, cargamos, desmontamos y montamos tus muebles{MUDANZAS.vehicle ? `, ${MUDANZAS.vehicle}` : ''}. Presupuesto <Highlight>cerrado</Highlight> por escrito.</>}
        cta={{ href: '#presupuesto-mudanza', label: 'Pide presupuesto' }} contact={<MovingContactButtons />}
        facts={['Presupuesto cerrado por escrito', 'También sin ascensor', 'Un solo equipo']} />
    </TopBand>
    <main id="contenido">
      <section className="section" aria-labelledby="que-hacemos">
        <Kicker>Mudanzas</Kicker>
        <h2 id="que-hacemos">Qué hacemos</h2>
        <ul className="info-cards">{MOVING_SERVICES.map((card, index) => <li key={card.title}>
          <span className="info-number">{String(index + 1).padStart(2, '0')}</span><h3>{card.title}</h3><p>{card.body}</p>
        </li>)}
        {MOVING_SERVICES.length % 3 !== 0 && <li className="is-cta"><h3>¿Necesitas algo más?</h3><p>Cuéntanos tu mudanza y vemos cómo ayudarte.</p><a className="pill-cta" href="#presupuesto-mudanza">Pide presupuesto<Arrow /></a></li>}
        </ul>
      </section>

      <section className="section is-grey" aria-labelledby="como-funciona">
        <Kicker>Paso a paso</Kicker>
        <h2 id="como-funciona">Cómo funciona</h2>
        <Tabs tabs={MOVING_STEPS} label="Cómo funciona una mudanza" />
      </section>

      <section className="section is-blue" aria-labelledby="por-que">
        <Kicker>Por qué nosotros</Kicker>
        <h2 id="por-que">Somos de reformas</h2>
        <ul className="reason-cards">{MOVING_REASONS.map(reason => <li key={reason.title}><Check /><h3>{reason.title}</h3><p>{reason.body}</p></li>)}</ul>
        <p className="note">¿Hay que pintar o reparar el piso antes de entregar las llaves? Lo hacemos el mismo equipo: mira <a className="text-link is-light" href="/pintura-alicatado-solados">pintura, alicatado y solados</a> o <a className="text-link is-light" href="/">todas nuestras reformas en Barcelona</a>.</p>
      </section>

      <section className="section" aria-labelledby="precios">
        <Kicker>Precios</Kicker>
        <h2 id="precios">Cuánto cuesta</h2>
        <div className="price-box">
          <p className="price-main"><Parts parts={MOVING_PRICE} /></p>
          <p>Cada mudanza se presupuesta según volumen, plantas y distancia. Pagas por las horas de trabajo y por lo que necesitas: si embalas tú o no hay que desmontar muebles, el presupuesto baja. Si buscas una mudanza económica en Barcelona, así ajustas el precio a lo que de verdad necesitas.</p>
        </div>
      </section>

      <section className="section is-grey" aria-labelledby="zonas">
        <Kicker>Zonas</Kicker>
        <h2 id="zonas">Dónde trabajamos</h2>
        <div className="areas">
          <div>
            <p className="lead">Hacemos mudanzas en Barcelona y su área: Barcelonès, Baix Llobregat, Vallès y Maresme. Si te mudas a otra ciudad de España, pregúntanos y lo hablamos.</p>
            <p className="lead">En muchas fincas antiguas del Eixample, Gràcia o Sant Andreu no hay ascensor o es pequeño: subimos y bajamos por la escalera y desmontamos los muebles que no caben, protegiendo la escalera y las paredes. En calles estrechas puede hacer falta reservar espacio para cargar; lo vemos contigo al preparar el presupuesto.</p>
            <p className="lead">Si solo necesitas mozos de mudanza para cargar, descargar o subir muebles a un piso sin ascensor, también te ayudamos.</p>
          </div>
          <div>
            <h3>Barcelona</h3>
            <ul className="chips">{BARCELONA_DISTRICTS.map(name => <li key={name}>{name}</li>)}</ul>
            <h3>Alrededores</h3>
            <ul className="chips">{NEARBY_TOWNS.map(name => <li key={name}>{name}</li>)}<li>y municipios cercanos</li></ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="preguntas">
        <Kicker>Preguntas frecuentes</Kicker>
        <h2 id="preguntas">Preguntas</h2>
        <div className="faq">{MOVING_FAQ.map(faq => <details key={faq.question}>
          <summary>{faq.question}</summary>
          <p><Parts parts={faq.answer} /></p>
        </details>)}</div>
      </section>

      <section className="section quote-section is-grey" id="presupuesto-mudanza" aria-labelledby="presupuesto-mudanza-titulo">
        <div className="quote-intro">
          <Kicker>Presupuesto</Kicker>
          <h2 id="presupuesto-mudanza-titulo">Pide presupuesto de mudanza</h2>
          <p className="lead">Cuéntanos desde dónde y hasta dónde te mudas, en qué planta y qué necesitas. Te contestamos con un presupuesto cerrado por escrito.</p>
          <ul className="check-list">{['Presupuesto cerrado por escrito', 'Con fotos o videollamada', 'Sin compromiso'].map(item => <li key={item}><Check />{item}</li>)}</ul>
        </div>
        <div className="form-card"><MovingForm /></div>
      </section>
    </main>
    <SiteFooter />
    <JsonLd data={serviceJsonLd({ name: 'Mudanzas en Barcelona', serviceType: 'Mudanzas', path: '/mudanzas',
      description: 'Embalaje y desembalaje, carga y descarga también sin ascensor, desmontaje y montaje de muebles, y pintura o pequeñas reparaciones del piso. Presupuesto cerrado por escrito.' })} />
    {/* Only answers without open placeholders; the rest join once filled in. */}
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: MOVING_FAQ.filter(faq => !hasTodo(faq.answer)).map(faq => ({
      '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: partsText(faq.answer) },
    })) }} />
  </>
}
