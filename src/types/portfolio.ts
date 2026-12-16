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
  credentials: string[];
  workSectionSubtitle: string;
  footerHeading: string;
  footerDescription: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  org: string;
  image?: string;
  liveUrl?: string;
  description: string;
  highlights: string[];
  tags: string[];
  impact: string;
}
