import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const COLORS = {
  dark: rgb(0.12, 0.13, 0.16),      // #1F2128 - near black
  medium: rgb(0.35, 0.38, 0.42),    // #59616B - medium gray
  light: rgb(0.55, 0.58, 0.62),     // #8C949E - light gray
  accent: rgb(0.15, 0.28, 0.65),    // #2648A6 - professional blue
  accentLight: rgb(0.90, 0.93, 0.98), // #E6EDFA - very light blue
  border: rgb(0.85, 0.87, 0.90),    // #D9DEE6 - subtle border
  white: rgb(1, 1, 1),
};

const MARGIN = 60;
const PAGE_WIDTH = 595.28;  // A4 width in points
const PAGE_HEIGHT = 841.89; // A4 height in points
const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;
const LINE_HEIGHT = 1.5;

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

async function generateCV() {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  // Helper functions
  const drawText = (text, x, fontSize, color = COLORS.dark, fontRef = font, options = {}) => {
    const { maxWidth, lineHeight = LINE_HEIGHT, charSpacing = 0 } = options;
    if (maxWidth) {
      const lines = wrapText(text, fontRef, fontSize, maxWidth);
      lines.forEach((line, i) => {
        page.drawText(line, { x, y: y - i * fontSize * lineHeight, size: fontSize, font: fontRef, color, characterSpacing: charSpacing });
      });
      y -= lines.length * fontSize * lineHeight;
    } else {
      page.drawText(text, { x, y, size: fontSize, font: fontRef, color, characterSpacing: charSpacing });
      y -= fontSize * lineHeight;
    }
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

  const ensureSpaceForSection = (minSpace) => {
    if (y - minSpace < MARGIN) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = PAGE_HEIGHT - MARGIN;
    }
  };

  const formatDate = (dateStr) => {
    const [year, month] = dateStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const addSectionTitle = (title) => {
    ensureSpaceForSection(30);
    y -= 4;
    drawText(title.toUpperCase(), MARGIN, 10.5, COLORS.accent, fontBold);
    y -= 2;
    page.drawLine({
      start: { x: MARGIN, y },
      end: { x: PAGE_WIDTH - MARGIN, y },
      thickness: 0.75,
      color: COLORS.border,
    });
    y -= 14;
  };

  const addBulletPoint = (text, indent = MARGIN + 12, bulletIndent = MARGIN + 4) => {
    ensureSpaceForSection(20);
    const bullet = '\u2022';
    const bulletSize = 10;
    const textSize = 9.5;
    const lineHeight = 1.55;
    const maxWidth = CONTENT_WIDTH - (indent - MARGIN);

    // Wrap text first to get all lines
    const lines = wrapText(text, font, textSize, maxWidth);

    // Draw bullet on first line only, aligned to first line baseline
    const firstLineY = y;
    page.drawText(bullet, { x: bulletIndent, y: firstLineY, size: bulletSize, font: fontBold, color: COLORS.accent });

    // Draw all text lines starting from same baseline
    lines.forEach((line, i) => {
      page.drawText(line, { x: indent, y: firstLineY - i * textSize * lineHeight, size: textSize, font, color: COLORS.dark });
    });

    // Advance y by total height of wrapped text
    y -= lines.length * textSize * lineHeight;
  };

  // Render technologies/skills as inline flow with wrapping (comma-separated)
  const addInlineList = (label, items, labelColor = COLORS.medium, itemColor = COLORS.accent, labelSize = 8.5, itemSize = 8.5) => {
    if (!items.length) return;
    ensureSpaceForSection(20);
    const lineHeight = 1.5;
    const maxWidth = CONTENT_WIDTH;

    const labelWidth = fontBold.widthOfTextAtSize(label, labelSize);
    const remainingWidth = maxWidth - labelWidth;

    // Build items text and wrap it within remaining width
    const itemsText = items.join(', ');
    const itemLines = wrapText(itemsText, font, itemSize, remainingWidth);

    // First line: label + first item line
    const firstLineY = y;
    page.drawText(label, { x: MARGIN, y: firstLineY, size: labelSize, font: fontBold, color: labelColor });
    if (itemLines.length > 0) {
      page.drawText(itemLines[0], { x: MARGIN + labelWidth, y: firstLineY, size: itemSize, font, color: itemColor });
    }

    // Subsequent lines: indent to align with items start
    for (let i = 1; i < itemLines.length; i++) {
      const lineY = firstLineY - i * itemSize * lineHeight;
      page.drawText(itemLines[i], { x: MARGIN + labelWidth, y: lineY, size: itemSize, font, color: itemColor });
    }

    y -= itemLines.length * itemSize * lineHeight;
    y -= 2;
  };

  // ========== HEADER ==========
  ensureSpaceForSection(70);
  drawText(cvData.personalInfo.name, MARGIN, 26, COLORS.dark, fontBold);
  y -= 2;
  drawText(cvData.personalInfo.headline, MARGIN, 13, COLORS.accent, font);
  y -= 2;
  drawText(cvData.personalInfo.subtitle, MARGIN, 10, COLORS.medium, font, { maxWidth: CONTENT_WIDTH, lineHeight: 1.5 });
  y -= 10;

  // Contact info in a clean line
  const contacts = [
    `Email: ${cvData.personalInfo.email}`,
    `Location: ${cvData.personalInfo.location}`,
    `GitHub: github.com/tinkltos`,
    `LinkedIn: linkedin.com/in/tinkltos`,
  ];
  let contactX = MARGIN;
  contacts.forEach((contact, i) => {
    const textWidth = font.widthOfTextAtSize(contact, 8.5);
    if (contactX + textWidth > PAGE_WIDTH - MARGIN && i > 0) {
      y -= 12;
      contactX = MARGIN;
    }
    drawText(contact, contactX, 8.5, COLORS.light, font);
    contactX += textWidth + 20;
  });
  y -= 16;

  // ========== PROFESSIONAL SUMMARY ==========
  addSectionTitle('Professional Summary');
  drawText(cvData.summary, MARGIN, 9.5, COLORS.dark, font, { maxWidth: CONTENT_WIDTH, lineHeight: 1.6 });
  y -= 8;

  // ========== PROFESSIONAL EXPERIENCE ==========
  addSectionTitle('Professional Experience');

  for (const job of cvData.experience) {
    // Estimate space needed for this job entry
    const descLines = wrapText(job.description, font, 9.5, CONTENT_WIDTH).length;
    const achievementLines = job.achievements.length;
    const techLines = Math.ceil(job.technologies.join(', ').length / (CONTENT_WIDTH / 5.5));
    const estimatedHeight = 50 + descLines * 15 + achievementLines * 16 + techLines * 15;
    ensureSpaceForSection(Math.min(estimatedHeight, 200));

    // Role
    drawText(job.role, MARGIN, 11.5, COLORS.dark, fontBold);
    y -= 1;

    // Company, location, dates on same line area
    const companyLine = `${job.company}  \u2022  ${job.location}`;
    drawText(companyLine, MARGIN, 9.5, COLORS.medium, font);
    y -= 1;

    const dateRange = `${formatDate(job.startDate)} \u2013 ${job.endDate ? formatDate(job.endDate) : 'Present'}`;
    drawText(dateRange, MARGIN, 8.5, COLORS.light, font);
    y -= 7;

    // Description
    drawText(job.description, MARGIN, 9.5, COLORS.dark, font, { maxWidth: CONTENT_WIDTH, lineHeight: 1.6 });
    y -= 5;

    // Achievements
    if (job.achievements.length > 0) {
      for (const achievement of job.achievements) {
        addBulletPoint(achievement);
      }
    }

    // Technologies (inline flow with proper wrapping)
    if (job.technologies.length > 0) {
      addInlineList('Technologies: ', job.technologies, COLORS.medium, COLORS.accent, 8.5, 8.5);
    }
    y -= 8;
  }

  // ========== EDUCATION ==========
  addSectionTitle('Education');

  for (const edu of cvData.education) {
    ensureSpaceForSection(55);
    drawText(`${edu.degree} in ${edu.field}`, MARGIN, 11, COLORS.dark, fontBold);
    y -= 1;
    drawText(`${edu.institution}  \u2022  ${edu.location}`, MARGIN, 9.5, COLORS.medium, font);
    y -= 1;
    const dateRange = `${formatDate(edu.startDate)} \u2013 ${edu.endDate ? formatDate(edu.endDate) : 'Present'}`;
    drawText(dateRange, MARGIN, 8.5, COLORS.light, font);
    if (edu.description) {
      y -= 5;
      drawText(edu.description, MARGIN, 9.5, COLORS.dark, font, { maxWidth: CONTENT_WIDTH, lineHeight: 1.6 });
    }
    y -= 8;
  }

  // ========== TECHNICAL SKILLS ==========
  addSectionTitle('Technical Skills');

  for (const category of cvData.skills) {
    ensureSpaceForSection(35);
    drawText(category.category, MARGIN, 10.5, COLORS.dark, fontBold);
    y -= 3;

    const skillNames = category.skills.map(s => s.name);
    addInlineList('', skillNames, COLORS.dark, COLORS.dark, 9.5, 9.5);
    y -= 4;
  }

  // ========== FEATURED PROJECTS ==========
  addSectionTitle('Featured Projects');

  const featuredProjects = cvData.projects.filter(p => p.featured);
  for (const project of featuredProjects) {
    ensureSpaceForSection(65);

    drawText(project.name, MARGIN, 11.5, COLORS.dark, fontBold);
    y -= 1;
    drawText(project.tagline, MARGIN, 9.5, COLORS.accent, font);
    y -= 4;
    drawText(project.description, MARGIN, 9.5, COLORS.dark, font, { maxWidth: CONTENT_WIDTH, lineHeight: 1.6 });
    y -= 4;

    addInlineList('Technologies: ', project.techStack, COLORS.medium, COLORS.accent, 8.5, 8.5);
  }

  // ========== LANGUAGES ==========
  addSectionTitle('Languages');
  const langText = cvData.languages.map(l => `${l.name} (${l.level})`).join(', ');
  drawText(langText, MARGIN, 9.5, COLORS.dark, font, { maxWidth: CONTENT_WIDTH, lineHeight: 1.6 });
  y -= 8;

  // ========== CERTIFICATIONS ==========
  addSectionTitle('Certifications');
  for (const cert of cvData.certifications) {
    ensureSpaceForSection(30);
    drawText(cert.name, MARGIN, 10, COLORS.dark, fontBold);
    y -= 2;
    addInlineList('', [`${cert.issuer}  \u2022  ${formatDate(cert.date)}`], COLORS.medium, COLORS.medium, 9, 9);
    y -= 4;
  }

  // ========== FOOTER ==========
  // Ensure footer is on the last page
  if (y - 40 < MARGIN) {
    page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    y = PAGE_HEIGHT - MARGIN;
  }
  y -= 10;
  page.drawLine({
    start: { x: MARGIN, y: MARGIN - 8 },
    end: { x: PAGE_WIDTH - MARGIN, y: MARGIN - 8 },
    thickness: 0.5,
    color: COLORS.border,
  });
  const footerText = `Generated ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}  \u2022  ${cvData.personalInfo.name}  \u2022  ${cvData.personalInfo.email}`;
  page.drawText(footerText, {
    x: MARGIN,
    y: MARGIN - 22,
    size: 7.5,
    font,
    color: COLORS.light,
  });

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
    console.log(`Pages: ${(await PDFDocument.load(pdfBytes)).getPageCount()}`);
  } catch (error) {
    console.error('Failed to generate CV:', error);
    process.exit(1);
  }
}

main();