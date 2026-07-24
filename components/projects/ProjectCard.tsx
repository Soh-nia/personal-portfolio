import type { KeyboardEvent, MouseEvent } from "react";
import ProjectThumbnail from "@/components/ui/ProjectThumbnail";
import { categoryLabels, clientProjectNumbers, type CardFill, type Project } from "@/lib/projects";

const clientFillCls: Record<CardFill, { card: string; num: string; meta: string; tag: string; foot: string }> = {
  accent: {
    card: "bg-accent text-white",
    num: "opacity-[.16]",
    meta: "opacity-70",
    tag: "opacity-65",
    foot: "border-current/25",
  },
  ink: {
    card: "bg-ink text-paper",
    num: "text-paper/10",
    meta: "text-paper/55",
    tag: "text-paper/50",
    foot: "border-paper/20",
  },
  paper: {
    card: "border border-ink/15 bg-white text-ink hover:border-accent",
    num: "text-accent/15",
    meta: "text-ink/50",
    tag: "text-ink/45",
    foot: "border-ink/10",
  },
};

type ProjectCardProps = {
  project: Project;
  open: boolean;
  onToggle: () => void;
};

export default function ProjectCard({ project, open, onToggle }: ProjectCardProps) {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };
  const stop = (e: MouseEvent) => e.stopPropagation();
  const expandLabel = open ? "CLOSE −" : "CASE STUDY +";

  if (project.kind === "personal") {
    return (
      <article
        className="rv group flex cursor-pointer flex-col border border-ink/15 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_18px_40px_rgba(20,19,17,.12)]"
        onClick={onToggle}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="button"
        aria-expanded={open}
      >
        <div className="relative h-40">
          <ProjectThumbnail
            src={project.image}
            alt={project.title}
            label={`${project.title.split(" — ")[0]} — screenshot`}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <p className="font-mono text-[9px] tracking-[.14em] text-ink/40">
            PERSONAL PROJECT · {categoryLabels[project.category]}
          </p>
          <h3 className="text-base font-bold leading-snug">{project.title}</h3>
          <p className="text-[12.5px] leading-relaxed text-ink/60">{project.blurb}</p>
          <p className="mt-1 font-mono text-[9.5px] tracking-[.06em] text-ink/45">
            {project.stack.map((s) => s.toUpperCase()).join(" · ")}
          </p>
        </div>
        <div className="flex items-center gap-2 border-t border-ink/10 px-5 py-3">
          <a
            href={project.live}
            target="_blank"
            onClick={stop}
            className="border border-ink/20 px-3 py-1.5 font-mono text-[9px] tracking-[.1em] transition-colors hover:border-accent hover:text-accent"
          >
            LIVE DEMO ↗
          </a>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener"
              onClick={stop}
              className="border border-ink/20 px-3 py-1.5 font-mono text-[9px] tracking-[.1em] transition-colors hover:border-accent hover:text-accent"
            >
              GITHUB ↗
            </a>
          )}
          <span className="ml-auto font-mono text-[9px] tracking-[.1em] text-accent">{expandLabel}</span>
        </div>
      </article>
    );
  }

  const fill = clientFillCls[project.fill ?? "paper"];
  return (
    <article
      className={`rv relative flex min-h-[280px] cursor-pointer flex-col justify-between gap-6 overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(20,19,17,.18)] ${fill.card}`}
      onClick={onToggle}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="button"
      aria-expanded={open}
    >
      <span
        className={`absolute -bottom-6 right-1 select-none font-sans text-[110px] font-bold leading-none ${fill.num}`}
        aria-hidden="true"
      >
        {clientProjectNumbers[project.id]}
      </span>
      <div className="relative">
        <p className={`font-mono text-[9px] tracking-[.14em] ${fill.meta}`}>{project.sector}</p>
        <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-.02em] md:text-[26px]">{project.title}</h3>
      </div>
      <div className="relative">
        <p className={`font-mono text-[9.5px] tracking-[.06em] ${fill.tag}`}>
          {project.stack.map((s) => s.toUpperCase()).join(" · ")}
        </p>
        <div className={`mt-4 flex items-baseline justify-between gap-4 border-t pt-3 ${fill.foot}`}>
          <span className={`font-mono text-[9px] tracking-[.12em] ${fill.meta}`}>DETAILS ON REQUEST</span>
          <span className="font-mono text-[9px] tracking-[.1em]">{expandLabel}</span>
        </div>
      </div>
    </article>
  );
}
