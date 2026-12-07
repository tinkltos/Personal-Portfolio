import type { PersonalInfo, Project, SkillCategory, Experience, Education, CVData, Language, Certification } from '../types';

export const personalInfo: PersonalInfo = {
  name: 'Taras',
  headline: 'Full Stack Developer & AI Automation Engineer',
  subtitle: 'Building modern web applications, scalable backend systems and AI-powered products.',
  email: 'taras@example.com',
  location: 'Remote',
  availability: 'Open to opportunities',
  socialLinks: [
    {
      platform: 'github',
      url: 'https://github.com/taras',
      label: 'GitHub',
      ariaLabel: 'View GitHub profile',
    },
    {
      platform: 'linkedin',
      url: 'https://linkedin.com/in/taras',
      label: 'LinkedIn',
      ariaLabel: 'View LinkedIn profile',
    },
    {
      platform: 'fiverr',
      url: 'https://fiverr.com/taras',
      label: 'Fiverr',
      ariaLabel: 'View Fiverr profile',
    },
    {
      platform: 'email',
      url: 'mailto:taras@example.com',
      label: 'Email',
      ariaLabel: 'Send email',
    },
  ],
};

export const projects: Project[] = [
  {
    id: 'nutribot',
    name: 'NutriBot',
    tagline: 'AI-powered Telegram nutrition assistant',
    description: 'A comprehensive nutrition tracking bot with AI food recognition, calorie/macronutrient tracking, and subscription payments via Telegram Stars.',
    problem: 'Users struggle to accurately track nutrition from meals, especially when eating out or cooking complex dishes. Manual entry is time-consuming and error-prone.',
    contribution: 'Full-stack development including Telegram Bot API integration, Mini App frontend, AI image recognition pipeline, n8n workflow automation, PostgreSQL/Supabase schema design, and Telegram Stars payment integration.',
    techStack: [
      'TypeScript',
      'Node.js',
      'Telegraf',
      'React',
      'Telegram Mini Apps',
      'OpenAI Vision API',
      'n8n',
      'PostgreSQL',
      'Supabase',
      'Telegram Stars API',
    ],
    status: 'completed',
    featured: true,
    images: [
      { src: '/assets/nutribot-hero.jpg', alt: 'NutriBot main interface showing food recognition', caption: 'Main bot interface' },
      { src: '/assets/nutribot-miniapp.jpg', alt: 'NutriBot Mini App dashboard', caption: 'Mini App dashboard' },
      { src: '/assets/nutribot-flow.jpg', alt: 'NutriBot n8n workflow automation', caption: 'Automation workflow' },
    ],
    links: [
      { type: 'github', url: 'https://github.com/taras/nutribot', label: 'Source Code' },
      { type: 'demo', url: 'https://t.me/nutribot', label: 'Try Bot' },
    ],
    startDate: '2024-01',
    endDate: '2024-06',
  },
  {
    id: 'business-crm',
    name: 'Business CRM',
    tagline: 'Custom CRM and web application development',
    description: 'End-to-end business management platform with modular architecture, serving client management, pipeline tracking, and reporting needs.',
    problem: 'Small to medium businesses need tailored CRM solutions that adapt to their specific workflows without the complexity and cost of enterprise platforms.',
    contribution: 'Architected and developed full-stack CRM using React/Angular frontend with Node.js/NestJS backend, designed REST APIs, implemented PostgreSQL/MongoDB data models, built authentication, role-based access, and real-time notifications.',
    techStack: [
      'React',
      'Angular',
      'TypeScript',
      'Node.js',
      'NestJS',
      'Express.js',
      'PostgreSQL',
      'MongoDB',
      'REST APIs',
      'WebSockets',
      'Docker',
    ],
    status: 'completed',
    featured: true,
    images: [
      { src: '/assets/crm-dashboard.jpg', alt: 'Business CRM dashboard', caption: 'Main dashboard' },
      { src: '/assets/crm-pipeline.jpg', alt: 'Business CRM pipeline view', caption: 'Sales pipeline' },
      { src: '/assets/crm-reports.jpg', alt: 'Business CRM reporting', caption: 'Analytics & reports' },
    ],
    links: [
      { type: 'github', url: 'https://github.com/taras/business-crm', label: 'Source Code' },
    ],
    startDate: '2023-03',
    endDate: '2023-12',
  },
  {
    id: 'local-ai-video-studio',
    name: 'Local AI Video Studio',
    tagline: 'Local AI-powered video generation application',
    description: 'A privacy-first desktop application for AI video generation running entirely locally with ComfyUI integration, workflow management, and media library.',
    problem: 'Cloud-based AI video generation raises privacy concerns, has recurring costs, and depends on internet connectivity. Local execution solves these but requires complex setup.',
    contribution: 'Building React frontend with Tauri/Electron, Python backend for ComfyUI orchestration, SQLite for local data, workflow queue management, media asset organization, and model management UI.',
    techStack: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'ComfyUI',
      'SQLite',
      'FFmpeg',
      'WebSockets',
      'Tauri',
    ],
    status: 'in-progress',
    featured: true,
    images: [
      { src: '/assets/ai-video-studio.jpg', alt: 'Local AI Video Studio interface', caption: 'Work in progress' },
    ],
    links: [
      { type: 'github', url: 'https://github.com/taras/local-ai-video-studio', label: 'Source Code' },
    ],
    startDate: '2024-07',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 'expert', years: 5 },
      { name: 'Angular', level: 'advanced', years: 3 },
      { name: 'TypeScript', level: 'expert', years: 5 },
      { name: 'JavaScript', level: 'expert', years: 7 },
      { name: 'HTML/CSS', level: 'expert', years: 7 },
      { name: 'Tailwind CSS', level: 'advanced', years: 3 },
      { name: 'Framer Motion', level: 'advanced', years: 2 },
      { name: 'Vite', level: 'advanced', years: 3 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 'expert', years: 5 },
      { name: 'NestJS', level: 'advanced', years: 3 },
      { name: 'Express.js', level: 'expert', years: 5 },
      { name: 'FastAPI', level: 'intermediate', years: 2 },
      { name: 'REST APIs', level: 'expert', years: 5 },
      { name: 'GraphQL', level: 'intermediate', years: 2 },
      { name: 'WebSockets', level: 'advanced', years: 3 },
      { name: 'Docker', level: 'advanced', years: 4 },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 'expert', years: 5 },
      { name: 'MongoDB', level: 'advanced', years: 3 },
      { name: 'SQLite', level: 'advanced', years: 3 },
      { name: 'Redis', level: 'intermediate', years: 3 },
      { name: 'Supabase', level: 'advanced', years: 2 },
      { name: 'Prisma', level: 'advanced', years: 3 },
      { name: 'TypeORM', level: 'intermediate', years: 2 },
    ],
  },
  {
    category: 'AI & Automation',
    skills: [
      { name: 'AI API Integrations', level: 'advanced', years: 2 },
      { name: 'n8n', level: 'expert', years: 2 },
      { name: 'Telegram Bots', level: 'expert', years: 3 },
      { name: 'Workflow Automation', level: 'expert', years: 3 },
      { name: 'ComfyUI', level: 'advanced', years: 1 },
      { name: 'OpenAI API', level: 'advanced', years: 2 },
      { name: 'LangChain', level: 'intermediate', years: 1 },
    ],
  },
];

