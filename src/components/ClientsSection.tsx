import { CLIENTS } from '../data/siteContent'

export function ClientsSection() {
  return (
    <section
      id="clientes"
      aria-labelledby="clientes-heading"
      className="border-y border-border bg-surface/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 id="clientes-heading" className="heading-section max-w-xl">
            Marcas de Bom Jesus da Lapa e região que confiam no projeto
          </h2>
          <p className="body-copy max-w-[44ch] text-muted">
            Atendimento presencial em Bom Jesus da Lapa e projetos remotos para
            Guanambi, Santa Maria da Vitória, Barreiras e todo o Brasil.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-canvas sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="group flex flex-col items-center justify-center gap-3 px-6 py-8 text-center transition-colors duration-200 hover:bg-surface/60"
            >
              {client.darkBadge ? (
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-ink p-1.5 transition-transform duration-200 group-hover:scale-105">
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex h-16 items-center justify-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="lazy"
                    className="max-h-14 w-auto max-w-[148px] object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
              )}

              <div>
                <p className="ui-sm font-semibold text-ink">{client.name}</p>
                <p className="ui-sm text-muted">{client.segment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
