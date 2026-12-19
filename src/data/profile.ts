export type SocialLink = {
  label: string
  href: string
}

export type Education = {
  id: string
  period: string
  degree: string
  program: string
  institution: string
}

export type Experience = {
  id: string
  period: string
  role: string
  organization: string
  summary: string
}

export type SkillGroup = {
  id: string
  title: string
  skills: readonly string[]
}

export type Fact = {
  label: string
  value: string
}

export type Interest = {
  id: string
  title: string
  text: string
}

export type Profile = {
  name: string
  shortName: string
  nameLines: readonly [string, string]
  role: string
  location: string
  email: string
  availability: string
  facts: readonly Fact[]
  tagline: string
  intro: string
  interests: readonly Interest[]
  about: readonly string[]
  education: readonly Education[]
  experience: readonly Experience[]
  skills: readonly SkillGroup[]
  socials: readonly SocialLink[]
}

export const profile: Profile = {
  name: 'Saeed Muthanna Hatem Saeed',
  shortName: 'Muthanna Saeed',
  nameLines: ['Saeed Muthanna', 'Hatem Saeed'],
  role: 'IT Innovations in Business',
  location: 'Diyala, Iraq',
  email: 'msaid2@atomicmail.io',
  availability: 'Open to work',
  facts: [
    { label: 'Currently', value: "Master's student, Ural Federal University" },
    { label: 'Programme', value: '09.04.03 · IT Innovations in Business' },
    { label: 'Based in', value: 'Diyala, Iraq' },
  ],
  tagline:
    'I connect business problems with practical digital solutions — from mapping a process to shipping the tool that improves it.',
  intro:
    "I'm a master's student at Ural Federal University studying IT Innovations in Business, with a Computer Science degree and almost twenty years of hands-on IT experience in Iraq. I work where technology meets management: analysing how companies operate, finding the steps that waste time or money, and designing software and data products that fix them.",
  interests: [
    {
      id: 'transformation',
      title: 'Digital transformation',
      text: 'Helping organisations move from spreadsheets and paper to connected, measurable processes.',
    },
    {
      id: 'analytics',
      title: 'Business analytics',
      text: 'Turning raw operational data into dashboards and forecasts that support real decisions.',
    },
    {
      id: 'automation',
      title: 'Process automation',
      text: 'Building small, reliable tools that remove repetitive work from everyday business tasks.',
    },
  ],
  about: [
    "I hold a bachelor's degree in Computer Science from Al-Yarmouk University in Diyala, Iraq, and in 2026 I started a master's degree in Applied Informatics (09.04.03) at Ural Federal University, in the IT Innovations in Business programme. The programme combines information systems, data analysis, IT project management and the economics of innovation, with a strong focus on how new technologies create measurable value for companies.",
    'Before returning to study I spent almost twenty years working in IT: first as a software developer building business applications and databases, then as the IT manager of a trading company, where I led the move from paper and spreadsheets to an ERP system. Today I work with Python and SQL for data analysis, build interfaces with React and TypeScript, and use BPMN and UML to describe processes and systems before they are built.',
    'My main professional interests are digital transformation of small and medium businesses, decision-support analytics and workflow automation. I am looking for roles as a business analyst, IT project manager or digital transformation specialist where I can combine practical experience with what I learn in the programme.',
  ],
  education: [
    {
      id: 'urfu-master',
      period: '2026 — 2028',
      degree: "Master's degree, 09.04.03 Applied Informatics",
      program: 'IT Innovations in Business',
      institution: 'Ural Federal University, Yekaterinburg',
    },
    {
      id: 'bachelor',
      period: '2001 — 2005',
      degree: "Bachelor's degree",
      program: 'Computer Science',
      institution: 'Al-Yarmouk University, Diyala, Iraq',
    },
  ],
  experience: [
    {
      id: 'it-manager',
      period: '2013 — 2025',
      role: 'IT Manager',
      organization: 'Trading and distribution company, Diyala, Iraq',
      summary:
        'Managed IT infrastructure and a small support team. Led the rollout of an ERP system for sales, warehouse and accounting, replacing paper and spreadsheet workflows, and built monthly sales and stock reports for management.',
    },
    {
      id: 'software-developer',
      period: '2006 — 2013',
      role: 'Software Developer',
      organization: 'Software company, Iraq',
      summary:
        'Developed desktop and web applications for local businesses, including accounting, inventory and HR systems. Designed SQL Server databases, gathered requirements from clients and trained users.',
    },
    {
      id: 'software-intern',
      period: 'Summer 2004',
      role: 'Software Development Intern',
      organization: 'Software company, Diyala, Iraq',
      summary:
        'Helped develop and test a desktop inventory and invoicing application for local businesses, worked on database tables and reports, and wrote user instructions.',
    },
    {
      id: 'it-support-intern',
      period: 'Summer 2003',
      role: 'IT Support Intern',
      organization: 'Telecommunications company, Diyala, Iraq',
      summary:
        'Supported the IT department with installing and maintaining workstations, configuring the office network and keeping records of hardware and software assets.',
    },
  ],
  skills: [
    {
      id: 'business',
      title: 'Business & analysis',
      skills: [
        'Business process modelling (BPMN)',
        'Requirements analysis',
        'UML',
        'Unit economics',
        'IT project management',
        'ERP implementation',
      ],
    },
    {
      id: 'data',
      title: 'Data',
      skills: ['Python', 'pandas', 'SQL (PostgreSQL, SQL Server)', 'Power BI', 'Excel'],
    },
    {
      id: 'web',
      title: 'Web development',
      skills: ['HTML & CSS', 'JavaScript', 'TypeScript', 'React', 'REST APIs'],
    },
    {
      id: 'tools',
      title: 'Tools',
      skills: ['Git & GitHub', 'Figma', 'Jira', 'Docker', 'Notion'],
    },
  ],
  socials: [{ label: 'GitHub', href: 'https://github.com/msaid21982' }],
}
