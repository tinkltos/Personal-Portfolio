import type { PersonalInfo, Project, SkillCategory, Experience, Education, Language } from '../types';
import { useTranslation } from '../i18n';

// Type for localized strings
type LocalizedString = { uk: string; en: string };

// Helper to get localized string
export function getLocalized<T extends LocalizedString>(value: T, locale: 'uk' | 'en'): string {
  return value[locale];
}

// Localized personal info
export const personalInfoLocalized: Record<'uk' | 'en', PersonalInfo> = {
  uk: {
    name: 'Тарас Литвинський',
    headline: 'Full Stack розробник та інженер AI-автоматизації',
    subtitle: 'Створюю вебзастосунки, серверні системи та AI-продукти. Спеціалізуюся на лаконічних продуктових інтерфейсах, надійних API на TypeScript і Node.js та практичній автоматизації за допомогою штучного інтелекту.',
    email: 'lytvynskyi.t@gmail.com',
    location: 'Віддалено',
    availability: 'Відкритий до пропозицій',
    socialLinks: [
      {
        platform: 'github',
        url: 'https://github.com/tinkltos',
        label: 'GitHub',
        ariaLabel: 'Переглянути профіль GitHub',
      },
      {
        platform: 'linkedin',
        url: 'https://www.linkedin.com/in/tinkltos/',
        label: 'LinkedIn',
        ariaLabel: 'Переглянути профіль LinkedIn',
      },
      {
        platform: 'fiverr',
        url: 'https://www.fiverr.com/s/mmzAqNN',
        label: 'Fiverr',
        ariaLabel: 'Переглянути профіль Fiverr',
      },
      {
        platform: 'email',
        url: 'mailto:lytvynskyi.t@gmail.com',
        label: 'Email',
        ariaLabel: 'Надіслати email',
      },
    ],
  },
  en: {
    name: 'Taras Lytvynskyi',
    headline: 'Full Stack Developer & AI Automation Engineer',
    subtitle: 'Building web applications, backend systems, and AI products. Focused on clean product interfaces, resilient TypeScript & Node.js APIs, and practical AI automation.',
    email: 'lytvynskyi.t@gmail.com',
    location: 'Remote',
    availability: 'Open to opportunities',
    socialLinks: [
      {
        platform: 'github',
        url: 'https://github.com/tinkltos',
        label: 'GitHub',
        ariaLabel: 'View GitHub profile',
      },
      {
        platform: 'linkedin',
        url: 'https://www.linkedin.com/in/tinkltos/',
        label: 'LinkedIn',
        ariaLabel: 'View LinkedIn profile',
      },
      {
        platform: 'fiverr',
        url: 'https://www.fiverr.com/s/mmzAqNN',
        label: 'Fiverr',
        ariaLabel: 'View Fiverr profile',
      },
      {
        platform: 'email',
        url: 'mailto:lytvynskyi.t@gmail.com',
        label: 'Email',
        ariaLabel: 'Send email',
      },
    ],
  },
};

