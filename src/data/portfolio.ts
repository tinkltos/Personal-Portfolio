import type { PersonalInfo, Project, SkillCategory, Experience, Education, Language } from '../types';
import { useTranslation } from '../i18n';

type LocalizedString = { uk: string; en: string };

export function getLocalized<T extends LocalizedString>(value: T, locale: 'uk' | 'en'): string {
  return value[locale];
}

export const personalInfoLocalized: Record<'uk' | 'en', PersonalInfo> = {
  uk: {
    name: 'Тарас Литвинський',
    headline: 'Full Stack розробник та інженер AI-автоматизації',
    subtitle:
      'Створюю вебзастосунки, серверні системи та AI-продукти. Спеціалізуюся на лаконічних продуктових інтерфейсах, надійних API на TypeScript і Node.js та практичній автоматизації за допомогою штучного інтелекту.',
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
    subtitle:
      'Building web applications, backend systems, and AI products. Focused on clean product interfaces, resilient TypeScript & Node.js APIs, and practical AI automation.',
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

export const projectsLocalized: Record<'uk' | 'en', Project[]> = {
  uk: [
    {
      id: 'nutribot',
      name: 'NutriBot',
      tagline: 'Telegram-асистент для харчування з AI-розпізнаванням їжі',
      description:
        'Бот для трекінгу харчування, що ідентифікує страви з фото, розраховує калорії й макронутрієнти та керує підписками через Telegram Stars.',
      problem:
        'Відстеження харчування є марудним і неточним, особливо коли їси поза домом або готуєш складні страви.',
      contribution:
        'Full-stack розробка: Telegram Bot API, фронтенд Mini App, AI-пайплайн розпізнавання зображень, автоматизація в n8n, схема PostgreSQL/Supabase та інтеграція оплат Telegram Stars.',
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
        {
          src: '/assets/nutribot-hero.jpg',
          alt: 'Головний інтерфейс NutriBot з розпізнаванням їжі',
          caption: 'Головний інтерфейс бота',
        },
        {
          src: '/assets/nutribot-miniapp.svg',
          alt: 'NutriBot Mini App дашборд',
          caption: 'Дашборд Mini App',
        },
        {
          src: '/assets/nutribot-flow.svg',
          alt: 'NutriBot n8n workflow автоматизація',
          caption: 'Автоматизація процесів',
        },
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
      tagline: 'Кастомна CRM та вебзастосунок',
      description:
        'Платформа управління бізнесом із веденням клієнтів, відстеженням воронки продажів та аналітичними звітами.',
      problem:
        'Малий та середній бізнес потребують CRM-рішень, що відповідають їхнім процесам без ентерпрайз-складності та зайвих витрат.',
      contribution:
        'Спроєктував і побудував full-stack CRM з фронтендом на React/Angular та бекендом на Node.js/NestJS. Розробив REST API, моделі даних PostgreSQL/MongoDB, автентифікацію, RBAC та real-time сповіщення.',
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
        {
          src: '/assets/crm-dashboard.jpg',
          alt: 'Sport Life CRM дашборд',
          caption: 'Головний дашборд',
        },
        {
          src: '/assets/crm-pipeline.svg',
          alt: 'Sport Life CRM воронка продажів',
          caption: 'Воронка продажів',
        },
        {
          src: '/assets/crm-reports.svg',
          alt: 'Sport Life CRM звіти',
          caption: 'Аналітика та звіти',
        },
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
      tagline: 'Десктопний застосунок для локальної AI-генерації відео',
      description:
        'Десктопний застосунок із пріоритетом приватності для AI-генерації відео, що працює локально з інтеграцією ComfyUI, керуванням процесами та медіабібліотекою.',
      problem:
        'Хмарна AI-генерація відео створює ризики приватності, вимагає регулярних витрат і постійного інтернету. Локальний запуск вирішує це, але складний у налаштуванні.',
      contribution:
        'Розробляю React-фронтенд на Tauri, Python-бекенд для оркестрації ComfyUI, SQLite для локального сховища, чергу задач, організацію медіаасетів та інтерфейс керування моделями.',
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
        {
          src: '/assets/ai-video-studio.jpg',
          alt: 'Інтерфейс Local AI Video Studio',
          caption: 'У розробці',
        },
      ],
      links: [
        {
          type: 'github',
          url: 'https://github.com/tinkltos/local-ai-video-studio',
          label: 'Вихідний код',
        },
      ],
      startDate: '2024-07',
    },
  ],
  en: [
    {
      id: 'nutribot',
      name: 'NutriBot',
      tagline: 'Telegram nutrition assistant with AI food recognition',
      description:
        'A nutrition tracking bot that identifies food from photos, calculates calories and macronutrients, and handles subscriptions via Telegram Stars.',
      problem:
        'Tracking nutrition from meals is tedious and inaccurate, especially when eating out or cooking complex dishes.',
      contribution:
        'Full-stack development: Telegram Bot API, Mini App frontend, AI image recognition pipeline, n8n workflow automation, PostgreSQL/Supabase schema, and Telegram Stars payment integration.',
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
        {
          src: '/assets/nutribot-hero.jpg',
          alt: 'NutriBot main interface showing food recognition',
          caption: 'Main bot interface',
        },
        {
          src: '/assets/nutribot-miniapp.svg',
          alt: 'NutriBot Mini App dashboard',
          caption: 'Mini App dashboard',
        },
        {
          src: '/assets/nutribot-flow.svg',
          alt: 'NutriBot n8n workflow automation',
          caption: 'Automation workflow',
        },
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
      description:
        'A business management platform with client management, pipeline tracking, and reporting.',
      problem:
        'Small and medium businesses need CRM solutions that fit their workflows without enterprise complexity or cost.',
      contribution:
        'Architected and built full-stack CRM with React/Angular frontend and Node.js/NestJS backend. Designed REST APIs, implemented PostgreSQL/MongoDB data models, built authentication, role-based access, and real-time notifications.',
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
        {
          src: '/assets/crm-dashboard.jpg',
          alt: 'Sport Life CRM dashboard',
          caption: 'Main dashboard',
        },
        {
          src: '/assets/crm-pipeline.svg',
          alt: 'Sport Life CRM pipeline view',
          caption: 'Sales pipeline',
        },
        {
          src: '/assets/crm-reports.svg',
          alt: 'Sport Life CRM reporting',
          caption: 'Analytics & reports',
        },
      ],
      links: [
        {
          type: 'github',
          url: 'https://github.com/tinkltos/sport-life-crm',
          label: 'Source Code',
        },
      ],
      startDate: '2023-03',
      endDate: '2023-12',
    },
    {
      id: 'local-ai-video-studio',
      name: 'Local AI Video Studio',
      tagline: 'Local AI video generation desktop app',
      description:
        'A privacy-first desktop application for AI video generation running locally with ComfyUI integration, workflow management, and media library.',
      problem:
        'Cloud AI video generation has privacy concerns, recurring costs, and requires internet. Local execution solves these but is complex to set up.',
      contribution:
        'Building React frontend with Tauri, Python backend for ComfyUI orchestration, SQLite for local data, workflow queue management, media asset organization, and model management UI.',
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
        {
          src: '/assets/ai-video-studio.jpg',
          alt: 'Local AI Video Studio interface',
          caption: 'Work in progress',
        },
      ],
      links: [
        {
          type: 'github',
          url: 'https://github.com/tinkltos/local-ai-video-studio',
          label: 'Source Code',
        },
      ],
      startDate: '2024-07',
    },
  ],
};

