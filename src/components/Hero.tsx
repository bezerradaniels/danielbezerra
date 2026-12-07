import { ArrowRight } from 'lucide-react'
import { HeroBuilderStage } from './HeroBuilderStage'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-x-clip bg-canvas pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Clean soft chromatic top wash bleeding seamlessly to y = 0 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(37,99,235,0.11),rgba(124,58,237,0.04)_48%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display text-[clamp(2.5rem,5.7vw,4.65rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-ink">
            Sites sob medida{' '}
            <span
              aria-hidden="true"
              className="mx-1 inline-flex h-[0.78em] w-[1.28em] translate-y-[0.06em] items-center justify-center rounded-full bg-mint text-ink align-baseline"
            >
              <ArrowRight className="h-[0.54em] w-[0.54em] stroke-[2.6]" />
            </span>{' '}
            para empresas de Bom Jesus da Lapa e região
          </h1>

          <p className="body-copy mx-auto mt-6 max-w-[56ch] text-muted">
            Do código ao site pronto: design autoral, eventos configurados e
            estrutura preparada para Google, IAs e atendimento direto.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="#contato"
              className="body-copy inline-flex items-center gap-2.5 rounded-full bg-brand px-7 py-3.5 font-semibold text-canvas transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span>Planejar meu site</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <HeroBuilderStage />
      </div>
    </section>
  )
}
