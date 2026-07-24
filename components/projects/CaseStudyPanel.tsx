import type { Project } from "@/lib/projects";

type CaseStudyPanelProps = {
  project: Project;
  onClose: () => void;
};

export default function CaseStudyPanel({ project, onClose }: CaseStudyPanelProps) {
  const caseLabel = `${project.kind === "client" ? project.sector : "PERSONAL PROJECT"} — CASE STUDY`;

  return (
    <div className="panel-in col-span-full border border-ink/15 bg-white p-6 md:p-10">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-[10px] tracking-[.14em] text-accent">{caseLabel}</p>
          <h3 className="mt-2 font-sans text-3xl font-bold tracking-[-.03em] md:text-4xl">{project.title}</h3>
        </div>
        <button
          onClick={onClose}
          aria-label="Close case study"
          className="shrink-0 border border-ink/20 px-3 py-2 font-mono text-[10px] tracking-[.1em] transition-colors hover:border-accent hover:text-accent"
        >
          ✕ CLOSE
        </button>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr] md:gap-12">
        <div className="flex max-w-2xl flex-col gap-6 text-[14.5px] leading-relaxed text-ink/75">
          <div>
            <p className="mb-1.5 font-mono text-[9.5px] tracking-[.16em] text-accent">PROBLEM</p>
            <p>{project.problem}</p>
          </div>
          <div>
            <p className="mb-1.5 font-mono text-[9.5px] tracking-[.16em] text-accent">WHAT I BUILT</p>
            <p>{project.built}</p>
          </div>
          <div>
            <p className="mb-1.5 font-mono text-[9.5px] tracking-[.16em] text-accent">OUTCOME</p>
            <p>{project.outcome}</p>
          </div>
        </div>
        <aside className="md:border-l md:border-ink/10 md:pl-8">
          <p className="font-mono text-[9.5px] tracking-[.16em] text-ink/45">STACK</p>
          <ul className="mt-1">
            {project.stack.map((s) => (
              <li key={s} className="border-b border-ink/10 py-2 text-[13px] text-ink/70">
                {s}
              </li>
            ))}
          </ul>
          {project.kind === "personal" ? (
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={project.live}
                target="_blank"
                className="bg-accent px-4 py-2.5 text-center font-mono text-[10px] tracking-[.1em] text-white transition-transform hover:-translate-y-0.5"
              >
                LIVE DEMO ↗
              </a>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener"
                  className="border border-ink/20 px-4 py-2.5 text-center font-mono text-[10px] tracking-[.1em] transition-colors hover:border-accent hover:text-accent"
                >
                  GITHUB ↗
                </a>
              )}
            </div>
          ) : (
            <p className="mt-5 border border-dashed border-ink/25 p-3.5 font-mono text-[9.5px] leading-relaxed tracking-[.08em] text-ink/55">
              CLIENT NAME &amp; URL WITHHELD BY AGREEMENT — REFERENCES AVAILABLE ON REQUEST
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
