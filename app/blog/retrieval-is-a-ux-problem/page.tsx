import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Retrieval is a UX problem — Sonia Tenajerah",
  description:
    "Everyone benchmarks their RAG pipeline on recall. Nobody benchmarks it on whether a human trusts the answer.",
};

export default function RetrievalIsAUxProblemPost() {
  return (
    <>
      <div className="gridlines" />

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4" aria-label="Main">
          <Link href="/" className="font-sans text-base font-bold tracking-tight">
            ST<span className="text-accent">.</span>
          </Link>
          <Link href="/#writing" className="font-mono text-[10.5px] tracking-[.1em] text-ink/55 hover:text-accent">
            ← BACK TO PORTFOLIO
          </Link>
        </nav>
      </header>

      <main className="relative z-10">
        <article className="mx-auto max-w-3xl px-5 pb-24 pt-14 md:pt-20">
          <header>
            <p className="font-mono text-[10.5px] tracking-[.16em] text-ink/50">
              BUILD LOG — JUL 2026 · RAG · CITATIONS · 8 MIN READ
            </p>
            <h1 className="mt-5 font-sans text-4xl font-bold leading-[1.04] tracking-[-.03em] md:text-6xl">
              <span className="mask-line">
                <span>Retrieval is a</span>
              </span>
              <span className="mask-line">
                <span style={{ animationDelay: ".12s" }}>
                  <em className="font-serif font-normal text-accent">UX</em> problem
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65">
              Everyone benchmarks their RAG pipeline on recall. Nobody benchmarks it on whether a human trusts the
              answer. Here&rsquo;s what I changed after watching real users ignore perfectly correct citations.
            </p>
            <div className="mt-8 flex items-center gap-3 border-y border-ink/10 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-sans text-xs font-bold text-accent">
                ST
              </span>
              <div>
                <p className="text-[13px] font-semibold">Sonia Tenajerah</p>
                <p className="font-mono text-[9.5px] tracking-[.1em] text-ink/45">AI-AUGMENTED FULL STACK DEVELOPER</p>
              </div>
            </div>
          </header>

          <div className="mt-12 flex flex-col gap-6 text-[15.5px] leading-[1.75] text-ink/80">
            <p className="rv">
              When I built{" "}
              <Link href="/#work" className="border-b border-accent/50 font-medium text-accent">
                Sift
              </Link>
              , my document-chat app, the pipeline was the easy part. Chunk, embed, store in pgvector, retrieve
              top-k, stuff the context window, stream the answer. A weekend of work, honestly. The hard part came
              after: users didn&rsquo;t <em className="font-serif text-lg">believe</em> the answers.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The citation nobody clicks</h2>
              <span className="flex-1" />
              <span className="font-mono text-[10px] tracking-[.12em] text-ink/30">01</span>
            </div>
            <p className="rv">
              My first version did what every tutorial does: appended{" "}
              <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">[1] [2] [3]</span> markers that
              expanded into raw chunks. Technically correct. Completely useless. A 400-token chunk ripped out of
              page 37 doesn&rsquo;t reassure anyone — it just proves the machine read <em>something</em>.
            </p>
            <p className="rv">The fix wasn&rsquo;t a better retriever. It was three UI decisions:</p>
            <ul className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                  <strong>Highlight the sentence, not the chunk.</strong> A second, cheap LLM pass pinpoints the
                  exact supporting sentence and the UI highlights it in context.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                  <strong>Show the page thumbnail.</strong> Seeing the actual document page — even tiny — reads as
                  proof in a way text never does.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                  <strong>Admit retrieval misses.</strong> When confidence is low, the answer says so in the
                  interface, before the user has to find out the hard way.
                </span>
              </li>
            </ul>

            <blockquote className="rv my-4 border-l-2 border-accent pl-6 font-serif text-2xl italic leading-snug text-ink md:text-[26px]">
              The model&rsquo;s job is to be right. The interface&rsquo;s job is to be believed.
            </blockquote>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The sentence-pinpoint pass</h2>
              <span className="flex-1" />
              <span className="font-mono text-[10px] tracking-[.12em] text-ink/30">02</span>
            </div>
            <p className="rv">
              The pinpointing pass is small enough to run on a cheap model. Given the answer and the retrieved
              chunk, it returns the minimal supporting span:
            </p>
            <pre className="rv overflow-x-auto bg-ink p-5 text-[12.5px] leading-relaxed text-paper/90">
              <code className="font-mono">{`const { text } = await generateText({
  model: haiku,
  prompt: \`Answer: "\${answerSentence}"
Source chunk: "\${chunk.text}"
Return ONLY the shortest exact quote from the
source chunk that supports the answer.\`,
});

// highlight \`text\` inside the rendered page
const range = findRangeInPage(chunk.pageIndex, text);
highlighter.mark(range, { color: 'accent' });`}</code>
            </pre>
            <p className="rv">
              Latency cost: ~300ms, run in parallel per citation. Trust gained: the difference between a demo and a
              product. In usage logs after the change, citation opens went up 4×, and — the number I care about —
              copy-paste of answers into other tools went up too. People only reuse answers they trust.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">What I&rsquo;d tell past me</h2>
              <span className="flex-1" />
              <span className="font-mono text-[10px] tracking-[.12em] text-ink/30">03</span>
            </div>
            <p className="rv">
              Spend a day on the retriever, then spend a week on how retrieval{" "}
              <em className="font-serif text-lg">feels</em>. Recall@10 is invisible to your users. The highlighted
              sentence on a real page is the whole product. ✳
            </p>
          </div>

          <footer className="mt-14">
            <div className="rv flex flex-wrap gap-2">
              {["RAG", "CITATIONS", "UX", "LANGCHAIN.JS"].map((tag) => (
                <span key={tag} className="border border-ink/15 px-2.5 py-1 font-mono text-[9.5px] tracking-[.1em] text-ink/55">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-10 flex items-center justify-between font-mono text-[10px] tracking-[.08em] text-ink/45">
              <Link href="/#writing" className="hover:text-accent">
                ← ALL POSTS
              </Link>
              <p>© 2026 SONIA TENAJERAH</p>
            </div>
          </footer>
        </article>
      </main>

      <ScrollReveal />
    </>
  );
}
