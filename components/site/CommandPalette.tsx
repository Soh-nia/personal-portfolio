"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { searchIndex, type SearchResult } from "@/lib/content";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    return searchIndex
      .filter((r) => !query || (r.label + " " + r.kind + " " + r.kw).toLowerCase().includes(query))
      .slice(0, 9);
  }, [q]);

  if (!open) return null;

  const go = (r: SearchResult) => {
    onClose();
    if (r.href) {
      if (r.href.endsWith(".pdf")) {
        window.location.href = r.href;
      } else {
        router.push(r.href);
      }
      return;
    }
    if (r.target) {
      if (pathname !== "/") {
        router.push(`/#${r.target}`);
        return;
      }
      const el = document.getElementById(r.target);
      if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div
        className="w-full max-w-lg border border-ink/10 bg-paper shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-ink/10 px-4">
          <span className="font-mono text-[11px] tracking-[.14em] text-accent">FIND</span>
          <input
            className="w-full bg-transparent py-4 font-sans text-sm outline-none placeholder:text-ink/30"
            placeholder="Sections, projects, skills, posts…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoFocus
            aria-label="Search query"
          />
          {/* <span className="whitespace-nowrap border border-ink/15 px-1.5 py-0.5 font-mono text-[9px] text-ink/40">
            ESC
          </span> */}
        </div>
        <div className="max-h-80 overflow-auto py-2">
          {results.map((r) => (
            <button
              key={r.label}
              className="group flex w-full items-baseline justify-between gap-4 px-4 py-3 text-left hover:bg-accent/10"
              onClick={() => go(r)}
            >
              <span className="text-sm font-medium transition-colors group-hover:text-accent">{r.label}</span>
              <span className="whitespace-nowrap font-mono text-[9px] tracking-[.14em] text-ink/40">{r.kind}</span>
            </button>
          ))}
          {results.length === 0 && (
            <p className="px-4 py-6 font-mono text-[11px] text-ink/45">
              nothing found — try &ldquo;rag&rdquo;, &ldquo;skills&rdquo;, &ldquo;wordpress&rdquo;…
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
