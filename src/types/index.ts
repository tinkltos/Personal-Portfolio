export interface PersonalInfo {
  name: string;
  headline: string;
  subtitle: string;
  email: string;
  location: string;
  availability: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: 'github' | 'linkedin' | 'fiverr' | 'email';
  url: string;
  label: string;
  ariaLabel: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  contribution: string;
  techStack: string[];
  status: 'completed' | 'in-progress' | 'planned';
  featured: boolean;
  images: ProjectImage[];
  links: ProjectLink[];
  startDate: string;
  endDate?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectLink {
  type: 'github' | 'demo' | 'website' | 'store';
  url: string;
  label: string;
}

export type SkillCategoryId = 'frontend' | 'backend' | 'database' | 'aiAutomation';

export interface SkillCategory {
  id: SkillCategoryId;
  category: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  years?: number;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  type: 'full-time' | 'contract' | 'freelance' | 'internship';
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
}

export interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
  languages: Language[];
  certifications: Certification[];
}

export interface Language {
  name: string;
  level: 'native' | 'fluent' | 'professional' | 'conversational' | 'basic' | 'вільно' | 'рідна';
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface SiteConfig {
  siteName: string;
  siteUrl: string;
  title: string;
  description: string;
  ogImage: string;
  favicon: string;
}