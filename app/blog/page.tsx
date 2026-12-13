import type { Metadata } from 'next'
import { Arrow, Breadcrumbs, SiteFooter, TopBand } from '@/app/parts'
import { SITE_URL } from '@/lib/reformas'
import { ARTICLES } from '@/lib/blog'

export const metadata: Metadata = {
  title: { absolute: 'Blog de reformas y mudanzas en Barcelona | Urawise' },
  description: 'Guías prácticas para reformas y mudanzas en Barcelona: planificación, permisos, embalaje y cómo dejar el piso listo.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: { title: 'Blog de Urawise Reformas', url: `${SITE_URL}/blog`, locale: 'es_ES', type: 'website' },
}

export default function BlogPage() {
  return <>
    <TopBand formHref="/#presupuesto">
      <section className="hero is-article">
        <Breadcrumbs items={[{ name: 'Inicio', href: '/' }, { name: 'Blog', href: '/blog' }]} />
        <h1>Blog</h1>
      </section>
    </TopBand>
    <main id="contenido" className="section">
      <ul className="article-list">{ARTICLES.map(article => <li key={article.slug}>
        <a href={`/blog/${article.slug}`}>
          <time dateTime={article.published}>{new Date(article.published).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
          <h2>{article.title}</h2>
          <p>{article.description}</p>
          <span className="more">Leer la guía <Arrow /></span>
        </a>
      </li>)}</ul>
    </main>
    <SiteFooter />
  </>
}
