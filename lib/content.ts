import { projects } from "@/lib/projects";

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Services", href: "/#services" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
] as const;

export const socialLinks = {
  github: "https://github.com/Soh-nia",
  linkedin: "https://www.linkedin.com/in/sonia-tenajerah-9b1102292/",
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
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Accessibility",
      "Zod", "React Query", "Framer Motion", "Vite",
    ],
  },
  {
    num: "02",
    name: "AI Engineering",
    items: ["Anthropic API", "OpenAI API", "RAG pipelines", "LangChain.js", "Function calling", "Embeddings & vectors",
      "prompt engineering",
    ],
  },
  {
    num: "03",
    name: "Backend & CMS",
    items: ["Node.js", "REST & API routes", "PostgreSQL", "Supabase", "WordPress (custom themes & plugins)", "Shopify", "Laravel", "PHP", "CodeIgniter", "Express.js", "Prisma",],
  },
  {
    num: "04",
    name: "DevOps & Tools",
    items: ["AWS EC2", "Nginx", "GitHub Actions (CI/CD)", "Docker", "Vercel", "SSL/DNS configuration",
      "Git & GitHub", "Postman", "Jira", "MongoDB", "MySQL", "Figma"],
  },
];

export type Service = {
  name: string;
  tags: string;
};

export const services: Service[] = [
  { name: "AI Integration & Solutions", tags: "RAG · AGENTS · FUNCTION CALLING · EVALS" },
  { name: "Frontend Development", tags: "REACT · NEXT.JS · TYPESCRIPT · TAILWIND" },
  { name: "Full-Stack Web Apps", tags: "API DESIGN · DATABASES · AUTH · DEPLOY" },
  { name: "WordPress & Shopify Builds", tags: "CUSTOM THEMES · ACF · AI-ASSISTED CMS" },
  { name: "Consulting", tags: "AI · SEO · UX · CMS · ARCHITECTURE · TECHNOLOGY CHOICES" },
];

export type WritingPost = {
  date: string;
  title: string;
  tags: string;
  slug: string | null;
};

export const writingPosts: WritingPost[] = [
  {
    date: "JUNE 2026",
    title: "How I Built a RAG Pipeline from Scratch — And Everything That Broke Along the Way",
    tags: "RAG · Vector Databases · LangChain.js · Supabase · Gemini API · 12 MIN",
    slug: "rag-pipeline-from-scratch",
  },
  {
    date: "MAY 2026",
    title: "The Real Challenges of Building AI Apps — What Actually Went Wrong",
    tags: "AI Engineering · Debugging · LangChain.js · Supabase · Vite · 14 MIN",
    slug: "the-real-challenges-of-building-ai-apps",
  },
  {
    date: "FEB 2026",
    title: "AI Integration for Frontend Developers — What Nobody Explains Properly",
    tags: "AI Engineering · React · TypeScript · Anthropic · OpenAI · Frontend · 10 MIN",
    slug: "ai-integration-for-frontend-developers",
  },
];

export type SearchResult = {
  label: string;
  kind: "SECTION" | "PROJECT" | "CASE STUDY" | "SKILL" | "POST" | "ACTION" | "PAGE";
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
  { label: "Labresult — Upload a Nigerian lab report, get an explanation", kind: "PROJECT", target: "work", kw: "rag pdf citations langchain claude pgvector" },
  { label: "React / Next.js / TypeScript", kind: "SKILL", target: "skills", kw: "frontend tailwind framer" },
  { label: "RAG · LangChain.js · function calling", kind: "SKILL", target: "skills", kw: "ai engineering embeddings anthropic openai" },
  { label: "WordPress · Supabase · Postgres", kind: "SKILL", target: "skills", kw: "backend cms node sanity" },
  { label: "The Real Challenges of Building AI Apps", kind: "POST", href: "/blog/the-real-challenges-of-building-ai-apps", kw: "ai engineering" },
  {
    label: `All projects — full index (${projects.length})`,
    kind: "PAGE",
    href: "/projects",
    kw: "work grid filter case studies client",
  },
  { label: "Download resume (PDF)", kind: "ACTION", href: resumeFile.href, kw: "cv resume download" },
];
