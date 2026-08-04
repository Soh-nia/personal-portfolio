export type ProjectCategory = "ai" | "web" | "site";
export type ProjectKind = "personal" | "client";
export type CardFill = "accent" | "ink" | "paper";

export type Project = {
  id: string;
  kind: ProjectKind;
  category: ProjectCategory;
  title: string;
  blurb?: string;
  sector?: string;
  stack: string[];
  live?: string;
  github?: string;
  fill?: CardFill;
  image?: string;
  problem: string;
  built: string;
  outcome: string;
  featured?: boolean;
  featuredOrder?: number;
};

const gh = "https://github.com/Soh-nia";

export const projects: Project[] = [
  // ── FEATURED 1 — hero card ────────────────────────────────────────────────
  {
    id: "labresult",
    kind: "personal",
    category: "ai",
    title: "LabResult.ng — lab results in plain language",
    blurb:
      "Upload a Nigerian lab report, get an explanation you can actually understand — without it pretending to be your doctor.",
    stack: ["React", "TypeScript", "Vite", "RAG", "Anthropic API"],
    live: "https://labresult-ng.vercel.app/",
    // github: gh,
    image: "/labresult.png",
    problem:
      "I studied Medical Biochemistry before I wrote software, so I know exactly what a lab report says and exactly how little of it reaches the person holding it. Reference ranges, abbreviations, and no context.",
    built:
      "Upload a report, get each marker explained in plain language with its reference range and what sits outside it. Retrieval is grounded in reference material rather than free-form generation, and the interface is explicit that it explains results — it does not diagnose, and it says so where a reading warrants seeing a doctor.",
    outcome:
      "The project where my first degree and my second career finally met. It's also where I worked out how to make an AI product refuse confidently rather than guess.",
    featured: true,
    featuredOrder: 1,
  },

  // ── FEATURED 2 ────────────────────────────────────────────────────────────
  {
    id: "travel-logistics",
    kind: "client",
    category: "web",
    title: "Three service lines, one product",
    sector: "TRAVEL & LOGISTICS · CONTRACT",
    stack: ["React", "TypeScript", "TanStack Query", "Zustand", "Paystack"],
    fill: "accent",
    problem:
      "A travel and logistics company needed cargo shipping, travel insurance, and protocol booking to work as one coherent product — plus an internal dashboard for operations and finance. Three service lines, two applications, one frontend developer.",
    built:
      "Everything the user touches, on both apps. Customer side: a seven-step cargo booking flow with progress tracking, shipment tracking, insurance policy management, protocol booking, saved travelers and addresses, payment flows across all three services, and real-time notifications. Admin side: customer management, staff management with role-based access across three tiers, configurable service fees, and a refund workflow with officer assignment and bank-detail capture.",
    outcome:
      "Delivered across a fixed-term contract with the backend team owning the APIs and the entire frontend — both applications — owned by me.",
    featured: true,
    featuredOrder: 2,
  },

  // ── FEATURED 3 ────────────────────────────────────────────────────────────
  {
    id: "jobassist",
    kind: "personal",
    category: "ai",
    title: "JobAssist — tailor a CV to the job description",
    blurb:
      "Paste a job description, get your CV and a cover letter reshaped to match it — without inventing experience you don't have.",
    stack: ["React", "TypeScript", "Vite", "Structured outputs", "Zod"],
    live: "https://ai-job-assist-three.vercel.app/",
    // github: gh,
    image: "/jobassist.png",
    github: gh,
    problem:
      "Tailoring a CV per application is the highest-leverage thing in a job search and the first thing everyone stops doing, because doing it by hand forty times is unbearable.",
    built:
      "The tool reads a job description against a master CV and produces a tailored version — reordering emphasis, matching the posting's vocabulary, and surfacing which requirements you don't meet rather than papering over them. Output is schema-validated so it can't hallucinate a job you never had.",
    outcome:
      "I use it for my own applications. Constraining a model to rearrange facts rather than generate them turned out to be the whole design problem.",
    featured: true,
    featuredOrder: 3,
  },

  // ── FEATURED 4 ────────────────────────────────────────────────────────────
  {
    id: "trading-platform",
    kind: "client",
    category: "web",
    title: "Built it, shipped it, then deployed to the cloud",
    sector: "FINTECH · FREELANCE",
    stack: ["Laravel 11", "Filament", "AWS EC2", "Nginx", "GitHub Actions"],
    fill: "ink",
    problem:
      "I built and hosted this trading platform. Then the client wanted to move to the cloud, and I had to deploy it from scratch.",
    built:
      "Before the move: a multi-step KYC form, withdrawal verification, referral commission crediting, admin impersonation with dual authentication guards, a loan and credit module, per-user signal controls, and admin wallet adjustments. After it: a full migration to AWS EC2 — Ubuntu, Nginx, PHP 8.2, MySQL 8 — resolving middleware and migration conflicts on the way, configuring swap memory and a static IP, provisioning SSL, and standing up a GitHub Actions pipeline.",
    outcome:
      "Back online on infrastructure I control, with every release automated instead of manual. The failure taught me more about deployment than any tutorial.",
    featured: true,
    featuredOrder: 4,
  },

  // ── FEATURED 5 ────────────────────────────────────────────────────────────
  {
    id: "doc.ai",
    kind: "personal",
    category: "ai",
    title: "Doc.ai — read the long thing, faster",
    blurb:
      "Drop in a long document and ask it questions, with answers grounded in what the document actually says.",
    stack: ["React", "TypeScript", "LangChain.js", "pgvector", "Supabase"],
    live: "https://ai-document-summarizer-ebon.vercel.app/",
    // github: gh,
    image: "/docai.png",
    github: gh,
    problem:
      "Summarizers confidently compress documents into things the documents never said. The failure is invisible unless you've read the original — which defeats the point.",
    built:
      "A retrieval pipeline over uploaded documents: chunk, embed, retrieve, then answer from retrieved passages only. Answers point back at their source text so a claim can be checked in one click.",
    outcome:
      "My reference implementation for RAG — the pipeline and chunking decisions here carried straight into how I approach retrieval on client work.",
    featured: true,
    featuredOrder: 5,
  },

  // ── REMAINING PERSONAL — AI ───────────────────────────────────────────────
  {
    id: "repurpose",
    kind: "personal",
    category: "ai",
    title: "CintentAI — one piece of content, every channel",
    blurb:
      "Write once, then reshape it for the places it needs to go — each with its own voice and length.",
    stack: ["React", "TypeScript", "Vite", "Anthropic API", "Streaming"],
    live: "https://ai-content-chi.vercel.app/",
    image: "/contentai.png",
    github: gh,
    problem:
      "The same idea has to be rewritten for a newsletter, a thread, and a caption. It's the same content wearing four costumes, and doing it manually is the reason people stop publishing.",
    built:
      "Paste a source piece and generate channel-specific versions, streamed as they're produced. Each channel has its own prompt profile for tone and length rather than one generic 'make it shorter' pass.",
    outcome:
      "Where I worked out streaming UX — how a response should feel while it's still arriving, not just once it's done.",
  },
  {
    id: "ai-chatbot",
    kind: "personal",
    category: "ai",
    title: "AI Chatbot",
    blurb: "A streaming chat interface built to get the small details right.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    live: "https://ai-chatbot-lyart-alpha.vercel.app/",
    github: gh,
    image: "/ai-chatbot.png",
    problem:
      "Chat UIs look trivial until you build one. Streaming, scroll anchoring, message state, error recovery mid-stream, and what happens on a slow connection are all where they actually break.",
    built:
      "A full chat interface with streamed responses, proper loading and error states, and conversation history — with the awkward states designed rather than defaulted.",
    outcome:
      "The groundwork for every AI interface I've built since; the streaming patterns here are reused across my other projects.",
  },

  // ── REMAINING PERSONAL — WEB APPS ─────────────────────────────────────────
  // {
  //   id: "collab-tool",
  //   kind: "personal",
  //   category: "web",
  //   title: "Real-Time Collaborative Tool",
  //   blurb: "Multiple people, one document, no refresh button.",
  //   stack: ["Next.js", "WebSockets", "React Query", "Prisma", "MongoDB"],
  //   live: "#",
  //   github: gh,
  //   problem:
  //     "Real-time collaboration is the clearest test of whether you understand state. Two people editing at once exposes every assumption you made about who owns what.",
  //   built:
  //     "A collaborative workspace over WebSockets with live presence, synchronized updates, and conflict handling — with React Query managing the boundary between server state and live socket events.",
  //   outcome:
  //     "The project that forced me to think properly about state ownership and optimistic updates.",
  // },
  // {
  //   id: "issue-tracker",
  //   kind: "personal",
  //   category: "web",
  //   title: "Issue Tracker",
  //   blurb: "A full CRUD application built the way a real one has to work.",
  //   stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
  //   live: "#",
  //   github: gh,
  //   problem:
  //     "Most tutorial CRUD apps skip filtering, pagination, permissions, and empty states — which is where the actual work lives.",
  //   built:
  //     "Issue creation and assignment, status workflow, filtering and pagination, a dashboard view, and authentication — with loading, empty, and error states designed throughout.",
  //   outcome:
  //     "My baseline for how a Next.js App Router project should be structured.",
  // },
  {
    id: "lms",
    kind: "personal",
    category: "web",
    title: "Learning Management System",
    blurb: "Courses, lessons, and progress tracking, built end to end.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    live: "https://quest-core-learnhub.vercel.app/",
    image: "/lms.png",
    github: gh,
    problem:
      "An LMS looks simple until you model it: courses contain modules contain lessons, users have progress against all three, and instructors and students need entirely different views of the same data.",
    built:
      "Course and lesson structure, enrolment, progress tracking, and separate instructor and student experiences over one data model.",
    outcome:
      "Where I learned to design a data model before designing screens.",
  },

  // ── REMAINING CLIENT — WEB APPS ───────────────────────────────────────────
  // {
  //   id: "saas-cms",
  //   kind: "client",
  //   category: "web",
  //   title: "One platform, three products, forty pages",
  //   sector: "MULTI-TENANT SAAS · AGENCY",
  //   stack: ["Laravel", "React", "TypeScript", "Tailwind CSS", "GrapesJS"],
  //   fill: "paper",
  //   problem:
  //     "A single platform serving learning management, e-commerce, and job board products to different tenants — with a frontend that had drifted out of consistency as features accumulated.",
  //   built:
  //     "40+ responsive pages from Figma, migrating server-rendered templates to React and TypeScript components, and a full UI/UX redesign built on a new design system and reusable component library. I also developed and maintain a drag-and-drop page editor so non-technical users can control layouts without touching code.",
  //   outcome:
  //     "Frontend delivery for the whole product line sits with me, and the component library is now the starting point for new features rather than another one-off.",
  // },
  {
    id: "loan-console",
    kind: "client",
    category: "web",
    title: "Loan lifecycle, moved out of the JavaScript",
    sector: "FINTECH · FREELANCE",
    stack: ["PHP", "CodeIgniter", "JavaScript", "REST API integration"],
    fill: "accent",
    problem:
      "A production loan management console where the status lifecycle was hardcoded across several JavaScript files. Changing how a loan moved through review meant hunting down logic in multiple places, with no guarantee they agreed with each other.",
    built:
      "Refactored the frontend UI architecture and made the loan status lifecycle config-driven, giving it a single source of truth. Then integrated the core API's loan review endpoints — the approve and reject workflow, and repayment schedule handling.",
    outcome:
      "Changing the lifecycle is now a config edit instead of an archaeology expedition.",
  },
  {
    id: "membership",
    kind: "client",
    category: "web",
    title: "Members, bookings, and giving in one place",
    sector: "FAITH-BASED ORGANIZATION · AGENCY",
    stack: ["WordPress", "PHP", "Custom plugin", "Paystack"],
    fill: "ink",
    problem:
      "A large faith-based organization needed member records, prayer request submissions, event bookings, and online donations. No combination of off-the-shelf plugins covered it without three of them fighting each other.",
    built:
      "A custom child theme over a premium base, plus a bespoke plugin handling membership records, prayer requests, event and service bookings, and donations processed through Paystack.",
    outcome:
      "Four things the organization needed, running through one system I wrote rather than four plugins I'd have to keep reconciling.",
  },

  // ── REMAINING CLIENT — SITES ──────────────────────────────────────────────
  {
    id: "engineering-society",
    kind: "client",
    category: "site",
    title: "Nine seconds to under three",
    sector: "PROFESSIONAL ASSOCIATION · FREELANCE",
    stack: ["WordPress", "PHP", "Premium theme", "Performance"],
    fill: "paper",
    problem:
      "A national engineering society's website had grown into a sprawl of loose pages that took 7–9 seconds to load — on a site its members needed to actually use.",
    built:
      "Rebuilt it as a properly structured WordPress application on a premium theme, with plugins covering the society's membership, events, and publication needs, and the content architecture reorganized around how members actually navigate.",
    outcome:
      "Average load time dropped from 7–9 seconds to under 2.5 seconds, and the client came back for more work.",
  },
  {
    id: "engineers-forum",
    kind: "client",
    category: "site",
    title: "A professional body that doesn't look like one",
    sector: "PROFESSIONAL ASSOCIATION · FREELANCE",
    stack: ["WordPress", "PHP", "Premium theme"],
    fill: "ink",
    problem:
      "A young engineers' forum wanted a site that looked current rather than institutional — the opposite of what association websites usually look like.",
    built:
      "A WordPress site built from scratch on a premium theme, with a deliberately modern design direction and structure built around the forum's programmes and membership.",
    outcome:
      "Delivered end to end, from theme selection through to launch.",
  },
  {
    id: "comms-agency",
    kind: "client",
    category: "site",
    title: "Agency site, plus the Git archaeology",
    sector: "COMMUNICATIONS AGENCY · AGENCY",
    stack: ["React", "Vite", "TypeScript", "GitHub Actions"],
    fill: "accent",
    problem:
      "A communications agency needed its corporate site built and deployed — and the repository arrived with a Git history in a state that had to be untangled before anything could ship.",
    built:
      "Built in React, Vite, and TypeScript, with automated deployment through GitHub Actions, SPA routing configured at the server level, and serverless contact form integration. The history came first.",
    outcome:
      "Deploys on push, with no manual upload step left in the process.",
  },
  {
    id: "foundation",
    kind: "client",
    category: "site",
    title: "Foundation site with motion",
    sector: "TECHNOLOGY FOUNDATION · AGENCY",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    fill: "paper",
    problem:
      "A technology foundation needed a website that carried some weight visually, and a related rural transformation programme needed its existing site brought up to standard.",
    built:
      "Developed the foundation site in Next.js with Tailwind CSS and Framer Motion. Separately refined and maintain the programme site, including a headless CMS recommendation and content and asset creation guides for the team running it.",
    outcome:
      "Two sites, one of them ongoing — including the parts that aren't code.",
  },
  {
    id: "leadership-academy",
    kind: "client",
    category: "web",
    title: "Programme page, rebuilt",
    sector: "LEADERSHIP ACADEMY · AGENCY",
    stack: ["HTML", "CSS", "PHP"],
    fill: "ink",
    problem:
      "A leadership academy's web application didn't match the quality of the programmes it offered, and the application was missing its legal pages entirely.",
    built:
      "Redesigned all pages against a reference design, updated the exisitng features with added new features, and built the Privacy Policy and Terms of Use pages from the client's own documentation.",
    outcome:
      "Part of ongoing agency work on the academy's site.",
  },
  {
    id: "beauty-store",
    kind: "client",
    category: "site",
    title: "Storefront for a luxury beauty brand",
    sector: "E-COMMERCE · AGENCY",
    stack: ["Shopify", "Liquid", "Theme customization"],
    fill: "accent",
    problem:
      "A luxury beauty brand launching lip glosses and beauty tools needed a storefront that matched the positioning — the product photography sets a standard the site has to meet.",
    built:
      "Shopify store build: catalog setup, theme customization worked against the brand's reference aesthetic, and launch preparation.",
    outcome:
      "Built and customized end to end for launch.",
  },

  // ── THIS SITE ─────────────────────────────────────────────────────────────
  {
    id: "folio",
    kind: "personal",
    category: "site",
    title: "This site",
    blurb:
      "Editorial grid, masked type reveals, and a live Abuja clock. The site is the work sample.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    live: "#",
    image: "/folio1.png",
    // github: gh,
    problem:
      "A portfolio claiming design sense has to prove it before anyone reads a word of it.",
    built:
      "Everything you're looking at: the column-rule grid, the editorial type system, the inline case studies, and two card treatments — one for work I can show, one for work I can't.",
    outcome: "You're reading it.",
  },
];

export const projectCategories = [
  { id: "all", label: "ALL" },
  { id: "ai", label: "AI & SAAS" },
  { id: "web", label: "WEB APPLICATIONS" },
  { id: "site", label: "WEBSITES & E-COMMERCE" },
] as const;

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: "AI & SAAS",
  web: "WEB APPLICATIONS",
  site: "WEBSITES & E-COMMERCE",
};

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
}

/**
 * Stable "01", "02", … watermark per client project, in master-list order —
 * assigned once across the full set so a card's number doesn't change
 * as the /projects grid is filtered by category.
 */
export const clientProjectNumbers: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  let n = 0;
  for (const p of projects) {
    if (p.kind === "client") map[p.id] = String(++n).padStart(2, "0");
  }
  return map;
})();
