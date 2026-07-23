"use client";

import { useEffect } from "react";

/**
 * Mounts once per page. Observes every `.rv` element in the document and
 * adds `.in` (triggering the CSS transition in globals.css) the first time
 * it scrolls into view.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
