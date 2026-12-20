"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, FileText, Globe, Phone } from "lucide-react";
import {
  CreatorPlatform,
  CreatorProfileItem,
  FloatingIconKey,
  SiteSettings,
} from "@/types/portfolio";

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function LeetCodeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

export function CodeChefIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.5"
      >
        cc
      </text>
    </svg>
  );
}

export function GeeksForGeeksIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="butt"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Left mirrored G */}
      <path d="M4.2 4.5 A5.2 5.2 0 1 1 2.8 8 H13" />
      {/* Right G */}
      <path d="M23.8 4.5 A5.2 5.2 0 1 0 25.2 8 H15" />
    </svg>
  );
}

export function HackerRankIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 10.885 0 12S13.287 24 12 24s-9.75-4.885-10.395-6c-.641-1.115-.641-10.885 0-12C2.25 4.886 10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .254-.115.254-.258 0-.094-.049-.176-.123-.221L9.223 4.882a.248.248 0 0 0-.354 0L7.302 6.43c-.075.045-.123.127-.123.221 0 .143.113.258.254.258h.7v10.033c0 .143.115.258.258.258h1.314c.143 0 .258-.115.258-.258v-4.294h4.074v4.036h-.701c-.141 0-.254.115-.254.258 0 .094.049.176.123.221l1.572 1.547a.248.248 0 0 0 .354 0l1.567-1.547c.075-.045.123-.127.123-.221 0-.143-.113-.258-.254-.258h-.7V7.057c0-.143-.115-.258-.258-.258h-1.313z" />
    </svg>
  );
}

export function GmailIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
    </svg>
  );
}

export function XIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function YouTubeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function getCreatorPlatformIcon(
  platform: CreatorPlatform,
  className = "h-4 w-4"
) {
  switch (platform) {
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "instagram":
      return <InstagramIcon className={className} />;
    case "x":
      return <XIcon className={className} />;
    case "youtube":
      return <YouTubeIcon className={className} />;
    case "medium":
    case "substack":
      return <BookOpen className={className} />;
    default:
      return <Globe className={className} />;
  }
}

interface FloatingSocialDockProps {
  settings: SiteSettings;
  creatorProfiles?: CreatorProfileItem[];
}

export function FloatingSocialDock({
  settings,
  creatorProfiles,
}: FloatingSocialDockProps) {
  const [isConnectVisible, setIsConnectVisible] = useState(false);

  useEffect(() => {
    const dockEl = document.getElementById("footer-social-dock");
    if (!dockEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsConnectVisible(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    observer.observe(dockEl);
    return () => observer.disconnect();
  }, []);

  const iconRegistry: Record<
    FloatingIconKey,
    { label: string; href: string; icon: React.ReactNode; external?: boolean } | null
  > = {
    github: settings.githubUrl
      ? {
          label: "GitHub",
          href: settings.githubUrl,
          icon: <GitHubIcon className="h-5 w-5" />,
          external: true,
        }
      : null,
    linkedin: settings.linkedinUrl
      ? {
          label: "LinkedIn",
          href: settings.linkedinUrl,
          icon: <LinkedInIcon className="h-5 w-5" />,
          external: true,
        }
      : null,
    leetcode: settings.leetcodeUrl
      ? {
          label: "LeetCode",
          href: settings.leetcodeUrl,
          icon: <LeetCodeIcon className="h-5 w-5" />,
          external: true,
        }
      : null,
    codechef: settings.codechefUrl
      ? {
          label: "CodeChef",
          href: settings.codechefUrl,
          icon: <CodeChefIcon className="h-5 w-5" />,
          external: true,
        }
      : null,
    geeksforgeeks: settings.gfgUrl
      ? {
          label: "GeeksforGeeks",
          href: settings.gfgUrl,
          icon: <GeeksForGeeksIcon className="h-5 w-5" />,
          external: true,
        }
      : null,
    hackerrank: settings.hackerrankUrl
      ? {
          label: "HackerRank",
          href: settings.hackerrankUrl,
          icon: <HackerRankIcon className="h-5 w-5" />,
          external: true,
        }
      : null,
    resume: settings.resumeUrl
      ? {
          label: "Resume",
          href: settings.resumeUrl,
          icon: <FileText className="h-5 w-5" />,
          external: true,
        }
      : null,
    email: settings.email
      ? {
          label: "Email",
          href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            settings.email
          )}`,
          icon: <GmailIcon className="h-5 w-5" />,
          external: true,
        }
      : null,
    phone: settings.phoneNumber
      ? {
          label: settings.phoneNumber,
          href: `tel:${settings.phoneNumber.replace(/\s+/g, "")}`,
          icon: <Phone className="h-5 w-5" />,
          external: false,
        }
      : null,
  };

  const selectedKeys: FloatingIconKey[] =
    settings.floatingIcons && settings.floatingIcons.length > 0
      ? settings.floatingIcons.filter((k) => k in iconRegistry)
      : ["github", "linkedin", "email"];

  const items: {
    label: string;
    href: string;
    icon: React.ReactNode;
    external?: boolean;
  }[] = creatorProfiles
    ? creatorProfiles
        .filter((p) => p.visible !== false && p.url && p.title)
        .map((p) => ({
          label: p.title,
          href: p.url,
          icon: getCreatorPlatformIcon(p.platform, "h-5 w-5"),
          external: true,
        }))
    : (selectedKeys
        .map((key) => iconRegistry[key])
        .filter(Boolean) as {
        label: string;
        href: string;
        icon: React.ReactNode;
        external?: boolean;
      }[]);

  if (items.length === 0) return null;

  return (
    <AnimatePresence>
      {!isConnectVisible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          aria-label="Quick social links"
          className="fixed right-3.5 bottom-3.5 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-[#121212]/60 p-1 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-2xl backdrop-saturate-150 sm:right-6 sm:bottom-6 sm:gap-1 sm:p-1"
        >
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              title={item.label}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-amber-300 [&_svg]:h-4 [&_svg]:w-4 sm:h-9 sm:w-9"
            >
              {item.icon}
            </a>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
