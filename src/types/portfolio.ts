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
  employmentType?: string;
  totalDuration?: string;
  description?: string;
  roles: ExperienceRole[];
}

export interface AchievementItem {
  title: string;
  url?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export type ProfilePlatform =
  | "leetcode"
  | "codechef"
  | "geeksforgeeks"
  | "hackerrank"
  | "github"
  | "resume"
  | "linkedin"
  | "other";

export interface ProfileLinkItem {
  platform: ProfilePlatform;
  title: string;
  url: string;
  visible?: boolean;
}

export type CodingProfileKey =
  | "leetcode"
  | "codechef"
  | "geeksforgeeks"
  | "hackerrank"
  | "github"
  | "resume";

export type ConnectProfileKey = "phone" | "linkedin" | "email";

export type FloatingIconKey = CodingProfileKey | ConnectProfileKey;

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  honors?: string;
  description?: string;
  highlights?: string[];
  isCurrent?: boolean;
}

export interface JourneyChapter {
  phase: string;
  title: string;
  body: string;
}

export interface EnjoyBuildingItem {
  title: string;
  description: string;
  tags?: string[];
}

export interface BeyondWorkItem {
  title: string;
  companyValue: string;
  description: string;
}

export type CreatorPlatform =
  | "linkedin"
  | "github"
  | "instagram"
  | "youtube"
  | "x"
  | "medium"
  | "substack"
  | "other";

export interface CreatorProfileItem {
  platform: CreatorPlatform;
  title: string;
  handleOrRole?: string;
  url: string;
  visible?: boolean;
}

export interface AboutMeContent {
  eyebrow: string;
  headline: string;
  intro: string;
  recruiterNote?: string;
  education: EducationItem[];
  journey: JourneyChapter[];
  enjoyBuilding: EnjoyBuildingItem[];
  beyondWork: BeyondWorkItem[];
  creatorProfiles: CreatorProfileItem[];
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
  skillCategories: SkillCategory[];
  profiles: ProfileLinkItem[];
  workSectionSubtitle: string;
  footerHeading: string;
  footerDescription: string;
  email: string;
  phoneNumber?: string;
  linkedinUrl: string;
  githubUrl: string;
  leetcodeUrl?: string;
  codechefUrl?: string;
  gfgUrl?: string;
  hackerrankUrl?: string;
  resumeUrl?: string;
  showGithub?: boolean;
  showLinkedIn?: boolean;
  showEmail?: boolean;
  showPhone?: boolean;
  showLeetCode?: boolean;
  showCodeChef?: boolean;
  showGfg?: boolean;
  showHackerRank?: boolean;
  showResume?: boolean;
  profileOrder?: CodingProfileKey[];
  connectOrder?: ConnectProfileKey[];
  floatingIcons?: FloatingIconKey[];
  aboutMe?: AboutMeContent;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  org?: string;
  timeline?: string;
  image?: string;
  liveUrl?: string;
  description: string;
  highlights: string[];
  tags: string[];
}
