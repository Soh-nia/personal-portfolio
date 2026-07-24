export default function Hero() {
  return (
    <section
      data-screen-label="Hero"
      className="relative mx-auto max-w-6xl overflow-hidden px-5 pb-20 pt-16 md:pb-28 md:pt-24 lg:pl-20"
    >
      <span
        className="plx dot-drift absolute right-[18%] top-10 h-2.5 w-2.5 rounded-full bg-accent"
        data-speed="0.06"
      />
      <span className="plx absolute right-[8%] top-28 h-1.5 w-1.5 rounded-full bg-ink/60" data-speed="0.1" />
      <span
        className="plx dot-drift absolute bottom-24 left-[12%] h-2 w-2 rounded-full bg-accent/70"
        data-speed="0.04"
      />
      <span className="plx absolute bottom-40 right-[30%] h-1 w-1 rounded-full bg-ink/40" data-speed="0.12" />

      <p className="mb-6 font-mono text-[11px] tracking-[.16em] text-ink/65">
        AI-AUGMENTED FULL STACK DEVELOPER — ABUJA / REMOTE
      </p>
      <h1 className="font-sans text-[17vw] font-extrabold leading-[1.05] tracking-[-.035em] sm:text-6xl md:text-7xl lg:text-[90px]">
        <span className="mask-line">
          <span>I build AI-driven</span>
        </span>
        <span className="mask-line">
          <span style={{ animationDelay: ".12s" }}>
            <em className="font-serif font-normal italic text-accent">products</em> that feel
          </span>
        </span>
        <span className="mask-line">
          <span style={{ animationDelay: ".24s" }}>
            <span className="relative inline-block">
              <span className="absolute -left-1 -right-1 bottom-[.12em] h-[.34em] bg-accent/20" />
              <span className="relative">alive</span>
            </span>{" "}
            on the web ✳
          </span>
        </span>
      </h1>
      <div className="mt-10 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
        <p className="max-w-lg text-[17px] leading-relaxed text-ink/65">
          Helping brands scale through high-conversion UX, operational clarity, and AI-driven automation. Three years of agency,
          contract and freelance work.
        </p>
        <div className="flex items-center gap-5">
          <a
            href="#work"
            className="bg-accent px-6 py-3.5 text-[14px] rounded-sm hover:bg-white hover:text-accent hover:border hover:border-accent font-semibold tracking-wide text-white transition-transform hover:-translate-y-0.5"
          >
            VIEW WORK →
          </a>
          <a href="#contact" className="border-b-2 border-ink pb-1 text-[14px] font-semibold hover:border-accent">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
