"use client";

import { useState } from "react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import LocalClock from "@/components/site/LocalClock";

export default function About() {
  const [bioLong, setBioLong] = useState(false);

  const tabBaseCls = "px-3.5 py-1.5";
  const activeCls = "bg-ink text-paper";
  const inactiveCls = "border border-ink/20 text-ink/55 hover:border-accent hover:text-accent";

  return (
    <section
      id="about"
      data-screen-label="01 About"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 md:px-8 md:pb-28 lg:pl-20"
    >
      <div className="rv flex items-baseline gap-4 border-t border-ink/20 pt-3">
        <h2 className="font-mono text-[10px] font-medium tracking-[.18em]">ABOUT</h2>
        <span className="flex-1" />
        <span className="font-sans text-3xl font-bold tracking-tight text-ink/20" aria-hidden="true">
          01
        </span>
      </div>

      <div className="mt-10 grid gap-12 md:grid-cols-[220px_1fr] md:gap-16">
        <div className="rv relative h-44 w-44 md:h-48 md:w-48">
          <span className="absolute left-4 top-4 h-full w-full rounded-full bg-accent/15" aria-hidden="true" />
          <div className="relative h-full w-full">
            <ImagePlaceholder shape="circle" label="drop your portrait" />
          </div>
          <span className="dot-drift absolute -right-2 top-6 h-2 w-2 rounded-full bg-accent" />
        </div>

        <div className="flex flex-col gap-6">
          <div className="rv flex font-mono text-[10.5px] tracking-[.08em]" role="tablist" aria-label="Bio length">
            <button
              role="tab"
              aria-selected={!bioLong}
              onClick={() => setBioLong(false)}
              className={`${tabBaseCls} ${!bioLong ? activeCls : inactiveCls}`}
            >
              SHORT BIO
            </button>
            <button
              role="tab"
              aria-selected={bioLong}
              onClick={() => setBioLong(true)}
              className={`${tabBaseCls} ${bioLong ? activeCls : inactiveCls}`}
            >
              LONG BIO
            </button>
          </div>

          {bioLong ? (
            <div className="rv max-w-xl space-y-4 text-[15px] leading-relaxed text-ink/75">
              <p>
                I started out pixel-pushing for agencies, went freelance, and somewhere between my tenth client
                build and my first API key I realised the interesting problems had moved: it&rsquo;s no longer just{" "}
                <em className="font-serif text-accent">what the interface looks like</em>, it&rsquo;s what it can
                figure out for you.
              </p>
              <p>
                These days I design and ship full-stack products with AI in the loop — RAG pipelines that actually
                cite their sources, function-calling assistants that touch real data, and frontends that make all
                of it feel obvious. I bring a designer&rsquo;s eye, a shipper&rsquo;s pace, and strong opinions
                about loading states. ☕
              </p>
            </div>
          ) : (
            <p className="rv max-w-xl text-lg leading-relaxed text-ink/80">
              I moved from building interfaces to building <em className="font-serif text-accent">interfaces that think</em>{" "}
              — and I haven&rsquo;t looked back.
            </p>
          )}

          <div className="rv max-w-xl border-t border-ink/10 pt-5">
            <dl className="flex flex-col gap-2.5 text-[13px]">
              <div className="flex items-baseline justify-between gap-6">
                <dt className="font-mono text-[10.5px] tracking-[.06em] text-ink/50">CURRENTLY READING</dt>
                <dd className="text-right text-ink/80">The Creative Act — Rick Rubin</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <dt className="font-mono text-[10.5px] tracking-[.06em] text-ink/50">CURRENTLY DRINKING</dt>
                <dd className="text-right text-ink/80">Zobo, over ice</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <dt className="font-mono text-[10.5px] tracking-[.06em] text-ink/50">CURRENTLY BUILDING</dt>
                <dd className="text-right text-ink/80">A prompt-testing playground</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <dt className="font-mono text-[10.5px] tracking-[.06em] text-ink/50">CURRENTLY LISTENING TO</dt>
                <dd className="text-right text-ink/80">Asa &amp; lo-fi Afrobeats</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <dt className="font-mono text-[10.5px] tracking-[.06em] text-ink/50">LOCAL TIME — ABUJA</dt>
                <dd className="text-right font-mono text-accent">
                  <LocalClock />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
