// Blog articles. One for now; the list feeds /blog, the sitemap and the Article structured data.

export type Article = {
  slug: string
  title: string
  /** Max 60 characters, for the <title>. */
  metaTitle: string
  /** Max 155 characters. */
  description: string
  /** YYYY-MM-DD */
  published: string
  modified: string
}

export const ARTICLES: Article[] = [
  {
    slug: 'mudanza-diciembre-barcelona',
    title: 'Mudarse en diciembre en Barcelona: guía práctica y checklist',
    metaTitle: 'Mudanza en diciembre en Barcelona: guía y checklist',
    description: 'Cómo organizar una mudanza en diciembre en Barcelona: reservar con tiempo, permiso de la calle, proteger escalera y ascensor, qué embalar primero y checklist.',
    published: '2026-12-13',
    modified: '2026-12-13',
  },
]

export const findArticle = (slug: string) => ARTICLES.find(article => article.slug === slug)
