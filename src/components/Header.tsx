import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS, SITE_CONTACT } from '../data/siteContent'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:top-5 sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center">
        {/* Floating full-rounded dark pill navbar */}
        <div className="pill-header-shadow pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full bg-ink p-1.5 pl-2 text-surface sm:w-auto sm:gap-7 sm:p-2 sm:pl-2.5">
          <a
            href="#inicio"
            className="group inline-flex items-center gap-2.5 pr-2 font-display text-[1.0625rem] font-bold tracking-[-0.03em] text-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface"
          >
            <span
              aria-hidden="true"
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-transform duration-200 group-hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M5 5h6.2c4.4 0 7.3 2.8 7.3 7s-2.9 7-7.3 7H5V5zm3.7 3.2v7.6h2.3c2.4 0 3.8-1.4 3.8-3.8S13.4 8.2 11 8.2H8.7z" />
              </svg>
              <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-mint ring-2 ring-ink" />
            </span>
            <span className="whitespace-nowrap">{SITE_CONTACT.name}</span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="ui-sm font-medium whitespace-nowrap text-white/75 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contato"
            className="ui-sm hidden items-center justify-center rounded-full bg-surface px-5 py-2.5 font-semibold whitespace-nowrap text-ink transition-[background-color,transform] duration-150 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface md:inline-flex"
          >
            Falar comigo
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/12 text-surface transition-colors duration-150 hover:bg-white/20 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Floating soft tactile dropdown menu on mobile */}
        {mobileOpen && (
          <div className="tactile-card-lg pointer-events-auto mt-3 w-full max-w-sm rounded-3xl p-2 md:hidden">
            <nav aria-label="Navegação mobile" className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="body-copy rounded-2xl px-4 py-3 font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle"
                >
                  {item.label}
                </a>
              ))}
              <div className="my-1.5 border-t border-border" />
              <a
                href="#contato"
                onClick={() => setMobileOpen(false)}
                className="ui-sm inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 font-semibold text-surface transition-colors duration-150 hover:bg-brand-hover"
              >
                Falar comigo
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
