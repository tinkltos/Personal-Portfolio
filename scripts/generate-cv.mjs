import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

// Read translations from JSON file
const cvTranslations = JSON.parse(readFileSync(join(process.cwd(), 'scripts', 'cv-translations.json'), 'utf-8'));

// Resolve a localized field: plain strings pass through, { uk, en } objects are picked by lang.
const L = (value, lang) => (value && typeof value === 'object' ? value[lang] : value);

// Content mirrors src/data/portfolio.ts so the site and the CV never drift apart.
// Only truthful, verifiable information is included (placeholder education and
// unverifiable certifications were removed during the production-readiness audit).
const cvData = {
  personalInfo: {
    name: { uk: 'Тарас Литвинський', en: 'Taras Lytvynskyi' },
    headline: { uk: 'Full Stack розробник та інженер AI-автоматизації', en: 'Full Stack Developer & AI Automation Engineer' },
    subtitle: { uk: 'Створюю вебзастосунки, серверні системи та AI-продукти. Спеціалізуюся на лаконічних продуктових інтерфейсах, надійних API на TypeScript і Node.js та практичній автоматизації за допомогою штучного інтелекту.', en: 'Building web applications, backend systems, and AI products.' },
    email: 'lytvynskyi.t@gmail.com',
    location: { uk: 'Віддалено', en: 'Remote' },
    availability: { uk: 'Відкритий до пропозицій', en: 'Open to opportunities' },
  },
  summary: {
    uk: 'Full Stack розробник та інженер AI-автоматизації з 5+ роками досвіду створення продакшн вебзастосунків, серверних систем та AI-автоматизації. Експерт у React, Node.js, TypeScript і PostgreSQL з глибокою практикою в n8n workflow automation, розробці Telegram-ботів та інтеграціях AI API. Підтверджений досвід реалізації складних проєктів від архітектури до продакшну.',
    en: 'Full Stack Developer & AI Automation Engineer with 5+ years of experience building production web applications, backend systems, and AI automation. Expert in React, Node.js, TypeScript, and PostgreSQL with deep expertise in n8n workflow automation, Telegram Bot development, and AI API integrations. Track record of delivering complex projects from architecture to deployment.',
  },
  experience: [
    {
      id: 'exp-1',
      role: { uk: 'Frontend → Full Stack розробник', en: 'Frontend to Full Stack Developer' },
      company: { uk: 'Sport Life CRM', en: 'Sport Life CRM' },
      location: { uk: 'Віддалено', en: 'Remote' },
      startDate: '2022-01',
      endDate: '2024-12',
      current: false,
      description: {
        uk: 'Розробка CRM-платформи, перехід від фронтенду до комплексних full-stack задач.',
        en: 'CRM development, transition from frontend to full-stack tasks.',
      },
      achievements: {
        uk: [
          'Спроєктував та розробив full-stack CRM із фронтендом на React/Angular та бекендом на Node.js/NestJS',
          'Розробив REST API та реалізував моделі даних у PostgreSQL/MongoDB',
          'Побудував автентифікацію, рольову модель доступу (RBAC) та real-time сповіщення',
          'Перейшов від фронтенд-фокусу до повної full-stack розробки',
        ],
        en: [
          'Architected and developed full-stack CRM using React/Angular frontend with Node.js/NestJS backend',
          'Designed REST APIs, implemented PostgreSQL/MongoDB data models',
          'Built authentication, role-based access, and real-time notifications',
          'Transitioned from frontend to full-stack development',
        ],
      },
      technologies: ['React', 'Angular', 'TypeScript', 'Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'MongoDB', 'REST APIs', 'WebSockets', 'Docker'],
    },
    {
      id: 'exp-2',
      role: { uk: 'Full Stack та Backend інженер', en: 'Full Stack & Backend Engineering' },
      company: { uk: 'Комерційна розробка ПЗ', en: 'Software development' },
      location: { uk: 'Віддалено', en: 'Remote' },
      startDate: '2020-03',
      endDate: '2021-12',
      current: false,
      description: {
        uk: 'Node.js, NestJS, React, Angular, бази даних та REST API.',
        en: 'Node.js, NestJS, React, Angular, databases, REST APIs.',
      },
      achievements: {
        uk: [
          'Розробляв масштабовані серверні сервіси на Node.js та NestJS',
          'Створював клієнтські вебзастосунки на React та Angular',
          'Проєктував та документував REST API',
          'Працював із PostgreSQL, MongoDB та Redis',
        ],
        en: [
          'Developed scalable backend services with Node.js and NestJS',
          'Built React and Angular frontend applications',
          'Designed and implemented REST APIs',
          'Worked with PostgreSQL, MongoDB, and Redis databases',
        ],
      },
      technologies: ['Node.js', 'NestJS', 'Express.js', 'React', 'Angular', 'PostgreSQL', 'MongoDB', 'Redis', 'REST APIs', 'TypeScript'],
    },
    {
      id: 'exp-3',
      role: { uk: 'AI та продуктовий інженер', en: 'AI & Product Engineering' },
      company: { uk: 'Незалежні проєкти', en: 'Independent projects' },
      location: { uk: 'Віддалено', en: 'Remote' },
      startDate: '2024-01',
      endDate: undefined,
      current: true,
      description: {
        uk: 'NutriBot, AI-інтеграції, автоматизація бізнес-процесів та Local AI Video Studio.',
        en: 'NutriBot, AI integrations, automation and Local AI Video Studio.',
      },
      achievements: {
        uk: [
          'Створив NutriBot — Telegram-асистента з AI-розпізнаванням страв',
          'Розробив рішення для автоматизації робочих процесів на базі n8n',
          'Розробляю Local AI Video Studio — десктопний застосунок із пріоритетом приватності та інтеграцією ComfyUI',
          'Інтегрував AI API (OpenAI, LangChain) та створював продакшн Telegram-ботів',
        ],
        en: [
          'Built NutriBot - AI-powered Telegram nutrition assistant with food recognition',
          'Developed n8n workflow automation solutions',
          'Building Local AI Video Studio - privacy-first desktop app with ComfyUI integration',
          'AI API integrations (OpenAI, LangChain) and Telegram bot development',
        ],
      },
      technologies: ['TypeScript', 'Node.js', 'React', 'Python', 'FastAPI', 'OpenAI API', 'n8n', 'Telegram Bot API', 'ComfyUI', 'SQLite', 'Tauri'],
    },
  ],
  // Placeholder education removed: no verifiable institution/degree available.
  education: [],
  skills: [
    {
      category: { uk: 'Frontend', en: 'Frontend' },
      skills: [
        { name: 'React' },
        { name: 'Angular' },
        { name: 'TypeScript' },
        { name: 'JavaScript' },
        { name: 'HTML/CSS' },
        { name: 'Tailwind CSS' },
        { name: 'Framer Motion' },
        { name: 'Vite' },
      ],
    },
    {
      category: { uk: 'Backend', en: 'Backend' },
      skills: [
        { name: 'Node.js' },
        { name: 'NestJS' },
        { name: 'Express.js' },
        { name: 'FastAPI' },
        { name: 'REST APIs' },
        { name: 'GraphQL' },
        { name: 'WebSockets' },
        { name: 'Docker' },
      ],
    },
    {
      category: { uk: 'Бази даних', en: 'Database' },
      skills: [
        { name: 'PostgreSQL' },
        { name: 'MongoDB' },
        { name: 'SQLite' },
        { name: 'Redis' },
        { name: 'Supabase' },
        { name: 'Prisma' },
        { name: 'TypeORM' },
      ],
    },
    {
      category: { uk: 'AI та автоматизація', en: 'AI & Automation' },
      skills: [
        { name: { uk: 'AI API інтеграції', en: 'AI API Integrations' } },
        { name: 'n8n' },
        { name: { uk: 'Telegram-боти', en: 'Telegram Bots' } },
        { name: { uk: 'Автоматизація процесів', en: 'Workflow Automation' } },
        { name: 'ComfyUI' },
        { name: 'OpenAI API' },
        { name: 'LangChain' },
      ],
    },
  ],
  projects: [
    {
      id: 'nutribot',
      name: 'NutriBot',
      tagline: {
        uk: 'Telegram-асистент для харчування з AI-розпізнаванням їжі',
        en: 'Telegram nutrition assistant with AI food recognition',
      },
      description: {
        uk: 'Бот для трекінгу харчування, що ідентифікує страви з фото, розраховує калорії й макронутрієнти та керує підписками через Telegram Stars.',
        en: 'A nutrition tracking bot that identifies food from photos, calculates calories and macronutrients, and handles subscriptions via Telegram Stars.',
      },
      techStack: ['TypeScript', 'Node.js', 'Telegraf', 'React', 'Telegram Mini Apps', 'OpenAI Vision API', 'n8n', 'PostgreSQL', 'Supabase', 'Telegram Stars API'],
      featured: true,
    },
    {
      id: 'business-crm',
      name: 'Sport Life CRM',
      tagline: { uk: 'Кастомна CRM та вебзастосунок', en: 'Custom CRM and web application' },
      description: {
        uk: 'Платформа управління бізнесом із веденням клієнтів, відстеженням воронки продажів та аналітичними звітами.',
        en: 'A business management platform with client management, pipeline tracking, and reporting.',
      },
      techStack: ['React', 'Angular', 'TypeScript', 'Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'MongoDB', 'REST APIs', 'WebSockets', 'Docker'],
      featured: true,
    },
    {
      id: 'local-ai-video-studio',
      name: 'Local AI Video Studio',
      tagline: { uk: 'Десктопний застосунок для локальної AI-генерації відео', en: 'Local AI video generation desktop app' },
      description: {
        uk: 'Десктопний застосунок із пріоритетом приватності для AI-генерації відео, що працює локально з інтеграцією ComfyUI, керуванням процесами та медіабібліотекою.',
        en: 'A privacy-first desktop application for AI video generation running locally with ComfyUI integration, workflow management, and media library.',
      },
      techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'ComfyUI', 'SQLite', 'FFmpeg', 'WebSockets', 'Tauri'],
      featured: true,
    },
  ],
  languages: [
    { name: { uk: 'Англійська', en: 'English' }, level: { uk: 'вільно', en: 'fluent' } },
    { name: { uk: 'Українська', en: 'Ukrainian' }, level: { uk: 'рідна', en: 'native' } },
    { name: { uk: 'Російська', en: 'Russian' }, level: { uk: 'вільно', en: 'fluent' } },
  ],
  // Unverifiable certification claims removed (no credential IDs / verifiable URLs).
  certifications: [],
};

function formatDate(dateStr, lang = 'en') {
  const locale = lang === 'uk' ? 'uk-UA' : 'en-US';
  const [year, month] = dateStr.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function generateInlineList(label, items, labelColor = 'var(--color-medium)', itemColor = 'var(--color-accent)', itemClass = '') {
  if (!items || !items.length) return '';
  const labelHtml = label ? `<span class="cv-inline-list__label">${escapeHtml(label)}</span>` : '';
  const itemsHtml = items.map(item =>
    `<span class="cv-inline-list__item ${itemClass}">${escapeHtml(item)}</span>`
  ).join('');
  return `
    <div class="cv-inline-list">
      ${labelHtml}
      <span class="cv-inline-list__items">${itemsHtml}</span>
    </div>
  `;
}

function generateCVHtml(data, t, lang) {
  const name = L(data.personalInfo.name, lang);
  const headline = L(data.personalInfo.headline, lang);
  const subtitle = L(data.personalInfo.subtitle, lang);

  // Header
  const contacts = [
    `${t.cv.email}: ${data.personalInfo.email}`,
    `${t.cv.location}: ${L(data.personalInfo.location, lang)}`,
    `GitHub: github.com/tinkltos`,
    `LinkedIn: linkedin.com/in/tinkltos`,
  ].map(c => `<span class="cv-header__contact">${escapeHtml(c)}</span>`).join('');

  // Experience
  const experienceHtml = data.experience.map(job => {
    const achievements = L(job.achievements, lang);
    const achievementsHtml = achievements && achievements.length
      ? `<ul class="cv-experience__achievements">${achievements.map(a => `<li>${escapeHtml(a)}</li>`).join('')}</ul>`
      : '';
    const technologiesHtml = job.technologies && job.technologies.length
      ? generateInlineList(`${t.cv.technologies}: `, job.technologies, 'var(--color-medium)', 'var(--color-accent)')
      : '';
    const dateRange = `${formatDate(job.startDate, lang)} \u2013 ${job.endDate ? formatDate(job.endDate, lang) : t.cv.present}`;

    return `
      <div class="cv-experience-item">
        <div class="cv-experience__role">${escapeHtml(L(job.role, lang))}</div>
        <div class="cv-experience__meta">
          <span>${escapeHtml(L(job.company, lang))}</span>
          <span>\u2022</span>
          <span>${escapeHtml(L(job.location, lang))}</span>
          <span class="cv-experience__date">${dateRange}</span>
        </div>
        <p class="cv-experience__description">${escapeHtml(L(job.description, lang))}</p>
        ${achievementsHtml}
        ${technologiesHtml}
      </div>
    `;
  }).join('');

  // Education (rendered only when real, verifiable entries exist)
  const educationHtml = data.education.map(edu => {
    const dateRange = `${formatDate(edu.startDate, lang)} \u2013 ${edu.endDate ? formatDate(edu.endDate, lang) : t.cv.present}`;
    const descHtml = edu.description ? `<p class="cv-education__description">${escapeHtml(L(edu.description, lang))}</p>` : '';
    return `
      <div class="cv-education-item">
        <div class="cv-education__degree">${escapeHtml(L(edu.degree, lang))} ${escapeHtml(t.cv.degreeConnector)} ${escapeHtml(L(edu.field, lang))}</div>
        <div class="cv-education__meta">
          <span>${escapeHtml(L(edu.institution, lang))}</span>
          <span>\u2022</span>
          <span>${escapeHtml(L(edu.location, lang))}</span>
          <span class="cv-education__date">${dateRange}</span>
        </div>
        ${descHtml}
      </div>
    `;
  }).join('');

  // Skills
  const skillsHtml = data.skills.map(category => {
    const skillNames = category.skills.map(s => L(s.name, lang));
    return `
      <div class="cv-skills-category">
        <div class="cv-skills-category__title">${escapeHtml(L(category.category, lang))}</div>
        ${generateInlineList('', skillNames, 'var(--color-dark)', 'var(--color-dark)', 'cv-inline-list__item--dark')}
      </div>
    `;
  }).join('');

  // Projects
  const featuredProjects = data.projects.filter(p => p.featured);
  const projectsHtml = featuredProjects.map(project => `
    <div class="cv-project">
      <div class="cv-project__name">${escapeHtml(project.name)}</div>
      <div class="cv-project__tagline">${escapeHtml(L(project.tagline, lang))}</div>
      <p class="cv-project__description">${escapeHtml(L(project.description, lang))}</p>
      ${generateInlineList(`${t.cv.technologies}: `, project.techStack, 'var(--color-medium)', 'var(--color-accent)')}
    </div>
  `).join('');

  // Languages
  const languagesHtml = data.languages.map(l => `${escapeHtml(L(l.name, lang))} (${escapeHtml(L(l.level, lang))})`).join(', ');

  // Certifications (rendered only when verifiable credentials exist)
  const certificationsHtml = data.certifications.map(cert => `
    <div class="cv-certification-item">
      <div class="cv-certification__name">${escapeHtml(cert.name)}</div>
      <div class="cv-certification__meta">${escapeHtml(cert.issuer)} \u2022 ${formatDate(cert.date, lang)}</div>
    </div>
  `).join('');

  // Footer
  const footerDate = new Date().toLocaleDateString(lang === 'uk' ? 'uk-UA' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const footerText = `${t.cv.generatedOn} ${footerDate} \u2022 ${name} \u2022 ${data.personalInfo.email}`;

  const educationSection = data.education.length
    ? `
    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.education}</h2>
      ${educationHtml}
    </section>`
    : '';

  const certificationsSection = data.certifications.length
    ? `
    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.certifications}</h2>
      ${certificationsHtml}
    </section>`
    : '';

  return `
    <header class="cv-header">
      <h1 class="cv-header__name">${escapeHtml(name)}</h1>
      <div class="cv-header__headline">${escapeHtml(headline)}</div>
      <p class="cv-header__subtitle">${escapeHtml(subtitle)}</p>
      <div class="cv-header__contacts">${contacts}</div>
    </header>

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.professionalSummary}</h2>
      <p>${escapeHtml(L(data.summary, lang))}</p>
    </section>

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.professionalExperience}</h2>
      ${experienceHtml}
    </section>
    ${educationSection}

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.technicalSkills}</h2>
      ${skillsHtml}
    </section>

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.featuredProjects}</h2>
      ${projectsHtml}
    </section>

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.languages}</h2>
      <p>${languagesHtml}</p>
    </section>
    ${certificationsSection}

    <footer class="cv-footer">
      ${footerText}
    </footer>
  `;
}

async function generateCV(lang = 'uk') {
  const t = cvTranslations[lang];
  console.log(`Generating CV PDF (${lang})...`);
  
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Read the HTML template
  const templatePath = join(process.cwd(), 'scripts', 'cv-template.html');
  let htmlTemplate = readFileSync(templatePath, 'utf-8');

  // Generate CV HTML content
  const cvHtml = generateCVHtml(cvData, t, lang);

  // Inject CV HTML into template
  htmlTemplate = htmlTemplate.replace(
    '<div class="cv-document" id="cv-document">',
    `<div class="cv-document" id="cv-document">${cvHtml}`
  );

  // Set content and wait for fonts
  await page.setContent(htmlTemplate, {
    waitUntil: 'networkidle',
    timeout: 30000
  });

  // Wait for fonts to load
  await page.evaluateHandle(() => document.fonts.ready);

  // Small delay to ensure rendering is complete
  await page.waitForTimeout(500);

  // Generate PDF
  console.log(`Generating PDF (${lang})...`);
  const pdfBuffer = await page.pdf({
    format: 'A4',
    margin: {
      top: '15mm',
      right: '16mm',
      bottom: '15mm',
      left: '16mm'
    },
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
  });

  await browser.close();
  return pdfBuffer;
}

async function main() {
  try {
    const lang = process.argv[2] || 'both';
    const publicDir = join(process.cwd(), 'public');
    mkdirSync(publicDir, { recursive: true });

    if (lang === 'uk' || lang === 'both') {
      const ukPdfBuffer = await generateCV('uk');
      const ukOutputPath = join(publicDir, 'cv.pdf');
      writeFileSync(ukOutputPath, ukPdfBuffer);
      console.log(`Ukrainian CV generated successfully at ${ukOutputPath}`);
      console.log(`Size: ${(ukPdfBuffer.length / 1024).toFixed(1)} KB`);
    }

    if (lang === 'en' || lang === 'both') {
      const enPdfBuffer = await generateCV('en');
      const enOutputPath = join(publicDir, 'cv-en.pdf');
      writeFileSync(enOutputPath, enPdfBuffer);
      console.log(`English CV generated successfully at ${enOutputPath}`);
      console.log(`Size: ${(enPdfBuffer.length / 1024).toFixed(1)} KB`);
    }
  } catch (error) {
    console.error('Failed to generate CV:', error);
    process.exit(1);
  }
}

main();