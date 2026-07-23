# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Sonia Tenajerah's personal portfolio site — Next.js 14 (App Router) + TypeScript + Tailwind CSS. It was converted from a design-tool mockup export (see `design/v1/`) into a real app; there is no backend, CMS, or database — everything is static content.

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build (also runs static generation for all routes)
npm run lint     # next lint (extends next/core-web-vitals, next/typescript)
npx tsc --noEmit # type-check without emitting
```

There is no test suite configured in this repo (no test script, no Jest/Vitest).

A `.claude/launch.json` config exists so the `preview_start` browser tool can launch `npm run dev` on port 3000 directly.

## Architecture

**`lib/content.ts`** is the single source of truth for all site copy and structured data — nav links, social links, skill pillars, services, personal projects, client case studies, writing posts, and the command-palette search index. Section components import from here rather than hardcoding copy; when the content changes (new project, new skill, new post), edit this file first.

**Component split by interactivity, not by page:**
- `components/sections/*` — one component per homepage section (`Hero`, `About`, `Projects`, `Skills`, `Services`, `Writing`, `Contact`), composed in `app/page.tsx`. Server components except `About` (owns the short/long bio toggle state).
- `components/site/*` — cross-cutting chrome and behavior: `Header` (owns the ⌘K palette open state), `CommandPalette` (search/filter over `searchIndex`, keyboard nav, routes via `next/navigation`), `ScrollReveal` (single `IntersectionObserver` that adds `.in` to any `.rv`-classed element to trigger its CSS transition), `ParallaxDots` (scroll listener translating `.plx`-classed elements by their `data-speed`), `LocalClock` (Africa/Lagos clock), `SocialRail`, `Footer`. All the `"use client"` components here are intentionally small and single-purpose rather than one monolithic client wrapper.
- `components/ui/ImagePlaceholder.tsx` — stand-in for real photos/screenshots (diagonal-stripe placeholder box). No real project screenshots or portrait exist yet; swap this for `next/image` per-slot once assets are available.

**Styling**: accent color is hardcoded to vermilion via the `--ac` CSS var in `app/globals.css`, consumed by Tailwind as `accent: rgb(var(--ac) / <alpha-value>)` in `tailwind.config.ts`. Fonts (Space Grotesk / Instrument Serif / JetBrains Mono) are loaded via `next/font/google` in `app/layout.tsx` and exposed as CSS vars consumed by `tailwind.config.ts`'s `fontFamily`. Anything Tailwind utilities can't express (the fixed 7-column gridlines background, the masked heading-reveal keyframes, the `.rv` scroll-reveal transition, dot-drift) lives in `app/globals.css`.

**Routing**: `/` is the single-page-style homepage (sections are anchor-linked, e.g. `/#work`). `/blog/retrieval-is-a-ux-problem` is the only real article. `lib/content.ts`'s `writingPosts` has two more entries with `slug: null` — these render as inert "coming soon" rows in `Writing.tsx`, not links; give a post a real `slug` and a matching `app/blog/<slug>/page.tsx` to publish it.

**`design/v1/`** is the original design-tool export (a proprietary "omelette"/`dc-runtime` mockup format — `<x-dc>`, `<sc-if>`/`<sc-for>`, `<image-slot>` custom elements, `support.js`/`image-slot.js` runtime). It's kept as visual reference for the current design direction, not app code — don't import from it or treat its `.dc.html` files as templates to wire up directly. It also contains `Portfolio Directions.dc.html`, a rejected-directions mood board with no bearing on the current build.
