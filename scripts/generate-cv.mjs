import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const COLORS = {
  dark: rgb(0.1, 0.1, 0.18),
  medium: rgb(0.42, 0.45, 0.5),
  light: rgb(0.61, 0.64, 0.67),
  accent: rgb(0.12, 0.25, 0.69),
  accentLight: rgb(0.86, 0.91, 0.98),
  white: rgb(1, 1, 1),
  border: rgb(0.9, 0.9, 0.92),
};

const MARGIN = 50;
const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;

const cvData = {
  personalInfo: {
    name: 'Taras Lytvynskyi',
    headline: 'Full Stack Developer & AI Automation Engineer',
    subtitle: 'Building web applications, backend systems, and AI products.',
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
      company: 'Bachelor\'s Degree',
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

async function generateCV() {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  const addText = (text, x, fontSize, color = COLORS.dark, fontRef = font, maxWidth) => {
    if (maxWidth) {
      const lines = wrapText(text, fontRef, fontSize, maxWidth);
      lines.forEach((line, i) => {
        page.drawText(line, { x, y: y - i * (fontSize * 1.4), size: fontSize, font: fontRef, color });
      });
      y -= lines.length * fontSize * 1.4;
    } else {
      page.drawText(text, { x, y, size: fontSize, font: fontRef, color });
      y -= fontSize * 1.4;
    }
  };

  const addSectionTitle = (title) => {
    y -= 8;
    addText(title.toUpperCase(), MARGIN, 11, COLORS.accent, fontBold);
    y -= 4;
    page.drawLine({
      start: { x: MARGIN, y },
      end: { x: PAGE_WIDTH - MARGIN, y },
      thickness: 1,
      color: COLORS.border,
    });
    y -= 16;
  };

  const wrapText = (text, fontRef, fontSize, maxWidth) => {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';
    for (const word of words) {
      const testLine = currentLine + (currentLine ? ' ' : '') + word;
      const width = fontRef.widthOfTextAtSize(testLine, fontSize);
      if (width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
  };

  const checkSpace = (needed) => {
    if (y - needed < MARGIN) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = PAGE_HEIGHT - MARGIN;
    }
  };

  const formatDate = (dateStr) => {
    const [year, month] = dateStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  // Header
  checkSpace(60);
  addText(cvData.personalInfo.name, MARGIN, 28, COLORS.dark, fontBold);
  y -= 4;
  addText(cvData.personalInfo.headline, MARGIN, 14, COLORS.accent, font);
  y -= 4;
  addText(cvData.personalInfo.subtitle, MARGIN, 11, COLORS.medium, font, CONTENT_WIDTH);
  y -= 12;

  // Contact info
  const contactInfo = [
    `Email: ${cvData.personalInfo.email}`,
    `Location: ${cvData.personalInfo.location}`,
    `GitHub: ${cvData.personalInfo.socialLinks.find(s => s.platform === 'github')?.url || 'N/A'}`,
    `LinkedIn: ${cvData.personalInfo.socialLinks.find(s => s.platform === 'linkedin')?.url || 'N/A'}`,
  ];
  contactInfo.forEach((info) => {
    addText(info, MARGIN, 9, COLORS.medium, font);
  });
  y -= 16;

  // Professional Summary
  addSectionTitle('Professional Summary');
  addText(cvData.summary, MARGIN, 10, COLORS.dark, font, CONTENT_WIDTH);
  y -= 12;

  // Experience
  addSectionTitle('Professional Experience');
  for (const job of cvData.experience) {
    checkSpace(80);
    addText(job.role, MARGIN, 12, COLORS.dark, fontBold);
    y -= 2;
    addText(`${job.company} - ${job.location}`, MARGIN, 10, COLORS.medium, font);
    y -= 2;
    const dateRange = `${formatDate(job.startDate)} - ${job.endDate ? formatDate(job.endDate) : 'Present'}`;
    addText(dateRange, MARGIN, 9, COLORS.light, font);
    y -= 8;

    addText(job.description, MARGIN, 10, COLORS.dark, font, CONTENT_WIDTH);
    y -= 6;

    if (job.achievements.length > 0) {
      for (const achievement of job.achievements) {
        checkSpace(20);
        addText('-', MARGIN + 10, 10, COLORS.accent, fontBold);
        addText(achievement, MARGIN + 20, 10, COLORS.dark, font, CONTENT_WIDTH - 20);
        y -= 2;
      }
    }

    if (job.technologies.length > 0) {
      checkSpace(20);
      addText('Technologies: ', MARGIN, 9, COLORS.medium, fontBold);
      let techX = MARGIN + fontBold.widthOfTextAtSize('Technologies: ', 9);
      job.technologies.forEach((tech, i) => {
        const techText = tech + (i < job.technologies.length - 1 ? ', ' : '');
        const techWidth = font.widthOfTextAtSize(techText, 9);
        if (techX + techWidth > PAGE_WIDTH - MARGIN) {
          y -= 14;
          techX = MARGIN;
        }
        addText(techText, techX, 9, COLORS.accent, font);
        techX += techWidth;
      });
      y -= 4;
    }
    y -= 10;
  }

  // Education
  addSectionTitle('Education');
  for (const edu of cvData.education) {
    checkSpace(50);
    addText(`${edu.degree} in ${edu.field}`, MARGIN, 11, COLORS.dark, fontBold);
    y -= 2;
    addText(`${edu.institution} - ${edu.location}`, MARGIN, 10, COLORS.medium, font);
    y -= 2;
    const dateRange = `${formatDate(edu.startDate)} - ${edu.endDate ? formatDate(edu.endDate) : 'Present'}`;
    addText(dateRange, MARGIN, 9, COLORS.light, font);
    if (edu.description) {
      y -= 6;
      addText(edu.description, MARGIN, 10, COLORS.dark, font, CONTENT_WIDTH);
    }
    y -= 10;
  }

  // Skills
  addSectionTitle('Technical Skills');
  for (const category of cvData.skills) {
    checkSpace(40);
    addText(category.category, MARGIN, 11, COLORS.dark, fontBold);
    y -= 4;
    const skillsText = category.skills.map(s => s.name).join(', ');
    addText(skillsText, MARGIN, 10, COLORS.dark, font, CONTENT_WIDTH);
    y -= 10;
  }

  // Projects
  addSectionTitle('Featured Projects');
  for (const project of cvData.projects.filter(p => p.featured)) {
    checkSpace(60);
    addText(project.name, MARGIN, 12, COLORS.dark, fontBold);
    y -= 2;
    addText(project.tagline, MARGIN, 10, COLORS.accent, font);
    y -= 6;
    addText(project.description, MARGIN, 10, COLORS.dark, font, CONTENT_WIDTH);
    y -= 6;
    addText(`Technologies: ${project.techStack.join(', ')}`, MARGIN, 9, COLORS.medium, font, CONTENT_WIDTH);
    y -= 10;
  }

  // Languages
  if (cvData.languages.length > 0) {
    addSectionTitle('Languages');
    const langText = cvData.languages.map(l => `${l.name} (${l.level})`).join(', ');
    addText(langText, MARGIN, 10, COLORS.dark, font, CONTENT_WIDTH);
    y -= 10;
  }

  // Certifications
  if (cvData.certifications.length > 0) {
    addSectionTitle('Certifications');
    for (const cert of cvData.certifications) {
      checkSpace(30);
      addText(cert.name, MARGIN, 10, COLORS.dark, fontBold);
      y -= 2;
      addText(`${cert.issuer} - ${formatDate(cert.date)}`, MARGIN, 9, COLORS.medium, font);
      y -= 8;
    }
  }

  // Footer
  page.drawLine({
    start: { x: MARGIN, y: MARGIN - 10 },
    end: { x: PAGE_WIDTH - MARGIN, y: MARGIN - 10 },
    thickness: 0.5,
    color: COLORS.border,
  });
  page.drawText(
    `Generated on ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} - ${cvData.personalInfo.name} - ${cvData.personalInfo.email}`,
    { x: MARGIN, y: MARGIN - 25, size: 8, font, color: COLORS.light }
  );

  return pdfDoc.save();
}

async function main() {
  try {
    console.log('Generating CV PDF...');
    const pdfBytes = await generateCV();

    const publicDir = join(process.cwd(), 'public');
    mkdirSync(publicDir, { recursive: true });

    const outputPath = join(publicDir, 'cv.pdf');
    writeFileSync(outputPath, pdfBytes);

    console.log(`CV generated successfully at ${outputPath}`);
    console.log(`Size: ${(pdfBytes.length / 1024).toFixed(1)} KB`);
  } catch (error) {
    console.error('Failed to generate CV:', error);
    process.exit(1);
  }
}

main();