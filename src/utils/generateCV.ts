import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { cvData } from '../data/portfolio';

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
const PAGE_WIDTH = 595.28; // A4 width in points
const PAGE_HEIGHT = 841.89; // A4 height in points
const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;

async function generateCV(): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  const addText = (
    text: string,
    x: number,
    fontSize: number,
    color = COLORS.dark,
    fontRef = font,
    maxWidth?: number
  ) => {
    if (maxWidth) {
      const lines = wrapText(text, fontRef, fontSize, maxWidth);
      lines.forEach((line, i) => {
        page.drawText(line, {
          x,
          y: y - i * (fontSize * 1.4),
          size: fontSize,
          font: fontRef,
          color,
        });
      });
      y -= lines.length * fontSize * 1.4;
    } else {
      page.drawText(text, { x, y, size: fontSize, font: fontRef, color });
      y -= fontSize * 1.4;
    }
  };

  const addSectionTitle = (title: string) => {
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

  const wrapText = (text: string, fontRef: any, fontSize: number, maxWidth: number): string[] => {
    const words = text.split(' ');
    const lines: string[] = [];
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

  const checkSpace = (needed: number) => {
    if (y - needed < MARGIN) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = PAGE_HEIGHT - MARGIN;
    }
  };

  // Header - Name and Title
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
    addText(`${job.company} • ${job.location}`, MARGIN, 10, COLORS.medium, font);
    y -= 2;
    const dateRange = `${formatDate(job.startDate)} – ${job.endDate ? formatDate(job.endDate) : 'Present'}`;
    addText(dateRange, MARGIN, 9, COLORS.light, font);
    y -= 8;

    addText(job.description, MARGIN, 10, COLORS.dark, font, CONTENT_WIDTH);
    y -= 6;

    if (job.achievements.length > 0) {
      for (const achievement of job.achievements) {
        checkSpace(20);
        addText('•', MARGIN + 10, 10, COLORS.accent, fontBold);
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
    addText(`${edu.institution} • ${edu.location}`, MARGIN, 10, COLORS.medium, font);
    y -= 2;
    const dateRange = `${formatDate(edu.startDate)} – ${edu.endDate ? formatDate(edu.endDate) : 'Present'}`;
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
      addText(`${cert.issuer} • ${formatDate(cert.date)}`, MARGIN, 9, COLORS.medium, font);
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
    `Generated on ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} • ${cvData.personalInfo.name} • ${cvData.personalInfo.email}`,
    { x: MARGIN, y: MARGIN - 25, size: 8, font, color: COLORS.light }
  );

  return pdfDoc.save();
}

function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export { generateCV };