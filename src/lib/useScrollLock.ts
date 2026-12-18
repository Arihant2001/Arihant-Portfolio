"use client";

import { useEffect } from "react";

/**
 * Locks page scrolling while a modal is open without setting `overflow: hidden`
 * on `<html>` or `<body>`, which would break `position: sticky` scrollytelling.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const handleWheel = (e: WheelEvent) => {
      const scrollEl = (e.target as HTMLElement | null)?.closest(
        ".modal-scroll"
      ) as HTMLElement | null;
      if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight) {
        return;
      }
      e.preventDefault();
    };

    const handleTouchMove = (e: TouchEvent) => {
      const scrollEl = (e.target as HTMLElement | null)?.closest(
        ".modal-scroll"
      ) as HTMLElement | null;
      if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight) {
        return;
      }
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(e.key)
      ) {
        const target = e.target as HTMLElement | null;
        if (
          target?.closest(".modal-scroll") ||
          target?.tagName === "INPUT" ||
          target?.tagName === "TEXTAREA"
        ) {
          return;
        }
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active]);
}
