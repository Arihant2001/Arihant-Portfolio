"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { ProjectItem, SiteSettings } from "@/types/portfolio";
import { ProjectDetailModal } from "./ProjectDetailModal";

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

  return (
    <section
      id="work"
      className="relative z-20 bg-[#121212] px-6 pt-0 pb-6 sm:px-10 sm:pt-16 sm:pb-10"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-amber-500/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Mobile separator between Experience and Projects */}
        <div className="mb-6 border-t border-white/[0.08] sm:hidden" />

        {/* 1. Projects Section */}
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
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-right">
            {settings.workSectionSubtitle}
          </p>
        </motion.div>

        <div className="mb-6 grid gap-6 md:grid-cols-2 sm:mb-10">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.28, ease: "easeOut", delay: idx * 0.05 }}
              onClick={() => setSelected(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-[border-color,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-amber-400/45 hover:bg-white/[0.05] hover:shadow-[inset_0_0_36px_-12px_rgba(245,158,11,0.24)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:p-7"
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
                    {(project.tags || []).slice(0, 3).map((tag) => (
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
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300 transition-colors hover:border-amber-300/70 hover:bg-amber-400/20 hover:text-amber-200"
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

        {/* 2. Skills Section */}
        <motion.div
          id="skills"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="mb-6 scroll-mt-24 border-t border-white/[0.08] pt-6 sm:mb-10 sm:pt-10"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Skills
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-right">
              End-to-end engineering, distributed systems, product strategy, and
              applied AI.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {settings.skillCategories.map((group, idx) => {
              const isHeroTile =
                idx === 0 && settings.skillCategories.length === 5;
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.28,
                    ease: "easeOut",
                    delay: idx * 0.05,
                  }}
                  className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl ${
                    isHeroTile ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <h3 className="text-base font-semibold tracking-tight text-amber-300 sm:text-lg">
                    {group.category}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(group.skills || []).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* 3. Achievements Section (Layout matching Skills) */}
        <motion.div
          id="achievements"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="scroll-mt-24 border-t border-white/[0.08] pt-6 sm:pt-10"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Achievements
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-right">
              Distinctions, competitive programming milestones, and leadership
              recognitions.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {settings.credentials.map((item) => {
              const baseCardClasses =
                "flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 backdrop-blur-md";

              if (item.url) {
                return (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group ${baseCardClasses} transition-colors hover:border-amber-400/30 hover:bg-white/[0.05]`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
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
                <div key={item.title} className={baseCardClasses}>
                  <div className="flex min-w-0 items-center gap-3">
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
      </div>

      {/* Project Detail Modal (Portaled to document.body so it sits above Header z-40) */}
      <ProjectDetailModal
        project={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
