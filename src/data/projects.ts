export type ProjectStatus = 'Academic' | 'Personal' | 'In progress'

export type Project = {
  id: string
  title: string
  status: ProjectStatus
  year: string
  description: string
  outcome: string
  technologies: readonly string[]
  link: string | null
}

export const projects: readonly Project[] = [
  {
    id: 'smartstock',
    title: 'SmartStock',
    status: 'Academic',
    year: '2026',
    description:
      'Demand forecasting and inventory planning tool for small retail shops. It reads sales history, predicts next-month demand per product and suggests reorder quantities.',
    outcome: 'Reduced simulated overstock by about 18% on a test data set from a local store.',
    technologies: ['Python', 'pandas', 'scikit-learn', 'Streamlit', 'PostgreSQL'],
    link: null,
  },
  {
    id: 'flowdesk',
    title: 'FlowDesk',
    status: 'Personal',
    year: '2026',
    description:
      'Telegram bot that automates internal requests in a small company: employees submit purchase or leave requests, managers approve them in one tap, and everything is logged.',
    outcome: 'Replaced an email and spreadsheet workflow; average approval time went from days to hours.',
    technologies: ['Python', 'aiogram', 'PostgreSQL', 'Docker'],
    link: null,
  },
  {
    id: 'insightboard',
    title: 'InsightBoard',
    status: 'Academic',
    year: '2025',
    description:
      'Sales KPI dashboard for management. Combines revenue, margin and customer data into one view with filters by region, manager and period.',
    outcome: 'Presented to a partner company as a replacement for manual weekly Excel reports.',
    technologies: ['React', 'TypeScript', 'Recharts', 'REST API'],
    link: null,
  },
  {
    id: 'digital-readiness',
    title: 'Digital Readiness Check',
    status: 'In progress',
    year: '2026',
    description:
      "Web questionnaire that scores a company's digital maturity across strategy, processes, data and people, then generates a short report with prioritised improvement steps.",
    outcome: 'Part of my master’s research on digital transformation of small and medium businesses.',
    technologies: ['React', 'TypeScript', 'Vite', 'Chart.js'],
    link: null,
  },
]
