import { DEFAULT_PROJECTS, DEFAULT_SITE_SETTINGS } from "@/data/portfolio";
import { enrichExperienceDurations } from "@/lib/duration";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import { PROJECTS_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import {
  AchievementItem,
  ProjectItem,
  SiteSettings,
  SkillCategory,
} from "@/types/portfolio";

type RawSkillCategory = {
  category?: string;
  skills?: string | string[];
};

function normalizeSkillCategories(
  raw: RawSkillCategory[] | undefined,
  fallback: SkillCategory[]
): SkillCategory[] {
  if (!raw || raw.length === 0) return fallback;
  return raw
    .map((group) => {
      const skillsArray = Array.isArray(group.skills)
        ? group.skills
        : typeof group.skills === "string"
        ? group.skills.split(",")
        : [];
      return {
        category: (group.category || "").trim(),
        skills: skillsArray.map((s) => s.trim()).filter(Boolean),
      };
    })
    .filter((group) => group.category !== "");
}

type RawAchievement = string | { title?: string; url?: string };

function normalizeAchievements(
  raw: RawAchievement[] | undefined,
  fallback: AchievementItem[]
): AchievementItem[] {
  if (!raw || raw.length === 0) return fallback;
  return raw
    .map((item) =>
      typeof item === "string"
        ? { title: item }
        : { title: item?.title || "", url: item?.url }
    )
    .filter((item) => item.title.trim() !== "");
}

export async function getPortfolioContent(): Promise<{
  settings: SiteSettings;
  projects: ProjectItem[];
  source: "sanity" | "default";
}> {
  const defaultSettingsWithDurations: SiteSettings = {
    ...DEFAULT_SITE_SETTINGS,
    experiences: enrichExperienceDurations(DEFAULT_SITE_SETTINGS.experiences),
  };

  if (!isSanityConfigured || !sanityClient) {
    return {
      settings: defaultSettingsWithDurations,
      projects: DEFAULT_PROJECTS,
      source: "default",
    };
  }

  try {
    const [remoteSettings, remoteProjects] = await Promise.all([
      sanityClient.fetch<Partial<SiteSettings> | null>(
        SITE_SETTINGS_QUERY,
        {},
        { cache: "no-store" }
      ),
      sanityClient.fetch<ProjectItem[] | null>(
        PROJECTS_QUERY,
        {},
        { cache: "no-store" }
      ),
    ]);

    const rawExperiences =
      remoteSettings?.experiences && remoteSettings.experiences.length > 0
        ? remoteSettings.experiences
        : DEFAULT_SITE_SETTINGS.experiences;

    const settings: SiteSettings = remoteSettings
      ? {
          ...DEFAULT_SITE_SETTINGS,
          ...remoteSettings,
          leetcodeUrl:
            remoteSettings.leetcodeUrl || DEFAULT_SITE_SETTINGS.leetcodeUrl,
          codechefUrl:
            remoteSettings.codechefUrl || DEFAULT_SITE_SETTINGS.codechefUrl,
          gfgUrl: remoteSettings.gfgUrl || DEFAULT_SITE_SETTINGS.gfgUrl,
          hackerrankUrl:
            remoteSettings.hackerrankUrl || DEFAULT_SITE_SETTINGS.hackerrankUrl,
          resumeUrl:
            remoteSettings.resumeUrl || DEFAULT_SITE_SETTINGS.resumeUrl,
          showGithub: remoteSettings.showGithub ?? true,
          showLinkedIn: remoteSettings.showLinkedIn ?? true,
          showEmail: remoteSettings.showEmail ?? true,
          showPhone: remoteSettings.showPhone ?? true,
          showLeetCode: remoteSettings.showLeetCode ?? true,
          showCodeChef: remoteSettings.showCodeChef ?? true,
          showGfg: remoteSettings.showGfg ?? true,
          showHackerRank: remoteSettings.showHackerRank ?? true,
          showResume: remoteSettings.showResume ?? true,
          profileOrder:
            remoteSettings.profileOrder &&
            remoteSettings.profileOrder.length > 0
              ? remoteSettings.profileOrder
              : DEFAULT_SITE_SETTINGS.profileOrder,
          connectOrder:
            remoteSettings.connectOrder &&
            remoteSettings.connectOrder.length > 0
              ? remoteSettings.connectOrder
              : DEFAULT_SITE_SETTINGS.connectOrder,
          floatingIcons:
            remoteSettings.floatingIcons &&
            remoteSettings.floatingIcons.length > 0
              ? remoteSettings.floatingIcons
              : DEFAULT_SITE_SETTINGS.floatingIcons,
          experiences: enrichExperienceDurations(rawExperiences),
          credentials: normalizeAchievements(
            remoteSettings.credentials as unknown as RawAchievement[],
            DEFAULT_SITE_SETTINGS.credentials
          ),
          skillCategories: normalizeSkillCategories(
            remoteSettings.skillCategories as unknown as RawSkillCategory[],
            DEFAULT_SITE_SETTINGS.skillCategories
          ),
          profiles:
            remoteSettings.profiles && remoteSettings.profiles.length > 0
              ? remoteSettings.profiles
              : DEFAULT_SITE_SETTINGS.profiles,
          aboutMe: {
            eyebrow:
              remoteSettings.aboutMe?.eyebrow ||
              DEFAULT_SITE_SETTINGS.aboutMe!.eyebrow,
            headline:
              remoteSettings.aboutMe?.headline ||
              DEFAULT_SITE_SETTINGS.aboutMe!.headline,
            intro:
              remoteSettings.aboutMe?.intro ||
              DEFAULT_SITE_SETTINGS.aboutMe!.intro,
            recruiterNote:
              remoteSettings.aboutMe?.recruiterNote ??
              DEFAULT_SITE_SETTINGS.aboutMe!.recruiterNote,
            education:
              remoteSettings.aboutMe?.education &&
              remoteSettings.aboutMe.education.length > 0
                ? remoteSettings.aboutMe.education
                : DEFAULT_SITE_SETTINGS.aboutMe!.education,
            journey:
              remoteSettings.aboutMe?.journey &&
              remoteSettings.aboutMe.journey.length > 0
                ? remoteSettings.aboutMe.journey
                : DEFAULT_SITE_SETTINGS.aboutMe!.journey,
            enjoyBuilding:
              remoteSettings.aboutMe?.enjoyBuilding &&
              remoteSettings.aboutMe.enjoyBuilding.length > 0
                ? remoteSettings.aboutMe.enjoyBuilding
                : DEFAULT_SITE_SETTINGS.aboutMe!.enjoyBuilding,
            beyondWork:
              remoteSettings.aboutMe?.beyondWork &&
              remoteSettings.aboutMe.beyondWork.length > 0
                ? remoteSettings.aboutMe.beyondWork
                : DEFAULT_SITE_SETTINGS.aboutMe!.beyondWork,
            creatorProfiles:
              remoteSettings.aboutMe?.creatorProfiles &&
              remoteSettings.aboutMe.creatorProfiles.length > 0
                ? remoteSettings.aboutMe.creatorProfiles
                : DEFAULT_SITE_SETTINGS.aboutMe!.creatorProfiles,
          },
        }
      : defaultSettingsWithDurations;

    const projects =
      remoteProjects && remoteProjects.length > 0
        ? remoteProjects
        : DEFAULT_PROJECTS;

    return {
      settings,
      projects,
      source:
        remoteSettings || (remoteProjects && remoteProjects.length > 0)
          ? "sanity"
          : "default",
    };
  } catch (error) {
    console.warn("Sanity fetch failed, falling back to default content:", error);
    return {
      settings: defaultSettingsWithDurations,
      projects: DEFAULT_PROJECTS,
      source: "default",
    };
  }
}
