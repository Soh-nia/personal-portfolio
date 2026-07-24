import Link from "next/link";
import { writingPosts } from "@/lib/content";

export default function Writing() {
  return (
    <section
      id="writing"
      data-screen-label="05 Writing"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 md:px-8 md:pb-28 lg:pl-20"
    >
      <div className="rv flex items-baseline gap-4 border-t border-ink/20 pt-3">
        <h2 className="font-mono text-[11px] font-medium tracking-[.18em]">WRITING</h2>
        <span className="flex-1" />
        <span className="font-sans text-3xl font-bold tracking-tight text-ink/50" aria-hidden="true">
          05
        </span>
      </div>
      <p className="rv mt-8 font-sans text-3xl font-bold tracking-[-.03em] md:text-4xl">
        Notes from the <em className="font-serif font-normal text-accent">build log</em>
      </p>
      <div className="mt-6 flex flex-col">
        {writingPosts.map((post, i) => {
          const isLast = i === writingPosts.length - 1;
          const rowCls = `rv group flex flex-col gap-1 border-t border-ink/15 py-5 md:flex-row md:items-baseline md:gap-8 ${
            isLast ? "border-b" : ""
          }`;

          if (!post.slug) {
            return (
              <div key={post.title} className={`${rowCls} cursor-default opacity-60`}>
                <span className="w-28 shrink-0 font-mono text-[11px] tracking-[.08em] text-ink/65">{post.date}</span>
                <span className="flex-1 text-lg font-bold tracking-[-.01em]">{post.title}</span>
                <span className="font-mono text-[11px] tracking-[.08em] text-ink/55">
                  {post.tags} · COMING SOON
                </span>
              </div>
            );
          }

          return (
            <Link key={post.title} href={`/blog/${post.slug}`} className={`${rowCls} hover:text-ink`}>
              <span className="w-28 shrink-0 font-mono text-[11px] tracking-[.08em] text-ink/55">{post.date}</span>
              <span className="flex-1 text-lg font-bold tracking-[-.01em] transition-colors group-hover:text-accent">
                {post.title}
              </span>
              <span className="font-mono text-[11px] tracking-[.08em] text-ink/55">{post.tags}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
