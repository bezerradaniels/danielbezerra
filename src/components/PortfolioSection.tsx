import { ArrowUpRight, Check, Expand, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from '../data/siteContent'

type FilterCategory = 'Todos' | 'Academia' | 'Clínicas'

const FILTERS: FilterCategory[] = ['Todos', 'Academia', 'Clínicas']

export function PortfolioSection() {
  const [filter, setFilter] = useState<FilterCategory>('Todos')
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const filteredProjects =
    filter === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === filter)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject) {
      if (!dialog.open) dialog.showModal()
      document.body.style.overflow = 'hidden'
    } else {
      if (dialog.open) dialog.close()
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="border-y border-border bg-surface py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 id="portfolio-heading" className="heading-section">
              Projetos no ar em Bom Jesus da Lapa
            </h2>
            <p className="body-copy mt-4 max-w-[56ch] text-muted">
              Explore sites reais entregues para empresas da cidade. Clique em
              qualquer projeto para rolar a página inteira ou abrir o site no
              ar.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos por segmento"
            className="tactile-card inline-flex w-fit rounded-full p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`ui-sm cursor-pointer rounded-full px-4 py-1.5 font-medium transition-[background-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-ink ${
                    active ? 'bg-ink text-surface' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isHeroFeature = filter === 'Todos' && index === 0
            return (
              <article
                key={project.id}
                className={`tactile-card-lg group overflow-hidden rounded-[28px] ${
                  isHeroFeature
                    ? 'lg:col-span-2 lg:grid lg:grid-cols-12'
                    : 'flex flex-col'
                }`}
              >
                {/* Browser Frame Preview */}
                <div
                  className={`flex flex-col bg-surface-subtle/80 p-4 pb-0 sm:p-6 sm:pb-0 ${
                    isHeroFeature ? 'lg:col-span-7' : ''
                  }`}
                >
                  <div className="flex items-center justify-between rounded-t-2xl border border-b-0 border-border bg-surface px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber" />
                      <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                    </div>
                    <span className="ui-sm truncate font-mono text-muted">
                      {project.url.replace('https://', '').replace(/\/$/, '')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Ampliar página completa de ${project.name}`}
                      className="ui-sm inline-flex cursor-pointer items-center gap-1 font-medium text-ink transition-colors duration-150 hover:text-muted"
                    >
                      <Expand className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Tela cheia</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Ver print completo do site ${project.name}`}
                    className={`relative block w-full cursor-pointer overflow-hidden border-x border-border bg-ink text-left focus-visible:outline-2 focus-visible:outline-ink ${
                      isHeroFeature ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.screenshot}
                      alt={`Visualização do site ${project.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                </div>

                {/* Editorial Details */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isHeroFeature ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <p className="ui-sm font-medium text-muted">
                      {project.category}, {project.location}
                    </p>
                    <h3 className="body-copy mt-1.5 font-display font-bold text-ink">
                      {project.name}
                    </h3>
                    <p className="body-copy mt-3 text-muted">{project.summary}</p>

                    <ul className="mt-5 space-y-2 border-t border-border pt-5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="body-copy flex items-start gap-2.5 text-ink"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-border pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ui-sm inline-flex cursor-pointer items-center gap-2 font-semibold text-ink transition-colors duration-150 hover:text-muted"
                    >
                      <Expand className="h-4 w-4" />
                      <span>Ver página completa</span>
                    </button>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ui-sm inline-flex items-center gap-1.5 rounded-full bg-surface-subtle px-4 py-1.5 font-semibold text-ink transition-colors duration-150 hover:bg-ink hover:text-surface"
                    >
                      <span>Abrir site no ar</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Accessible native modal dialog to scroll the full real page print */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setSelectedProject(null)
          }
        }}
        className="portfolio-dialog m-auto max-h-[90dvh] w-[min(94vw,980px)] overflow-hidden rounded-[28px] border border-border bg-surface p-0 text-ink shadow-2xl"
      >
        {selectedProject && (
          <div className="flex max-h-[90dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-border bg-canvas px-5 py-4 sm:px-6">
              <div>
                <p className="ui-sm font-medium text-muted">
                  {selectedProject.category}, {selectedProject.location}
                </p>
                <p className="body-copy font-display font-bold text-ink">
                  {selectedProject.name}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-sm inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-semibold text-surface transition-colors duration-150 hover:bg-brand-hover"
                >
                  <span>Visitar site</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fechar visualização"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors duration-150 hover:bg-surface-subtle"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-canvas p-4 sm:p-6">
              <img
                src={selectedProject.screenshot}
                alt={`Página completa do site ${selectedProject.name}`}
                className="mx-auto w-full max-w-3xl rounded-2xl border border-border shadow-sm"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
