import Link from "next/link";
import ProjectThumbnail from "@/components/ui/ProjectThumbnail";
import { categoryLabels, getFeaturedProjects, projects, type Project } from "@/lib/projects";

const clientFillCls: Record<"accent" | "ink", { card: string; num: string }> = {
  accent: {
    card: "bg-accent text-white hover:text-white/80 hover:shadow-[0_18px_40px_rgb(var(--ac)/0.35)]",
    num: "opacity-[.16]",
  },
  ink: {
    card: "bg-ink text-paper hover:shadow-[0_18px_40px_rgba(20,19,17,.3)]",
    num: "text-paper/10",
  },
};

function ClientRowCard({ project, span, watermark }: { project: Project; span: string; watermark: string }) {
  const fill = clientFillCls[project.fill === "ink" ? "ink" : "accent"];
  return (
    <Link
      href="/projects"
      className={`rv relative flex min-h-[260px] flex-col justify-between gap-6 overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 ${fill.card} ${span}`}
    >
      <span className={`absolute -bottom-5 right-2 select-none font-sans text-[100px] font-bold leading-none ${fill.num}`} aria-hidden="true">
        {watermark}
      </span>
      <div className="relative">
        <p className="font-mono text-[9.5px] tracking-[.14em] opacity-75">{project.sector}</p>
        <h3 className="mt-3 max-w-sm text-2xl font-bold leading-tight tracking-[-.02em] md:text-[27px]">{project.title}</h3>
      </div>
      <div className="relative">
        <p className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] tracking-[.06em] opacity-65">
          {project.stack.map((s) => (
            <span key={s}>{s.toUpperCase()}</span>
          ))}
        </p>
        <p className="mt-4 border-t border-current/25 pt-3 font-mono text-[9.5px] tracking-[.12em] opacity-85">
          DETAILS ON REQUEST →
        </p>
      </div>
    </Link>
  );
}

function PersonalRowCard({ project, span }: { project: Project; span: string }) {
  return (
    <article
      className={`rv group flex flex-col border border-ink/15 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_18px_40px_rgba(20,19,17,.12)] ${span}`}
    >
      <div className="relative h-44">
        <ProjectThumbnail
          src={project.image}
          alt={project.title}
          label={`${project.title.split(" — ")[0]} — app screenshot`}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-bold">{project.title}</h3>
          <span className="flex gap-3 whitespace-nowrap font-mono text-[10px] tracking-[.08em] text-accent">
            <a href={project.live} className="hover:underline">
              LIVE ↗
            </a>
            <a href={project.github} target="_blank" rel="noopener" className="hover:underline">
              GITHUB ↗
            </a>
          </span>
        </div>
        <p className="max-w-md text-[13px] leading-relaxed text-ink/60">{project.blurb}</p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] tracking-[.06em] text-ink/45">
          {project.stack.map((s) => (
            <span key={s}>{s.toUpperCase()}</span>
          ))}
        </p>
      </div>
    </article>
  );
}

export default function Projects() {
  const [hero, rowAClient, rowAPersonal, rowBClient, rowBPersonal] = getFeaturedProjects();
  const rowAWatermark = "01";
  const rowBWatermark = "02";

  return (
    <section
      id="work"
      data-screen-label="02 Featured Projects"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 md:px-8 md:pb-28 lg:pl-20"
    >
      <span className="plx dot-drift absolute right-[6%] top-24 h-2 w-2 rounded-full bg-accent" data-speed="0.07" />
      <div className="rv flex items-baseline gap-4 border-t border-ink/20 pt-3">
        <h2 className="font-mono text-[11px] font-medium tracking-[.18em]">FEATURED PROJECTS</h2>
        <span className="flex-1" />
        <span className="font-sans text-3xl font-bold tracking-tight text-ink/50" aria-hidden="true">
          02
        </span>
      </div>
      <p className="rv mt-8 font-sans text-4xl font-bold tracking-[-.03em] md:text-5xl">
        Selected <em className="font-serif font-normal text-accent">work</em>
      </p>

      {/* selected work: hero card + 2×2, alternating personal/client treatments */}
      <div className="mt-8 flex flex-col gap-5">
        <article className="rv group flex flex-col bg-ink text-paper transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(20,19,17,.25)] md:flex-row">
          <div className="relative h-52 md:h-auto md:w-3/5">
            <ProjectThumbnail
              src={hero.image}
              alt={hero.title}
              label={`${hero.title.split(" — ")[0]} — app screenshot`}
              sizes="(min-width: 768px) 60vw, 100vw"
            />
          </div>
          <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
            <p className="font-mono text-[9.5px] tracking-[.14em] text-paper/45">
              PERSONAL PROJECT · {categoryLabels[hero.category]}
            </p>
            <h3 className="text-xl font-bold md:text-2xl">{hero.title}</h3>
            <p className="max-w-md text-[13px] leading-relaxed text-paper/60">{hero.blurb}</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] tracking-[.06em] text-paper/45">
              {hero.stack.map((s) => (
                <span key={s}>{s.toUpperCase()}</span>
              ))}
            </p>
            <div className="mt-auto flex gap-2 pt-3">
              <a
                href={hero.live}
                target="_blank"
                className="border border-paper/30 px-3.5 py-2 font-mono text-[9.5px] tracking-[.1em] hover:border-accent hover:text-accent"
              >
                LIVE DEMO ↗
              </a>

              {hero.github && (
                <a
                  href={hero.github}
                  target="_blank"
                  rel="noopener"
                  className="border border-paper/30 px-3.5 py-2 font-mono text-[9.5px] tracking-[.1em] hover:border-accent hover:text-accent"
                >
                  GITHUB ↗
                </a>
              )}

            </div>
          </div>
        </article>

        <div className="grid gap-5 md:grid-cols-5">
          <ClientRowCard project={rowAClient} span="md:col-span-2" watermark={rowAWatermark} />
          <PersonalRowCard project={rowAPersonal} span="md:col-span-3" />
        </div>

        <div className="grid gap-5 md:grid-cols-5">
          <ClientRowCard project={rowBClient} span="md:col-span-3" watermark={rowBWatermark} />
          <PersonalRowCard project={rowBPersonal} span="md:col-span-2" />
        </div>
      </div>

      <Link
        href="/projects"
        className="rv group mt-10 flex items-baseline justify-between gap-6 border-y border-ink/15 py-6 hover:text-ink"
      >
        <span className="font-sans text-2xl font-bold tracking-[-.02em] transition-colors group-hover:text-accent md:text-3xl">
          View all projects <em className="font-serif font-normal text-accent">({projects.length})</em>
        </span>
        <span className="text-2xl text-accent transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </section>
  );
}
