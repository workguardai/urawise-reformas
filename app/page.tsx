import type { Metadata } from 'next'
import { APP_URL, REFORMAS_PHOTOS, SITE_URL } from '@/lib/reformas'
import { REFORMAS_SERVICES } from '@/lib/reformas-services'
import { ContactButtons } from '@/app/contact-buttons'
import { AppSection, Hero, Highlight, Kicker, MovingTeaser, PhoneMockup, ProcessSection, ProjectsSection, QuoteSection, ServiceCards, SiteFooter, TopBand } from '@/app/parts'

// Home page of reformas.urawise.eu: the Barcelona renovation campaign (Google Ads). Spanish, public, and
// separate from the platform's pages: no app navigation or sign-in. "Sobre Urawise" says openly that Urawise also makes the app.
// Each service has its own page (/<slug>), used as Google Ads sitelinks.

export const metadata: Metadata = {
  title: 'Reformas en Barcelona | Urawise',
  description: 'Reformas de pisos, villas y jardines en Barcelona y alrededores. Visita y presupuesto gratis y sin compromiso.',
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: { title: 'Reformas en Barcelona', description: 'Pisos, villas y jardines, con presupuesto claro antes de empezar.', url: `${SITE_URL}/`, locale: 'es_ES', type: 'website' },
}

export default function ReformasPage() {
  return <>
    <TopBand>
      <Hero title="Reformas en Barcelona" lead={<>Pisos, villas y jardines, con presupuesto claro antes de empezar. La visita y el presupuesto te cuestan <Highlight>0&nbsp;€</Highlight>.</>} />
    </TopBand>
    <main id="contenido">
      <QuoteSection />

      <section className="section" id="servicios" aria-labelledby="servicios-titulo">
        <Kicker>Qué hacemos</Kicker>
        <h2 id="servicios-titulo">Servicios</h2>
        <ServiceCards services={REFORMAS_SERVICES} />
      </section>

      <ProjectsSection photos={REFORMAS_PHOTOS} />
      <ProcessSection />
      <MovingTeaser />

      <section className="section about-section" id="sobre" aria-labelledby="sobre-titulo">
        <div>
          <Kicker>Quiénes somos</Kicker>
          <h2 id="sobre-titulo">Sobre Urawise</h2>
          <p className="lead">Hacemos reformas en Barcelona y alrededores: pisos, villas y jardines. Antes de empezar visitamos la vivienda y te damos un presupuesto claro, para que sepas desde el principio qué se hace y cuánto cuesta.</p>
          <p className="lead">Además de hacer reformas, en Urawise desarrollamos una aplicación con la que propietarios y profesionales acuerdan la obra por escrito, siguen cada fase con fotos y aprueban los cambios antes de hacerlos. Si nos encargas tu reforma, puedes seguirla en la app; es opcional. <a className="text-link" href={APP_URL}>Conoce la app Urawise</a></p>
          <ContactButtons />
        </div>
        <PhoneMockup />
      </section>

      <AppSection />
    </main>
    <SiteFooter />
  </>
}
