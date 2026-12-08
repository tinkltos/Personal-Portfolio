import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

// Read translations from JSON file
const cvTranslations = JSON.parse(readFileSync(join(process.cwd(), 'scripts', 'cv-translations.json'), 'utf-8'));

const cvData = {
  personalInfo: {
    name: { uk: 'Тарас Литвинський', en: 'Taras Lytvynskyi' },
    headline: { uk: 'Full Stack розробник та інженер AI-автоматизації', en: 'Full Stack Developer & AI Automation Engineer' },
    subtitle: { uk: 'Створюю вебзастосунки, серверні системи та AI-продукти. Спеціалізуюся на лаконічних продуктових інтерфейсах, надійних API на TypeScript і Node.js та практичній автоматизації за допомогою штучного інтелекту.', en: 'Building web applications, backend systems, and AI products.' },
    email: 'lytvynskyi.t@gmail.com',
    location: 'Remote',
    availability: 'Open to opportunities',
    socialLinks: [
      { platform: 'github', url: 'https://github.com/tinkltos', label: 'GitHub', ariaLabel: 'View GitHub profile' },
      { platform: 'linkedin', url: 'https://www.linkedin.com/in/tinkltos/', label: 'LinkedIn', ariaLabel: 'View LinkedIn profile' },
      { platform: 'fiverr', url: 'https://www.fiverr.com/s/mmzAqNN', label: 'Fiverr', ariaLabel: 'View Fiverr profile' },
    ],
  },
  summary: 'Full Stack Developer & AI Automation Engineer with 5+ years of experience building production web applications, backend systems, and AI automation. Expert in React, Node.js, TypeScript, and PostgreSQL with deep expertise in n8n workflow automation, Telegram Bot development, and AI API integrations. Track record of delivering complex projects from architecture to deployment.',
  experience: [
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
        'Architected and developed full-stack CRM using React/Angular frontend with Node.js/NestJS backend',
        'Designed REST APIs, implemented PostgreSQL/MongoDB data models',
        'Built authentication, role-based access, and real-time notifications',
        'Transitioned from frontend to full-stack development',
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
      description: 'NutriBot, AI integrations, automation and Local AI Video Studio.',
      achievements: [
        'Built NutriBot - AI-powered Telegram nutrition assistant with food recognition',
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
      description: 'Education in software engineering.',
      achievements: [
        'Focus on software engineering, algorithms, and distributed systems',
        'Computer Science fundamentals and practical development',
      ],
      technologies: ['Java', 'C++', 'Python', 'Algorithms', 'Data Structures', 'Distributed Systems'],
    },
  ],
  education: [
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
  skills: [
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
  projects: [
    {
      id: 'nutribot',
      name: 'NutriBot',
      tagline: 'Telegram nutrition assistant with AI food recognition',
      description: 'A nutrition tracking bot that identifies food from photos, calculates calories and macronutrients, and handles subscriptions via Telegram Stars.',
      problem: 'Tracking nutrition from meals is tedious and inaccurate, especially when eating out or cooking complex dishes.',
      contribution: 'Full-stack development: Telegram Bot API, Mini App frontend, AI image recognition pipeline, n8n workflow automation, PostgreSQL/Supabase schema, and Telegram Stars payment integration.',
      techStack: ['TypeScript', 'Node.js', 'Telegraf', 'React', 'Telegram Mini Apps', 'OpenAI Vision API', 'n8n', 'PostgreSQL', 'Supabase', 'Telegram Stars API'],
      status: 'completed',
      featured: true,
      images: [],
      links: [{ type: 'github', url: 'https://github.com/tinkltos/nutribot', label: 'Source Code' }],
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
      techStack: ['React', 'Angular', 'TypeScript', 'Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'MongoDB', 'REST APIs', 'WebSockets', 'Docker'],
      status: 'completed',
      featured: true,
      images: [],
      links: [{ type: 'github', url: 'https://github.com/tinkltos/sport-life-crm', label: 'Source Code' }],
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
      techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'ComfyUI', 'SQLite', 'FFmpeg', 'WebSockets', 'Tauri'],
      status: 'in-progress',
      featured: true,
      images: [],
      links: [{ type: 'github', url: 'https://github.com/tinkltos/local-ai-video-studio', label: 'Source Code' }],
      startDate: '2024-07',
    },
  ],
  languages: [
    { name: 'English', level: 'fluent' },
    { name: 'Ukrainian', level: 'native' },
    { name: 'Russian', level: 'fluent' },
  ],
  certifications: [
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
  ],
};

function formatDate(dateStr) {
  const [year, month] = dateStr.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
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
  const name = typeof data.personalInfo.name === 'object' ? data.personalInfo.name[lang] : data.personalInfo.name;
  const headline = typeof data.personalInfo.headline === 'object' ? data.personalInfo.headline[lang] : data.personalInfo.headline;
  const subtitle = typeof data.personalInfo.subtitle === 'object' ? data.personalInfo.subtitle[lang] : data.personalInfo.subtitle;
  
  // Header
  const contacts = [
    `${t.cv.email}: ${data.personalInfo.email}`,
    `${t.cv.location}: ${data.personalInfo.location}`,
    `GitHub: github.com/tinkltos`,
    `LinkedIn: linkedin.com/in/tinkltos`,
  ].map(c => `<span class="cv-header__contact">${escapeHtml(c)}</span>`).join('');

  // Experience
  const experienceHtml = data.experience.map(job => {
    const achievementsHtml = job.achievements && job.achievements.length
      ? `<ul class="cv-experience__achievements">${job.achievements.map(a => `<li>${escapeHtml(a)}</li>`).join('')}</ul>`
      : '';
    const technologiesHtml = job.technologies && job.technologies.length
      ? generateInlineList(`${t.cv.technologies}: `, job.technologies, 'var(--color-medium)', 'var(--color-accent)')
      : '';
    const dateRange = `${formatDate(job.startDate)} \u2013 ${job.endDate ? formatDate(job.endDate) : t.cv.present}`;

    return `
      <div class="cv-experience-item">
        <div class="cv-experience__role">${escapeHtml(job.role)}</div>
        <div class="cv-experience__meta">
          <span>${escapeHtml(job.company)}</span>
          <span>\u2022</span>
          <span>${escapeHtml(job.location)}</span>
          <span class="cv-experience__date">${dateRange}</span>
        </div>
        <p class="cv-experience__description">${escapeHtml(job.description)}</p>
        ${achievementsHtml}
        ${technologiesHtml}
      </div>
    `;
  }).join('');

  // Education
  const educationHtml = data.education.map(edu => {
    const dateRange = `${formatDate(edu.startDate)} \u2013 ${edu.endDate ? formatDate(edu.endDate) : t.cv.present}`;
    const descHtml = edu.description ? `<p class="cv-education__description">${escapeHtml(edu.description)}</p>` : '';
    return `
      <div class="cv-education-item">
        <div class="cv-education__degree">${escapeHtml(edu.degree)} in ${escapeHtml(edu.field)}</div>
        <div class="cv-education__meta">
          <span>${escapeHtml(edu.institution)}</span>
          <span>\u2022</span>
          <span>${escapeHtml(edu.location)}</span>
          <span class="cv-education__date">${dateRange}</span>
        </div>
        ${descHtml}
      </div>
    `;
  }).join('');

  // Skills
  const skillsHtml = data.skills.map(category => {
    const skillNames = category.skills.map(s => s.name);
    return `
      <div class="cv-skills-category">
        <div class="cv-skills-category__title">${escapeHtml(category.category)}</div>
        ${generateInlineList('', skillNames, 'var(--color-dark)', 'var(--color-dark)', 'cv-inline-list__item--dark')}
      </div>
    `;
  }).join('');

  // Projects
  const featuredProjects = data.projects.filter(p => p.featured);
  const projectsHtml = featuredProjects.map(project => `
    <div class="cv-project">
      <div class="cv-project__name">${escapeHtml(project.name)}</div>
      <div class="cv-project__tagline">${escapeHtml(project.tagline)}</div>
      <p class="cv-project__description">${escapeHtml(project.description)}</p>
      ${generateInlineList(`${t.cv.technologies}: `, project.techStack, 'var(--color-medium)', 'var(--color-accent)')}
    </div>
  `).join('');

  // Languages
  const languagesHtml = data.languages.map(l => `${escapeHtml(l.name)} (${escapeHtml(l.level)})`).join(', ');

  // Certifications
  const certificationsHtml = data.certifications.map(cert => `
    <div class="cv-certification-item">
      <div class="cv-certification__name">${escapeHtml(cert.name)}</div>
      <div class="cv-certification__meta">${escapeHtml(cert.issuer)} \u2022 ${formatDate(cert.date)}</div>
    </div>
  `).join('');

  // Footer
  const footerDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const footerText = `${t.cv.generatedOn} ${footerDate} \u2022 ${name} \u2022 ${data.personalInfo.email}`;

  return `
    <header class="cv-header">
      <h1 class="cv-header__name">${escapeHtml(name)}</h1>
      <div class="cv-header__headline">${escapeHtml(headline)}</div>
      <p class="cv-header__subtitle">${escapeHtml(subtitle)}</p>
      <div class="cv-header__contacts">${contacts}</div>
    </header>

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.professionalSummary}</h2>
      <p>${escapeHtml(data.summary)}</p>
    </section>

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.professionalExperience}</h2>
      ${experienceHtml}
    </section>

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.education}</h2>
      ${educationHtml}
    </section>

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

    <section class="cv-section">
      <h2 class="cv-section-title">${t.cv.certifications}</h2>
      ${certificationsHtml}
    </section>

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