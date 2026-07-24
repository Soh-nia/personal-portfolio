import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/site/Header";
import ScrollReveal from "@/components/site/ScrollReveal";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "All Projects — Sonia Tenajerah",
  description:
    "The full project index — AI & SaaS builds, web applications, and websites & e-commerce, personal and client work.",
};

export default function ProjectsPage() {
  return (
    <>
      <div className="gridlines" />
      <Header />
      <main className="relative z-10">
        <section
          data-screen-label="All Projects"
          className="relative mx-auto max-w-6xl overflow-x-clip px-5 pb-24 pt-14 md:px-8 md:pt-16"
        >
          <span className="dot-drift absolute right-[10%] top-16 h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="absolute right-[24%] top-40 h-1.5 w-1.5 rounded-full bg-ink/50" aria-hidden="true" />

          <div className="flex items-baseline gap-4 border-t border-ink/20 pt-3">
            <h2 className="font-mono text-[10px] font-medium tracking-[.18em]">THE FULL INDEX</h2>
            <span className="flex-1" />
            <span className="font-sans text-3xl font-bold tracking-tight text-ink/20" aria-hidden="true">
              07
            </span>
          </div>

          <h1 className="mt-8 font-sans text-[15vw] font-bold leading-[1.02] tracking-[-.035em] sm:text-6xl md:text-7xl lg:text-[76px]">
            <span className="mask-line">
              <span>
                All <em className="font-serif font-normal text-accent">projects</em> ✳
              </span>
            </span>
          </h1>
          <p className="mt-4 font-mono text-[10px] tracking-[.12em] text-ink/65">
            CLIENT NAMES AND URLS WITHHELD · AVAILABLE ON REQUEST
          </p>

          <ProjectsGrid />

          <Link
            href="/"
            className="group mt-14 flex items-baseline justify-between gap-6 border-y border-ink/15 py-6 hover:text-ink"
          >
            <span className="font-sans text-xl font-bold tracking-[-.02em] transition-colors group-hover:text-accent md:text-2xl">
              ← Back to the <em className="font-serif font-normal text-accent">front page</em>
            </span>
            <span className="font-mono text-[10px] tracking-[.1em] text-ink/65">OR SAY HELLO ↓</span>
          </Link>
          <a
            href="mailto:tenajerahsonia@gmail.com"
            className="mt-6 inline-block border-b-2 border-accent pb-1 font-serif text-xl italic hover:text-accent md:text-2xl"
          >
            tenajerahsonia@gmail.com
          </a>
        </section>
      </main>

      <footer className="relative z-10 border-t border-ink/10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-6 font-mono text-[11px] tracking-[.08em] text-ink/55 md:flex-row md:px-8">
          <p>© 2026 SONIA TENAJERAH</p>
          <p>{projects.length} PROJECTS · 3 YEARS · COUNTING</p>
        </div>
      </footer>

      <ScrollReveal />
    </>
  );
}
