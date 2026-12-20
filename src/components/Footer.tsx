"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock, Phone } from "lucide-react";
import { ConnectProfileKey, SiteSettings } from "@/types/portfolio";
import { GmailIcon, LinkedInIcon } from "./SocialIcons";

interface FooterProps {
  settings: SiteSettings;
  source: "sanity" | "default";
}

export function Footer({ settings, source }: FooterProps) {
  const connectMap: Record<ConnectProfileKey, React.ReactNode | null> = {
    phone:
      settings.showPhone !== false && settings.phoneNumber ? (
        <div
          key="phone"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-zinc-200 sm:h-12 sm:gap-2 sm:px-5 sm:text-sm"
        >
          <Phone className="h-3.5 w-3.5 text-zinc-200 sm:h-4 sm:w-4" />
          <span>{settings.phoneNumber}</span>
        </div>
      ) : null,
    linkedin:
      settings.showLinkedIn !== false && settings.linkedinUrl ? (
        <a
          key="linkedin"
          href={settings.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 text-xs font-medium text-zinc-200 transition-all hover:border-amber-400/50 hover:bg-white/[0.12] hover:text-amber-200 sm:h-12 sm:gap-2 sm:px-5 sm:text-sm"
        >
          <LinkedInIcon className="h-3.5 w-3.5 text-zinc-200 transition-colors group-hover:text-amber-300 sm:h-4 sm:w-4" />
          <span className="transition-colors group-hover:text-amber-200">
            LinkedIn
          </span>
          <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300 sm:h-3.5 sm:w-3.5" />
        </a>
      ) : null,
    email:
      settings.showEmail !== false && settings.email ? (
        <a
          key="email"
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            settings.email
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 text-xs font-medium text-zinc-200 transition-all hover:border-amber-400/50 hover:bg-white/[0.12] hover:text-amber-200 sm:h-12 sm:gap-2.5 sm:px-5 sm:text-sm"
        >
          <GmailIcon className="h-3.5 w-3.5 text-zinc-200 transition-colors group-hover:text-amber-300 sm:h-4 sm:w-4" />
          <span className="transition-colors group-hover:text-amber-200">
            {settings.email}
          </span>
          <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300 sm:h-3.5 sm:w-3.5" />
        </a>
      ) : null,
  };

  const order: ConnectProfileKey[] =
    settings.connectOrder && settings.connectOrder.length > 0
      ? settings.connectOrder
      : ["phone", "linkedin", "email"];

  const orderedConnectItems = order
    .map((key) => connectMap[key])
    .filter(Boolean);

  return (
    <footer
      id="contact"
      className="bg-[#121212] px-6 pb-16 sm:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="mx-auto flex max-w-6xl flex-col justify-between gap-8 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-end sm:pt-10"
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

        {/* Ordered Connect Profiles: Call, LinkedIn, Email */}
        <div
          id="footer-social-dock"
          className="flex flex-wrap items-center justify-start gap-2.5 sm:flex-wrap-reverse sm:items-end sm:self-end sm:justify-end"
        >
          {orderedConnectItems}
        </div>
      </motion.div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-end gap-4 border-t border-white/[0.08] pt-6 text-xs text-zinc-500">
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
