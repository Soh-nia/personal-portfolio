"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, resumeFile } from "@/lib/content";
import CommandPalette from "./CommandPalette";
import { SearchIcon } from "lucide-react";

export default function Header() {
  const [pal, setPal] = useState(false);
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState<string | null>(null);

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

  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash(null);
      return;
    }

    const sectionIds = navLinks
      .map((link) => link.href)
      .filter((href) => href.startsWith("/#"))
      .map((href) => href.slice(2));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const topmost = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
        );
        setActiveHash(topmost.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const isNavLinkActive = (href: string) => {
    if (href.startsWith("/#")) {
      return pathname === "/" && activeHash === href.slice(2);
    }
    return href === pathname;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-white backdrop-blur-lg">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8" aria-label="Main">
          <Link
            href="/#top"
            className={`font-sans text-lg font-bold tracking-tight transition-colors ${
              pathname === "/#top" ? "text-accent" : ""
            }`}
          >
            Sonia Tenajerah<span className="text-accent">.</span>
          </Link>
          <div className="hidden items-center gap-6 text-[14px] text-ink/60 md:flex">
            {navLinks.map((link) => {
              const isActive = isNavLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative pb-1 transition-colors ${
                    isActive ? "font-semibold text-accent" : "hover:text-accent"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setPal(true)}
              className="flex items-center gap-2 border border-ink/15 rounded-sm px-2.5 py-2 font-mono text-[10.5px] text-ink/60 transition-colors hover:border-accent hover:text-accent"
              aria-label="Open search"
            >
              <SearchIcon className="h-3 w-3" />
              <span className="md:hidden">MENU</span>
              <span className="hidden md:inline">SEARCH</span>
            </button>
            <a
              href={resumeFile.href}
              download={resumeFile.download}
              className="relative bg-ink px-4 py-2 rounded-sm text-xs font-semibold tracking-wide text-paper transition-colors hover:bg-accent hover:text-white"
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
