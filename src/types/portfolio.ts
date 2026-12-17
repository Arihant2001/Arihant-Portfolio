export interface ExperienceRole {
  title: string;
  period: string;
  award?: string;
  description?: string;
  skills: string[];
  isCurrent?: boolean;
}

export interface ExperienceGroup {
  company: string;
  totalDuration?: string;
  description?: string;
  roles: ExperienceRole[];
}

export interface AchievementItem {
  title: string;
  url?: string;
}

export interface SiteSettings {
  fullName: string;
  heroTagline: string;
  heroRole: string;
  section1Eyebrow: string;
  section1Heading: string;
  section1Body: string;
  section2Eyebrow: string;
  section2Heading: string;
  section2Body: string;
  experiences: ExperienceGroup[];
  credentials: AchievementItem[];
  workSectionSubtitle: string;
  footerHeading: string;
  footerDescription: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  instagramUrl?: string;
  showGithub?: boolean;
  showLinkedIn?: boolean;
  showInstagram?: boolean;
  showEmail?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  org?: string;
  timeline?: string;
  liveUrl?: string;
  description: string;
  highlights: string[];
  tags: string[];
}
