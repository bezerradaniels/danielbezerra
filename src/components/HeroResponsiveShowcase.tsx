import { Check, Code2, Monitor, Smartphone, Tablet } from 'lucide-react'
import { useEffect, useState } from 'react'
import { HERO_CODE_LINES } from '../data/siteContent'

type ShowcasePhase = 'code' | 'desktop' | 'devices'

const PHASE_DURATION: Record<ShowcasePhase, number> = {
  code: 2400,
  desktop: 1900,
  devices: 4200,
}

export function HeroResponsiveShowcase() {
  const [phase, setPhase] = useState<ShowcasePhase>('code')
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReducedMotion(media.matches)
      if (media.matches) setPhase('devices')
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setTimeout(() => {
      setPhase((current) => {
        if (current === 'code') return 'desktop'
        if (current === 'desktop') return 'devices'
        return 'code'
      })
    }, PHASE_DURATION[phase])

    return () => window.clearTimeout(timer)
  }, [phase, reducedMotion])

  const showCode = phase === 'code'
  const showDevices = phase === 'devices'

  return (
    <div
      role="img"
      aria-label="Animação mostrando a transformação de código em um site responsivo exibido em computador, tablet e celular"
      className="pointer-events-none relative mx-auto w-full max-w-[600px] select-none"
    >
      {/* Subtle warm-soft halo behind floating mockups */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-[36px] bg-[radial-gradient(circle_at_30%_25%,rgba(255,90,95,0.09),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(34,197,94,0.10),transparent_55%)]"
      />

      {/* Main visual stage with stable height to avoid any layout jump */}
      <div className="relative flex min-h-[360px] flex-col justify-between sm:min-h-[395px]">
        {/* Top/Center showcase area */}
        <div className="relative flex flex-1 items-center justify-center py-2">
          {showCode ? (
            /* PHASE 1: Clean tactile code window compiling into site */
            <div
              key="phase-code"
              className="animate-soft-reveal pill-header-shadow w-full rounded-[28px] bg-ink p-6 text-surface sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber" />
                  <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                </div>
                <span className="ui-sm inline-flex items-center gap-1.5 font-mono text-white/75">
                  <Code2 className="h-4 w-4 text-mint" />
                  <span>App.tsx</span>
                </span>
              </div>

              <pre className="overflow-hidden font-mono text-[0.875rem] leading-relaxed">
                <code>
                  {HERO_CODE_LINES.map((line, idx) => (
                    <div
                      key={idx}
                      style={{ animationDelay: `${idx * 110}ms` }}
                      className="animate-line-reveal flex gap-3 whitespace-pre-wrap break-words"
                    >
                      <span className="tabular-nums text-white/30">
                        {idx + 1}
                      </span>
                      <span
                        className={
                          idx === 0 || idx === HERO_CODE_LINES.length - 1
                            ? 'text-sky-300'
                            : idx === 1
                              ? 'text-emerald-300'
                              : idx === 2
                                ? 'text-amber-300'
                                : idx === 3
                                  ? 'text-rose-300'
                                  : 'text-violet-300'
                        }
                      >
                        {line}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>

              {/* Soft build progress bar */}
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/12">
                  <div className="h-full w-3/4 rounded-full bg-mint transition-[width] duration-500" />
                </div>
              </div>
            </div>
          ) : (
            /* PHASE 2 & 3: Flat Desktop Mockup + Responsive Tablet & Phone Mockups */
            <div
              key="phase-site"
              className="animate-soft-reveal relative w-full pb-12 sm:pb-14"
            >
              {/* Desktop Browser Mockup */}
              <div
                className={`tactile-card-lg mx-auto overflow-hidden rounded-[26px] transition-[transform,width] duration-500 ${
                  showDevices ? 'w-[92%] sm:w-[88%]' : 'w-full'
                }`}
              >
                {/* Browser chrome */}
                <div className="flex items-center justify-between border-b border-border bg-surface-subtle/75 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber" />
                    <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                  </div>
                  <div className="h-5 w-36 rounded-full bg-surface px-3 font-mono text-[0.75rem] leading-5 text-muted">
                    seusite.com.br
                  </div>
                  <Monitor className="h-4 w-4 text-muted" />
                </div>

                {/* Generic Flat Website Content inside Desktop Mockup */}
                <div className="bg-canvas p-4 sm:p-5">
                  {/* Miniature floating pill nav inside mockup */}
                  <div className="mx-auto mb-4 flex w-4/5 items-center justify-between rounded-full bg-ink px-3 py-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                    <div className="flex gap-2">
                      <span className="h-1.5 w-6 rounded-full bg-white/45" />
                      <span className="h-1.5 w-6 rounded-full bg-white/45" />
                      <span className="h-1.5 w-6 rounded-full bg-white/45" />
                    </div>
                    <span className="h-3.5 w-10 rounded-full bg-surface" />
                  </div>

                  {/* Flat 2-column desktop hero inside mockup */}
                  <div className="grid grid-cols-12 items-center gap-3 rounded-2xl bg-surface p-3.5 shadow-[0_6px_18px_-10px_rgba(20,21,24,0.08)]">
                    <div className="col-span-7 space-y-2">
                      <div className="h-3.5 w-11/12 rounded-full bg-ink" />
                      <div className="h-3.5 w-8/12 rounded-full bg-ink" />
                      <div className="h-2 w-10/12 rounded-full bg-border" />
                      <div className="pt-1">
                        <span className="inline-block h-6 w-20 rounded-full bg-ink" />
                      </div>
                    </div>
                    <div className="col-span-5 rounded-xl bg-canvas p-2.5">
                      <div className="flex items-end justify-between gap-1.5 pt-2">
                        <span className="h-6 w-full rounded-md bg-coral/80" />
                        <span className="h-10 w-full rounded-md bg-amber" />
                        <span className="h-12 w-full rounded-md bg-mint" />
                        <span className="h-8 w-full rounded-md bg-violet/80" />
                      </div>
                    </div>
                  </div>

                  {/* Flat 3-column desktop feature cards */}
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {[
                      { dot: '#FF5A5F', w: 'w-4/5' },
                      { dot: '#FBBF24', w: 'w-3/4' },
                      { dot: '#22C55E', w: 'w-5/6' },
                    ].map((card, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-border bg-surface p-2.5"
                      >
                        <span
                          className="block h-3 w-3 rounded-full"
                          style={{ backgroundColor: card.dot }}
                        />
                        <span
                          className={`mt-2 block h-2 ${card.w} rounded-full bg-ink/80`}
                        />
                        <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-border" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tablet Mockup (glides in on 'devices' phase) */}
              {showDevices && (
                <div className="animate-tablet-in tactile-card-lg absolute bottom-0 left-0 w-[44%] overflow-hidden rounded-[22px] border-[4px] border-ink bg-surface sm:w-[40%]">
                  <div className="flex items-center justify-between border-b border-border bg-surface-subtle px-3 py-1.5">
                    <span className="font-mono text-[0.7rem] text-muted">
                      tablet
                    </span>
                    <Tablet className="h-3.5 w-3.5 text-muted" />
                  </div>
                  <div className="space-y-2 bg-canvas p-2.5">
                    <div className="flex items-center justify-between rounded-full bg-ink px-2.5 py-1">
                      <span className="h-2 w-2 rounded-full bg-mint" />
                      <span className="h-2 w-8 rounded-full bg-surface" />
                    </div>
                    <div className="rounded-xl bg-surface p-2.5">
                      <div className="h-2.5 w-4/5 rounded-full bg-ink" />
                      <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-border" />
                      <div className="mt-2 h-4 w-12 rounded-full bg-coral" />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="rounded-lg bg-surface p-2">
                        <span className="block h-2 w-2 rounded-full bg-amber" />
                        <span className="mt-1.5 block h-1.5 w-full rounded-full bg-ink/70" />
                      </div>
                      <div className="rounded-lg bg-surface p-2">
                        <span className="block h-2 w-2 rounded-full bg-mint" />
                        <span className="mt-1.5 block h-1.5 w-full rounded-full bg-ink/70" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Smartphone Mockup (glides in on 'devices' phase) */}
              {showDevices && (
                <div className="animate-phone-in tactile-card-lg absolute right-0 bottom-0 w-[33%] overflow-hidden rounded-[26px] border-[4px] border-ink bg-surface sm:w-[29%]">
                  <div className="flex items-center justify-center bg-surface pt-1.5 pb-1">
                    <span className="h-1.5 w-10 rounded-full bg-ink/85" />
                  </div>
                  <div className="space-y-2 bg-canvas p-2.5">
                    <div className="flex items-center justify-between rounded-full bg-ink px-2 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                      <Smartphone className="h-3 w-3 text-white/80" />
                    </div>
                    <div className="rounded-xl bg-surface p-2">
                      <div className="h-2 w-11/12 rounded-full bg-ink" />
                      <div className="mt-1 h-2 w-7/12 rounded-full bg-ink" />
                      <div className="mt-2 h-4 w-full rounded-full bg-ink" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 rounded-lg bg-surface p-1.5">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-coral" />
                        <span className="h-1.5 w-full rounded-full bg-ink/70" />
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-surface p-1.5">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-mint" />
                        <span className="h-1.5 w-4/5 rounded-full bg-ink/70" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Floating tactile status pill at the bottom (inspired by ref #4) */}
        <div className="mt-3 flex justify-center">
          <div className="tactile-card inline-flex items-center gap-3 rounded-full px-4 py-2.5">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-surface transition-colors duration-200 ${
                phase === 'code'
                  ? 'bg-amber text-ink'
                  : phase === 'desktop'
                    ? 'bg-ink'
                    : 'bg-mint'
              }`}
            >
              {phase === 'code' ? (
                <Code2 className="h-3.5 w-3.5" />
              ) : phase === 'desktop' ? (
                <Monitor className="h-3.5 w-3.5" />
              ) : (
                <Check className="h-3.5 w-3.5 stroke-[2.6]" />
              )}
            </span>

            <span className="ui-sm font-semibold text-ink">
              {phase === 'code'
                ? 'Compilando código limpo'
                : phase === 'desktop'
                  ? 'Transformando em interface'
                  : 'Responsivo em todas as telas'}
            </span>

            <span className="hidden h-4 w-px bg-border sm:inline-block" />

            <span className="ui-sm hidden font-mono text-muted sm:inline">
              {phase === 'code'
                ? 'tsx + css'
                : phase === 'desktop'
                  ? '1440px'
                  : 'desktop · tablet · mobile'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
