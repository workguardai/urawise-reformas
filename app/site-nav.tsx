'use client'

import { useEffect, useId, useState } from 'react'

// The header: wordmark, a row of pill links (hidden on phones) and a menu button that opens all links.

export const NAV_LINKS = [
  { label: 'Nosotros', href: '/#sobre' },
  { label: 'Proyectos', href: '/#proyectos' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Mudanzas', href: '/mudanzas' },
  { label: 'Contacto', href: '#contacto' },
]

export function SiteNav({ formHref = '#presupuesto' }: { formHref?: string }) {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const close = () => setOpen(false)
  return <header className="site-header">
    <a className="site-logo" href="/" aria-label="Urawise Reformas, inicio">URAWISE <span>REFORMAS</span></a>
    <nav className="site-pills" aria-label="Principal">
      {NAV_LINKS.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
    </nav>
    <button type="button" className="site-menu-button" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(value => !value)}>
      <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true">{open
        ? <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        : <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}</svg>
    </button>
    <div id={menuId} className="site-menu" hidden={!open}>
      <nav aria-label="Menú">
        {NAV_LINKS.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
        <a className="site-menu-cta" href={formHref} onClick={close}>Pide presupuesto <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>
}