export const experience: Experience[] = [
  {
    id: 'exp-1',
    role: 'Senior Full Stack Developer',
    company: '[Company Name]',
    location: 'Remote',
    type: 'full-time',
    startDate: '2022-01',
    endDate: '2024-12',
    current: false,
    description: 'Led full-stack development of web applications and backend services. Architected scalable APIs, implemented CI/CD pipelines, and mentored junior developers.',
    achievements: [
      'Reduced API response times by 40% through query optimization and caching',
      'Implemented automated testing pipeline achieving 85% coverage',
      'Migrated legacy monolith to modular microservices architecture',
      'Delivered 10+ production features with zero critical bugs',
    ],
    technologies: ['React', 'Node.js', 'NestJS', 'PostgreSQL', 'Docker', 'AWS', 'TypeScript'],
  },
  {
    id: 'exp-2',
    role: 'Full Stack Developer',
    company: '[Company Name]',
    location: 'Remote',
    type: 'full-time',
    startDate: '2020-03',
    endDate: '2021-12',
    current: false,
    description: 'Developed and maintained client-facing web applications and internal tools. Collaborated with product and design teams to deliver user-centric features.',
    achievements: [
      'Built real-time collaboration features using WebSockets',
      'Implemented comprehensive design system adopted across 5 projects',
      'Automated deployment processes reducing release time by 60%',
    ],
    technologies: ['React', 'Angular', 'TypeScript', 'Express.js', 'MongoDB', 'Redis'],
  },
  {
    id: 'exp-3',
    role: 'Freelance Developer',
    company: 'Self-employed',
    location: 'Remote',
    type: 'freelance',
    startDate: '2018-01',
    endDate: '2020-02',
    current: false,
    description: 'Delivered custom web solutions for international clients. Managed full project lifecycle from requirements gathering to deployment and maintenance.',
    achievements: [
      'Completed 15+ projects across e-commerce, SaaS, and automation domains',
      'Maintained 100% client satisfaction rate with repeat engagements',
      'Built reusable component library accelerating delivery by 30%',
    ],
    technologies: ['React', 'Vue.js', 'Node.js', 'PHP', 'MySQL', 'WordPress'],
  },
];

export const education: Education[] = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    institution: '[University Name]',
    location: '[City, Country]',
    startDate: '2014-09',
    endDate: '2018-06',
    current: false,
    description: 'Focus on software engineering, algorithms, and distributed systems.',
  },
];

export const languages: Language[] = [
  { name: 'English', level: 'fluent' },
  { name: 'Ukrainian', level: 'native' },
  { name: 'Russian', level: 'fluent' },
];

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2023-06',
    url: 'https://aws.amazon.com/certification/',
  },
  {
    name: 'MongoDB Certified Developer',
    issuer: 'MongoDB',
    date: '2022-03',
    url: 'https://university.mongodb.com/certification',
  },
];

export const siteConfig = {
  siteName: 'Taras — Full Stack Developer & AI Automation Engineer',
  siteUrl: 'https://taras.dev',
  title: 'Taras | Full Stack Developer & AI Automation Engineer',
  description: 'Full Stack Developer & AI Automation Engineer building modern web applications, scalable backend systems, and AI-powered products.',
  ogImage: '/assets/og-image.jpg',
  favicon: '/favicon.ico',
};

export const cvData: CVData = {
  personalInfo,
  summary: 'Full Stack Developer & AI Automation Engineer with 7+ years of experience building production-grade web applications, scalable backend systems, and AI-powered automation solutions. Expert in React, Node.js, TypeScript, and PostgreSQL with deep expertise in n8n workflow automation, Telegram Bot development, and AI API integrations. Proven track record of delivering complex projects from architecture to deployment, optimizing performance, and leading technical initiatives.',
  experience,
  education,
  skills: skillCategories,
  projects,
  languages,
  certifications,
};