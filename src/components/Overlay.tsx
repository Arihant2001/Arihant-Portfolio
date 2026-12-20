"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Award, ExternalLink, Gem, X } from "lucide-react";
import { ExperienceGroup, ProjectItem, SiteSettings } from "@/types/portfolio";
import { useScrollLock } from "@/lib/useScrollLock";
import { ProjectDetailModal } from "./ProjectDetailModal";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  settings: SiteSettings;
  projects: ProjectItem[];
}

function getAssociatedProjects(
  company: string,
  projects: ProjectItem[]
): ProjectItem[] {
  const normalizedCompany = company.trim().toLowerCase();
  if (!normalizedCompany) return [];
  return projects.filter((p) => {
    const org = (p.org || "").split("·")[0].trim().toLowerCase();
    if (!org) return false;
    return (
      org === normalizedCompany ||
      org.includes(normalizedCompany) ||
      normalizedCompany.includes(org)
    );
  });
}

type ActiveSection = 0 | 1 | 2 | 3;

function getSectionForProgress(progress: number): ActiveSection {
  if (progress < 0.15) return 0;
  if (progress < 0.35) return 1;
  if (progress < 0.55) return 2;
  return 3;
}

export function Overlay({ scrollYProgress, settings, projects }: OverlayProps) {
  const [activeSection, setActiveSection] = useState<ActiveSection>(0);
  const [selectedGroup, setSelectedGroup] = useState<ExperienceGroup | null>(
    null
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const expViewportRef = useRef<HTMLDivElement>(null);
  const expContentRef = useRef<HTMLDivElement>(null);
  const maxOffsetRef = useRef(0);
  const expY = useMotionValue(0);

  const updateExpY = useCallback((progress: number) => {
    const start = 0.64;
    const end = 0.92;
    const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
    expY.set(-t * maxOffsetRef.current);
  }, [expY]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = getSectionForProgress(latest);
    if (next !== activeSection) {
      setActiveSection(next);
    }
    updateExpY(latest);
  });

  // Measure Experience list height so page scroll glides through 100% of it before unsticking
  useEffect(() => {
    if (activeSection !== 3) return;

    const measure = () => {
      const viewport = expViewportRef.current;
      const content = expContentRef.current;
      if (!viewport || !content) return;
      const overflow = content.offsetHeight - viewport.clientHeight;
      const extraBottom = window.innerWidth < 640 ? 12 : 48;
      maxOffsetRef.current = overflow > 0 ? overflow + extraBottom : 0;
      updateExpY(scrollYProgress.get());
    };

    measure();
    const raf = requestAnimationFrame(measure);
    const timer = setTimeout(measure, 350);
    const observer = new ResizeObserver(measure);
    if (expViewportRef.current) observer.observe(expViewportRef.current);
    if (expContentRef.current) observer.observe(expContentRef.current);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [activeSection, settings.experiences, scrollYProgress, updateExpY]);

  useScrollLock(Boolean(selectedGroup));

  useEffect(() => {
    if (!selectedGroup) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !selectedProject) setSelectedGroup(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedGroup, selectedProject]);

  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 sm:px-10">
        <div className="relative mx-auto h-full w-full max-w-6xl">
          <AnimatePresence mode="wait">
            {activeSection === 0 && (
              <motion.div
                key="section-0"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col items-start justify-end pb-24 text-left sm:justify-center sm:pb-0"
              >
                <div className="max-w-xl">
                  <h1 className="text-3xl font-semibold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl">
                    {settings.fullName}
                  </h1>
                  <p className="mt-3 text-sm font-medium tracking-wide text-zinc-300 sm:text-lg">
                    {settings.heroTagline}
                  </p>
                  <p className="mt-2.5 text-lg font-semibold tracking-tight text-amber-300 sm:text-2xl">
                    {settings.heroRole}
                  </p>

                  <div className="mt-10 inline-flex items-center gap-2.5 text-zinc-400">
                    <ArrowDown className="h-4 w-4 animate-bounce text-amber-400/80" />
                    <span className="text-[10px] tracking-[0.25em] uppercase">
                      Scroll to explore
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 1 && (
              <motion.div
                key="section-1"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col items-start justify-end pb-24 text-left sm:justify-center sm:pb-0"
              >
                <div className="max-w-xl text-left">
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                    {settings.section1Eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-5xl">
                    {settings.section1Heading}
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300/95 sm:text-base">
                    {settings.section1Body}
                  </p>
                </div>
              </motion.div>
            )}

            {activeSection === 2 && (
              <motion.div
                key="section-2"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col items-start justify-end pb-24 text-left sm:justify-center sm:pb-0"
              >
                <div className="max-w-xl text-left">
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-cyan-300">
                    {settings.section2Eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-5xl">
                    {settings.section2Heading}
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300/95 sm:text-base">
                    {settings.section2Body}
                  </p>
                </div>
              </motion.div>
            )}

            {activeSection === 3 && (
              <motion.div
                key="section-3"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col items-start justify-start pt-20 pb-4 text-left sm:pb-8"
              >
                <h2 className="mb-5 shrink-0 text-2xl font-semibold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-4xl">
                  Experience
                </h2>

                <div
                  ref={expViewportRef}
                  className="w-full max-w-xl flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_2%,black_92%,transparent_100%)]"
                >
                  <motion.div
                    ref={expContentRef}
                    style={{ y: expY }}
                    className="pt-4 pb-10"
                  >
                    <div className="space-y-6">
                      {settings.experiences.map((group) => {
                        const hasAssociatedProjects =
                          getAssociatedProjects(group.company, projects).length > 0;
                        const hasMultiple = group.roles.length > 1;
                        const singleRole = !hasMultiple ? group.roles[0] : null;

                        if (singleRole) {
                          const hasDetails = Boolean(
                            singleRole.description ||
                              group.description ||
                              hasAssociatedProjects
                          );
                          return (
                            <div
                              key={group.company}
                              className="border-b border-white/[0.08] pb-5 last:border-b-0 last:pb-0"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                                {hasDetails ? (
                                  <button
                                    type="button"
                                    onClick={() => setSelectedGroup(group)}
                                    className="pointer-events-auto group inline-flex items-center gap-1.5 text-left text-base font-semibold text-white transition-colors hover:text-amber-300 sm:text-lg cursor-pointer"
                                  >
                                    <span>{singleRole.title}</span>
                                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
                                  </button>
                                ) : (
                                  <h3 className="text-base font-semibold text-white sm:text-lg">
                                    {singleRole.title}
                                  </h3>
                                )}
                                <span className="hidden text-xs text-zinc-400 sm:inline">
                                  {singleRole.period}
                                </span>
                              </div>
                              <p className="mt-0.5 text-sm text-zinc-300">
                                {group.company}
                                {group.employmentType && (
                                  <span className="text-zinc-400">
                                    {" "}
                                    · {group.employmentType}
                                  </span>
                                )}
                              </p>
                              <p className="mt-0.5 text-xs text-zinc-400 sm:hidden">
                                {singleRole.period}
                              </p>

                              {singleRole.award && (
                                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300/95">
                                  <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                                  <span>{singleRole.award}</span>
                                </p>
                              )}

                              {singleRole.skills &&
                                singleRole.skills.length > 0 && (
                                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400">
                                    <Gem className="h-3 w-3 shrink-0 text-zinc-500" />
                                    <span>{singleRole.skills.join(", ")}</span>
                                  </p>
                                )}
                            </div>
                          );
                        }

                        const hasMultiDetails = Boolean(
                          group.description ||
                            group.roles.some((r) => Boolean(r.description)) ||
                            hasAssociatedProjects
                        );

                        return (
                          <div
                            key={group.company}
                            className="border-b border-white/[0.08] pb-5 last:border-b-0 last:pb-0"
                          >
                            {/* Company Header */}
                            <div className="flex flex-wrap items-baseline gap-x-2.5">
                              {hasMultiDetails ? (
                                <button
                                  type="button"
                                  onClick={() => setSelectedGroup(group)}
                                  className="pointer-events-auto group inline-flex items-center gap-1.5 text-left text-base font-semibold text-white transition-colors hover:text-amber-300 sm:text-lg cursor-pointer"
                                >
                                  <span>{group.company}</span>
                                  <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
                                </button>
                              ) : (
                                <h3 className="text-base font-semibold text-white sm:text-lg">
                                  {group.company}
                                </h3>
                              )}
                              {group.employmentType && (
                                <span className="text-xs text-zinc-400">
                                  · {group.employmentType}
                                </span>
                              )}
                              {group.totalDuration && (
                                <span className="hidden text-xs text-zinc-400 sm:inline">
                                  · {group.totalDuration}
                                </span>
                              )}
                            </div>
                            {group.totalDuration && (
                              <p className="mt-0.5 text-xs text-zinc-400 sm:hidden">
                                {group.totalDuration}
                              </p>
                            )}

                            {/* Connected Vertical Timeline */}
                            <ol className="relative mt-3.5 ml-2 space-y-3.5 border-l border-white/15 pl-5">
                              {group.roles.map((role, rIdx) => (
                                <li
                                  key={`${group.company}-${role.title}-${rIdx}`}
                                  className="relative"
                                >
                                  <span
                                    className={`absolute left-[-20.5px] top-1.5 h-2 w-2 -translate-x-1/2 rounded-full ${
                                      role.isCurrent
                                        ? "bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.85)]"
                                        : "bg-zinc-500"
                                    }`}
                                  />

                                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                                    <p className="text-sm font-semibold text-zinc-100 sm:text-base">
                                      {role.title}
                                    </p>
                                    <span className="hidden text-xs text-zinc-400 sm:inline">
                                      {role.period}
                                    </span>
                                  </div>
                                  <p className="mt-0.5 text-xs text-zinc-400 sm:hidden">
                                    {role.period}
                                  </p>

                                  {role.award && (
                                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300/95">
                                      <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                                      <span>{role.award}</span>
                                    </p>
                                  )}

                                  {role.skills && role.skills.length > 0 && (
                                    <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-400">
                                      <Gem className="h-3 w-3 shrink-0 text-zinc-500" />
                                      <span>{role.skills.join(", ")}</span>
                                    </p>
                                  )}
                                </li>
                              ))}
                            </ol>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Optional Experience Description Modal (Portaled to document.body above Header z-40) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedGroup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGroup(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#18181b]/95 shadow-2xl backdrop-blur-2xl"
            >
              <div className="modal-scroll relative max-h-[85vh] overflow-y-auto overscroll-contain p-6 sm:p-8">
              <button
                type="button"
                onClick={() => setSelectedGroup(null)}
                aria-label="Close experience details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {selectedGroup.roles.length === 1 ? (
                <>
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                    {selectedGroup.roles[0].period}
                  </p>
                  <h3 className="mt-2 pr-10 text-2xl font-semibold text-white">
                    {selectedGroup.roles[0].title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">
                    {selectedGroup.company}
                    {selectedGroup.employmentType && (
                      <span className="text-zinc-400">
                        {" "}
                        · {selectedGroup.employmentType}
                      </span>
                    )}
                  </p>

                  {(selectedGroup.roles[0].description ||
                    selectedGroup.description) && (
                    <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {selectedGroup.roles[0].description ||
                        selectedGroup.description}
                    </p>
                  )}

                  {selectedGroup.roles[0].award && (
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                      <Award className="h-4 w-4 text-amber-400" />
                      <span>{selectedGroup.roles[0].award}</span>
                    </p>
                  )}

                  {selectedGroup.roles[0].skills.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                      {selectedGroup.roles[0].skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                  <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        lockScroll={false}
      />
    </>
              ) : (
                <>
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                    Experience Overview{" "}
                    {selectedGroup.totalDuration
                      ? `· ${selectedGroup.totalDuration}`
                      : ""}
                  </p>
                  <h3 className="mt-2 pr-10 text-2xl font-semibold text-white">
                    {selectedGroup.company}
                    {selectedGroup.employmentType && (
                      <span className="ml-2 text-sm font-normal text-zinc-400">
                        · {selectedGroup.employmentType}
                      </span>
                    )}
                  </h3>

                  {selectedGroup.description && (
                    <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {selectedGroup.description}
                    </p>
                  )}

                  <ol className="relative mt-6 ml-2 space-y-5 border-l border-white/15 pl-5">
                    {selectedGroup.roles.map((role, idx) => (
                      <li key={`${role.title}-${idx}`} className="relative">
                        <span
                          className={`absolute left-[-20.5px] top-1.5 h-2 w-2 -translate-x-1/2 rounded-full ${
                            role.isCurrent
                              ? "bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.85)]"
                              : "bg-zinc-500"
                          }`}
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-sm font-semibold text-white sm:text-base">
                            {role.title}
                          </h4>
                          <span className="text-xs text-zinc-400">
                            {role.period}
                          </span>
                        </div>
                        {role.description && (
                          <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                            {role.description}
                          </p>
                        )}
                        {role.award && (
                          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                            <Award className="h-3.5 w-3.5 text-amber-400" />
                            <span>{role.award}</span>
                          </p>
                        )}
                        {role.skills.length > 0 && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400">
                            <Gem className="h-3 w-3 shrink-0 text-zinc-500" />
                            <span>{role.skills.join(", ")}</span>
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                  <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        lockScroll={false}
      />
    </>
              )}

              {/* Associated Projects for this Organization */}
              {(() => {
                const associated = getAssociatedProjects(
                  selectedGroup.company,
                  projects
                );
                if (associated.length === 0) return null;
                return (
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <h4 className="text-xs font-semibold tracking-widest uppercase text-zinc-400">
                      Associated Projects
                    </h4>
                    <div className="mt-3 space-y-2.5">
                      {associated.map((proj) => (
                        <div
                          key={proj.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedProject(proj)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedProject(proj);
                            }
                          }}
                          className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-amber-400/40 hover:bg-white/[0.06] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-amber-200">
                              <span>{proj.title}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
                            </p>
                            {proj.timeline && (
                              <span className="text-xs text-zinc-400">
                                {proj.timeline}
                              </span>
                            )}
                          </div>
                          {proj.subtitle && (
                            <p className="mt-0.5 text-[11px] font-medium tracking-wider uppercase text-amber-400/90">
                              {proj.subtitle}
                            </p>
                          )}
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                            {proj.description}
                          </p>
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-amber-300 hover:underline"
                            >
                              <span>Live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
              </div>
            </motion.div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        lockScroll={false}
      />
    </>
  );
}
