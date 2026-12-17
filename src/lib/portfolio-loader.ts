import { DEFAULT_PROJECTS, DEFAULT_SITE_SETTINGS } from "@/data/portfolio";
import { enrichExperienceDurations } from "@/lib/duration";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import { PROJECTS_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import { AchievementItem, ProjectItem, SiteSettings } from "@/types/portfolio";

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
        { next: { revalidate: 60 } }
      ),
      sanityClient.fetch<ProjectItem[] | null>(
        PROJECTS_QUERY,
        {},
        { next: { revalidate: 60 } }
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
          instagramUrl:
            remoteSettings.instagramUrl || DEFAULT_SITE_SETTINGS.instagramUrl,
          showGithub: remoteSettings.showGithub ?? true,
          showLinkedIn: remoteSettings.showLinkedIn ?? true,
          showInstagram: remoteSettings.showInstagram ?? true,
          showEmail: remoteSettings.showEmail ?? true,
          experiences: enrichExperienceDurations(rawExperiences),
          credentials: normalizeAchievements(
            remoteSettings.credentials as unknown as RawAchievement[],
            DEFAULT_SITE_SETTINGS.credentials
          ),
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
