import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_PROJECTS } from '../data/siteContent'

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="bg-surface py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="portfolio-heading" className="heading-section">
            Sites que já estão no ar
          </h2>
          <p className="body-copy mx-auto mt-4 max-w-[52ch] text-muted">
            Projetos recentes para negócios de Bom Jesus da Lapa, pensados
            primeiro para o celular. Passe o mouse para percorrer cada página.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article key={project.id} className="pf-card">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden="true"
                tabIndex={-1}
                className="pf-frame block"
              >
                <div className="overflow-hidden rounded-[22.5px] bg-surface">
                  <div className="flex h-8 items-center justify-between border-b border-border bg-surface px-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-border" />
                      <span className="h-1.5 w-1.5 rounded-full bg-border" />
                      <span className="h-1.5 w-1.5 rounded-full bg-border" />
                    </div>
                    <span className="ui-sm font-mono text-muted">
                      {project.domain}
                    </span>
                  </div>

                  <div className="aspect-[4/5] w-full overflow-hidden bg-canvas">
                    <img
                      src={project.screenshot}
                      alt={`Visualização do site ${project.name}`}
                      loading="lazy"
                      className="pf-viewport-img h-full w-full"
                    />
                  </div>
                </div>
              </a>

              <div className="mt-5">
                <h3 className="body-copy font-display font-bold text-ink">
                  {project.name}
                </h3>
                <p className="body-copy mt-1.5 text-muted">{project.summary}</p>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-link ui-sm mt-4 font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <span>Visitar {project.domain}</span>
                  <ArrowUpRight className="pf-arrow h-4 w-4 transition-transform duration-200" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#contato"
            className="body-copy pill-header-shadow inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 font-semibold text-surface transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <span>Quero um site assim</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
