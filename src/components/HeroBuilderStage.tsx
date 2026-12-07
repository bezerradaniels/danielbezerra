import { ArrowUpRight, Code2, Layers, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { HERO_NICHES, type NicheId, type NicheShowcase } from '../data/siteContent'

type BuildStage = 'code' | 'wireframe' | 'ready'

const STAGE_DURATIONS: Record<BuildStage, number> = {
  code: 2100,
  wireframe: 1500,
  ready: 3600,
}

const STAGES: { id: BuildStage; label: string }[] = [
  { id: 'code', label: 'Código' },
  { id: 'wireframe', label: 'Estrutura' },
  { id: 'ready', label: 'Site pronto' },
]

function FlatNicheGraphic({ niche }: { niche: NicheShowcase }) {
  if (niche.id === 'academia') {
    return (
      <svg
        viewBox="0 0 220 140"
        className="h-full w-full"
        role="img"
        aria-label="Ilustração flat de academia"
      >
        <rect x="0" y="0" width="220" height="140" rx="14" fill={niche.softBgHex} />
        <circle cx="176" cy="34" r="24" fill="#FACC15" />
        <circle cx="44" cy="112" r="22" fill="#22C55E" opacity="0.22" />
        {/* Flat barbell & energy arc */}
        <rect x="46" y="64" width="128" height="12" rx="6" fill="#111318" />
        <rect x="34" y="46" width="16" height="48" rx="6" fill="#22C55E" />
        <rect x="54" y="54" width="10" height="32" rx="4" fill="#2563EB" />
        <rect x="170" y="46" width="16" height="48" rx="6" fill="#22C55E" />
        <rect x="156" y="54" width="10" height="32" rx="4" fill="#2563EB" />
        {/* Progress bars */}
        <rect x="28" y="108" width="64" height="8" rx="4" fill="#111318" opacity="0.14" />
        <rect x="28" y="108" width="46" height="8" rx="4" fill="#22C55E" />
        <rect x="104" y="108" width="88" height="8" rx="4" fill="#111318" opacity="0.14" />
        <rect x="104" y="108" width="68" height="8" rx="4" fill="#2563EB" />
      </svg>
    )
  }

  if (niche.id === 'clinicas') {
    return (
      <svg
        viewBox="0 0 220 140"
        className="h-full w-full"
        role="img"
        aria-label="Ilustração flat de clínica médica"
      >
        <rect x="0" y="0" width="220" height="140" rx="14" fill={niche.softBgHex} />
        <circle cx="48" cy="38" r="24" fill="#22C55E" opacity="0.2" />
        <circle cx="184" cy="108" r="26" fill="#2563EB" opacity="0.14" />
        {/* Flat medical cross tile */}
        <rect x="28" y="28" width="58" height="58" rx="14" fill="#2563EB" />
        <rect x="52" y="42" width="10" height="30" rx="3" fill="#FFFFFF" />
        <rect x="42" y="52" width="30" height="10" rx="3" fill="#FFFFFF" />
        {/* Appointment slots */}
        <rect x="98" y="28" width="94" height="24" rx="8" fill="#FFFFFF" />
        <circle cx="112" cy="40" r="5" fill="#22C55E" />
        <rect x="124" y="36" width="54" height="8" rx="4" fill="#111318" opacity="0.18" />
        <rect x="98" y="60" width="94" height="24" rx="8" fill="#FFFFFF" />
        <circle cx="112" cy="72" r="5" fill="#2563EB" />
        <rect x="124" y="68" width="44" height="8" rx="4" fill="#111318" opacity="0.18" />
        {/* Heartbeat line */}
        <path
          d="M28 110 H72 L84 94 L98 122 L112 102 L124 110 H192"
          fill="none"
          stroke="#2563EB"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 220 140"
      className="h-full w-full"
      role="img"
      aria-label="Ilustração flat de painel SaaS"
    >
      <rect x="0" y="0" width="220" height="140" rx="14" fill={niche.softBgHex} />
      <circle cx="182" cy="32" r="20" fill="#FACC15" />
      {/* Workflow nodes connected by dashed curve */}
      <path
        d="M52 46 C94 46, 94 94, 136 94"
        fill="none"
        stroke="#7C3AED"
        strokeWidth="3"
        strokeDasharray="6 5"
      />
      <rect x="24" y="28" width="56" height="36" rx="10" fill="#7C3AED" />
      <rect x="34" y="42" width="36" height="8" rx="4" fill="#FFFFFF" />
      <rect x="116" y="76" width="76" height="36" rx="10" fill="#111318" />
      <circle cx="132" cy="94" r="6" fill="#22C55E" />
      <rect x="144" y="90" width="36" height="8" rx="4" fill="#FFFFFF" opacity="0.85" />
      {/* Mini flat bar chart */}
      {niche.bars.map((height, index) => {
        const barH = Math.round(height * 0.42)
        return (
          <rect
            key={index}
            x={26 + index * 14}
            y={116 - barH}
            width="9"
            height={barH}
            rx="4"
            fill={index === niche.bars.length - 1 ? '#7C3AED' : '#C4B5FD'}
          />
        )
      })}
    </svg>
  )
}

export function HeroBuilderStage() {
  const [nicheIndex, setNicheIndex] = useState(0)
  const [stage, setStage] = useState<BuildStage>('code')
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReducedMotion(media.matches)
      if (media.matches) setStage('ready')
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setTimeout(() => {
      if (stage === 'code') {
        setStage('wireframe')
      } else if (stage === 'wireframe') {
        setStage('ready')
      } else {
        setNicheIndex((prev) => (prev + 1) % HERO_NICHES.length)
        setStage('code')
      }
    }, STAGE_DURATIONS[stage])

    return () => window.clearTimeout(timer)
  }, [stage, nicheIndex, reducedMotion])

  const activeNiche = HERO_NICHES[nicheIndex]

  const selectNiche = (id: NicheId) => {
    const nextIdx = HERO_NICHES.findIndex((item) => item.id === id)
    if (nextIdx === -1) return
    setNicheIndex(nextIdx)
    setStage(reducedMotion ? 'ready' : 'code')
  }

  return (
    <div className="relative mx-auto mt-12 w-full max-w-5xl">
      {/* Subtle flat creator accents flanking the workbench */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -top-9 -left-10 hidden h-24 w-24 lg:block"
      >
        <circle cx="48" cy="48" r="24" fill="#FACC15" />
        <path
          d="M52 72 C52 104, 88 104, 114 96"
          fill="none"
          stroke="#111318"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -right-10 -bottom-8 hidden h-24 w-24 lg:block"
      >
        <path
          d="M8 22 C44 16, 62 36, 62 72"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <rect x="64" y="64" width="40" height="40" rx="14" fill="#22C55E" />
      </svg>

      {/* Main flat browser workbench */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-canvas shadow-[0_24px_60px_-24px_rgba(17,19,24,0.14)]">
        {/* Top browser chrome & connected niche switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-coral" />
              <span className="h-3 w-3 rounded-full bg-sun" />
              <span className="h-3 w-3 rounded-full bg-mint" />
            </div>
            <span className="ui-sm hidden font-mono text-muted sm:inline">
              {activeNiche.domain}
            </span>
          </div>

          {/* Connected segmented control for switching business niches */}
          <div
            role="tablist"
            aria-label="Tipo de empresa na demonstração"
            className="inline-flex rounded-full border border-border bg-canvas p-1"
          >
            {HERO_NICHES.map((niche) => {
              const selected = niche.id === activeNiche.id
              return (
                <button
                  key={niche.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectNiche(niche.id)}
                  className={`ui-sm cursor-pointer rounded-full px-3.5 py-1 font-medium transition-[background-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-brand ${
                    selected
                      ? 'bg-ink text-canvas'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {niche.label}
                </button>
              )
            })}
          </div>

          {/* Interactive stage switcher */}
          <div
            role="tablist"
            aria-label="Fase da construção"
            className="hidden items-center gap-1 rounded-full bg-surface-strong p-1 md:inline-flex"
          >
            {STAGES.map((step) => {
              const active = step.id === stage
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStage(step.id)}
                  className={`ui-sm cursor-pointer rounded-full px-2.5 py-0.5 font-mono transition-[background-color,color] duration-150 ${
                    active ? 'bg-canvas font-medium text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {step.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Animated Stage Canvas */}
        <div className="creator-dot-grid relative min-h-[370px] p-5 sm:min-h-[400px] sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Code Rail (expands in 'code' stage, docks compactly when built) */}
            <div
              className={`min-w-0 rounded-2xl border border-border bg-ink p-5 text-canvas transition-[opacity,transform] duration-300 ${
                stage === 'code'
                  ? 'lg:col-span-7'
                  : 'lg:col-span-4'
              }`}
            >
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="ui-sm inline-flex min-w-0 items-center gap-2 font-mono text-white/80">
                  <Code2 className="h-4 w-4 shrink-0 text-mint" />
                  <span className="truncate">{activeNiche.id}.tsx</span>
                </span>
                <span className="ui-sm shrink-0 font-mono text-white/55">
                  {stage === 'code'
                    ? 'compilando'
                    : stage === 'wireframe'
                      ? 'layout'
                      : 'publicado'}
                </span>
              </div>

              <pre className="overflow-hidden font-mono text-[0.875rem] leading-relaxed">
                <code>
                  {activeNiche.codeLines.map((line, index) => (
                    <div
                      key={`${activeNiche.id}-${index}`}
                      style={{ animationDelay: `${index * 95}ms` }}
                      className="animate-code-line flex gap-3 whitespace-pre-wrap break-words"
                    >
                      <span className="tabular-nums select-none text-white/35">
                        {index + 1}
                      </span>
                      <span
                        className={
                          index === 0 || index === activeNiche.codeLines.length - 1
                            ? 'text-sky-300'
                            : index === 1
                              ? 'text-emerald-300'
                              : index === 2
                                ? 'text-amber-300'
                                : 'text-violet-300'
                        }
                      >
                        {line}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>

              {/* Build progress bar */}
              <div className="mt-5 pt-4 border-t border-white/10">
                <div className="mb-2 flex items-center justify-between font-mono text-[0.875rem] text-white/70">
                  <span>status</span>
                  <span className="tabular-nums">
                    {stage === 'code' ? '34%' : stage === 'wireframe' ? '68%' : '100%'}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/12">
                  <div
                    className="h-full rounded-full transition-[width,background-color] duration-300"
                    style={{
                      width:
                        stage === 'code' ? '34%' : stage === 'wireframe' ? '68%' : '100%',
                      backgroundColor: activeNiche.accentHex,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right Transformation Canvas: Blueprint Wireframe -> Finished Flat Site */}
            <div
              key={`${activeNiche.id}-${stage}`}
              className={`relative min-w-0 overflow-hidden rounded-2xl border transition-[border-color,background-color] duration-300 ${
                stage === 'code'
                  ? 'border-dashed border-border bg-canvas/85 p-5 lg:col-span-5'
                  : stage === 'wireframe'
                    ? 'border-dashed border-brand/55 bg-canvas p-5 lg:col-span-8'
                    : 'border-border bg-canvas p-5 lg:col-span-8'
              }`}
            >
              {stage === 'code' && (
                <div className="animate-block-in flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <div className="h-4 w-24 rounded-md bg-surface-strong" />
                    <div className="flex gap-2">
                      <div className="h-3 w-12 rounded-md bg-surface-strong" />
                      <div className="h-3 w-12 rounded-md bg-surface-strong" />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-dashed border-border p-4">
                    <div className="h-5 w-4/5 rounded-md bg-surface-strong" />
                    <div className="h-5 w-3/5 rounded-md bg-surface-strong" />
                    <div className="h-3 w-full rounded-md bg-surface" />
                    <div className="mt-3 h-9 w-32 rounded-full bg-brand/20" />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[0, 1, 2].map((slot) => (
                      <div
                        key={slot}
                        className="h-16 rounded-xl border border-dashed border-border bg-surface/70"
                      />
                    ))}
                  </div>
                </div>
              )}

              {stage === 'wireframe' && (
                <div className="animate-block-in relative flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between border-b border-dashed border-border pb-3">
                    <span className="ui-sm inline-flex items-center gap-2 font-mono text-ink">
                      <Layers className="h-4 w-4 text-brand" />
                      <span>{activeNiche.siteBrand}</span>
                    </span>
                    <div className="hidden gap-3 font-mono text-[0.875rem] text-muted sm:flex">
                      {activeNiche.navItems.map((nav) => (
                        <span key={nav}>{nav}</span>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-12">
                    <div className="space-y-3 rounded-xl border border-dashed border-brand/45 bg-surface/65 p-4 sm:col-span-7">
                      <div className="font-display text-[1.0625rem] font-bold text-ink">
                        {activeNiche.heroHeadline}
                      </div>
                      <div className="h-2.5 w-5/6 rounded-full bg-border" />
                      <div
                        className="inline-flex h-8 items-center rounded-full px-4 font-mono text-[0.875rem] text-canvas"
                        style={{ backgroundColor: activeNiche.accentHex }}
                      >
                        {activeNiche.ctaLabel}
                      </div>
                    </div>

                    <div className="relative flex min-h-32 items-center justify-center overflow-hidden rounded-xl border border-dashed border-brand/45 bg-surface/65 p-4 sm:col-span-5">
                      <span className="font-mono text-[0.875rem] text-muted">
                        svg_flat_hero
                      </span>
                      <div
                        aria-hidden="true"
                        className="animate-cursor-travel pointer-events-none absolute top-2 left-2 flex items-center gap-1"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-ink">
                          <path d="M4 3l15 7.5-6.6 2.1L10.3 19 4 3z" />
                        </svg>
                        <span
                          className="rounded-md px-1.5 py-0.5 font-mono text-[0.75rem] font-medium text-canvas"
                          style={{ backgroundColor: activeNiche.accentHex }}
                        >
                          miv
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {activeNiche.cards.map((card) => (
                      <div
                        key={card.title}
                        className="rounded-xl border border-dashed border-border bg-surface/70 p-3"
                      >
                        <div className="ui-sm font-medium text-ink">{card.title}</div>
                        <div className="ui-sm font-mono text-muted">{card.metric}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {stage === 'ready' && (
                <div className="animate-block-in flex h-full flex-col justify-between gap-4">
                  {/* Built miniature flat site navbar */}
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-md"
                        style={{ backgroundColor: activeNiche.accentHex }}
                      />
                      <span className="ui-sm font-display font-bold text-ink">
                        {activeNiche.siteBrand}
                      </span>
                    </div>
                    <div className="hidden items-center gap-4 sm:flex">
                      {activeNiche.navItems.map((nav) => (
                        <span key={nav} className="ui-sm text-muted">
                          {nav}
                        </span>
                      ))}
                    </div>
                    <span className="ui-sm inline-flex items-center gap-1 font-mono text-muted">
                      <Sparkles className="h-3.5 w-3.5 text-brand" />
                      <span>pronto</span>
                    </span>
                  </div>

                  {/* Built miniature flat site hero */}
                  <div className="grid items-center gap-4 sm:grid-cols-12">
                    <div className="space-y-3 sm:col-span-7">
                      <p className="font-display text-[1.25rem] leading-[1.15] font-bold tracking-[-0.02em] text-ink">
                        {activeNiche.heroHeadline}
                      </p>
                      <p className="ui-sm text-muted">{activeNiche.heroSubline}</p>
                      <div className="pt-1">
                        <span
                          className="ui-sm inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-semibold text-canvas"
                          style={{ backgroundColor: activeNiche.accentHex }}
                        >
                          <span>{activeNiche.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    <div className="h-36 sm:col-span-5">
                      <FlatNicheGraphic niche={activeNiche} />
                    </div>
                  </div>

                  {/* Built miniature flat feature strip */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {activeNiche.cards.map((card) => (
                      <div
                        key={card.title}
                        className="flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: card.fillHex }}
                          />
                          <span className="ui-sm font-semibold text-ink">
                            {card.title}
                          </span>
                        </div>
                        <span className="ui-sm tabular-nums font-mono text-muted">
                          {card.metric}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
