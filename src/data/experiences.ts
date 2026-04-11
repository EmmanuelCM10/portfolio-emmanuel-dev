export interface Experience {
  company: string
  role: string
  period: string
  description: string
  tags: string[]
}

export const experiences: Experience[] = [
  {
    company: 'FullCommerce Brasil',
    role: 'Desenvolvedor Front-End Pleno',
    period: 'Mai 2025 – Presente',
    description:
      'Desenvolvimento e evolução de lojas e-commerce VTEX, implementando novas funcionalidades com foco em performance e usabilidade. Colaboração direta com equipes de UX/UI, QA e back-end. Otimização de Web Vitals (LCP, CLS, FID) e layouts responsivos seguindo design system.',
    tags: ['React', 'TypeScript', 'VTEX IO', 'Web Vitals', 'GitFlow'],
  },
  {
    company: 'Rede D\'Or São Luiz',
    role: 'Desenvolvedor Front-End Pleno',
    period: 'Abr 2024 – Abr 2025',
    description:
      'Desenvolvimento front-end de soluções digitais para a maior rede de saúde privada do Brasil. Integração de APIs para agendamento, checkout e área do paciente na plataforma VTEX. Foco em acessibilidade (WCAG) e responsividade. Scrum com sprints de 2 semanas via Jira.',
    tags: ['React', 'JavaScript', 'VTEX', 'APIs REST', 'Acessibilidade', 'Scrum'],
  },
  {
    company: 'Maeztra',
    role: 'Desenvolvedor Front-End Júnior',
    period: 'Abr 2022 – Mar 2024',
    description:
      'Agência especializada em e-commerce VTEX. Participei de projetos de implantação (lojas do zero) e evolução contínua em produção. Desenvolvimento em VTEX IO e VTEX CMS Legacy. Tradução de layouts Figma/XD para código funcional e configuração completa do Admin VTEX.',
    tags: ['VTEX IO', 'VTEX CMS', 'React', 'Node.js', 'Sass', 'jQuery', 'Figma'],
  },
  {
    company: 'Maeztra',
    role: 'Estagiário Front-End',
    period: 'Out 2021 – Mar 2022',
    description:
      'Início da carreira em tecnologia com aprendizado prático em desenvolvimento front-end para e-commerce VTEX. Fundamentos de HTML, CSS, JavaScript e Git.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Git'],
  },
]
