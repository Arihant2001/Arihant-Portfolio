"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Sparkles, X } from "lucide-react";
import { ProjectItem, SiteSettings } from "@/types/portfolio";

interface ProjectsProps {
  projects: ProjectItem[];
  settings: SiteSettings;
}

function getCompanyName(org?: string): string {
  return org ? org.split("·")[0].trim() : "";
}

function renderTitleWithArrow(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return (
      <span className="whitespace-nowrap">
        {title}
        <ArrowUpRight className="ml-1.5 inline-block h-5 w-5 align-middle text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
      </span>
    );
  }
  const lastWord = words.pop();
  const prefix = words.join(" ");
  return (
    <>
      {prefix}{" "}
      <span className="whitespace-nowrap">
        {lastWord}
        <ArrowUpRight className="ml-1.5 inline-block h-5 w-5 align-middle text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
      </span>
    </>
  );
}

export function Projects({ projects, settings }: ProjectsProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="work"
      className="relative z-20 bg-[#121212] px-6 pt-12 pb-24 sm:px-10 sm:pt-16 sm:pb-32"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-amber-500/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Achievements: Left Heading (matching Experience) + Right Grid */}
        <motion.div
          id="achievements"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="mb-20 scroll-mt-24 grid gap-8 border-y border-white/[0.08] py-12 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Achievements
            </h2>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-zinc-400">
              Distinctions, competitive programming milestones, and leadership
              recognitions.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {settings.credentials.map((item) => {
              const cardClasses =
                "group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 backdrop-blur-md transition-colors hover:border-amber-400/30 hover:bg-white/[0.05]";

              if (item.url) {
                return (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClasses}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber-400/25 bg-amber-400/10">
                        <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                      </span>
                      <span className="text-xs font-medium text-zinc-200 transition-colors group-hover:text-amber-200 sm:text-sm">
                        {item.title}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
                  </a>
                );
              }

              return (
                <div key={item.title} className={cardClasses}>
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber-400/25 bg-amber-400/10">
                      <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    </span>
                    <span className="text-xs font-medium text-zinc-200 sm:text-sm">
                      {item.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Section Heading */}
        <motion.div
          id="projects"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="mb-12 scroll-mt-24 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            Projects
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            {settings.workSectionSubtitle}
          </p>
        </motion.div>

        {/* Glass-Morphism Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.28, ease: "easeOut", delay: idx * 0.06 }}
              onClick={() => setSelected(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/35 hover:bg-white/[0.05] hover:shadow-[0_0_50px_-15px_rgba(245,158,11,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-medium tracking-wider uppercase text-amber-400/90">
                    {project.subtitle}
                  </span>
                  {project.timeline && (
                    <span className="shrink-0 text-xs text-zinc-400">
                      {project.timeline}
                    </span>
                  )}
                </div>

                {/* Title with inline Inspect Arrow glued to last word */}
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-amber-200 sm:text-2xl">
                  {renderTitleWithArrow(project.title)}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white transition-colors hover:border-amber-400/50 hover:text-amber-300"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>

                {getCompanyName(project.org) ? (
                  <p className="m-0 p-0 text-left text-xs font-medium text-zinc-400">
                    {getCompanyName(project.org)}
                  </p>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-[#18181b]/95 p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Header matching outer card */}
              <div className="flex flex-wrap items-baseline justify-between gap-2 pr-10">
                <span className="text-xs font-medium tracking-wider uppercase text-amber-400/90">
                  {selected.subtitle}
                </span>
                {selected.timeline && (
                  <span className="shrink-0 text-xs text-zinc-400">
                    {selected.timeline}
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 pr-10 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {selected.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {selected.description}
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="text-xs font-semibold tracking-widest uppercase text-zinc-400">
                  Architecture &amp; Product Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer matching outer card */}
              <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {selected.liveUrl ? (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white transition-colors hover:border-amber-400/50 hover:text-amber-300"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>

                {getCompanyName(selected.org) ? (
                  <p className="m-0 p-0 text-left text-xs font-medium text-zinc-400">
                    {getCompanyName(selected.org)}
                  </p>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
