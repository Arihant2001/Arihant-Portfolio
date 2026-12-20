"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Compass,
  Layers,
} from "lucide-react";
import { AboutMeContent } from "@/types/portfolio";
import { getCreatorPlatformIcon } from "./SocialIcons";

interface AboutContentProps {
  about: AboutMeContent;
}

export function AboutContent({ about }: AboutContentProps) {
  const visibleCreators = (about.creatorProfiles || []).filter(
    (p) => p.visible !== false && p.url && p.title
  );

  return (
    <div className="relative bg-[#121212] px-6 pt-28 pb-10 sm:px-10 sm:pt-32">
      {/* Subtle Ambient Glow matching main page */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-amber-500/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* 1. Hero / Thesis (Balanced 2-column layout) */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="pb-6 sm:pb-10"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-zinc-400 transition-colors hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:items-start">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                {about.eyebrow || "About Me"}
              </p>
              <h1 className="mt-3 whitespace-pre-line text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
                {about.headline}
              </h1>
              <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-zinc-300 sm:text-lg">
                {about.intro}
              </p>
            </div>

            <aside className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl lg:mt-6">
              {about.recruiterNote && (
                <div className="border-b border-white/[0.08] pb-4">
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-amber-400">
                    Core Operating Principle
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-200">
                    {about.recruiterNote}
                  </p>
                </div>
              )}

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-400">Primary Lens</span>
                  <span className="font-medium text-zinc-100">
                    Systems · Product · AI
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-400">Working Style</span>
                  <span className="font-medium text-zinc-100">
                    Problem-First &amp; High Ownership
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-400">Strengths</span>
                  <span className="font-medium text-zinc-100">
                    Clarity, Reliability &amp; Velocity
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </motion.section>

        {/* 2. Education (Card without left timeline line) */}
        {about.education && about.education.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-t border-white/[0.08] py-6 sm:py-10"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                  Academic Foundation
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                  Education
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-right">
                Building a foundation in computer science, problem-solving, and
                leadership.
              </p>
            </div>

            <div className="space-y-5">
              {about.education.map((edu, idx) => (
                <div
                  key={`${edu.institution}-${idx}`}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {edu.degree}
                    </h3>
                    <span className="text-xs font-medium text-zinc-400">
                      {edu.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-zinc-300">
                    {edu.institution}
                  </p>

                  {edu.honors && (
                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300/95">
                      <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{edu.honors}</span>
                    </p>
                  )}

                  {edu.description && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {edu.description}
                    </p>
                  )}

                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {edu.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 3. My Journey */}
        {about.journey && about.journey.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-t border-white/[0.08] py-6 sm:py-10"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                  Trajectory &amp; Growth
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                  My Journey
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-right">
                How my curiosity evolved from a blank screen to owning
                high-stakes systems and product decisions.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {about.journey.map((chapter, idx) => (
                <motion.div
                  key={`${chapter.phase}-${idx}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-amber-400/90">
                      {chapter.phase}
                    </span>
                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-white">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                      {chapter.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 4. What I Enjoy Building */}
        {about.enjoyBuilding && about.enjoyBuilding.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-t border-white/[0.08] py-6 sm:py-10"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                  Craft &amp; Problem Selection
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                  What I Enjoy Building
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-right">
                The types of challenges and product problems where I do my best
                work.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {about.enjoyBuilding.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10">
                      <Layers className="h-4 w-4 text-amber-300" />
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 5. Beyond Work (Values-Aligned Interests) */}
        {about.beyondWork && about.beyondWork.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-t border-white/[0.08] py-6 sm:py-10"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                  Culture Add &amp; Mindset
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                  Beyond Work
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-right">
                Habits and pursuits outside the IDE that sharpen how I
                collaborate, lead, and deliver.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {about.beyondWork.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-300">
                    <Compass className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.companyValue}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 6. Social Media & Creator Profiles (Matching main page Profiles layout) */}
        {visibleCreators.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-t border-white/[0.08] py-6 sm:py-10"
          >
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div className="shrink-0">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-400">
                  Voice &amp; Community
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Social &amp; Creator Profiles
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                  Where I share ideas, visual stories, and connect beyond code.
                </p>
              </div>

              <div
                id="footer-social-dock"
                className="flex flex-wrap-reverse items-end gap-3 sm:self-end sm:justify-end"
              >
                {visibleCreators.map((item) => (
                  <a
                    key={`${item.platform}-${item.title}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs font-medium text-zinc-200 transition-all hover:border-amber-400/40 hover:bg-white/[0.08] hover:text-amber-200 sm:text-sm"
                  >
                    {getCreatorPlatformIcon(
                      item.platform,
                      "h-4 w-4 shrink-0 text-zinc-200 transition-colors group-hover:text-amber-300"
                    )}
                    <span className="transition-colors group-hover:text-amber-200">
                      {item.title}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
                  </a>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* Minimal bottom bar */}
        <div className="flex flex-wrap items-center justify-end gap-4 border-t border-white/[0.08] pt-6 pb-6 text-xs text-zinc-500">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-amber-300"
          >
            <ArrowLeft className="h-3 w-3" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
