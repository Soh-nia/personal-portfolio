import { socialLinks, resumeFile } from "@/lib/content";

export default function Contact() {
  return (
    <section
      id="contact"
      data-screen-label="06 Contact"
      className="relative mx-auto max-w-6xl scroll-mt-24 overflow-hidden px-5 pb-24 md:px-8 md:pb-32 lg:pl-20"
    >
      <span className="plx dot-drift absolute left-[14%] top-20 h-1.5 w-1.5 rounded-full bg-accent" data-speed="0.06" />
      <span className="plx absolute bottom-16 right-[20%] h-2 w-2 rounded-full bg-ink/50" data-speed="0.09" />
      <div className="rv flex items-baseline gap-4 border-t border-ink/20 pt-3">
        <h2 className="font-mono text-[11px] font-medium tracking-[.18em]">CONTACT</h2>
        <span className="flex-1" />
        <span className="font-sans text-3xl font-bold tracking-tight text-ink/50" aria-hidden="true">
          06
        </span>
      </div>
      <p className="rv mt-10 font-sans text-[11vw] font-bold leading-[1.02] tracking-[-.035em] sm:text-5xl md:text-6xl lg:text-8xl">
        Got a project
        <br />
        in <em className="font-serif font-normal text-accent">mind?</em>
      </p>
      <a
        href="mailto:tenajerahsonia@gmail.com"
        className="rv mt-8 inline-block border-b-2 border-accent pb-1 font-serif text-2xl italic hover:text-accent md:text-3xl"
      >
        tenajerahsonia@gmail.com
      </a>
      <div className="rv mt-8 flex flex-wrap gap-6 font-mono text-[11.5px] tracking-[.1em] text-ink/65">
        <a href={socialLinks.linkedin} target="_blank" rel="noopener" className="hover:text-accent">
          LINKEDIN ↗
        </a>
        <a href={socialLinks.github} target="_blank" rel="noopener" className="hover:text-accent">
          GITHUB ↗
        </a>
        <a href={resumeFile.href} download={resumeFile.download} className="text-accent hover:underline">
          DOWNLOAD RESUME ↓
        </a>
      </div>
    </section>
  );
}
