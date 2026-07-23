import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { personalProjects, caseStudies, socialLinks } from "@/lib/content";

const cardVariantCls: Record<(typeof personalProjects)[number]["variant"], string> = {
  dark: "bg-ink text-paper",
  accent: "bg-accent text-white",
  light: "border border-ink/15 bg-white",
};

const imgHeightCls: Record<string, string> = {
  "proj-1": "h-52 md:h-60",
  "proj-2": "h-40 md:h-44",
  "proj-3": "h-44 md:h-auto md:w-2/5",
};

export default function Projects() {
  return (
    <section
      id="work"
      data-screen-label="02 Featured Projects"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 md:px-8 md:pb-28 lg:pl-20"
    >
      <span className="plx dot-drift absolute right-[6%] top-24 h-2 w-2 rounded-full bg-accent" data-speed="0.07" />
      <div className="rv flex items-baseline gap-4 border-t border-ink/20 pt-3">
        <h2 className="font-mono text-[10px] font-medium tracking-[.18em]">FEATURED PROJECTS</h2>
        <span className="flex-1" />
        <span className="font-sans text-3xl font-bold tracking-tight text-ink/20" aria-hidden="true">
          02
        </span>
      </div>
      <p className="rv mt-8 font-sans text-4xl font-bold tracking-[-.03em] md:text-5xl">
        Selected <em className="font-serif font-normal text-accent">work</em>
      </p>
      <p className="rv mt-3 font-mono text-[10px] tracking-[.1em] text-ink/45">
        PLACEHOLDER PROJECTS — SEND ME THE REAL NAMES, LINKS &amp; SHOTS AND I&rsquo;LL DROP THEM IN
      </p>

      {/* personal AI projects */}
      <div className="mt-8 grid gap-5 md:grid-cols-5">
        {personalProjects.map((project) => (
          <article
            key={project.id}
            className={`rv group flex flex-col transition-all duration-300 hover:-translate-y-1 ${cardVariantCls[project.variant]} ${project.span} ${
              project.id === "proj-3" ? "md:flex-row" : ""
            } ${
              project.variant === "dark"
                ? "hover:shadow-[0_18px_40px_rgba(20,19,17,.25)]"
                : project.variant === "accent"
                  ? "hover:shadow-[0_18px_40px_rgb(var(--ac)/0.35)]"
                  : "hover:border-accent hover:shadow-[0_18px_40px_rgba(20,19,17,.12)]"
            }`}
          >
            <div className={imgHeightCls[project.id]}>
              <ImagePlaceholder label={project.imageLabel} />
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-bold">{project.name}</h3>
                <span
                  className={`flex gap-3 whitespace-nowrap font-mono text-[10px] tracking-[.08em] ${
                    project.variant === "dark" ? "text-accent brightness-150" : project.variant === "accent" ? "" : "text-accent"
                  }`}
                >
                  <a href="#" className="hover:underline">
                    LIVE ↗
                  </a>
                  <a href={socialLinks.github} target="_blank" rel="noopener" className="hover:underline">
                    GITHUB ↗
                  </a>
                </span>
              </div>
              <p
                className={`text-[13px] leading-relaxed ${
                  project.variant === "dark" ? "text-paper/60" : project.variant === "accent" ? "opacity-85" : "text-ink/60"
                }`}
              >
                {project.description}
              </p>
              <p
                className={`flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] tracking-[.06em] ${
                  project.variant === "dark" ? "text-paper/45" : project.variant === "accent" ? "opacity-70" : "text-ink/45"
                }`}
              >
                {project.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* client case studies */}
      <p className="rv mt-14 font-mono text-[10px] tracking-[.18em] text-ink/55">CLIENT WORK — ANONYMIZED BY AGREEMENT</p>
      <div className="mt-4 flex flex-col">
        {caseStudies.map((study, i) => (
          <article
            key={study.id}
            className={`rv group grid gap-3 border-t border-ink/15 py-6 transition-colors md:grid-cols-[1fr_2fr_1fr] md:gap-8 ${
              i === caseStudies.length - 1 ? "border-b" : ""
            }`}
          >
            <h3 className="text-base font-bold leading-snug group-hover:text-accent">
              {study.title}{" "}
              <span className="mt-1 block font-mono text-[9px] font-normal tracking-[.1em] text-ink/40">{study.meta}</span>
            </h3>
            <div className="text-[13px] leading-relaxed text-ink/65">
              <p>
                <strong className="text-accent">Problem</strong> — {study.problem}
              </p>
              <p className="mt-1.5">
                <strong className="text-accent">Built</strong> — {study.built}
              </p>
            </div>
            <p className="whitespace-pre-line font-mono text-[10px] leading-loose tracking-[.06em] text-ink/45 md:text-right">
              {study.stack}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
