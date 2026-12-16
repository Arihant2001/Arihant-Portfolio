import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { SiteSettings } from "@/types/portfolio";

interface FooterProps {
  settings: SiteSettings;
  source: "sanity" | "default";
}

export function Footer({ settings, source }: FooterProps) {
  const links = [
    settings.email
      ? { label: "Email", href: `mailto:${settings.email}` }
      : null,
    settings.linkedinUrl
      ? { label: "LinkedIn", href: settings.linkedinUrl }
      : null,
    settings.githubUrl ? { label: "GitHub", href: settings.githubUrl } : null,
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer
      id="contact"
      className="border-t border-white/[0.08] bg-[#121212] px-6 py-16 sm:px-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 sm:flex-row sm:items-end">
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

        <div className="flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition-all hover:border-amber-400/40 hover:bg-white/[0.08] hover:text-white"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-amber-400" />
            </a>
          ))}
        </div>
      </div>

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
