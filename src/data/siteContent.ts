export interface ClientBrand {
  name: string
  segment: string
  logo: string
  darkBadge?: boolean
}

export interface ServiceItem {
  id: string
  slug: string
  title: string
  description: string
  href: string
}

export interface PortfolioProject {
  id: string
  name: string
  category: 'Academia' | 'Clínicas'
  location: string
  url: string
  screenshot: string
  summary: string
  highlights: string[]
}

export const SITE_CONTACT = {
  name: 'Daniel Bezerra',
  city: 'Bom Jesus da Lapa, BA',
  region: 'Bom Jesus da Lapa e Oeste da Bahia',
  whatsappDisplay: '(77) 99211-6008',
  whatsappDigits: '5577992116008',
  whatsappUrl:
    'https://wa.me/5577992116008?text=Ol%C3%A1%20Daniel%2C%20vim%20pelo%20seu%20site%20e%20quero%20conversar%20sobre%20um%20projeto.',
  instagramHandle: '@dani_dev_bjl',
  instagramUrl: 'https://instagram.com/dani_dev_bjl',
  email: 'bezerradaniels@outlook.com',
} as const

export const NAV_LINKS = [
  { label: 'Clientes', href: '#clientes' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Diferenciais', href: '#diferenciais' },
] as const

export const HERO_CODE_LINES = [
  '<Website responsive="desktop, tablet, mobile">',
  '  <DesignSystem miv="digital" theme="light" />',
  '  <Grid cols={{ desktop: 12, tablet: 8, mobile: 4 }} />',
  '  <Tracking gtm ga4 pixel events="whatsapp" />',
  '  <Discovery seo geo axo city="Bom Jesus da Lapa" />',
  '</Website>',
] as const

export const CLIENTS: ClientBrand[] = [
  {
    name: 'Hazak Fit',
    segment: 'Academia',
    logo: '/images/clients/hazak-fit.png',
  },
  {
    name: 'SIM Serviço Integral de Medicina',
    segment: 'Clínica Médica',
    logo: '/images/clients/sim.webp',
  },
  {
    name: 'Dra. Ane Elise',
    segment: 'Odontologia',
    logo: '/images/clients/dra-ane-elise.webp',
  },
  {
    name: 'Flip Soluções em Design',
    segment: 'Design e Comunicação',
    logo: '/images/clients/flip.webp',
    darkBadge: true,
  },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'sites-institucionais',
    slug: 'sites-institucionais',
    title: 'Sites institucionais sob medida',
    description:
      'Presença digital autoral para empresas, clínicas e academias de Bom Jesus da Lapa e região que querem transmitir confiança desde o primeiro clique.',
    href: '#servicos/sites-institucionais',
  },
  {
    id: 'landing-pages',
    slug: 'landing-pages',
    title: 'Landing pages de conversão',
    description:
      'Páginas rápidas e diretas ao ponto desenhadas para transformar cliques de anúncios no Google e Instagram em contatos reais no WhatsApp.',
    href: '#servicos/landing-pages',
  },
  {
    id: 'interfaces-saas',
    slug: 'interfaces-saas',
    title: 'Interfaces para SaaS e sistemas',
    description:
      'Páginas de produto e sistemas de interface organizados com componentes reutilizáveis para software, aplicativos e plataformas digitais.',
    href: '#servicos/interfaces-saas',
  },
  {
    id: 'miv-digital',
    slug: 'miv-digital',
    title: 'Criação de MIV Digital',
    description:
      'Manual de Identidade Visual para telas com paleta funcional, hierarquia tipográfica e padrões de botões que mantêm sua marca consistente.',
    href: '#servicos/miv-digital',
  },
  {
    id: 'eventos-tagueamento',
    slug: 'eventos-tagueamento',
    title: 'Eventos e tagueamento',
    description:
      'Configuração de Google Tag Manager, GA4 e Pixel com eventos nomeados para medir cliques no WhatsApp, envios de formulário e retorno real.',
    href: '#servicos/eventos-tagueamento',
  },
  {
    id: 'seo-geo-axo',
    slug: 'seo-geo-axo',
    title: 'SEO, GEO e AXO local',
    description:
      'Estrutura semântica e dados JSON-LD preparados para buscas no Google da região, respostas de IAs e leitura por agentes autônomos.',
    href: '#servicos/seo-geo-axo',
  },
]

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'hazak-fit',
    name: 'Hazak Fit',
    category: 'Academia',
    location: 'Bom Jesus da Lapa, BA',
    url: 'https://hazakfit.com.br/',
    screenshot: '/images/portfolio/hazak-fit.webp',
    summary:
      'Site completo para academia no centro da cidade, destacando modalidades, galeria da estrutura, localização no mapa, horários e planos sem taxa de matrícula.',
    highlights: [
      'Grade interativa de modalidades e aulas coletivas',
      'Comparativo claro de planos focado em matrícula rápida',
      'Botões de WhatsApp rastreados em toda a jornada',
    ],
  },
  {
    id: 'sim-medicina',
    name: 'SIM Serviço Integral de Medicina',
    category: 'Clínicas',
    location: 'Bom Jesus da Lapa, BA',
    url: 'https://simbjl.com.br/',
    screenshot: '/images/portfolio/sim.webp',
    summary:
      'Portal institucional para clínica com mais de 23 especialidades médicas, destacando laboratório próprio, raio-X, acessibilidade e agendamento direto pelo WhatsApp.',
    highlights: [
      'Arquitetura clara para localizar especialidades em segundos',
      'Apresentação visual da estrutura física e diferenciais',
      'Otimização para buscas médicas locais em Bom Jesus da Lapa',
    ],
  },
  {
    id: 'dra-ane-elise',
    name: 'Dra. Ane Elise',
    category: 'Clínicas',
    location: 'Bom Jesus da Lapa, BA',
    url: 'https://draaneelise.com.br/',
    screenshot: '/images/portfolio/dra-ane-elise.webp',
    summary:
      'Site focado em estética e saúde bucal com linguagem acolhedora, vitrine de procedimentos, galeria de antes e depois, depoimentos e perguntas frequentes.',
    highlights: [
      'Identidade visual digital leve e sofisticada para odontologia',
      'Provas sociais reais e seção de dúvidas para quebrar objeções',
      'Formulário rápido de agendamento conectado ao WhatsApp',
    ],
  },
]
