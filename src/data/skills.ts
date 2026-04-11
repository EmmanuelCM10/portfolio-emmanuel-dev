export interface Skill {
  emoji: string
  title: string
  description: string
  techs: string[]
}

export interface SoftSkill {
  emoji: string
  title: string
  description: string
}

export const skills: Skill[] = [
  {
    emoji: '⚡',
    title: 'VTEX Specialist',
    description:
      'Domínio completo do ecossistema VTEX: IO, CMS Legacy, Admin, Catálogo, Checkout, Master Data, Message Center e Site Editor.',
    techs: ['VTEX IO', 'CMS Legacy', 'Store Framework', 'Admin', 'Master Data'],
  },
  {
    emoji: '⚛️',
    title: 'React & JavaScript/TypeScript',
    description:
      'Componentes customizados, hooks, gerenciamento de estado, integração com APIs e tipagem segura para projetos escaláveis.',
    techs: ['React', 'TypeScript', 'Redux', 'Hooks', 'Context API'],
  },
  {
    emoji: '🎨',
    title: 'UI & Responsividade',
    description:
      'Tradução pixel-perfect de layouts Figma/XD para código. Domínio de CSS Grid, Flexbox, Sass e design systems responsivos.',
    techs: ['CSS3', 'Sass', 'Flexbox', 'CSS Grid', 'Bootstrap'],
  },
  {
    emoji: '🚀',
    title: 'Performance & SEO',
    description:
      'Otimização de Web Vitals (LCP, CLS, FID), lazy loading, code splitting e boas práticas de SEO técnico para e-commerce.',
    techs: ['Web Vitals', 'Lighthouse', 'SEO', 'Lazy Loading'],
  },
  {
    emoji: '🔧',
    title: 'Ferramentas & DevOps',
    description:
      'Versionamento com Git (GitFlow), CI/CD, npm, Yarn, Webpack, Vite e Axios. Code review e pull requests.',
    techs: ['Git', 'Webpack', 'Vite', 'npm', 'Yarn', 'GitFlow'],
  },
  {
    emoji: '🔗',
    title: 'APIs & Back-End',
    description:
      'Integração de APIs REST e GraphQL, Node.js para middlewares VTEX e manipulação de dados com JSON e Master Data.',
    techs: ['Node.js', 'REST', 'GraphQL', 'JSON', 'Axios'],
  },
]

export const softSkills: SoftSkill[] = [
  {
    emoji: '🗣️',
    title: 'Comunicação',
    description: '11+ anos como educador físico me deram fluência em comunicação com equipes diversas.',
  },
  {
    emoji: '🤝',
    title: 'Colaboração',
    description: 'Experiência em squads multidisciplinares com Produto, Design, QA e Back-End.',
  },
  {
    emoji: '📋',
    title: 'Gestão Ágil',
    description: 'Scrum praticante: dailies, plannings, reviews e retrospectivas em sprints de 2 semanas.',
  },
  {
    emoji: '🎯',
    title: 'Foco em Resultado',
    description: 'Mentalidade orientada a conversão, performance e experiência do usuário final.',
  },
  {
    emoji: '📐',
    title: 'Organização',
    description: 'Planejamento estruturado, gestão de tarefas com Jira e Trello, e documentação.',
  },
  {
    emoji: '🔄',
    title: 'Adaptabilidade',
    description: 'Transição de carreira bem-sucedida: Ed. Física → Dev Front-End. Aprendizado contínuo.',
  },
]
