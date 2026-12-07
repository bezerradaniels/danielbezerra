import { ArrowUpRight, Check } from 'lucide-react'
import { useState } from 'react'
import { SITE_CONTACT } from '../data/siteContent'

interface TrackedEventDemo {
  event: string
  channel: string
  destination: string
}

const DEMO_EVENTS: TrackedEventDemo[] = [
  {
    event: 'lead_whatsapp',
    channel: 'CTA principal',
    destination: 'GA4 + Meta Pixel',
  },
  {
    event: 'form_submit',
    channel: 'Formulário',
    destination: 'GTM + Conversão Ads',
  },
  {
    event: 'view_service',
    channel: 'Scroll 75%',
    destination: 'GA4 Engajamento',
  },
]

function MivDigitalVisual() {
  const swatches = [
    { name: 'Primária', hex: '#2563EB' },
    { name: 'Ação', hex: '#22C55E' },
    { name: 'Tinta', hex: '#111318' },
    { name: 'Destaque', hex: '#FACC15' },
  ]

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <div className="grid gap-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {swatches.map((swatch) => (
            <div
              key={swatch.hex}
              className="rounded-2xl border border-border bg-canvas p-3"
            >
              <div
                className="h-12 w-full rounded-xl"
                style={{ backgroundColor: swatch.hex }}
              />
              <p className="ui-sm mt-2.5 font-semibold text-ink">
                {swatch.name}
              </p>
              <p className="ui-sm font-mono text-muted">{swatch.hex}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-canvas p-4">
            <p className="ui-sm font-mono text-muted">font-display</p>
            <p className="mt-1 font-display text-[1.5rem] leading-tight font-extrabold tracking-[-0.03em] text-ink">
              Aa Bb Cc 123
            </p>
            <p className="ui-sm mt-1 text-muted">Onest, títulos e marca</p>
          </div>

          <div className="rounded-2xl border border-border bg-canvas p-4">
            <p className="ui-sm font-mono text-muted">components.tokens</p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span className="ui-sm rounded-full bg-brand px-4 py-1.5 font-semibold text-canvas">
                Botão primário
              </span>
              <span className="ui-sm rounded-xl border border-border bg-surface px-3 py-1.5 font-mono text-ink">
                radius: 16px
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function TrackingVisual() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const current = DEMO_EVENTS[selectedIndex]

  return (
    <div className="rounded-3xl border border-border bg-ink p-6 text-canvas sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
        <span className="ui-sm font-mono text-white/80">dataLayer.push()</span>
        <div
          role="tablist"
          aria-label="Testar disparo de evento"
          className="inline-flex rounded-full bg-white/10 p-1"
        >
          {DEMO_EVENTS.map((item, idx) => {
            const active = idx === selectedIndex
            return (
              <button
                key={item.event}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndex(idx)}
                className={`ui-sm cursor-pointer rounded-full px-3 py-1 font-mono transition-[background-color,color] duration-150 ${
                  active
                    ? 'bg-mint font-semibold text-ink'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {item.channel}
              </button>
            )
          })}
        </div>
      </div>

      <pre className="mt-5 overflow-x-auto rounded-2xl bg-white/6 p-4 font-mono text-[0.875rem] leading-relaxed">
        <code>
          <span className="text-white/45">{'{'}</span>
          {'\n  '}
          <span className="text-sky-300">"event"</span>:{' '}
          <span className="text-emerald-300">"{current.event}"</span>,
          {'\n  '}
          <span className="text-sky-300">"origin"</span>:{' '}
          <span className="text-amber-300">"{current.channel}"</span>,
          {'\n  '}
          <span className="text-sky-300">"city"</span>:{' '}
          <span className="text-violet-300">"Bom Jesus da Lapa"</span>,
          {'\n  '}
          <span className="text-sky-300">"sent_to"</span>:{' '}
          <span className="text-emerald-300">"{current.destination}"</span>
          {'\n'}
          <span className="text-white/45">{'}'}</span>
        </code>
      </pre>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/12 pt-4">
        <div>
          <p className="ui-sm font-mono text-white/55">Tag Manager</p>
          <p className="ui-sm mt-0.5 font-semibold text-mint">Configurado</p>
        </div>
        <div>
          <p className="ui-sm font-mono text-white/55">Google Analytics 4</p>
          <p className="ui-sm mt-0.5 font-semibold text-white">Eventos ativos</p>
        </div>
        <div>
          <p className="ui-sm font-mono text-white/55">Meta Pixel</p>
          <p className="ui-sm mt-0.5 font-semibold text-white">Conversões</p>
        </div>
      </div>
    </div>
  )
}

function SeoGeoAxoVisual() {
  const channels = [
    {
      code: 'SEO',
      title: 'Buscadores locais',
      detail: 'Google Busca e Maps para Bom Jesus da Lapa e região',
      color: '#2563EB',
    },
    {
      code: 'GEO',
      title: 'Respostas de IA',
      detail: 'Dados estruturados para citações no ChatGPT, Gemini e Perplexity',
      color: '#7C3AED',
    },
    {
      code: 'AXO',
      title: 'Agentes autônomos',
      detail: 'Semântica previsível para leitura direta de serviços e contato',
      color: '#22C55E',
    },
  ]

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <div className="rounded-2xl border border-border bg-canvas p-4 font-mono text-[0.875rem] text-ink">
        <span className="text-muted">{'<script type="application/ld+json">'}</span>
        <div className="mt-1 pl-3 text-brand">
          "@type": "LocalBusiness", "areaServed": "Bom Jesus da Lapa"
        </div>
        <span className="text-muted">{'</script>'}</span>
      </div>

      {/* Flat dashed connector fan */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 36"
        className="mx-auto my-1 h-9 w-full max-w-sm"
      >
        <path
          d="M180 2 V16 M180 16 H60 V34 M180 16 V34 M180 16 H300 V34"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      </svg>

      <div className="grid gap-3 sm:grid-cols-3">
        {channels.map((item) => (
          <div
            key={item.code}
            className="rounded-2xl border border-border bg-canvas p-4"
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="ui-sm font-mono font-semibold text-ink">
                {item.code}
              </span>
            </div>
            <p className="ui-sm mt-2 font-semibold text-ink">{item.title}</p>
            <p className="ui-sm mt-1 text-muted">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function OneToOneVisual() {
  return (
    <div className="relative mx-auto max-w-md lg:max-w-none">
      {/* Subtle flat creator backdrop geometry inspired by Adelfox reference */}
      <div
        aria-hidden="true"
        className="absolute -top-4 -right-4 h-28 w-28 rounded-full bg-mint/30"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -left-4 h-24 w-24 rounded-3xl bg-sun/65"
      />

      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface">
        <img
          src="/images/daniel-bezerra.jpg"
          alt="Daniel Bezerra, designer e desenvolvedor web em Bom Jesus da Lapa"
          loading="lazy"
          className="aspect-[4/3] w-full object-cover object-top"
        />
        <div className="flex items-center justify-between gap-4 border-t border-border bg-canvas px-6 py-4">
          <div>
            <p className="body-copy font-display font-bold text-ink">
              {SITE_CONTACT.name}
            </p>
            <p className="ui-sm text-muted">
              Atendimento direto em {SITE_CONTACT.city}
            </p>
          </div>
          <a
            href={SITE_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-sm inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-semibold text-canvas transition-colors duration-150 hover:bg-brand"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-heading"
      className="bg-canvas py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="diferenciais-heading" className="heading-section">
            O que acompanha cada projeto por padrão
          </h2>
          <p className="body-copy mt-4 max-w-[60ch] text-muted">
            Um bom site não termina no visual bonito. Cada entrega nasce com
            identidade consistente, dados confiáveis, arquitetura pronta para
            buscadores modernos e acompanhamento próximo.
          </p>
        </div>

        <div className="mt-14 divide-y divide-border border-t border-border">
          {/* 1. MIV Digital */}
          <div className="grid items-center gap-10 py-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="body-copy font-display font-bold text-ink">
                Criação de MIV Digital
              </h3>
              <p className="body-copy mt-3 text-muted">
                Antes de escrever código, definimos o Manual de Identidade
                Visual Digital do seu projeto: paleta funcional com contraste
                legível, hierarquia tipográfica, botões, espaçamentos e regras
                de componentes para telas.
              </p>
              <ul className="mt-5 space-y-2.5">
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  <span>
                    Visual autoral sem depender de modelos prontos repetidos
                  </span>
                </li>
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  <span>
                    Base pronta para manter coerência em anúncios e redes sociais
                  </span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <MivDigitalVisual />
            </div>
          </div>

          {/* 2. Eventos e Tagueamento */}
          <div className="grid items-center gap-10 py-14 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <TrackingVisual />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <h3 className="body-copy font-display font-bold text-ink">
                Configuração de estrutura de eventos e tagueamento
              </h3>
              <p className="body-copy mt-3 text-muted">
                Você não precisa adivinhar se o site está trazendo retorno.
                Configuro a camada de dados com Google Tag Manager, GA4 e Pixel
                para registrar cliques no WhatsApp, envios de formulário e ações
                de maior interesse.
              </p>
              <ul className="mt-5 space-y-2.5">
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
                  <span>
                    Rastreamento limpo de leads para campanhas de Google e Meta
                    Ads
                  </span>
                </li>
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
                  <span>
                    Eventos nomeados e organizados para leitura simples no
                    painel
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 3. SEO, GEO e AXO */}
          <div className="grid items-center gap-10 py-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="body-copy font-display font-bold text-ink">
                Estrutura pronta para SEO, GEO e AXO
              </h3>
              <p className="body-copy mt-3 text-muted">
                A forma como clientes encontram empresas mudou. Estruturo seu
                site para ranquear no Google local (SEO), ser compreendido e
                citado por inteligências artificiais como ChatGPT e Gemini
                (GEO) e lido com precisão por agentes autônomos (AXO).
              </p>
              <ul className="mt-5 space-y-2.5">
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-violet" />
                  <span>
                    HTML semântico, carregamento veloz e metadados completos
                  </span>
                </li>
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-violet" />
                  <span>
                    Dados estruturados JSON-LD com foco em Bom Jesus da Lapa e
                    Oeste da Bahia
                  </span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <SeoGeoAxoVisual />
            </div>
          </div>

          {/* 4. Suporte One-to-One */}
          <div className="grid items-center gap-10 pt-14 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <OneToOneVisual />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <h3 className="body-copy font-display font-bold text-ink">
                Suporte one-to-one direto com quem constrói
              </h3>
              <p className="body-copy mt-3 text-muted">
                Do primeiro briefing aos ajustes depois da publicação, você fala
                diretamente comigo. Sem intermediários, sem repasses entre
                setores e sem ficar esperando resposta em fila de chamados.
              </p>
              <ul className="mt-5 space-y-2.5">
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  <span>
                    Conversa transparente sobre prazo, escopo e prioridades do
                    negócio
                  </span>
                </li>
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  <span>
                    Presença próxima em Bom Jesus da Lapa e suporte ágil pelo
                    WhatsApp
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
