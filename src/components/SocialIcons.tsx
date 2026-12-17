"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SiteSettings } from "@/types/portfolio";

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

interface FloatingSocialDockProps {
  settings: SiteSettings;
}

export function FloatingSocialDock({ settings }: FloatingSocialDockProps) {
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

  const items = [
    settings.showGithub !== false && settings.githubUrl
      ? {
          label: "GitHub",
          href: settings.githubUrl,
          icon: <GitHubIcon className="h-5 w-5" />,
        }
      : null,
    settings.showLinkedIn !== false && settings.linkedinUrl
      ? {
          label: "LinkedIn",
          href: settings.linkedinUrl,
          icon: <LinkedInIcon className="h-5 w-5" />,
        }
      : null,
    settings.showInstagram !== false && settings.instagramUrl
      ? {
          label: "Instagram",
          href: settings.instagramUrl,
          icon: <InstagramIcon className="h-5 w-5" />,
        }
      : null,
  ].filter(Boolean) as {
    label: string;
    href: string;
    icon: React.ReactNode;
  }[];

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
          className="fixed right-6 bottom-6 z-40 flex items-center gap-2 rounded-full border border-white/10 bg-[#121212]/75 p-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-2xl backdrop-saturate-150"
        >
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-amber-300"
            >
              {item.icon}
            </a>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
