import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { findService, REFORMAS_SERVICES, servicePhotos } from '@/lib/reformas-services'
import { pageMetadata, serviceJsonLd } from '@/lib/seo'
import { JsonLd } from '@/app/json-ld'
import { AppSection, Check, Hero, Highlight, Kicker, MovingTeaser, ProcessSection, ProjectsSection, QuoteSection, ServiceCards, SiteFooter, TopBand } from '@/app/parts'

// One page per renovation service (e.g. /banos), in Spanish, for Google Ads sitelinks and search.

export const dynamicParams = false
export const generateStaticParams = () => REFORMAS_SERVICES.map(service => ({ servicio: service.slug }))

export async function generateMetadata({ params }: { params: Promise<{ servicio: string }> }): Promise<Metadata> {
  const service = findService((await params).servicio)
  if (!service) return {}
  return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: `/${service.slug}`, shareTitle: service.h1 })
}

export default async function ServicePage({ params }: { params: Promise<{ servicio: string }> }) {
  const service = findService((await params).servicio)
  if (!service) notFound()
  const others = REFORMAS_SERVICES.filter(item => item.slug !== service.slug)
  return <>
    <TopBand>
      <Hero title={service.h1} breadcrumbs={[{ name: 'Inicio', href: '/' }, { name: service.card.title, href: `/${service.slug}` }]}
        lead={<>{service.intro} Visita y presupuesto: <Highlight>0&nbsp;€</Highlight>.</>} />
    </TopBand>
    <main id="contenido">
      <QuoteSection workType={service.workType} />

      <section className="section" aria-labelledby="incluye">
        <Kicker>{service.card.title}</Kicker>
        <h2 id="incluye">{service.includesTitle}</h2>
        <ul className="includes">{service.includes.map(item => <li key={item}><Check />{item}</li>)}</ul>
        <p className="lead includes-note">Cada obra es distinta: en la visita vemos contigo qué necesitas y lo detallamos en el presupuesto.</p>
      </section>

      <ProcessSection />
      <ProjectsSection photos={servicePhotos(service)} title="Trabajos anteriores" />
      <MovingTeaser />

      <section className="section is-grey" aria-labelledby="otros">
        <Kicker>Qué más hacemos</Kicker>
        <h2 id="otros">Otros servicios</h2>
        <ServiceCards services={others} />
      </section>

      <AppSection />
    </main>
    <SiteFooter />
    <JsonLd data={serviceJsonLd({ name: service.h1, description: service.metaDescription, path: `/${service.slug}`, serviceType: service.card.title })} />
  </>
}
