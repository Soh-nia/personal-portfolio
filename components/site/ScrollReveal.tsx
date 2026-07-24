"use client";

import { useEffect } from "react";

/**
 * Mounts once per page. Observes every `.rv` element in the document and
 * adds `.in` (triggering the CSS transition in globals.css) the first time
 * it scrolls into view. Elements already in the viewport at observe-time
 * reveal immediately instead of waiting on the async IntersectionObserver
 * callback, which otherwise causes a pop-in flash for above-the-fold
 * content. A MutationObserver re-scans for `.rv` elements added later (e.g.
 * cards mounted after a client-side filter change) since this component
 * itself doesn't re-render when a sibling does.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const revealed = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealed.add(entry.target);
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    const observeAll = () => {
      const vh = window.innerHeight;
      document.querySelectorAll(".rv").forEach((el) => {
        if (revealed.has(el)) {
          el.classList.add("in");
          return;
        }
        const r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) {
          revealed.add(el);
          el.classList.add("in");
        } else {
          io.observe(el);
        }
      });
    };

    observeAll();

    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
