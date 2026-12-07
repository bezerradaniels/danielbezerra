import { ArrowRight } from 'lucide-react'
import { HeroResponsiveShowcase } from './HeroResponsiveShowcase'

function DesignSystemSticker() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="hero-sticker-icon -rotate-6"
    >
      {/* White sticker outline */}
      <g
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="7.5"
        strokeLinejoin="round"
      >
        <rect x="10" y="9" width="44" height="20" rx="9" />
        <circle cx="21" cy="43" r="11" />
        <rect x="33" y="32" width="21" height="21" rx="6" />
      </g>
      {/* Flat sticker artwork */}
      <rect x="10" y="9" width="44" height="20" rx="9" fill="#8B5CF6" />
      <rect x="24" y="17" width="16" height="4" rx="2" fill="#FFFFFF" />
      <circle cx="21" cy="43" r="11" fill="#0EA5E9" />
      <circle cx="21" cy="43" r="4.5" fill="#FFFFFF" />
      <rect x="33" y="32" width="21" height="21" rx="6" fill="#FBBF24" />
      <path
        d="M39 42.5l3.2 3.2 6.3-6.5"
        fill="none"
        stroke="#141518"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TypeCodeSticker() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="hero-sticker-icon rotate-3"
    >
      <text
        x="32"
        y="45"
        textAnchor="middle"
        fontFamily="Onest, sans-serif"
        fontSize="36"
        fontWeight="800"
        fill="#22C55E"
        stroke="#FFFFFF"
        strokeWidth="8.5"
        strokeLinejoin="round"
        paintOrder="stroke fill"
      >
        Aa
      </text>
    </svg>
  )
}

function SparkBurstSticker() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="hero-sticker-icon"
    >
      {/* White sticker outline */}
      <path
        d="M32 6l4.6 15.6L49 11l-5.2 15.2L59 24l-12.5 9.8L56 47l-15.6-3.4L41 59l-9-13.2L23 59l.6-15.4L8 47l9.5-13.2L5 24l15.2 2.2L15 11l12.4 10.6L32 6z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      {/* Coral starburst */}
      <path
        d="M32 6l4.6 15.6L49 11l-5.2 15.2L59 24l-12.5 9.8L56 47l-15.6-3.4L41 59l-9-13.2L23 59l.6-15.4L8 47l9.5-13.2L5 24l15.2 2.2L15 11l12.4 10.6L32 6z"
        fill="#E8734A"
      />
    </svg>
  )
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="section-hero-fade relative flex min-h-[100svh] items-center pt-28 pb-16 lg:h-[100dvh] lg:min-h-[680px] lg:max-h-[960px] lg:pt-24 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: graphicalui-inspired medium weight display title with inline sticker pills */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.34] font-medium tracking-[-0.015em] text-balance text-ink">
              Sites sob medida com{' '}
              <span className="hero-pill-token">
                <DesignSystemSticker />
                <span>design</span>
              </span>{','}{' '}
              <span className="hero-pill-token">
                <TypeCodeSticker />
                <span>código</span>
              </span>{' '}
              responsivo e foco em{' '}
              <span className="hero-pill-token">
                <SparkBurstSticker />
                <span>Bom Jesus da Lapa</span>
              </span>{'.'}
            </h1>

            <p className="body-copy mt-6 max-w-[46ch] text-muted">
              Do código ao site pronto para computador, tablet e celular, com
              MIV digital, eventos configurados e base SEO, GEO e AXO.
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
          <div className="lg:col-span-6">
            <HeroResponsiveShowcase />
          </div>
        </div>
      </div>
    </section>
  )
}
