"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";
import { SiteSettings } from "@/types/portfolio";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./SocialIcons";

interface FooterProps {
  settings: SiteSettings;
  source: "sanity" | "default";
}

export function Footer({ settings, source }: FooterProps) {
  const socialLinks = [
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

  return (
    <footer
      id="contact"
      className="border-t border-white/[0.08] bg-[#121212] px-6 py-16 sm:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="mx-auto flex max-w-6xl flex-col justify-between gap-8 sm:flex-row sm:items-end"
      >
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
            Get in Touch
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {settings.footerHeading}
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-400">
            {settings.footerDescription}
          </p>
        </div>

        {/* Docked Social Icons + Email */}
        <div
          id="footer-social-dock"
          className="flex flex-wrap items-center gap-2.5"
        >
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-all hover:border-amber-400/40 hover:bg-white/[0.08] hover:text-amber-300"
            >
              {item.icon}
            </a>
          ))}

          {settings.showEmail !== false && settings.email && (
            <a
              href={`mailto:${settings.email}`}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm font-medium text-white transition-all hover:border-amber-400/50 hover:bg-white/[0.12]"
            >
              <Mail className="h-4 w-4 text-amber-400" />
              <span>Email Me</span>
            </a>
          )}
        </div>
      </motion.div>

      <div className="mx-auto mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500">
        <span>
          © {new Date().getFullYear()} {settings.fullName}.
        </span>
        <div className="flex items-center gap-4">
          <span>
            {source === "sanity" ? "Sanity CMS" : "Default Content"}
          </span>
          <Link
            href="/studio"
            className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-amber-300"
          >
            <Lock className="h-3 w-3" />
            <span>Edit in Studio</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
