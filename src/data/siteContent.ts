export type NicheId = 'academia' | 'clinicas' | 'saas'

export interface NicheShowcase {
  id: NicheId
  label: string
  domain: string
  accentHex: string
  softBgHex: string
  secondaryHex: string
  codeLines: string[]
  siteBrand: string
  navItems: string[]
  heroHeadline: string
  heroSubline: string
  ctaLabel: string
  cards: { title: string; metric: string; fillHex: string }[]
  bars: number[]
}

export interface ClientBrand {
  name: string
  segment: string
  logo: string
  darkBadge?: boolean
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  deliverables: string[]
  accent: 'brand' | 'mint' | 'violet' | 'sun'
  featured?: boolean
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

export const HERO_NICHES: NicheShowcase[] = [
  {
    id: 'academia',
    label: 'Academia',
    domain: 'academia.bomjesusdalapa.br',
    accentHex: '#22C55E',
    softBgHex: '#ECFDF5',
    secondaryHex: '#2563EB',
    codeLines: [
      '<Site niche="academia">',
      '  <Theme accent="#22C55E" />',
      '  <Grid cols={3} gap="16px" />',
      '  <CTA track="lead_whatsapp" />',
      '</Site>',
    ],
    siteBrand: 'Pulse Fit',
    navItems: ['Modalidades', 'Planos', 'Horários'],
    heroHeadline: 'Treino forte todo dia no centro da cidade',
    heroSubline: 'Estrutura completa, planos transparentes e matrícula em 2 minutos.',
    ctaLabel: 'Agendar aula',
    cards: [
      { title: 'Musculação', metric: '05h às 22h', fillHex: '#22C55E' },
      { title: 'Aulas coletivas', metric: '18 turmas', fillHex: '#2563EB' },
      { title: 'Avaliação física', metric: 'Inclusa', fillHex: '#FACC15' },
    ],
    bars: [58, 76, 92, 84, 96],
  },
  {
    id: 'clinicas',
    label: 'Clínicas',
    domain: 'clinica.bomjesusdalapa.br',
    accentHex: '#2563EB',
    softBgHex: '#EFF6FF',
    secondaryHex: '#0EA5E9',
    codeLines: [
      '<Site niche="clinica">',
      '  <Schema type="MedicalClinic" />',
      '  <Booking via="whatsapp" />',
      '  <CTA track="schedule_click" />',
      '</Site>',
    ],
    siteBrand: 'Clínica Vida',
    navItems: ['Especialidades', 'Corpo clínico', 'Contato'],
    heroHeadline: 'Atendimento médico acolhedor para toda a família',
    heroSubline: 'Consultas, exames e agendamento rápido sem filas pelo celular.',
    ctaLabel: 'Marcar consulta',
    cards: [
      { title: 'Cardiologia', metric: 'Hoje 14h', fillHex: '#2563EB' },
      { title: 'Odontologia', metric: 'Hoje 16h', fillHex: '#22C55E' },
      { title: 'Laboratório', metric: 'Coleta 07h', fillHex: '#8B5CF6' },
    ],
    bars: [64, 72, 88, 95, 91],
  },
  {
    id: 'saas',
    label: 'SaaS',
    domain: 'app.suaplataforma.com.br',
    accentHex: '#7C3AED',
    softBgHex: '#F5F3FF',
    secondaryHex: '#FACC15',
    codeLines: [
      '<ProductPage seo="GEO+AXO">',
      '  <DesignSystem miv="digital" />',
      '  <Telemetry ga4 pixel />',
      '  <CTA track="start_trial" />',
      '</ProductPage>',
    ],
    siteBrand: 'FlowOps',
    navItems: ['Produto', 'Integrações', 'Preços'],
    heroHeadline: 'Automatize sua operação e acompanhe tudo ao vivo',
    heroSubline: 'Painel rápido, métricas confiáveis e onboarding guiado para equipes.',
    ctaLabel: 'Testar grátis',
    cards: [
      { title: 'Conversão', metric: '+38% mês', fillHex: '#7C3AED' },
      { title: 'Tempo de carga', metric: '0.6s LCP', fillHex: '#22C55E' },
      { title: 'Uptime', metric: '99.98%', fillHex: '#FACC15' },
    ],
    bars: [42, 65, 74, 88, 100],
  },
]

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
    title: 'Sites institucionais sob medida',
    description:
      'Presença digital autoral para empresas, clínicas, academias e escritórios em Bom Jesus da Lapa e região que querem transmitir confiança desde o primeiro clique.',
    deliverables: [
      'Layout exclusivo criado do zero para a sua marca',
      'Experiência rápida no celular e no computador',
      'Integração direta com WhatsApp e Google Maps',
    ],
    accent: 'brand',
    featured: true,
  },
  {
    id: 'landing-pages',
    title: 'Landing pages de conversão',
    description:
      'Páginas diretas ao ponto desenhadas para transformar cliques de anúncios no Google e Instagram em conversas reais no seu WhatsApp.',
    deliverables: [
      'Estrutura persuasiva focada em ação imediata',
      'Carregamento leve para reduzir perda de cliques pagos',
      'Eventos de conversão medidos em cada botão',
    ],
    accent: 'mint',
  },
  {
    id: 'interfaces-saas',
    title: 'Interfaces para SaaS e produtos digitais',
    description:
      'Páginas de produto e sistemas de interface organizados com componentes reutilizáveis para software, aplicativos e plataformas digitais.',
    deliverables: [
      'Design system modular em React e Tailwind',
      'Demonstrações interativas do produto na tela',
      'Código limpo pronto para evoluir com o time',
    ],
    accent: 'violet',
  },
  {
    id: 'seo-dados',
    title: 'Performance, SEO local e dados',
    description:
      'Base técnica afinada para sua empresa aparecer nas pesquisas da região, nas respostas de inteligência artificial e mostrar exatamente o retorno de cada canal.',
    deliverables: [
      'Schema estruturado para Bom Jesus da Lapa e cidades vizinhas',
      'Google Tag Manager, GA4 e Pixel configurados na raiz',
      'Relatório inicial de indexação e velocidade',
    ],
    accent: 'sun',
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
