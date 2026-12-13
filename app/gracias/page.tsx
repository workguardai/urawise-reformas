import type { Metadata } from 'next'
import { FormConversion } from '@/app/gracias/conversion'
import { ContactButtons } from '@/app/contact-buttons'
import { Check, SiteFooter, TopBand } from '@/app/parts'

export const metadata: Metadata = { title: 'Gracias | Urawise Reformas', robots: { index: false } }

/** Shown after a quote form is sent. It's also where the form conversion is reported (see FormConversion). */
export default function GraciasPage() {
  return <>
    <TopBand formHref="/#presupuesto">
      <section className="hero is-thanks">
        <span className="thanks-mark" aria-hidden="true"><Check /></span>
        <h1>¡Gracias!</h1>
        <div className="hero-body">
          <p className="hero-lead">Hemos recibido tu solicitud. Te contactaremos pronto para hablar de tu proyecto y, si te parece bien, acordar una visita.</p>
        </div>
      </section>
    </TopBand>
    <main id="contenido" className="section thanks-section">
      <p className="lead">¿Prefieres hablar ya? Escríbenos:</p>
      <ContactButtons />
      <p><a className="text-link" href="/">← Volver a Reformas en Barcelona</a></p>
    </main>
    <SiteFooter />
    <FormConversion />
  </>
}
