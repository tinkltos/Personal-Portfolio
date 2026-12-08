import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { cvData } from '../data/portfolio';

const COLORS = {
  dark: rgb(0.12, 0.13, 0.16),
  medium: rgb(0.35, 0.38, 0.42),
  light: rgb(0.55, 0.58, 0.62),
  accent: rgb(0.15, 0.28, 0.65),
  accentLight: rgb(0.90, 0.93, 0.98),
  border: rgb(0.85, 0.87, 0.90),
  white: rgb(1, 1, 1),
};

const MARGIN = 60;
const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;
const LINE_HEIGHT = 1.5;

async function generateCV(): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  const drawText = (
    text: string,
    x: number,
    fontSize: number,
    color = COLORS.dark,
    fontRef = font,
    options: { maxWidth?: number; lineHeight?: number } = {}
  ) => {
    const { maxWidth, lineHeight = LINE_HEIGHT } = options;
    if (maxWidth) {
      const lines = wrapText(text, fontRef, fontSize, maxWidth);
      lines.forEach((line, i) => {
        page.drawText(line, {
          x,
          y: y - i * fontSize * lineHeight,
          size: fontSize,
          font: fontRef,
          color,
        });
      });
      y -= lines.length * fontSize * lineHeight;
    } else {
      page.drawText(text, { x, y, size: fontSize, font: fontRef, color });
      y -= fontSize * lineHeight;
    }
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

  const ensureSpaceForSection = (minSpace: number) => {
    if (y - minSpace < MARGIN) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = PAGE_HEIGHT - MARGIN;
    }
  };

  const formatDate = (dateStr: string): string => {
    const [year, month] = dateStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const addSectionTitle = (title: string) => {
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

  // Draw bullet point with text on same baseline, wrapped
  const addBulletPoint = (text: string, indent = MARGIN + 12, bulletIndent = MARGIN + 4) => {
    ensureSpaceForSection(20);
    const bullet = '\u2022';
    const bulletSize = 10;
    const textSize = 9.5;
    const lineHeight = 1.55;
    const maxWidth = CONTENT_WIDTH - (indent - MARGIN);

    const lines = wrapText(text, font, textSize, maxWidth);

    const firstLineY = y;
    page.drawText(bullet, { x: bulletIndent, y: firstLineY, size: bulletSize, font: fontBold, color: COLORS.accent });

    lines.forEach((line, i) => {
      page.drawText(line, { x: indent, y: firstLineY - i * textSize * lineHeight, size: textSize, font, color: COLORS.dark });
    });

    y -= lines.length * textSize * lineHeight;
  };

  // Render inline list (label + items) with proper wrapping
  const addInlineList = (
    label: string,
    items: string[],
    labelColor = COLORS.medium,
    itemColor = COLORS.accent,
    labelSize = 8.5,
    itemSize = 8.5
  ) => {
    if (!items.length) return;
    ensureSpaceForSection(20);
    const lineHeight = 1.5;
    const maxWidth = CONTENT_WIDTH;

    const labelWidth = fontBold.widthOfTextAtSize(label, labelSize);
    const remainingWidth = maxWidth - labelWidth;

    const itemsText = items.join(', ');
    const itemLines = wrapText(itemsText, font, itemSize, remainingWidth);

    const firstLineY = y;
    page.drawText(label, { x: MARGIN, y: firstLineY, size: labelSize, font: fontBold, color: labelColor });
    if (itemLines.length > 0) {
      page.drawText(itemLines[0], { x: MARGIN + labelWidth, y: firstLineY, size: itemSize, font, color: itemColor });
    }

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
    const descLines = wrapText(job.description, font, 9.5, CONTENT_WIDTH).length;
    const achievementLines = job.achievements.length;
    const techLines = Math.ceil(job.technologies.join(', ').length / (CONTENT_WIDTH / 5.5));
    const estimatedHeight = 50 + descLines * 15 + achievementLines * 16 + techLines * 15;
    ensureSpaceForSection(Math.min(estimatedHeight, 200));

    drawText(job.role, MARGIN, 11.5, COLORS.dark, fontBold);
    y -= 1;

    const companyLine = `${job.company}  \u2022  ${job.location}`;
    drawText(companyLine, MARGIN, 9.5, COLORS.medium, font);
    y -= 1;

    const dateRange = `${formatDate(job.startDate)} \u2013 ${job.endDate ? formatDate(job.endDate) : 'Present'}`;
    drawText(dateRange, MARGIN, 8.5, COLORS.light, font);
    y -= 7;

    drawText(job.description, MARGIN, 9.5, COLORS.dark, font, { maxWidth: CONTENT_WIDTH, lineHeight: 1.6 });
    y -= 5;

    if (job.achievements.length > 0) {
      for (const achievement of job.achievements) {
        addBulletPoint(achievement);
      }
    }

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

export { generateCV };