export const skillCategoriesLocalized: Record<'uk' | 'en', SkillCategory[]> = {
  uk: [
    {
      id: 'frontend',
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
      id: 'backend',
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
      id: 'database',
      category: 'Бази даних',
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
      id: 'aiAutomation',
      category: 'AI та автоматизація',
      skills: [
        { name: 'AI API інтеграції', level: 'advanced', years: 2 },
        { name: 'n8n', level: 'expert', years: 2 },
        { name: 'Telegram-боти', level: 'expert', years: 3 },
        { name: 'Автоматизація процесів', level: 'expert', years: 3 },
        { name: 'ComfyUI', level: 'advanced', years: 1 },
        { name: 'OpenAI API', level: 'advanced', years: 2 },
        { name: 'LangChain', level: 'intermediate', years: 1 },
      ],
    },
  ],
  en: [
    {
      id: 'frontend',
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
      id: 'backend',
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
      id: 'database',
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
      id: 'aiAutomation',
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

export const experienceLocalized: Record<'uk' | 'en', Experience[]> = {
  uk: [
    {
      id: 'exp-1',
      role: 'Frontend → Full Stack розробник',
      company: 'Sport Life CRM',
      location: 'Віддалено',
      type: 'full-time',
      startDate: '2022-01',
      endDate: '2024-12',
      current: false,
      description: 'Розробка CRM-платформи, перехід від фронтенду до комплексних full-stack задач.',
      achievements: [
        'Спроєктував та розробив full-stack CRM із фронтендом на React/Angular та бекендом на Node.js/NestJS',
        'Розробив REST API та реалізував моделі даних у PostgreSQL/MongoDB',
        'Побудував автентифікацію, рольову модель доступу (RBAC) та real-time сповіщення',
        'Перейшов від фронтенд-фокусу до повної full-stack розробки',
      ],
      technologies: [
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
    },
    {
      id: 'exp-2',
      role: 'Full Stack та Backend інженер',
      company: 'Комерційна розробка ПЗ',
      location: 'Віддалено',
      type: 'full-time',
      startDate: '2020-03',
      endDate: '2021-12',
      current: false,
      description: 'Node.js, NestJS, React, Angular, бази даних та REST API.',
      achievements: [
        'Розробляв масштабовані серверні сервіси на Node.js та NestJS',
        'Створював клієнтські вебзастосунки на React та Angular',
        'Проєктував та документував REST API',
        'Працював із PostgreSQL, MongoDB та Redis',
      ],
      technologies: [
        'Node.js',
        'NestJS',
        'Express.js',
        'React',
        'Angular',
        'PostgreSQL',
        'MongoDB',
        'Redis',
        'REST APIs',
        'TypeScript',
      ],
    },
    {
      id: 'exp-3',
      role: 'AI та продуктовий інженер',
      company: 'Незалежні проєкти',
      location: 'Віддалено',
      type: 'freelance',
      startDate: '2024-01',
      endDate: undefined,
      current: true,
      description: 'NutriBot, AI-інтеграції, автоматизація бізнес-процесів та Local AI Video Studio.',
      achievements: [
        'Створив NutriBot — Telegram-асистента з AI-розпізнаванням страв',
        'Розробив рішення для автоматизації робочих процесів на базі n8n',
        'Розробляю Local AI Video Studio — десктопний застосунок із пріоритетом приватності та інтеграцією ComfyUI',
        'Інтегрував AI API (OpenAI, LangChain) та створював продакшн Telegram-ботів',
      ],
      technologies: [
        'TypeScript',
        'Node.js',
        'React',
        'Python',
        'FastAPI',
        'OpenAI API',
        'n8n',
        'Telegram Bot API',
        'ComfyUI',
        'SQLite',
        'Tauri',
      ],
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
      technologies: [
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
      technologies: [
        'Node.js',
        'NestJS',
        'Express.js',
        'React',
        'Angular',
        'PostgreSQL',
        'MongoDB',
        'Redis',
        'REST APIs',
        'TypeScript',
      ],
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
      technologies: [
        'TypeScript',
        'Node.js',
        'React',
        'Python',
        'FastAPI',
        'OpenAI API',
        'n8n',
        'Telegram Bot API',
        'ComfyUI',
        'SQLite',
        'Tauri',
      ],
    },
  ],
};

export const educationLocalized: Record<'uk' | 'en', Education[]> = {
  uk: [
    {
      id: 'edu-1',
      degree: 'Бакалавр наук',
      field: 'Комп’ютерні науки / Програмна інженерія',
      institution: 'Університет',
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

export const cvSummaryLocalized: Record<'uk' | 'en', string> = {
  uk: 'Full Stack розробник та інженер AI-автоматизації з 5+ роками досвіду створення продакшн вебзастосунків, серверних систем та AI-автоматизації. Експерт у React, Node.js, TypeScript і PostgreSQL з глибокою практикою в n8n workflow automation, розробці Telegram-ботів та інтеграціях AI API. Підтверджений досвід реалізації складних проєктів від архітектури до продакшну.',
  en: 'Full Stack Developer & AI Automation Engineer with 5+ years of experience building production web applications, backend systems, and AI automation. Expert in React, Node.js, TypeScript, and PostgreSQL with deep expertise in n8n workflow automation, Telegram Bot development, and AI API integrations. Track record of delivering complex projects from architecture to deployment.',
};

export function usePersonalInfo() {
  const { locale } = useTranslation();
  return personalInfoLocalized[locale];
}

export function useProjects() {
  const { locale } = useTranslation();
  return projectsLocalized[locale];
}

export function useSkillCategories() {
  const { locale } = useTranslation();
  return skillCategoriesLocalized[locale];
}

export function useExperience() {
  const { locale } = useTranslation();
  return experienceLocalized[locale];
}

export function useEducation() {
  const { locale } = useTranslation();
  return educationLocalized[locale];
}

export function useLanguages() {
  const { locale } = useTranslation();
  return languagesLocalized[locale];
}

export function useCVSummary() {
  const { locale } = useTranslation();
  return cvSummaryLocalized[locale];
}
