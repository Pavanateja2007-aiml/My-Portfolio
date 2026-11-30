export type ThemeMode = 'dark' | 'light';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
  status: string;
  timeline: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  period: string;
  degree: string;
  secondaryDetail?: string;
  scoreLabel: string;
  scoreValue: string;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  duration: string;
  points: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  pdfUrl: string;
  previewSrc: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  location: string;
  src: string;
  caption: string;
}

export function resolveInitialTheme(
  stored: string | null | undefined,
  prefersDark = true
): ThemeMode {
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return prefersDark ? 'dark' : 'light';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function getAdjacentPhotoIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) return -1;
  const safeIndex = ((currentIndex % total) + total) % total;
  if (direction === 'next') {
    return (safeIndex + 1) % total;
  }
  return (safeIndex - 1 + total) % total;
}

export function hasDecorativeLeadingNumber(text: string): boolean {
  return /^\s*0?\d+\s*[.)\-·:]/.test(text);
}
