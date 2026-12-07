import { Check, Compass, Layers, LineChart, Zap } from 'lucide-react'
import { SERVICES } from '../data/siteContent'

const SERVICE_ICONS = [Compass, Zap, Layers, LineChart]

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="section-band-cool py-20 sm:py-26"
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

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index]
            return (
              <article
                key={service.id}
                className="tactile-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-surface"
                      style={{ backgroundColor: service.accentHex }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="body-copy font-display font-bold text-ink">
                      {service.title}
                    </h3>
                  </div>

                  <p className="body-copy mt-4 text-muted">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="body-copy flex items-start gap-2.5 text-ink"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
