"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface HeaderProps {
  fullName: string;
}

export function Header({ fullName }: HeaderProps) {
  const [isGlass, setIsGlass] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollyEl = document.querySelector(
        '[aria-label="Interactive scrollytelling hero"]'
      ) as HTMLElement | null;
      if (!scrollyEl) return;
      const maxScroll = scrollyEl.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const progress = (window.scrollY - scrollyEl.offsetTop) / maxScroll;
      // Activate translucent liquid glass once the end of Experience is reached (0.88)
      setIsGlass(progress >= 0.88);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToExperience = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const scrollyEl = document.querySelector(
      '[aria-label="Interactive scrollytelling hero"]'
    ) as HTMLElement | null;
    if (!scrollyEl) return;
    e.preventDefault();
    const maxScroll = scrollyEl.offsetHeight - window.innerHeight;
    const targetY = scrollyEl.offsetTop + maxScroll * 0.58;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const headerOffset = 92;
    const targetY =
      el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isGlass
          ? "bg-[#121212]/70 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:py-5">
        <a
          href="#"
          className="text-base font-semibold tracking-tight text-white transition-colors hover:text-amber-300"
        >
          {fullName}
          <span className="text-amber-400">.</span>
        </a>

        <nav className="flex items-center gap-4 text-xs font-medium tracking-wide text-zinc-400 sm:gap-6 sm:text-sm">
          <a
            href="#experience"
            onClick={scrollToExperience}
            className="hidden transition-colors hover:text-white sm:inline"
          >
            Experience
          </a>
          <a
            href="#achievements"
            onClick={(e) => scrollToSection(e, "achievements")}
            className="hidden transition-colors hover:text-white sm:inline"
          >
            Achievements
          </a>
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
            className="transition-colors hover:text-white"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs text-white transition-all hover:border-amber-400/50 hover:bg-white/[0.12]"
          >
            <span>Connect with Me</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-amber-400" />
          </a>
        </nav>
      </div>
    </header>
  );
}