// Localized projects
export const projectsLocalized: Record<'uk' | 'en', Project[]> = {
  uk: [
    {
      id: 'nutribot',
      name: 'NutriBot',
      tagline: 'Telegram-асистент для харчування з AI-розпізнаванням їжі',
      description: 'Бот для трекінгу харчування, що ідентифікує їжу з фото, розраховує калорії та макронютриєнти, та керує підписками через Telegram Stars.',
      problem: 'Трекінг харчування з їжі важкий та неточний, особливо коли їш поза домом або готуєш складні страви.',
      contribution: 'Full-stack розробка: Telegram Bot API, Mini App фронтенд, AI pipeline розпізнавання зображень, n8n workflow автоматизація, PostgreSQL/Supabase схема, інтеграція Telegram Stars платежів.',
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
        { src: '/assets/nutribot-hero.jpg', alt: 'Головний інтерфейс NutriBot з розпізнаванням їжі', caption: 'Головний інтерфейс бота' },
        { src: '/assets/nutribot-miniapp.svg', alt: 'NutriBot Mini App дашборд', caption: 'Mini App дашборд' },
        { src: '/assets/nutribot-flow.svg', alt: 'NutriBot n8n workflow автоматизація', caption: 'Автоматизація workflow' },
      ],
      links: [
        { type: 'github', url: 'https://github.com/tinkltos/nutribot', label: 'Вихідний код' },
        { type: 'demo', url: 'https://t.me/nutribot', label: 'Спробувати бота' },
      ],
      startDate: '2024-01',
      endDate: '2024-06',
    },
    {
      id: 'business-crm',
      name: 'Sport Life CRM',
      tagline: 'Кастомний CRM та вебзастосунок',
      description: 'Платформа управління бізнесом з керуванням клієнтами, відстеженням воронки продажів та звітами.',
      problem: 'Малій та середній бізнес потребують CRM-рішень, що відповідають їх процесам без ентерпрайз-складності та витрат.',
      contribution: 'Архітектував та побудував full-stack CRM з React/Angular фронтендом та Node.js/NestJS бекендом. Розробив REST API, реалізував PostgreSQL/MongoDB моделі даних, побудував автентифікацію, RBAC та real-time нотифікації.',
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
        { src: '/assets/crm-dashboard.jpg', alt: 'Sport Life CRM дашборд', caption: 'Головний дашборд' },
        { src: '/assets/crm-pipeline.svg', alt: 'Sport Life CRM перегляд воронки', caption: 'Воронка продажів' },
        { src: '/assets/crm-reports.svg', alt: 'Sport Life CRM звіти', caption: 'Аналітика та звіти' },
      ],
      links: [
        { type: 'github', url: 'https://github.com/tinkltos/sport-life-crm', label: 'Вихідний код' },
      ],
      startDate: '2023-03',
      endDate: '2023-12',
    },
    {
      id: 'local-ai-video-studio',
      name: 'Local AI Video Studio',
      tagline: 'Десктопний додаток для локальної AI-генерації відео',
      description: 'Приватність-перший десктопний додаток для AI-генерації відео, що працює локально з інтеграцією ComfyUI, управлінням workflow та медіа-бібліотекою.',
      problem: 'Хмарна AI-генерація відео має проблеми з приватністю, регулярні витрати та вимагає інтернет. Локальне виконання вирішує це, але складне в налаштуванні.',
      contribution: 'Будую React фронтенд з Tauri, Python бекенд для ComfyUI оркестрації, SQLite для локальних даних, чергу workflow, організацію медіа-асетів та UI управління моделями.',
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
        { src: '/assets/ai-video-studio.jpg', alt: 'Інтерфейс Local AI Video Studio', caption: 'В роботі' },
      ],
      links: [
        { type: 'github', url: 'https://github.com/tinkltos/local-ai-video-studio', label: 'Вихідний код' },
      ],
      startDate: '2024-07',
    },
  ],
  en: [
    {
      id: 'nutribot',
      name: 'NutriBot',
      tagline: 'Telegram nutrition assistant with AI food recognition',
      description: 'A nutrition tracking bot that identifies food from photos, calculates calories and macronutrients, and handles subscriptions via Telegram Stars.',
      problem: 'Tracking nutrition from meals is tedious and inaccurate, especially when eating out or cooking complex dishes.',
      contribution: 'Full-stack development: Telegram Bot API, Mini App frontend, AI image recognition pipeline, n8n workflow automation, PostgreSQL/Supabase schema, and Telegram Stars payment integration.',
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
        { src: '/assets/nutribot-miniapp.svg', alt: 'NutriBot Mini App dashboard', caption: 'Mini App dashboard' },
        { src: '/assets/nutribot-flow.svg', alt: 'NutriBot n8n workflow automation', caption: 'Automation workflow' },
      ],
      links: [
        { type: 'github', url: 'https://github.com/tinkltos/nutribot', label: 'Source Code' },
        { type: 'demo', url: 'https://t.me/nutribot', label: 'Try Bot' },
      ],
      startDate: '2024-01',
      endDate: '2024-06',
    },
    {
      id: 'business-crm',
      name: 'Sport Life CRM',
      tagline: 'Custom CRM and web application',
      description: 'A business management platform with client management, pipeline tracking, and reporting.',
      problem: 'Small and medium businesses need CRM solutions that fit their workflows without enterprise complexity or cost.',
      contribution: 'Architected and built full-stack CRM with React/Angular frontend and Node.js/NestJS backend. Designed REST APIs, implemented PostgreSQL/MongoDB data models, built authentication, role-based access, and real-time notifications.',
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
        { src: '/assets/crm-dashboard.jpg', alt: 'Sport Life CRM dashboard', caption: 'Main dashboard' },
        { src: '/assets/crm-pipeline.svg', alt: 'Sport Life CRM pipeline view', caption: 'Sales pipeline' },
        { src: '/assets/crm-reports.svg', alt: 'Sport Life CRM reporting', caption: 'Analytics & reports' },
      ],
      links: [
        { type: 'github', url: 'https://github.com/tinkltos/sport-life-crm', label: 'Source Code' },
      ],
      startDate: '2023-03',
      endDate: '2023-12',
    },
    {
      id: 'local-ai-video-studio',
      name: 'Local AI Video Studio',
      tagline: 'Local AI video generation desktop app',
      description: 'A privacy-first desktop application for AI video generation running locally with ComfyUI integration, workflow management, and media library.',
      problem: 'Cloud AI video generation has privacy concerns, recurring costs, and requires internet. Local execution solves these but is complex to set up.',
      contribution: 'Building React frontend with Tauri, Python backend for ComfyUI orchestration, SQLite for local data, workflow queue management, media asset organization, and model management UI.',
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
        { type: 'github', url: 'https://github.com/tinkltos/local-ai-video-studio', label: 'Source Code' },
      ],
      startDate: '2024-07',
    },
  ],
};

