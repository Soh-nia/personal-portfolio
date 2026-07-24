import { socialLinks } from "@/lib/content";

export default function SocialRail() {
  return (
    <aside
      className="fixed left-8 top-1/3 z-20 hidden w-11 flex-col items-center gap-5 font-mono text-[12px] tracking-[.14em] text-ink/60 lg:flex"
      aria-label="Social links"
    >
      <a
        href={socialLinks.github}
        target="_blank"
        rel="noopener"
        className="[writing-mode:vertical-rl] rotate-180 hover:text-accent"
      >
        GITHUB
      </a>
      <span className="h-[5px] w-[5px] rounded-full bg-accent" />
      <a
        href={socialLinks.linkedin}
        target="_blank"
        rel="noopener"
        className="[writing-mode:vertical-rl] rotate-180 hover:text-accent"
      >
        LINKEDIN
      </a>
      <span className="h-[5px] w-[5px] rounded-full bg-ink" />
      <span className="h-11 w-px bg-ink/25" />
    </aside>
  );
}
