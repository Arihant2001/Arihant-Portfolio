"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, FileText } from "lucide-react";
import {
  CodingProfileKey,
  ProfileLinkItem,
  ProfilePlatform,
  SiteSettings,
} from "@/types/portfolio";
import {
  CodeChefIcon,
  GeeksForGeeksIcon,
  GitHubIcon,
  HackerRankIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "./SocialIcons";

interface ProfilesProps {
  settings: SiteSettings;
}

function getPlatformIcon(platform: ProfilePlatform) {
  const iconClass =
    "h-3.5 w-3.5 text-zinc-200 transition-colors group-hover:text-amber-300 sm:h-4 sm:w-4";
  switch (platform) {
    case "leetcode":
      return <LeetCodeIcon className={iconClass} />;
    case "codechef":
      return <CodeChefIcon className={iconClass} />;
    case "geeksforgeeks":
      return <GeeksForGeeksIcon className={iconClass} />;
    case "hackerrank":
      return <HackerRankIcon className={iconClass} />;
    case "github":
      return <GitHubIcon className={iconClass} />;
    case "resume":
      return <FileText className={iconClass} />;
    case "linkedin":
      return <LinkedInIcon className={iconClass} />;
    default:
      return <Code2 className={iconClass} />;
  }
}

export function Profiles({ settings }: ProfilesProps) {
  const dedicatedMap: Record<CodingProfileKey, ProfileLinkItem | null> = {
    leetcode:
      settings.showLeetCode !== false && settings.leetcodeUrl
        ? {
            platform: "leetcode",
            title: "LeetCode",
            url: settings.leetcodeUrl,
            visible: true,
          }
        : null,
    codechef:
      settings.showCodeChef !== false && settings.codechefUrl
        ? {
            platform: "codechef",
            title: "CodeChef",
            url: settings.codechefUrl,
            visible: true,
          }
        : null,
    geeksforgeeks:
      settings.showGfg !== false && settings.gfgUrl
        ? {
            platform: "geeksforgeeks",
            title: "GeeksforGeeks",
            url: settings.gfgUrl,
            visible: true,
          }
        : null,
    hackerrank:
      settings.showHackerRank !== false && settings.hackerrankUrl
        ? {
            platform: "hackerrank",
            title: "HackerRank",
            url: settings.hackerrankUrl,
            visible: true,
          }
        : null,
    github:
      settings.showGithub !== false && settings.githubUrl
        ? {
            platform: "github",
            title: "GitHub",
            url: settings.githubUrl,
            visible: true,
          }
        : null,
    resume:
      settings.showResume !== false && settings.resumeUrl
        ? {
            platform: "resume",
            title: "Resume",
            url: settings.resumeUrl,
            visible: true,
          }
        : null,
  };

  const order: CodingProfileKey[] =
    settings.profileOrder && settings.profileOrder.length > 0
      ? settings.profileOrder
      : [
          "leetcode",
          "codechef",
          "geeksforgeeks",
          "hackerrank",
          "github",
          "resume",
        ];

  const orderedDedicated = order
    .map((key) => dedicatedMap[key])
    .filter(Boolean) as ProfileLinkItem[];

  if (!order.includes("resume") && dedicatedMap.resume) {
    orderedDedicated.push(dedicatedMap.resume);
  }

  const dedicatedPlatformKeys = new Set<ProfilePlatform>([
    "leetcode",
    "codechef",
    "geeksforgeeks",
    "hackerrank",
    "github",
    "resume",
  ]);
  const extraProfiles = (settings.profiles || []).filter(
    (p) =>
      p.visible !== false &&
      p.url &&
      p.title &&
      !dedicatedPlatformKeys.has(p.platform)
  );

  const visibleProfiles = [...orderedDedicated, ...extraProfiles];

  if (visibleProfiles.length === 0) return null;

  return (
    <section
      id="profiles"
      className="scroll-mt-24 bg-[#121212] px-6 pb-6 sm:px-10 sm:pb-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="mx-auto flex max-w-6xl flex-col justify-between gap-8 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-end sm:pt-10"
      >
        <div className="shrink-0">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
            Profiles
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Where I code &amp; solve.
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
            Competitive programming, open-source repositories, and algorithmic
            problem solving across platforms.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-3 sm:flex-wrap-reverse sm:items-end sm:self-end sm:justify-end">
          {visibleProfiles.map((profile) => (
            <a
              key={`${profile.platform}-${profile.title}`}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-zinc-200 transition-all hover:border-amber-400/40 hover:bg-white/[0.08] hover:text-amber-200 sm:h-11 sm:gap-2.5 sm:px-4 sm:text-sm"
            >
              {getPlatformIcon(profile.platform)}
              <span className="transition-colors group-hover:text-amber-200">
                {profile.title}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
