export interface Store {
  platform: string
  logoText: string
  name: string
  description: string
  stack: string[]
  url?: string
}

export const stores: Store[] = [
  {
    platform: 'VTEX IO',
    logoText: 'Rede D\'Or',
    name: 'Rede D\'Or São Luiz',
    description:
      'Plataforma digital da maior rede de saúde privada do Brasil. Agendamento online, checkout e área do paciente integrados via APIs VTEX.',
    stack: ['React', 'VTEX IO', 'APIs REST', 'Acessibilidade'],
  },
  {
    platform: 'VTEX IO',
    logoText: 'Tekasa',
    name: 'Tekasa',
    description:
      'E-commerce completo com middleware customizado para variações de produto e integração de APIs de catálogo da plataforma.',
    stack: ['React', 'TypeScript', 'Node.js', 'API Catalog'],
  },
  {
    platform: 'VTEX IO',
    logoText: 'Maeztra',
    name: 'Projetos Maeztra',
    description:
      'Dezenas de lojas VTEX desenvolvidas do zero e evoluções contínuas em produção durante 2 anos de agência especializada.',
    stack: ['VTEX IO', 'CMS Legacy', 'jQuery', 'Sass'],
  },
  {
    platform: 'VTEX IO',
    logoText: 'FullCommerce',
    name: 'Projetos FullCommerce',
    description:
      'Lojas e-commerce com componentes customizados, otimização de Web Vitals e design systems responsivos em produção.',
    stack: ['React', 'TypeScript', 'Web Vitals', 'GitFlow'],
  },
]