// Skill categories - category names need localization, skill names stay in English (tech terms)
export const skillCategoriesLocalized: Record<'uk' | 'en', SkillCategory[]> = {
  uk: [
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
  ],
  en: [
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
  ],
};

// Localized experience
export const experienceLocalized: Record<'uk' | 'en', Experience[]> = {
  uk: [
    {
      id: 'exp-1',
      role: 'Frontend to Full Stack Developer',
      company: 'Sport Life CRM',
      location: 'Віддалено',
      type: 'full-time',
      startDate: '2022-01',
      endDate: '2024-12',
      current: false,
      description: 'CRM розробка, перехід від фронтенду до full-stack задач.',
      achievements: [
        'Архітектурував та розробив full-stack CRM з React/Angular фронтендом та Node.js/NestJS бекендом',
        'Проектував REST API, реалізував PostgreSQL/MongoDB моделі даних',
        'Побудував автентифікацію, ролеву модель доступу та real-time нотифікації',
        'Перейшов від фронтенд-розробки до full-stack розробки',
      ],
      technologies: ['React', 'Angular', 'TypeScript', 'Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'MongoDB', 'REST APIs', 'WebSockets', 'Docker'],
    },
    {
      id: 'exp-2',
      role: 'Full Stack & Backend Engineering',
      company: 'Software development',
      location: 'Віддалено',
      type: 'full-time',
      startDate: '2020-03',
      endDate: '2021-12',
      current: false,
      description: 'Node.js, NestJS, React, Angular, бази даних, REST API.',
      achievements: [
        'Розробив масштабовані бекенд-сервіси на Node.js та NestJS',
        'Побудував React та Angular фронтенд-застосунки',
        'Проектував та реалізував REST API',
        'Працював з PostgreSQL, MongoDB та Redis базами даних',
      ],
      technologies: ['Node.js', 'NestJS', 'Express.js', 'React', 'Angular', 'PostgreSQL', 'MongoDB', 'Redis', 'REST APIs', 'TypeScript'],
    },
    {
      id: 'exp-3',
      role: 'AI & Product Engineering',
      company: 'Independent projects',
      location: 'Віддалено',
      type: 'freelance',
      startDate: '2024-01',
      endDate: undefined,
      current: true,
      description: 'NutriBot, AI інтеграції, автоматизація та Local AI Video Studio.',
      achievements: [
        'Побудував NutriBot - Telegram асистент з AI розпізнаванням їжі',
        'Розробив n8n workflow автоматизаційні рішення',
        'Будую Local AI Video Studio - desktop app з приватністю першою на пріоритеті з ComfyUI інтеграцією',
        'AI API інтеграції (OpenAI, LangChain) та розробка Telegram ботів',
      ],
      technologies: ['TypeScript', 'Node.js', 'React', 'Python', 'FastAPI', 'OpenAI API', 'n8n', 'Telegram Bot API', 'ComfyUI', 'SQLite', 'Tauri'],
    },
    {
      id: 'exp-4',
      role: 'Software Engineering',
      company: "Bachelor's Degree",
      location: 'University',
      type: 'internship',
      startDate: '2014-09',
      endDate: '2018-06',
      current: false,
      description: 'Освіта у сфері програмної інженерії.',
      achievements: [
        'Фокус на програмній інженерії, алгоритмах та розподілених системах',
        'Основи Computer Science та практична розробка',
      ],
      technologies: ['Java', 'C++', 'Python', 'Algorithms', 'Data Structures', 'Distributed Systems'],
    },
  ],
  en: [
    {
      id: 'exp-1',
      role: 'Frontend to Full Stack Developer',
      company: 'Sport Life CRM',
      location: 'Remote',
      type: 'full-time',
      startDate: '2022-01',
      endDate: '2024-12',
      current: false,
      description: 'CRM development, transition from frontend to full-stack tasks.',
      achievements: [
        'Architected and developed full-stack CRM with React/Angular frontend and Node.js/NestJS backend',
        'Designed REST APIs, implemented PostgreSQL/MongoDB data models',
        'Built authentication, role-based access, and real-time notifications',
        'Transitioned from frontend-focused to full-stack development',
      ],
      technologies: ['React', 'Angular', 'TypeScript', 'Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'MongoDB', 'REST APIs', 'WebSockets', 'Docker'],
    },
    {
      id: 'exp-2',
      role: 'Full Stack & Backend Engineering',
      company: 'Software development',
      location: 'Remote',
      type: 'full-time',
      startDate: '2020-03',
      endDate: '2021-12',
      current: false,
      description: 'Node.js, NestJS, React, Angular, databases, REST APIs.',
      achievements: [
        'Developed scalable backend services with Node.js and NestJS',
        'Built React and Angular frontend applications',
        'Designed and implemented REST APIs',
        'Worked with PostgreSQL, MongoDB, and Redis databases',
      ],
      technologies: ['Node.js', 'NestJS', 'Express.js', 'React', 'Angular', 'PostgreSQL', 'MongoDB', 'Redis', 'REST APIs', 'TypeScript'],
    },
    {
      id: 'exp-3',
      role: 'AI & Product Engineering',
      company: 'Independent projects',
      location: 'Remote',
      type: 'freelance',
      startDate: '2024-01',
      endDate: undefined,
      current: true,
      description: 'NutriBot, AI integrations, automation, and Local AI Video Studio.',
      achievements: [
        'Built NutriBot - Telegram nutrition assistant with AI food recognition',
        'Developed n8n workflow automation solutions',
        'Building Local AI Video Studio - privacy-first desktop app with ComfyUI integration',
        'AI API integrations (OpenAI, LangChain) and Telegram bot development',
      ],
      technologies: ['TypeScript', 'Node.js', 'React', 'Python', 'FastAPI', 'OpenAI API', 'n8n', 'Telegram Bot API', 'ComfyUI', 'SQLite', 'Tauri'],
    },
    {
      id: 'exp-4',
      role: 'Software Engineering',
      company: "Bachelor's Degree",
      location: 'University',
      type: 'internship',
      startDate: '2014-09',
      endDate: '2018-06',
      current: false,
      description: 'Software engineering education.',
      achievements: [
        'Focus on software engineering, algorithms, and distributed systems',
        'Computer Science fundamentals and practical development',
      ],
      technologies: ['Java', 'C++', 'Python', 'Algorithms', 'Data Structures', 'Distributed Systems'],
    },
  ],
};

// Localized education
export const educationLocalized: Record<'uk' | 'en', Education[]> = {
  uk: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Science',
      field: 'Computer Science / Software Engineering',
      institution: 'University',
      location: 'Віддалено',
      startDate: '2014-09',
      endDate: '2018-06',
      current: false,
      description: 'Фокус на програмній інженерії, алгоритмах та розподілених системах.',
    },
  ],
  en: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Science',
      field: 'Computer Science / Software Engineering',
      institution: 'University',
      location: 'Remote',
      startDate: '2014-09',
      endDate: '2018-06',
      current: false,
      description: 'Focus on software engineering, algorithms, and distributed systems.',
    },
  ],
};

