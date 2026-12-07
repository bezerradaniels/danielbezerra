import { ArrowUpRight, Check } from 'lucide-react'
import { SITE_CONTACT } from '../data/siteContent'

function MivDigitalVisual() {
  const swatches = [
    { name: 'Tinta', hex: '#141518' },
    { name: 'Coral', hex: '#FF5A5F' },
    { name: 'Menta', hex: '#22C55E' },
    { name: 'Âmbar', hex: '#FBBF24' },
  ]

  return (
    <div className="tactile-card rounded-[28px] p-6 sm:p-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map((swatch) => (
          <div
            key={swatch.hex}
            className="rounded-2xl bg-canvas p-3"
          >
            <div
              className="h-12 w-full rounded-xl"
              style={{ backgroundColor: swatch.hex }}
            />
            <p className="ui-sm mt-2.5 font-semibold text-ink">{swatch.name}</p>
            <p className="ui-sm font-mono text-muted">{swatch.hex}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-canvas p-4">
          <p className="ui-sm font-mono text-muted">font-display</p>
          <p className="mt-1 font-display text-[1.5rem] leading-tight font-extrabold tracking-[-0.03em] text-ink">
            Aa Bb Cc 123
          </p>
          <p className="ui-sm mt-1 text-muted">Onest, títulos e marca</p>
        </div>

        <div className="rounded-2xl bg-canvas p-4">
          <p className="ui-sm font-mono text-muted">components.tokens</p>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="ui-sm rounded-full bg-ink px-4 py-1.5 font-semibold text-surface">
              Botão primário
            </span>
            <span className="ui-sm rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-ink">
              radius: full
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function TrackingVisual() {
  const rows = [
    {
      step: '1',
      event: 'lead_whatsapp',
      destination: 'GA4 + Meta Pixel',
      status: 'Ativo',
      dotBg: '#22C55E',
      done: true,
    },
    {
      step: '2',
      event: 'form_submit',
      destination: 'GTM + Conversão Ads',
      status: 'Ativo',
      dotBg: '#22C55E',
      done: true,
    },
    {
      step: '3',
      event: 'view_service',
      destination: 'GA4 Engajamento',
      status: 'Medido',
      dotBg: '#FBBF24',
      done: false,
    },
  ]

  return (
    <div className="min-w-0 space-y-3">
      {/* Tactile floating status pills inspired by reference #4 */}
      {rows.map((row) => (
        <div
          key={row.event}
          className="tactile-card flex flex-wrap items-center justify-between gap-3 rounded-3xl px-4 py-3 sm:rounded-full sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-surface"
              style={{ backgroundColor: row.dotBg }}
            >
              {row.done ? (
                <Check className="h-4 w-4 stroke-[2.5]" />
              ) : (
                <span className="ui-sm font-mono font-semibold text-ink">
                  {row.step}
                </span>
              )}
            </span>
            <span className="ui-sm truncate font-mono font-semibold text-ink">
              {row.event}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="ui-sm text-muted">{row.destination}</span>
            <span className="ui-sm rounded-full bg-canvas px-3 py-1 font-medium text-ink">
              {row.status}
            </span>
          </div>
        </div>
      ))}

      <div className="pill-header-shadow min-w-0 rounded-[24px] bg-ink p-5 text-surface">
        <pre className="overflow-hidden font-mono text-[0.875rem] leading-relaxed whitespace-pre-wrap break-words">
          <code>
            <span className="text-white/45">dataLayer.push({'{'}</span>{' '}
            <span className="text-sky-300">event</span>:{' '}
            <span className="text-emerald-300">"lead_whatsapp"</span>,{' '}
            <span className="text-sky-300">city</span>:{' '}
            <span className="text-amber-300">"Bom Jesus da Lapa"</span>{' '}
            <span className="text-white/45">{'}'})</span>
          </code>
        </pre>
      </div>
    </div>
  )
}

function SeoGeoAxoVisual() {
  const channels = [
    {
      code: 'SEO',
      title: 'Buscadores locais',
      detail: 'Google Busca e Maps em Bom Jesus da Lapa e região',
      color: '#FF5A5F',
    },
    {
      code: 'GEO',
      title: 'Respostas de IA',
      detail: 'Conteúdo estruturado para citações no ChatGPT e Gemini',
      color: '#7C3AED',
    },
    {
      code: 'AXO',
      title: 'Agentes autônomos',
      detail: 'Marcação previsível para leitura direta de serviços',
      color: '#22C55E',
    },
  ]

  return (
    <div className="tactile-card rounded-[28px] p-6 sm:p-8">
      <div className="rounded-2xl bg-canvas p-4 font-mono text-[0.875rem] text-ink">
        <span className="text-muted">application/ld+json</span>
        <div className="mt-1 text-ink">
          "@type": "LocalBusiness", "areaServed": "Bom Jesus da Lapa"
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {channels.map((item) => (
          <div key={item.code} className="rounded-2xl bg-canvas p-4">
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
    <div className="tactile-card-lg mx-auto max-w-md overflow-hidden rounded-[28px] lg:max-w-none">
      <img
        src="/images/daniel-bezerra.jpg"
        alt="Daniel Bezerra, designer e desenvolvedor web em Bom Jesus da Lapa"
        loading="lazy"
        className="aspect-[4/3] w-full object-cover object-top"
      />
      <div className="flex items-center justify-between gap-4 border-t border-border bg-surface px-6 py-4">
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
          className="ui-sm inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-semibold text-surface transition-colors duration-150 hover:bg-brand-hover"
        >
          <span>WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-heading"
      className="section-band-cool py-20 sm:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="diferenciais-heading" className="heading-section">
            O que acompanha cada projeto por padrão
          </h2>
          <p className="body-copy mx-auto mt-4 max-w-[60ch] text-muted">
            Um bom site não termina no visual bonito. Cada entrega nasce com
            identidade consistente, dados confiáveis, arquitetura pronta para
            buscadores modernos e acompanhamento próximo.
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {/* 1. MIV Digital */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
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
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
                  <span>
                    Visual autoral sem depender de modelos prontos repetidos
                  </span>
                </li>
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
                  <span>
                    Base pronta para manter coerência em anúncios e redes
                    sociais
                  </span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <MivDigitalVisual />
            </div>
          </div>

          {/* 2. Eventos e Tagueamento */}
          <div className="grid items-center gap-10 border-t border-border pt-14 lg:grid-cols-12">
            <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
              <TrackingVisual />
            </div>
            <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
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
          <div className="grid items-center gap-10 border-t border-border pt-14 lg:grid-cols-12">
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
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
                  <span>
                    HTML semântico, carregamento veloz e metadados completos
                  </span>
                </li>
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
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
          <div className="grid items-center gap-10 border-t border-border pt-14 lg:grid-cols-12">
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
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
                  <span>
                    Conversa transparente sobre prazo, escopo e prioridades do
                    negócio
                  </span>
                </li>
                <li className="body-copy flex items-start gap-2.5 text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" />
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
