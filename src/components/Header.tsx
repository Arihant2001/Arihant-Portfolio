"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";

interface HeaderProps {
  fullName: string;
}

export function Header({ fullName }: HeaderProps) {
  const [isGlass, setIsGlass] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isAboutPage = pathname === "/about";

  useEffect(() => {
    const handleScroll = () => {
      if (isAboutPage) {
        setIsGlass(window.scrollY > 24);
        return;
      }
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
    if (!isAboutPage && window.location.hash === "#experience") {
      const scrollyEl = document.querySelector(
        '[aria-label="Interactive scrollytelling hero"]'
      ) as HTMLElement | null;
      if (scrollyEl) {
        const maxScroll = scrollyEl.offsetHeight - window.innerHeight;
        const targetY = scrollyEl.offsetTop + maxScroll * 0.58;
        requestAnimationFrame(() =>
          window.scrollTo({ top: targetY, behavior: "smooth" })
        );
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isAboutPage]);

  const scrollToExperience = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    if (isAboutPage) {
      e.preventDefault();
      router.push("/#experience");
      return;
    }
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
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) {
      if (isAboutPage) {
        e.preventDefault();
        router.push(`/#${id}`);
      }
      return;
    }
    e.preventDefault();
    const headerOffset = 92;
    const targetY =
      el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 px-6 transition-all duration-300 sm:px-10 ${
        isGlass
          ? "bg-[#121212]/70 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between py-4 sm:py-5">
        <div className="flex items-center gap-2.5 sm:gap-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold tracking-tight text-white transition-colors hover:text-amber-300 sm:gap-2.5 sm:text-base"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              fill="none"
              className="h-7 w-7 shrink-0"
              aria-hidden="true"
            >
              <rect width="64" height="64" rx="16" fill="#121212" />
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="14"
                stroke="#ffffff"
                strokeOpacity="0.18"
                strokeWidth="2"
              />
              <path
                d="M17.5 44L26 20H31L39.5 44H34.7L32.9 38.4H24.1L22.3 44H17.5ZM25.3 34.4H31.7L28.5 24.4L25.3 34.4Z"
                fill="#F5F5F7"
              />
              <path
                d="M41.5 20H46V36.5C46 41.3 43 44.4 38.3 44.4C37.2 44.4 36.3 44.2 35.5 43.9L36.4 40C36.9 40.2 37.5 40.3 38.1 40.3C40.3 40.3 41.5 38.9 41.5 36.4V20Z"
                fill="#F5F5F7"
              />
            </svg>
            <span>{fullName}</span>
          </Link>

          {!isAboutPage && (
            <Link
              href="/about"
              className="group hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white transition-all hover:border-amber-400/45 hover:bg-white/[0.08] hover:text-amber-300 sm:inline-flex"
            >
              <span>About Me</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
            </Link>
          )}
        </div>

        <nav className="hidden items-center gap-4 text-xs font-medium tracking-wide text-zinc-400 sm:flex sm:gap-6 sm:text-sm">
          <a
            href="#experience"
            onClick={scrollToExperience}
            className="transition-colors hover:text-amber-300"
          >
            Experience
          </a>
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
            className="transition-colors hover:text-amber-300"
          >
            Projects
          </a>
          <a
            href="#skills"
            onClick={(e) => scrollToSection(e, "skills")}
            className="hidden transition-colors hover:text-amber-300 md:inline"
          >
            Skills
          </a>
          <a
            href="#achievements"
            onClick={(e) => scrollToSection(e, "achievements")}
            className="transition-colors hover:text-amber-300"
          >
            Achievements
          </a>
          <a
            href="#profiles"
            onClick={(e) => scrollToSection(e, "profiles")}
            className="hidden transition-colors hover:text-amber-300 lg:inline"
          >
            Profiles
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="whitespace-nowrap text-amber-300 transition-colors hover:text-amber-200"
          >
            Connect with Me
          </a>
        </nav>

        {/* Mobile labeled dropdown trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-amber-400/45 hover:text-amber-300 sm:hidden"
        >
          <span>Explore</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              mobileMenuOpen ? "rotate-180 text-amber-300" : ""
            }`}
          />
        </button>
      </div>

      {/* Compact Mobile Dropdown Section List */}
      {mobileMenuOpen && (
        <div className="mx-auto max-w-6xl sm:hidden">
          <nav className="ml-auto mb-2 flex w-48 flex-col gap-0.5 rounded-2xl border border-white/15 bg-[#121212]/95 p-1.5 text-xs font-medium text-zinc-300 shadow-2xl backdrop-blur-2xl">
            <a
              href="#experience"
              onClick={scrollToExperience}
              className="rounded-xl px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-amber-300"
            >
              Experience
            </a>
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              className="rounded-xl px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-amber-300"
            >
              Projects
            </a>
            <a
              href="#skills"
              onClick={(e) => scrollToSection(e, "skills")}
              className="rounded-xl px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-amber-300"
            >
              Skills
            </a>
            <a
              href="#achievements"
              onClick={(e) => scrollToSection(e, "achievements")}
              className="rounded-xl px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-amber-300"
            >
              Achievements
            </a>
            <a
              href="#profiles"
              onClick={(e) => scrollToSection(e, "profiles")}
              className="rounded-xl px-3 py-2 transition-colors hover:bg-white/[0.06] hover:text-amber-300"
            >
              Profiles
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="rounded-xl px-3 py-2 text-amber-300 transition-colors hover:bg-white/[0.06] hover:text-amber-200"
            >
              Connect with Me
            </a>
            {!isAboutPage && (
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-0.5 flex items-center justify-between border-t border-white/[0.08] px-3 pt-2 pb-1.5 text-zinc-200 transition-colors hover:text-amber-300"
              >
                <span>About Me</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
