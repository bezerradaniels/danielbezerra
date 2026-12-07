import { NAV_LINKS, SITE_CONTACT } from '../data/siteContent'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-surface px-4 pt-4 pb-8 sm:px-6 sm:pb-10">
      <div className="pill-header-shadow mx-auto max-w-6xl rounded-[32px] bg-ink px-6 py-12 text-surface sm:px-10">
        <div className="flex flex-col justify-between gap-10 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-md">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 font-display text-[1.25rem] font-extrabold tracking-[-0.03em] text-surface"
            >
              <span
                aria-hidden="true"
                className="relative flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M5 5h6.2c4.4 0 7.3 2.8 7.3 7s-2.9 7-7.3 7H5V5zm3.7 3.2v7.6h2.3c2.4 0 3.8-1.4 3.8-3.8S13.4 8.2 11 8.2H8.7z" />
                </svg>
                <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-mint ring-2 ring-ink" />
              </span>
              <span>{SITE_CONTACT.name}</span>
            </a>

            <p className="body-copy mt-4 text-white/70">
              Criação de sites sob medida, MIV digital, tagueamento de eventos e
              estrutura SEO, GEO e AXO em {SITE_CONTACT.region}.
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="ui-sm text-white/75 transition-colors duration-150 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              className="ui-sm text-white/75 transition-colors duration-150 hover:text-white"
            >
              Contato
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="ui-sm text-white/55">
            © {CURRENT_YEAR} {SITE_CONTACT.name}. Todos os direitos reservados.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={SITE_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-sm tabular-nums text-white/75 transition-colors duration-150 hover:text-mint"
            >
              WhatsApp {SITE_CONTACT.whatsappDisplay}
            </a>
            <a
              href={SITE_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-sm text-white/75 transition-colors duration-150 hover:text-mint"
            >
              {SITE_CONTACT.instagramHandle}
            </a>
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="ui-sm text-white/75 transition-colors duration-150 hover:text-mint"
            >
              {SITE_CONTACT.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
