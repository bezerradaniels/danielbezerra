import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS, SITE_CONTACT } from '../data/siteContent'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'border-b border-border bg-canvas/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          className="group inline-flex items-center gap-2.5 font-display text-[1.25rem] font-extrabold tracking-[-0.03em] text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <span
            aria-hidden="true"
            className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-ink text-canvas transition-transform duration-200 group-hover:scale-105"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M5 5h6.2c4.4 0 7.3 2.8 7.3 7s-2.9 7-7.3 7H5V5zm3.7 3.2v7.6h2.3c2.4 0 3.8-1.4 3.8-3.8S13.4 8.2 11 8.2H8.7z" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-mint ring-2 ring-canvas" />
          </span>
          <span>{SITE_CONTACT.name}</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ui-sm font-medium text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contato"
            className="ui-sm inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 font-semibold text-canvas transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            Falar comigo
          </a>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-canvas text-ink transition-colors duration-150 hover:bg-surface md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-b border-border bg-canvas px-5 pt-2 pb-6 md:hidden">
          <nav
            aria-label="Navegação mobile"
            className="flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="body-copy rounded-xl px-3 py-3 font-medium text-ink transition-colors duration-150 hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="ui-sm mt-3 inline-flex items-center justify-center rounded-full bg-brand px-5 py-3 font-semibold text-canvas transition-colors duration-150 hover:bg-brand-hover"
            >
              Falar comigo
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
