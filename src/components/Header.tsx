"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface HeaderProps {
  fullName: string;
}

export function Header({ fullName }: HeaderProps) {
  const [isSolid, setIsSolid] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const workEl = document.getElementById("work");
      if (!workEl) return;
      const rect = workEl.getBoundingClientRect();
      setIsSolid(rect.top <= 72);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isSolid
          ? "border-b border-white/[0.08] bg-[#121212]/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a
          href="#"
          className="text-base font-semibold tracking-tight text-white transition-colors hover:text-amber-300"
        >
          {fullName}
          <span className="text-amber-400">.</span>
        </a>

        <nav className="flex items-center gap-6 text-xs font-medium tracking-wide text-zinc-400 sm:text-sm">
          <a href="#work" className="transition-colors hover:text-white">
            Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs text-white transition-all hover:border-amber-400/50 hover:bg-white/[0.1]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-amber-400" />
          </a>
        </nav>
      </div>
    </header>
  );
}
