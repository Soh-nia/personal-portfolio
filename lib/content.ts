export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
] as const;

export const socialLinks = {
  github: "https://github.com/Soh-nia",
  linkedin: "https://www.linkedin.com",
} as const;

export const resumeFile = {
  href: "/resume.pdf",
  download: "Sonia-Tenajerah-Resume.pdf",
} as const;

export type SkillPillar = {
  num: string;
  name: string;
  items: string[];
};

export const pillars: SkillPillar[] = [
  {
    num: "01",
    name: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Accessibility"],
  },
  {
    num: "02",
    name: "AI Engineering",
    items: ["Anthropic API", "OpenAI API", "RAG pipelines", "LangChain.js", "Function calling", "Embeddings & vectors"],
  },
  {
    num: "03",
    name: "Backend & CMS",
    items: ["Node.js", "REST & API routes", "PostgreSQL", "Supabase", "WordPress", "Sanity"],
  },
  {
    num: "04",
    name: "DevOps & Tools",
    items: ["Git & GitHub", "Vercel", "Docker", "CI/CD", "Vitest", "Figma"],
  },
];

export type Service = {
  name: string;
  tags: string;
};

export const services: Service[] = [
  { name: "AI Integration", tags: "RAG · AGENTS · FUNCTION CALLING · EVALS" },
  { name: "Frontend Development", tags: "REACT · NEXT.JS · TYPESCRIPT · TAILWIND" },
  { name: "Full-Stack Web Apps", tags: "API DESIGN · DATABASES · AUTH · DEPLOY" },
  { name: "WordPress Builds", tags: "CUSTOM THEMES · ACF · AI-ASSISTED CMS" },
];

export type PersonalProject = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  imageLabel: string;
  variant: "dark" | "accent" | "light";
  span: string;
};

export const personalProjects: PersonalProject[] = [
  {
    id: "proj-1",
    name: "Sift — chat with your documents",
    description: "RAG done properly: upload PDFs, ask questions, get answers with citations that actually point at the right paragraph.",
    stack: ["NEXT.JS", "LANGCHAIN.JS", "CLAUDE API", "PGVECTOR"],
    imageLabel: "Sift — app screenshot",
    variant: "dark",
    span: "md:col-span-3",
  },
  {
    id: "proj-2",
    name: "Prompta",
    description:
      "Prompt-testing playground — run one prompt against Claude and GPT side by side and diff the answers.",
    stack: ["REACT", "ANTHROPIC + OPENAI", "STREAMING"],
    imageLabel: "Prompta — app screenshot",
    variant: "accent",
    span: "md:col-span-2",
  },
  {
    id: "proj-3",
    name: "Kaya — market-run planner",
    description:
      'A chat assistant that turns "cooking jollof for eight on Saturday" into a priced shopping list for Wuse Market — function calling with a sense of humour.',
    stack: ["NEXT.JS", "FUNCTION CALLING", "SUPABASE"],
    imageLabel: "Kaya — app screenshot",
    variant: "light",
    span: "md:col-span-5",
  },
];

export type CaseStudy = {
  id: string;
  title: string;
  meta: string;
  problem: string;
  built: string;
  stack: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "case-1",
    title: "Fintech reporting dashboard",
    meta: "SERIES-A FINTECH · 2025",
    problem: "analysts were living in CSV exports and losing hours to manual reporting.",
    built:
      "a natural-language query layer over their reporting database: ask in plain English, get charts, powered by function calling with guardrails.",
    stack: "NEXT.JS · TYPESCRIPT\nOPENAI · POSTGRES",
  },
  {
    id: "case-2",
    title: "E-commerce support assistant",
    meta: "RETAIL BRAND · 2024",
    problem: "a support inbox growing faster than the team answering it.",
    built:
      "a RAG assistant grounded in the product catalog and order API; it resolves the boring 60% and hands the rest to humans with full context.",
    stack: "NEXT.JS · LANGCHAIN.JS\nPINECONE · NODE",
  },
  {
    id: "case-3",
    title: "Editorial site, AI-assisted CMS",
    meta: "MEDIA AGENCY · 2024",
    problem: "editors spending more time formatting than writing.",
    built:
      "a WordPress build with an AI sidecar for summaries, alt text and SEO drafts — editors keep the final word.",
    stack: "WORDPRESS · PHP\nOPENAI · ACF",
  },
];

export type WritingPost = {
  date: string;
  title: string;
  tags: string;
  slug: string | null;
};

export const writingPosts: WritingPost[] = [
  {
    date: "JUL 2026",
    title: "Retrieval is a UX problem",
    tags: "RAG · CITATIONS · 8 MIN",
    slug: "retrieval-is-a-ux-problem",
  },
  {
    date: "MAY 2026",
    title: "Function calling beyond the demo",
    tags: "AGENTS · GUARDRAILS · 6 MIN",
    slug: null,
  },
  {
    date: "FEB 2026",
    title: "Shipping AI features on a WordPress budget",
    tags: "WORDPRESS · OPENAI · 5 MIN",
    slug: null,
  },
];

export type SearchResult = {
  label: string;
  kind: "SECTION" | "PROJECT" | "CASE STUDY" | "SKILL" | "POST" | "ACTION";
  target?: string;
  href?: string;
  kw: string;
};

export const searchIndex: SearchResult[] = [
  { label: "About me", kind: "SECTION", target: "about", kw: "bio sonia abuja personal currently" },
  { label: "Featured projects", kind: "SECTION", target: "work", kw: "work portfolio case studies client" },
  { label: "Skills", kind: "SECTION", target: "skills", kw: "stack pillars frontend ai backend devops" },
  { label: "Services", kind: "SECTION", target: "services", kw: "hire offer freelance" },
  { label: "Writing", kind: "SECTION", target: "writing", kw: "blog posts articles notes" },
  { label: "Contact", kind: "SECTION", target: "contact", kw: "email hire linkedin resume" },
  { label: "Sift — chat with your documents", kind: "PROJECT", target: "work", kw: "rag pdf citations langchain claude pgvector" },
  { label: "Prompta — prompt playground", kind: "PROJECT", target: "work", kw: "openai anthropic compare streaming" },
  { label: "Kaya — market-run planner", kind: "PROJECT", target: "work", kw: "function calling supabase jollof assistant" },
  { label: "Fintech reporting dashboard", kind: "CASE STUDY", target: "work", kw: "client anonymized natural language query postgres" },
  { label: "E-commerce support assistant", kind: "CASE STUDY", target: "work", kw: "client rag pinecone support" },
  { label: "Editorial site, AI-assisted CMS", kind: "CASE STUDY", target: "work", kw: "wordpress client cms seo" },
  { label: "React / Next.js / TypeScript", kind: "SKILL", target: "skills", kw: "frontend tailwind framer" },
  { label: "RAG · LangChain.js · function calling", kind: "SKILL", target: "skills", kw: "ai engineering embeddings anthropic openai" },
  { label: "WordPress · Supabase · Postgres", kind: "SKILL", target: "skills", kw: "backend cms node sanity" },
  { label: "Retrieval is a UX problem", kind: "POST", href: "/blog/retrieval-is-a-ux-problem", kw: "blog rag citations ux" },
  { label: "Download resume (PDF)", kind: "ACTION", href: resumeFile.href, kw: "cv resume download" },
];