// Localized languages
export const languagesLocalized: Record<'uk' | 'en', Language[]> = {
  uk: [
    { name: 'Англійська', level: 'вільно' },
    { name: 'Українська', level: 'рідна' },
    { name: 'Російська', level: 'вільно' },
  ],
  en: [
    { name: 'English', level: 'fluent' },
    { name: 'Ukrainian', level: 'native' },
    { name: 'Russian', level: 'fluent' },
  ],
};

// Certifications - keep in English as they are proper names
export const certifications = [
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

// Localized site config
type SiteConfig = {
  siteName: string;
  siteUrl: string;
  title: string;
  description: string;
  ogImage: string;
  favicon: string;
};

export const siteConfigLocalized: Record<'uk' | 'en', SiteConfig> = {
  uk: {
    siteName: 'Тарас Литвинський — Full Stack розробник та інженер AI-автоматизації',
    siteUrl: 'https://taras.dev',
    title: 'Тарас Литвинський | Full Stack розробник та інженер AI-автоматизації',
    description: 'Full Stack розробник та інженер AI-автоматизації, що створює вебзастосунки, серверні системи та AI-продукти.',
    ogImage: '/assets/og-image.jpg',
    favicon: '/favicon.ico',
  },
  en: {
    siteName: 'Taras Lytvynskyi — Full Stack Developer & AI Automation Engineer',
    siteUrl: 'https://taras.dev',
    title: 'Taras Lytvynskyi | Full Stack Developer & AI Automation Engineer',
    description: 'Full Stack Developer & AI Automation Engineer building web applications, backend systems, and AI products.',
    ogImage: '/assets/og-image.jpg',
    favicon: '/favicon.ico',
  },
};

// Localized CV summary
export const cvSummaryLocalized: Record<'uk' | 'en', string> = {
  uk: 'Full Stack розробник та інженер AI-автоматизації з 5+ роками досвіду створення продакшн вебзастосунків, серверних систем та AI-автоматизації. Експерт у React, Node.js, TypeScript та PostgreSQL з глибокою експертизою в n8n workflow automation, розробці Telegram Bot та AI API інтеграціях. Доказаний досвід доставки складних проєктів від архітектури до деплойменту.',
  en: 'Full Stack Developer & AI Automation Engineer with 5+ years of experience building production web applications, backend systems, and AI automation. Expert in React, Node.js, TypeScript, and PostgreSQL with deep expertise in n8n workflow automation, Telegram Bot development, and AI API integrations. Track record of delivering complex projects from architecture to deployment.',
};

// Hook to get localized personal info
export function usePersonalInfo() {
  const { locale } = useTranslation();
  return personalInfoLocalized[locale];
}

// Hook to get localized projects
export function useProjects() {
  const { locale } = useTranslation();
  return projectsLocalized[locale];
}

// Hook to get localized skill categories
export function useSkillCategories() {
  const { locale } = useTranslation();
  return skillCategoriesLocalized[locale];
}

// Hook to get localized experience
export function useExperience() {
  const { locale } = useTranslation();
  return experienceLocalized[locale];
}

// Hook to get localized education
export function useEducation() {
  const { locale } = useTranslation();
  return educationLocalized[locale];
}

// Hook to get localized languages
export function useLanguages() {
  const { locale } = useTranslation();
  return languagesLocalized[locale];
}

// Hook to get localized site config
export function useSiteConfig() {
  const { locale } = useTranslation();
  return siteConfigLocalized[locale];
}

// Hook to get localized CV summary
export function useCVSummary() {
  const { locale } = useTranslation();
  return cvSummaryLocalized[locale];
}