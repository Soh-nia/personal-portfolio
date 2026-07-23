import { pillars } from "@/lib/content";

export default function Skills() {
  return (
    <section
      id="skills"
      data-screen-label="03 Skills"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 md:px-8 md:pb-28 lg:pl-20"
    >
      <div className="rv flex items-baseline gap-4 border-t border-ink/20 pt-3">
        <h2 className="font-mono text-[10px] font-medium tracking-[.18em]">SKILLS</h2>
        <span className="flex-1" />
        <span className="font-sans text-3xl font-bold tracking-tight text-ink/20" aria-hidden="true">
          03
        </span>
      </div>
      <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar) => (
          <div key={pillar.num} className="rv">
            <p className="font-mono text-[10px] tracking-[.12em] text-accent">{pillar.num}</p>
            <h3 className="mt-2 border-b-2 border-ink pb-2 text-base font-bold tracking-tight">{pillar.name}</h3>
            <ul className="mt-1">
              {pillar.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-ink/10 py-2 text-[13px] text-ink/70 transition-colors hover:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
