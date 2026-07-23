"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks, resumeFile } from "@/lib/content";
import CommandPalette from "./CommandPalette";

export default function Header() {
  const [pal, setPal] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPal((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8" aria-label="Main">
          <Link href="/#top" className="font-sans text-base font-bold tracking-tight">
            ST<span className="text-accent">.</span>
          </Link>
          <div className="hidden items-center gap-6 text-[13px] text-ink/60 md:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={`/${link.href}`} className="hover:text-accent">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setPal(true)}
              className="flex items-center gap-2 border border-ink/15 px-2.5 py-1.5 font-mono text-[10.5px] text-ink/60 transition-colors hover:border-accent hover:text-accent"
              aria-label="Open search"
            >
              <span>⌘K</span>
              <span className="md:hidden">MENU</span>
              <span className="hidden md:inline">SEARCH</span>
            </button>
            <a
              href={resumeFile.href}
              download={resumeFile.download}
              className="relative bg-ink px-4 py-2 text-xs font-semibold tracking-wide text-paper transition-colors hover:bg-accent hover:text-white"
            >
              RESUME
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-accent" />
            </a>
          </div>
        </nav>
      </header>
      <CommandPalette open={pal} onClose={() => setPal(false)} />
    </>
  );
}
