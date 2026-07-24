import { services } from "@/lib/content";

export default function Services() {
  return (
    <section
      id="services"
      data-screen-label="04 Services"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 md:px-8 md:pb-28 lg:pl-20"
    >
      <span className="plx absolute left-[8%] top-16 h-1.5 w-1.5 rounded-full bg-ink/50" data-speed="0.08" />
      <div className="rv flex items-baseline gap-4 border-t border-ink/20 pt-3">
        <h2 className="font-mono text-[11px] font-medium tracking-[.18em]">SERVICES</h2>
        <span className="flex-1" />
        <span className="font-sans text-3xl font-bold tracking-tight text-ink/50" aria-hidden="true">
          04
        </span>
      </div>
      <ul className="mt-8">
        {services.map((service) => (
          <li
            key={service.name}
            className="rv group flex flex-col justify-between gap-1 border-b border-ink/15 py-5 transition-colors md:flex-row md:items-baseline md:gap-8"
          >
            <p className="text-xl font-bold tracking-[-.02em] transition-colors group-hover:text-accent md:text-2xl">
              {service.name} <span className="ml-2 inline-block opacity-0 transition-opacity group-hover:opacity-100">→</span>
            </p>
            <p className="font-mono text-[12px] tracking-[.08em] text-ink/55">{service.tags}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
