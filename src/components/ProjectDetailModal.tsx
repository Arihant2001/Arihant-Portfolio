"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { useScrollLock } from "@/lib/useScrollLock";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  lockScroll?: boolean;
}

function getCompanyName(org?: string): string {
  return org ? org.split("·")[0].trim() : "";
}

export function ProjectDetailModal({
  project,
  onClose,
  lockScroll = true,
}: ProjectDetailModalProps) {
  useScrollLock(Boolean(project) && lockScroll);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className={`fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-md ${
            lockScroll ? "bg-black/55" : "bg-black/30"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#18181b]/95 shadow-2xl backdrop-blur-2xl"
          >
            <div className="modal-scroll relative max-h-[88vh] overflow-y-auto overscroll-contain p-6 sm:p-8">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Header matching outer card */}
              <div className="flex flex-wrap items-baseline justify-between gap-2 pr-10">
                <span className="text-xs font-medium tracking-wider uppercase text-amber-400/90">
                  {project.subtitle}
                </span>
                {project.timeline && (
                  <span className="shrink-0 text-xs text-zinc-400">
                    {project.timeline}
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 pr-10 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {project.title}
              </h3>

              {project.image && (
                <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-cover"
                  />
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {project.description}
              </p>

              {(project.highlights || []).length > 0 && (
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <h4 className="text-xs font-semibold tracking-widest uppercase text-zinc-400">
                    Architecture &amp; Product Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {(project.highlights || []).map((item, i) => (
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
              )}

              {/* Footer matching outer card */}
              <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(project.tags || []).map((tag) => (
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
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
