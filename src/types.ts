export type Language = 'vi' | 'en';
export type Theme = 'dark' | 'light';

export interface StatItem {
  number: string;
  suffix: string;
  label: {
    vi: string;
    en: string;
  };
  sublabel: {
    vi: string;
    en: string;
  };
}

export interface SkillItem {
  name: string;
  level: string; // e.g. "Expert", "Advanced", "Proficient"
  years: string;
  category: 'frontend' | 'backend' | 'cloud' | 'ai' | 'database';
  popular?: boolean;
}

export interface ProjectMetric {
  label: { vi: string; en: string };
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: {
    vi: string;
    en: string;
  };
  description: {
    vi: string;
    en: string;
  };
  category: 'all' | 'ai' | 'fullstack' | 'cloud' | 'fintech';
  categoryLabel: {
    vi: string;
    en: string;
  };
  tags: string[];
  metrics: ProjectMetric[];
  highlights: {
    vi: string[];
    en: string[];
  };
  architecture?: {
    vi: string;
    en: string;
  };
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  image: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: {
    vi: string;
    en: string;
  };
  company: string;
  location: {
    vi: string;
    en: string;
  };
  type: {
    vi: string;
    en: string;
  };
  summary: {
    vi: string;
    en: string;
  };
  achievements: {
    vi: string[];
    en: string[];
  };
  technologies: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  badgeType: 'aws' | 'gcp' | 'k8s' | 'security' | 'ai';
}

export interface ArticleItem {
  id: string;
  title: {
    vi: string;
    en: string;
  };
  summary: {
    vi: string;
    en: string;
  };
  date: string;
  readTime: string;
  tags: string[];
  url?: string;
  contentSnippet: {
    vi: string;
    en: string;
  };
}
