import { ArrowRight, MessageCircle } from 'lucide-react'
import { SERVICES, SITE_CONTACT } from '../data/siteContent'

function ServiceSticker({ id, delayMs }: { id: string; delayMs: number }) {
  const style = { animationDelay: `${delayMs}ms` }

  if (id === 'sites-institucionais') {
    return (
      <svg
        viewBox="0 0 72 72"
        aria-hidden="true"
        style={style}
        className="service-sticker-svg h-16 w-16"
      >
        <g
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="7.5"
          strokeLinejoin="round"
        >
          <rect x="10" y="14" width="52" height="42" rx="12" />
        </g>
        <rect x="10" y="14" width="52" height="42" rx="12" fill="#8B5CF6" />
        <rect x="10" y="14" width="52" height="14" rx="8" fill="#141518" />
        <circle cx="19" cy="21" r="2.2" fill="#FF5A5F" />
        <circle cx="26" cy="21" r="2.2" fill="#FBBF24" />
        <circle cx="33" cy="21" r="2.2" fill="#22C55E" />
        <rect x="17" y="34" width="22" height="14" rx="5" fill="#FFFFFF" />
        <rect x="43" y="34" width="12" height="14" rx="5" fill="#FBBF24" />
      </svg>
    )
  }

  if (id === 'landing-pages') {
    return (
      <svg
        viewBox="0 0 72 72"
        aria-hidden="true"
        style={style}
        className="service-sticker-svg h-16 w-16"
      >
        <g
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="7.5"
          strokeLinejoin="round"
        >
          <circle cx="36" cy="36" r="23" />
          <path d="M40 16l-14 22h11l-5 18 16-24H37l3-16z" />
        </g>
        <circle cx="36" cy="36" r="23" fill="#FF5A5F" />
        <circle cx="36" cy="36" r="14" fill="#FFFFFF" opacity="0.22" />
        <path
          d="M39 17L25 38h11l-4 17 15-22H36l3-16z"
          fill="#FBBF24"
          stroke="#141518"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (id === 'interfaces-saas') {
    return (
      <svg
        viewBox="0 0 72 72"
        aria-hidden="true"
        style={style}
        className="service-sticker-svg h-16 w-16"
      >
        <g
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="7.5"
          strokeLinejoin="round"
        >
          <rect x="10" y="13" width="52" height="22" rx="10" />
          <circle cx="23" cy="48" r="12" />
          <rect x="37" y="37" width="23" height="22" rx="7" />
        </g>
        <rect x="10" y="13" width="52" height="22" rx="10" fill="#0EA5E9" />
        <rect x="18" y="21" width="24" height="6" rx="3" fill="#FFFFFF" />
        <circle cx="23" cy="48" r="12" fill="#22C55E" />
        <path
          d="M18.5 48l3 3 6-6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="37" y="37" width="23" height="22" rx="7" fill="#141518" />
        <rect x="43" y="48" width="4" height="6" rx="2" fill="#FBBF24" />
        <rect x="49" y="43" width="4" height="11" rx="2" fill="#22C55E" />
      </svg>
    )
  }

  if (id === 'miv-digital') {
    return (
      <svg
        viewBox="0 0 72 72"
        aria-hidden="true"
        style={style}
        className="service-sticker-svg h-16 w-16"
      >
        <g
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="7.5"
          strokeLinejoin="round"
        >
          <rect x="11" y="14" width="26" height="44" rx="10" />
          <rect x="31" y="18" width="30" height="36" rx="10" />
        </g>
        <rect x="11" y="14" width="26" height="44" rx="10" fill="#22C55E" />
        <circle cx="24" cy="27" r="6" fill="#FFFFFF" />
        <circle cx="24" cy="44" r="6" fill="#FBBF24" />
        <rect x="31" y="18" width="30" height="36" rx="10" fill="#141518" />
        <text
          x="46"
          y="42"
          textAnchor="middle"
          fontFamily="Onest, sans-serif"
          fontSize="18"
          fontWeight="800"
          fill="#FFFFFF"
        >
          Aa
        </text>
      </svg>
    )
  }

  if (id === 'eventos-tagueamento') {
    return (
      <svg
        viewBox="0 0 72 72"
        aria-hidden="true"
        style={style}
        className="service-sticker-svg h-16 w-16"
      >
        <g
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="7.5"
          strokeLinejoin="round"
        >
          <rect x="10" y="16" width="52" height="40" rx="14" />
        </g>
        <rect x="10" y="16" width="52" height="40" rx="14" fill="#FBBF24" />
        <path
          d="M18 40h10l6-12 7 20 6-10h7"
          fill="none"
          stroke="#141518"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="54" cy="24" r="5" fill="#22C55E" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 72 72"
      aria-hidden="true"
      style={style}
      className="service-sticker-svg h-16 w-16"
    >
      <g
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="7.5"
        strokeLinejoin="round"
      >
        <path d="M36 9l5.2 17.5L55 14.5l-5.8 17L66 29l-14 11 10.5 14.8-17.5-3.8L45.5 67 36 52.2 26.5 67l.6-16L9.5 54.8 20 40 6 29l16.8 2.5-5.8-17 13.8 12L36 9z" />
      </g>
      <path
        d="M36 9l5.2 17.5L55 14.5l-5.8 17L66 29l-14 11 10.5 14.8-17.5-3.8L45.5 67 36 52.2 26.5 67l.6-16L9.5 54.8 20 40 6 29l16.8 2.5-5.8-17 13.8 12L36 9z"
        fill="#E8734A"
      />
      <circle cx="36" cy="36" r="7" fill="#FFFFFF" />
    </svg>
  )
}

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="section-band-warm py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="servicos-heading" className="heading-section">
            Serviços pensados para gerar presença e contato real
          </h2>
          <p className="body-copy mt-4 max-w-[58ch] text-muted">
            Cada entrega combina design claro, velocidade em qualquer tela e
            estrutura técnica preparada para acompanhar o crescimento da sua
            empresa.
          </p>
        </div>

        {/* 3 columns x 2 rows on desktop with animated flat white-outlined stickers */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="tactile-card group flex flex-col justify-between rounded-[28px] p-7 transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-canvas">
                  <ServiceSticker id={service.id} delayMs={index * 320} />
                </div>

                <h3 className="body-copy mt-6 font-display font-bold text-ink">
                  {service.title}
                </h3>

                <p className="body-copy mt-2.5 text-muted">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <a
                  href={service.href}
                  className="ui-sm inline-flex items-center gap-1.5 font-semibold text-ink transition-colors duration-150 hover:text-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <span>Ver detalhes</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={SITE_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="body-copy pill-header-shadow inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 font-semibold text-surface transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <MessageCircle className="h-4 w-4 text-mint" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  )
}
