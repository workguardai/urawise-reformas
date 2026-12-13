import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Arrow, Breadcrumbs, Check, SiteFooter, TopBand } from '@/app/parts'
import { JsonLd } from '@/app/json-ld'
import { SITE_URL, BUSINESS } from '@/lib/reformas'
import { findArticle } from '@/lib/blog'
import { MUDANZAS } from '@/lib/mudanzas'

// Guide: planning a December move in Barcelona. General, checkable advice; anything local or legal is marked
// [VERIFICAR] for us to confirm before publishing. No statistics.

const article = findArticle('mudanza-diciembre-barcelona')!
const url = `${SITE_URL}/blog/${article.slug}`

export const metadata: Metadata = {
  title: { absolute: article.metaTitle },
  description: article.description,
  alternates: { canonical: url },
  openGraph: { title: article.title, description: article.description, url, locale: 'es_ES', type: 'article', publishedTime: article.published, modifiedTime: article.modified },
}

/** Something to confirm before publishing (local rules, dates, legal points). */
const Verify = () => <mark className="todo">[VERIFICAR]</mark>

export default function DecemberMoveArticle() {
  if (!article) notFound()
  return <>
    <TopBand formHref="/mudanzas#presupuesto-mudanza">
      <section className="hero is-article">
        <Breadcrumbs items={[{ name: 'Inicio', href: '/' }, { name: 'Blog', href: '/blog' }, { name: 'Mudanza en diciembre', href: `/blog/${article.slug}` }]} />
        <h1>{article.title}</h1>
        <p className="article-meta">Urawise Reformas · <time dateTime={article.published}>13 de diciembre de 2026</time></p>
      </section>
    </TopBand>
    <main id="contenido" className="article-wrap">
      <article className="article">
        <p className="article-intro">Diciembre es un mes complicado para mudarse: hay festivos, muchas mudanzas se concentran a final de mes y los días son más cortos. Con algo de planificación, una mudanza en diciembre en Barcelona puede salir igual de bien que en cualquier otro mes. Esta guía resume lo que conviene preparar, en qué orden, y termina con una lista para comprobar que no se te olvida nada.</p>

        <h2>1. Reserva pronto: festivos y fin de año</h2>
        <p>En diciembre hay varios festivos seguidos: el 6 (Día de la Constitución), el 8 (Inmaculada Concepción), el 25 (Navidad) y el 26 (Sant Esteve, festivo en Cataluña) <Verify />. Además, muchos contratos de alquiler terminan a final de mes y mucha gente aprovecha las vacaciones para mudarse, así que los últimos días del año suelen estar muy solicitados.</p>
        <p>Por eso, lo más útil es pedir presupuesto en cuanto tengas la fecha. Si puedes elegir, un día laborable entre semana y lejos de los festivos suele ser más fácil de organizar que un sábado de final de mes. Ten en cuenta también que algunas comunidades de vecinos y algunos edificios de oficinas tienen horarios limitados en fiestas.</p>

        <h2>2. El permiso para ocupar la calle</h2>
        <p>Si para cargar hay que parar un vehículo o dejar muebles en la acera, puede ser necesario pedir al Ajuntament de Barcelona una reserva de espacio en la vía pública para mudanzas <Verify />. Este trámite suele pedirse con días de antelación y puede tener una tasa <Verify />; en diciembre, con festivos de por medio, conviene hacerlo cuanto antes.</p>
        <p>Información oficial: {MUDANZAS.permitUrl ? <a className="text-link" href={MUDANZAS.permitUrl}>reserva de espacio para mudanzas en Barcelona</a> : <mark className="todo">[LINK AL AJUNTAMENT]</mark>}. Si el piso de destino está en otro municipio, como Badalona o L&apos;Hospitalet, consulta a su ayuntamiento, porque cada uno tiene su propio procedimiento <Verify />.</p>

        <h2>3. Protege la escalera, el ascensor y el portal</h2>
        <p>Antes del día, avisa a la comunidad o a la administración de fincas. Pregunta si hay normas para mudanzas: horarios, si hay que reservar el ascensor o proteger sus paredes, y si se pide alguna fianza por posibles daños <Verify />. Así evitas sorpresas y discusiones con los vecinos.</p>
        <p>El día de la mudanza, protege las zonas de paso: mantas o cartón en las paredes del ascensor, protectores en las esquinas de la escalera y en los marcos de las puertas, y cartón o plástico en el suelo del portal y del piso. Si llueve, los suelos mojados dejan marcas y provocan resbalones, así que deja también una alfombra o cartón en la entrada.</p>
        <p>En edificios sin ascensor, o con un ascensor pequeño, hay que desmontar los muebles grandes y bajarlos por partes. Si contratas la mudanza, indica la planta y si hay ascensor cuando pidas presupuesto.</p>

        <h2>4. Qué embalar primero</h2>
        <p>Empieza por lo que no vas a usar hasta después de la mudanza y deja para el final lo del día a día:</p>
        <ol>
          <li><strong>Primero:</strong> libros, decoración, ropa de otra temporada, trasteros y armarios altos.</li>
          <li><strong>Después:</strong> la mayor parte de la cocina (deja solo lo básico), la ropa que no uses esa semana y los objetos del salón.</li>
          <li><strong>Al final:</strong> el baño, la ropa de cama y una caja con lo imprescindible para la primera noche.</li>
        </ol>
        <p>Algunos consejos que ahorran tiempo: usa cajas pequeñas para lo que pesa (libros, vajilla) y grandes para lo ligero (cojines, ropa); escribe en cada caja la habitación de destino y su contenido; y guarda tornillos y herrajes de cada mueble en una bolsa pegada al propio mueble. Lleva contigo los documentos, las llaves, los cargadores, la medicación y los objetos de valor.</p>
        <p>En diciembre, deja a mano los adornos de Navidad que vayas a usar en el piso nuevo y una manta o ropa de abrigo para el primer día, por si la calefacción aún no está en marcha.</p>

        <h2>5. Pintura y reparaciones para recuperar la fianza</h2>
        <p>Si dejas un piso de alquiler, revisa el contrato: en él suele indicarse en qué estado debes devolverlo. En general, el propietario puede descontar de la fianza los daños que vayan más allá del desgaste normal por el uso <Verify />. Lo habitual es revisar estos puntos antes de entregar las llaves:</p>
        <ul>
          <li>Tapar los agujeros de tacos y clavos y repintar las paredes que lo necesiten.</li>
          <li>Revisar juntas del baño y la cocina, grifos que gotean y persianas.</li>
          <li>Limpiar el piso a fondo, también armarios y electrodomésticos.</li>
          <li>Hacer fotos con fecha de cada habitación al entregar el piso, y guardar las del día que entraste.</li>
        </ul>
        <p>Es más cómodo hacerlo con el piso ya vacío, entre la mudanza y la entrega de llaves. Si quieres, podemos <a className="text-link" href="/pintura-alicatado-solados">pintar y hacer pequeñas reparaciones</a> el mismo equipo que hace la mudanza, o dejar a punto el piso nuevo antes de que entres.</p>

        <h2>6. Días cortos y mal tiempo</h2>
        <p>En diciembre anochece pronto. Empezar temprano ayuda a terminar con luz, sobre todo si hay que cargar en la calle. Ten preparado plástico o fundas para proteger colchones, sofás y cajas de cartón si llueve, y deja libre un espacio a cubierto en el portal para ir dejando las cosas.</p>

        <h2>Checklist de tu mudanza en diciembre</h2>
        <ul className="article-checklist">
          {[
            'Fecha elegida, evitando si puedes los festivos y los últimos días del mes.',
            'Presupuesto cerrado por escrito, con plantas, ascensor y extras incluidos.',
            'Reserva de espacio en la calle pedida, si hace falta.',
            'Comunidad avisada y ascensor reservado, si el edificio lo pide.',
            'Cajas, cinta, rotulador y protectores, o embalaje contratado.',
            'Cajas marcadas con la habitación de destino.',
            'Caja de la primera noche y bolsa con documentos, llaves y medicación.',
            'Muebles grandes medidos y, si no caben, preparados para desmontar.',
            'Suministros del piso nuevo dados de alta y los del antiguo dados de baja o cambiados de titular.',
            'Cambio de dirección comunicado (empadronamiento, banco, trabajo, envíos).',
            'Piso antiguo revisado, pintado y reparado si hace falta, con fotos de la entrega.',
          ].map(item => <li key={item}><Check />{item}</li>)}
        </ul>

        <aside className="article-cta">
          <p className="article-cta-title">¿Te mudas este diciembre?</p>
          <p>Embalamos, desmontamos y montamos tus muebles, también en pisos sin ascensor, y si hace falta pintamos el piso que dejas. Presupuesto cerrado por escrito.</p>
          <a className="pill-cta is-light" href="/mudanzas">Mudanzas en Barcelona<Arrow /></a>
        </aside>
      </article>
    </main>
    <SiteFooter />
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.description,
      datePublished: article.published, dateModified: article.modified, inLanguage: 'es', mainEntityOfPage: url,
      image: `${SITE_URL}/opengraph-image`,
      author: { '@type': 'Organization', name: BUSINESS.name, url: SITE_URL },
      publisher: { '@type': 'Organization', name: BUSINESS.name, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.png` } },
    }} />
  </>
}
