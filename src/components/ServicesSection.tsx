import { Check } from 'lucide-react'
import { SERVICES } from '../data/siteContent'

const ACCENT_FILL: Record<'brand' | 'mint' | 'violet' | 'sun', string> = {
  brand: '#2563EB',
  mint: '#22C55E',
  violet: '#7C3AED',
  sun: '#FACC15',
}

function FeaturedServiceIllustration() {
  return (
    <svg
      viewBox="0 0 360 240"
      className="h-full w-full"
      role="img"
      aria-label="Ilustração flat de arquitetura de site sob medida"
    >
      <rect x="0" y="0" width="360" height="240" rx="22" fill="#FFFFFF" />
      <circle cx="312" cy="44" r="30" fill="#FACC15" opacity="0.9" />
      <circle cx="48" cy="204" r="24" fill="#22C55E" opacity="0.25" />

      {/* Dashed creator connector */}
      <path
        d="M84 54 C146 54, 146 112, 206 112"
        fill="none"
        stroke="#2563EB"
        strokeWidth="2.5"
        strokeDasharray="6 5"
      />

      {/* Top flat header module */}
      <rect x="28" y="30" width="144" height="48" rx="14" fill="#111318" />
      <circle cx="48" cy="54" r="8" fill="#22C55E" />
      <rect x="66" y="47" width="62" height="6" rx="3" fill="#FFFFFF" />
      <rect x="66" y="58" width="40" height="5" rx="2.5" fill="#FFFFFF" opacity="0.5" />

      {/* Right conversion module */}
      <rect x="206" y="84" width="126" height="60" rx="14" fill="#2563EB" />
      <rect x="224" y="102" width="70" height="8" rx="4" fill="#FFFFFF" />
      <rect x="224" y="118" width="90" height="12" rx="6" fill="#FFFFFF" opacity="0.24" />

      {/* Bottom layout blocks */}
      <rect x="28" y="108" width="144" height="98" rx="16" fill="#F5F7FB" stroke="#E3E7F0" strokeWidth="1.5" />
      <rect x="44" y="126" width="84" height="10" rx="5" fill="#111318" />
      <rect x="44" y="144" width="108" height="7" rx="3.5" fill="#4B5263" opacity="0.45" />
      <rect x="44" y="158" width="92" height="7" rx="3.5" fill="#4B5263" opacity="0.3" />
      <rect x="44" y="176" width="66" height="16" rx="8" fill="#22C55E" />

      {/* Bottom right performance meter */}
      <rect x="206" y="162" width="126" height="44" rx="14" fill="#F5F7FB" stroke="#E3E7F0" strokeWidth="1.5" />
      <rect x="222" y="180" width="94" height="8" rx="4" fill="#E3E7F0" />
      <rect x="222" y="180" width="76" height="8" rx="4" fill="#7C3AED" />
    </svg>
  )
}

export function ServicesSection() {
  const [featured, ...secondary] = SERVICES

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="bg-canvas py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="servicos-heading" className="heading-section">
            Serviços pensados para gerar presença e contato real
          </h2>
          <p className="body-copy mt-4 max-w-[60ch] text-muted">
            Cada projeto combina design claro, velocidade no celular e estrutura
            técnica preparada para acompanhar o crescimento da sua empresa.
          </p>
        </div>

        {/* Asymmetric featured service block */}
        <div className="mt-12 grid items-center gap-8 rounded-3xl bg-surface p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full"
                style={{ backgroundColor: ACCENT_FILL[featured.accent] }}
              />
              <h3 className="body-copy font-display font-bold text-ink">
                {featured.title}
              </h3>
            </div>

            <p className="body-copy mt-4 max-w-[58ch] text-muted">
              {featured.description}
            </p>

            <ul className="mt-6 space-y-3">
              {featured.deliverables.map((item) => (
                <li key={item} className="body-copy flex items-start gap-3 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <FeaturedServiceIllustration />
          </div>
        </div>

        {/* Clean 3-column divider strip for remaining services */}
        <div className="mt-10 grid divide-y divide-border border-y border-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {secondary.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: ACCENT_FILL[service.accent] }}
                  />
                  <h3 className="body-copy font-display font-bold text-ink">
                    {service.title}
                  </h3>
                </div>

                <p className="body-copy mt-3 text-muted">{service.description}</p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                {service.deliverables.map((item) => (
                  <li key={item} className="body-copy flex items-start gap-2.5 text-ink">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
