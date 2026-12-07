import { ArrowRight } from 'lucide-react'
import { HeroResponsiveShowcase } from './HeroResponsiveShowcase'

export function Hero() {
  return (
    <section
      id="inicio"
      className="section-hero-fade relative flex min-h-[100svh] items-center pt-28 pb-16 lg:h-[100dvh] lg:min-h-[680px] lg:max-h-[960px] lg:pt-24 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: clear headline, concise value copy, single tactile CTA */}
          <div className="lg:col-span-5">
            <h1 className="font-display text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.01] font-extrabold tracking-[-0.04em] text-ink">
              Sites sob medida para empresas de Bom Jesus da Lapa e região
            </h1>

            <p className="body-copy mt-6 max-w-[44ch] text-muted">
              Do código ao site responsivo pronto para computador, tablet e
              celular, com identidade visual digital, eventos configurados e
              base SEO, GEO e AXO.
            </p>

            <div className="mt-8">
              <a
                href="#contato"
                className="body-copy pill-header-shadow inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 font-semibold text-surface transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <span>Planejar meu site</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right column: non-interactive flat code -> responsive devices animation */}
          <div className="lg:col-span-7">
            <HeroResponsiveShowcase />
          </div>
        </div>
      </div>
    </section>
  )
}
