"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { ProjectItem, SiteSettings } from "@/types/portfolio";
import { Overlay } from "./Overlay";

const TOTAL_FRAMES = 120;

interface ScrollyCanvasProps {
  settings: SiteSettings;
  projects: ProjectItem[];
}

function getFramePath(index: number): string {
  const padded = String(index).padStart(3, "0");
  return `/sequence/frame_${padded}.webp`;
}

export function ScrollyCanvas({ settings, projects }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isExperienceSection, setIsExperienceSection] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const drawCoverFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Use requested frame or fall back to nearest loaded frame
    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imagesRef.current[frameIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    if (displayWidth === 0 || displayHeight === 0) return;

    const targetWidth = Math.floor(displayWidth * dpr);
    const targetHeight = Math.floor(displayHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#121212";
    ctx.fillRect(0, 0, displayWidth, displayHeight);

    // object-fit: cover math with right-shift on desktop to frame face on the right
    // and push the bottom-right watermark off-screen
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = displayWidth / displayHeight;
    const isDesktop = displayWidth >= 768;
    const zoom = isDesktop ? 1.15 : 1.05;

    let baseWidth = displayWidth;
    let baseHeight = displayHeight;

    if (canvasRatio > imgRatio) {
      baseWidth = displayWidth;
      baseHeight = displayWidth / imgRatio;
    } else {
      baseHeight = displayHeight;
      baseWidth = displayHeight * imgRatio;
    }

    const drawWidth = baseWidth * zoom;
    const drawHeight = baseHeight * zoom;

    const offsetX = isDesktop
      ? displayWidth * 0.16
      : (displayWidth - drawWidth) * 0.48 - 20;
    const offsetY = isDesktop
      ? (displayHeight - drawHeight) * 0.32
      : (displayHeight - drawHeight) * 0.18;

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Preload all 120 WebP frames on mount
  useEffect(() => {
    let isCancelled = false;
    let completed = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(i);

      img.onload = () => {
        if (isCancelled) return;
        imagesRef.current[i] = img;
        completed += 1;
        setLoadedCount(completed);

        if (i === 0) {
          setIsReady(true);
          drawCoverFrame(0);
        } else if (i === currentFrameRef.current) {
          drawCoverFrame(i);
        }
      };

      img.onerror = () => {
        if (isCancelled) return;
        completed += 1;
        setLoadedCount(completed);
      };
    }

    return () => {
      isCancelled = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [drawCoverFrame]);

  // Redraw cleanly on viewport resize
  useEffect(() => {
    const handleResize = () => {
      drawCoverFrame(currentFrameRef.current);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawCoverFrame]);

  // Scrub frame index smoothly on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const inExperience = latest >= 0.55;
    if (inExperience !== isExperienceSection) {
      setIsExperienceSection(inExperience);
    }

    const clamped = Math.max(0, Math.min(1, latest));
    const nextFrame = Math.min(
      TOTAL_FRAMES - 1,
      Math.floor(clamped * (TOTAL_FRAMES - 1))
    );

    if (nextFrame !== currentFrameRef.current) {
      currentFrameRef.current = nextFrame;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(() => {
        drawCoverFrame(nextFrame);
      });
    }
  });

  const loadPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <section
      ref={containerRef}
      aria-label="Interactive scrollytelling hero"
      className="relative h-[560vh] w-full bg-[#121212] md:h-[750vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
        <canvas
          ref={canvasRef}
          className={`block h-full w-full transition-opacity duration-300 ${
            isExperienceSection ? "opacity-0 md:opacity-100" : "opacity-100"
          }`}
          aria-hidden="true"
        />

        {/* Left-side studio blend + mobile bottom readability gradient + vignette */}
        <div className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r from-[#121212] via-[#121212]/75 via-35% to-transparent to-60%" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent md:hidden" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,transparent_40%,rgba(18,18,18,0.65)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-transparent" />

        {/* Parallax Typography Overlay */}
        <Overlay
          scrollYProgress={scrollYProgress}
          settings={settings}
          projects={projects}
        />

        {/* Minimal Preload Progress Indicator */}
        {!isReady && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#121212]">
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-amber-400 transition-all duration-150"
                style={{ width: `${Math.max(8, loadPercent)}%` }}
              />
            </div>
            <p className="mt-3 text-xs tracking-widest uppercase text-zinc-400">
              Loading sequence {loadPercent}%
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
