export type Theme = 'dark' | 'light';

export interface SocialLink {
  label: string;
  href: string;
  kind: 'github' | 'linkedin' | 'email';
}

export interface BentoTile {
  id: string;
  label: string;
  value: string;
  detail?: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  intro: string;
  about: string;
  location: string;
  email: string;
  socials: SocialLink[];
  bento: BentoTile[];
}

export interface SiteConfig {
  siteUrl: string;
  brandName: string;
  hasResume: boolean;
  showResearchDetails: boolean;
  navItems: Array<{ id: string; label: string }>;
}

export interface SkillItem {
  name: string;
  projectIds?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
  diagramType: 'aquasense' | 'librotrack';
  githubUrl?: string;
  liveUrl?: string;
}

export interface ResearchStage {
  label: string;
  title: string;
  description: string;
}

export interface ResearchData {
  role: string;
  title: string;
  status: string;
  summary: string;
  disclaimer: string;
  stages?: ResearchStage[];
}

export interface JourneyEntry {
  id: string;
  kind: 'education' | 'internship';
  title: string;
  organization?: string;
  period?: string;
  metric?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  grade?: string;
  period: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail?: string;
  date?: string;
}
