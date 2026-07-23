"use client";

import { useEffect } from "react";

/**
 * Translates every `.plx` element vertically by scrollY * its
 * `data-speed`, giving the scattered accent dots a subtle parallax drift.
 */
export default function ParallaxDots() {
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      document.querySelectorAll<HTMLElement>(".plx").forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "0.05");
        el.style.translate = `0 ${-y * speed}px`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
