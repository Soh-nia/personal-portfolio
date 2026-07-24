import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/site/ScrollReveal";
import Image from "next/image";


export const metadata: Metadata = {
  title: "The Real Challenges of Building AI Apps — What Actually Went Wrong",
  description:
    "I built a multi-provider AI chat app, a RAG pipeline, a LangChain knowledge base, a function calling travel agent, three SaaS apps, and a full-stack Nigerian lab result interpreter in a few months. Here is the honest account of everything that broke, why it broke, and what I did about it.",
};

function Code({ children }: { children: string }) {
  return (
    <pre className="bg-[#0e0e0e] text-[#e5e2e1] rounded-xl p-5 overflow-x-auto my-2 text-sm font-mono leading-relaxed">
      <code>{children}</code>
    </pre>
  )
}

function ErrorBlock({ children }: { children: string }) {
  return (
    <pre className="bg-paper/95 border border-ink/25 text-red-400 rounded-xl p-5 overflow-x-auto my-2 text-sm font-mono leading-relaxed">
      <code>{children}</code>
    </pre>
  )
}

export default function RealChallengesOfBuildingAIApps() {
  return (
    <>
      <div className="gridlines" />

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4" aria-label="Main">
          <Link href="/" className="font-sans text-lg font-bold tracking-tight">
            Sonia Tenajerah<span className="text-accent">.</span>
          </Link>
          <Link href="/#writing" className="font-mono text-[11.5px] tracking-[.1em] text-ink/65 hover:text-accent">
            ← BACK TO PORTFOLIO
          </Link>
        </nav>
      </header>

      <main className="relative z-10">
        <article className="mx-auto max-w-4xl px-5 pb-24 pt-14 md:pt-20">
          <header>
            <p className="font-mono text-[10.5px] tracking-[.16em] text-ink/50 uppercase">
              BUILD LOG — June 2026 · AI Engineering · Debugging · LangChain.js · Supabase · Vite · 14 MIN Read
            </p>
            <h1 className="mt-5 font-sans text-3xl font-bold leading-[1.04] tracking-[-.03em] md:text-6xl">
              <span className="mask-line">
                <span>The Real <em className="font-serif font-normal text-accent">Challenges </em> of Building</span>
              </span>
              <span className="mask-line">
                <span style={{ animationDelay: ".12s" }}>
                  AI Apps — What Actually Went Wrong
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/65">
              I built a multi-provider AI chat app, a RAG pipeline, a LangChain knowledge base, a function calling travel agent, three SaaS apps, and a full-stack Nigerian lab result interpreter in a few months. Here is the honest account of everything that broke, why it broke, and what I did about it.
            </p>
            <div className="mt-8 flex items-center gap-3 border-y border-ink/10 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-sans text-xs font-bold text-accent">
                <Image
                    src="/profile.png"
                    alt="Sonia Tenajerah"
                    height={30}
                    width={30}
                    className="rounded-full object-cover"
                    priority
                />
              </span>
              <div>
                <p className="text-[13px] font-semibold">Sonia Tenajerah</p>
                <p className="font-mono text-[9.5px] tracking-[.1em] text-ink/55">AI-AUGMENTED FULL STACK DEVELOPER</p>
              </div>
            </div>
          </header>

          <div className="mt-12 flex flex-col gap-6 text-[15.5px] leading-[1.75] text-ink/80">
            <p className="rv">
              There&apos;s a specific kind of blog post I find useless — the kind that shows you a
              clean, working implementation with no mention of how many hours it took to get there
              or what was different from the documentation. <br /> <em className="font-serif font-normal">This is not that post.</em> <br /> I
              spent months building AI-powered applications — a multi-provider streaming chat app, 
              a RAG pipeline with Supabase pgvector and Gemini embeddings, a LangChain.js knowledge
              base with conversation memory, an AI travel agent that calls real APIs, three portfolio 
              SaaS apps, and <Link href="/#work" className="border-b border-accent/50 font-medium text-accent">
              LabResult.ng</Link>, a Nigerian lab result interpreter. Throughout all of it, I kept a running
              log of every error, every wrong assumption, and every thing I had to rebuild from scratch.<br />
              This post is that log, turned into something useful.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The Embedding Model That Kept Dying</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">01</span>
            </div>
            <p className="rv">
              The first major challenge I hit was deceptively simple-looking: the embedding model I was using kept
               disappearing. <br />
               I started with <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">text-embedding-004</span>
                from Gemini. It worked fine — until it stopped working. The error was:
            </p>
            <ErrorBlock>{`models/text-embedding-004 is not found for API version v1beta`}
            </ErrorBlock>
            <p className="rv">
                Google had deprecated the model on January 14, 2026, without much fanfare. I switched to 
                <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">gemini-embedding-001</span>
                 and updated the endpoint URL. New error:
            </p>
            <ErrorBlock>{`models/gemini-embedding-001 is not found for API version v1beta`}
            </ErrorBlock>
            <p className="rv">
                This one was different — the model existed, but it needed <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">v1</span>, 
                not <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">v1beta</span>. Changed the
                 URL. Now I was getting empty vectors — the API call succeeded but returned 
                 <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">[]</span> as the embedding. 
                 After debugging, I found that the <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/google-genai</span> 
                 package was silently ignoring the <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">outputDimensionality</span> 
                 parameter and returning an empty array when it couldn&rsquo;t match the expected dimensions. <br />
                 The fix was to stop using LangChain wrapper and call the Gemini API directly:
            </p>
<Code>{`const res = await fetch(
\`https://generativelanguage.googleapis.com/v1/models/gemini-embedding-001:embedContent?key=\${KEY}\`,
{
    method: "POST",
    body: JSON.stringify({
    model: "models/gemini-embedding-001",
    content: { parts: [{ text }] },
    taskType: "RETRIEVAL_DOCUMENT",
    outputDimensionality: 768,
    }),
});`}</Code>
            <p className="rv">
                The lesson was not &quot;don&rsquo;t use LangChain.&quot;The lesson was: always test your actual HTTP call
                 independently before debugging the abstraction. A single fetch in a test script would have saved an
                 hour.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The PostCSS Config That Wasn&lsquo;t</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">02</span>
            </div>
            <p className="rv">
              One of the more embarrassing problems I hit was a Tailwind CSS setup that refused to apply styles. 
              Everything else was working — the app would run, components would render, but they looked completely
               unstyled. Raw HTML with no colours, no spacing, nothing. <br />
               The issue turned out to be the PostCSS config filename. I had created <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">postcss.config.json</span>:
            </p>
            <Code>{`{
  "plugins": { "tailwindcss": {}, "autoprefixer": {} }
}`}</Code>
            <p className="rv">
                Vite doesn&rsquo;t pick up <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">postcss.config.json</span>. 
                It looks specifically for <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">postcss.config.js</span> 
                or <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">postcss.config.cjs</span>. The <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">.json</span> 
                extension caused Vite to silently skip the config entirely, which meant Tailwind never ran, which meant 
                no styles.
            </p>
            <p className="rv">
                After renaming the file to <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">postcss.config.js</span> 
                and converting to ES module syntax:
            </p>
            <Code>{`export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`}</Code>
            <p className="rv">
                Everything worked. Two hours of investigation to fix a file extension.
            <br />
                After this, I learned to use <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">npm create vite@latest</span> 
                with the <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">--template react-ts</span> flag for new projects. 
                It generates the PostCSS config correctly. Never write it manually again.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">LangGraph and the Version Conflict That Couldn&apos;t Be Resolved</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">03</span>
            </div>
            <p className="rv">
                When I tried to add <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/langgraph</span> 
                to the LangChain server for the agent feature, the server wouldn&rsquo;t start:
            </p>
            <ErrorBlock>{`Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: Package subpath './utils/uuid'
is not defined by "exports" in @langchain/core/package.json
imported from @langchain/langgraph/dist/graph/messages_reducer.js`}
            </ErrorBlock>
            <p className="rv">
                LangGraph v1.4 was trying to import a subpath from 
                <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/core</span> 
                that didn&rsquo;t exist in the v0.3 version I had installed. I tried:
            </p>
            <ul className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    Adding npm <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">overrides</span> 
                    to force a single <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/core</span>
                     version — got <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">npm error code EOVERRIDE: Override for @langchain/core@^0.3.80 conflicts with direct dependency</span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Pinning all LangChain packages to specific versions — 
                <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/openai@0.3.20</span> didn&rsquo;t exist, and the install failed</span>
              </li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Updating <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/core</span> to the version LangGraph needed — broke other packages</span>
              </li>
            </ul>
            <p className="rv">
                The actual fix was to remove <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/langgraph</span> 
                entirely and implement the ReAct agent loop manually. Twenty minutes of code replaced a library that 
                was causing days of version conflict problems:
            </p>
            <Code>{`const llmWithTools = llm.bindTools(TOOLS_LIST);
            for (let i = 0; i < MAX_ITERATIONS; i++) {
  const response = await llmWithTools.invoke(messages)
  messages.push(response)

  if (!response.tool_calls?.length) {
    return { answer: response.content }
  }

  for (const toolCall of response.tool_calls) {
    toolsUsed.push(toolCall.name)
    const result = await TOOLS[toolCall.name].invoke(toolCall.args)
    messages.push(new ToolMessage({
      content: JSON.stringify(result),
      tool_call_id: toolCall.id,
      name: toolCall.name,
    }))
  }
}`}</Code>
            <p className="rv">
                The LangChain ecosystem splits its code across many small packages that must share compatible versions 
                of <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/core</span>. When they don&rsquo;t, there&rsquo;s often no clean way to resolve it. 
                The practical lesson: keep a mental note of which packages are &quot;load-bearing&quot; in your LangChain setup, 
                and treat every upgrade as potentially breaking.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The npm ci Failure on Railway</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">04</span>
            </div>
            <p className="rv">
              When I first tried to deploy the LangChain server to Railway, the build failed:
            </p>
            <ErrorBlock>{`npm error code EUSAGE
npm error 'npm ci' can only install packages when your package.json
and package-lock.json are in sync.`}</ErrorBlock>
            <p className="rv">
                Railway uses <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">npm ci</span> by default, which requires a <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">package-lock.json</span> 
                that matches <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">package.json</span> exactly. I had been running <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">npm install</span> 
                locally without committing the lockfile.
            <br />
                The fix was three commands:
            </p>
            <Code>{`npm install          # generate a fresh lockfile
git add package-lock.json
git commit -m "fix: add package-lock.json for Railway deployment"
git push`}</Code>
            <p className="rv">
                Railway detected the push, rebuilt automatically, and the deployment succeeded. After that I added 
                <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">package-lock.json</span> to my <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">.gitignore</span> 
                exception list — it&rsquo;s one of the few generated files that should be committed.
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
              <h2 className="font-sans text-xl font-bold tracking-tight">The CORS Fight Between Railway and Vercel</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">05</span>
            </div>
            <p className="rv">
                After getting Railway running, the Vercel frontend couldn&rsquo;t reach it. The browser was blocking the requests with a CORS error. I had set <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">ALLOWED_ORIGIN</span> in Railway&rsquo;s environment variables, but the requests were still being blocked.
            </p>
            <p className="rv">
                The problem was subtle — the origin check in <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">server.js</span> was doing an exact string match, and my Vercel URL had no trailing slash while the browser was sending it with one. Or vice versa. After two hours I couldn&rsquo;t be certain which direction the mismatch was, so I switched to a more permissive CORS check:
            </p>
            <Code>{`app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin === process.env.ALLOWED_ORIGIN) {
      callback(null, true)
    } else {
      console.log(\`Blocked CORS from: \${origin}\`)
      callback(new Error("Not allowed by CORS"))
    }
  },
}))`}</Code>
            <p className="rv">
                And temporarily set <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">ALLOWED_ORIGIN</span> to <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">*</span> to confirm the connection worked, then tightened it back to the exact Vercel domain.
            </p>
            <p className="rv">
                The more important lesson is CORS errors in the browser tell you almost nothing about what&rsquo;s actually wrong. The diagnostic step I should have done first was visiting <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">https://my-railway-url.up.railway.app/api/health</span> directly in the browser. If that returns JSON, the server is running. If the browser request is being blocked, it&rsquo;s a CORS config issue, not a server issue.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Things I Got Wrong About Building AI Apps</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">06</span>
            </div>
            <p className="rv">
                Looking back, here are the assumptions I had going in that turned out to be wrong:
            </p>
            <ul className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>The documentation is current.</strong> It often isn&rsquo;t. Gemini deprecated two embedding models. 
                    LangChain split one package into three. API endpoint paths changed from <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">v1beta</span> to <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">v1</span>. Always check the date on documentation you&rsquo;re reading.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>The error message will tell me what&rsquo;s wrong.</strong> Sometimes it does. &quot;Cannot find module &lsquo;autoprefixer&rsquo;&quot; is clear. &quot;vector must have at least 1 dimension&quot; is less clear — it actually meant the embedding was empty because of a silent API failure upstream.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>If the API call succeeds, it worked.</strong> A 200 response with an empty embedding array is still a silent failure. Always validate the structure of what you get back, not just the HTTP status.
                </span>
              </li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>npm install fixes dependency problems.</strong> Sometimes it does. The LangGraph version conflict was unfixable by any combination of installs — the only fix was removing the package entirely.
                </span>
              </li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>I should fight the version conflict.</strong> Three times I spent an hour trying to force packages to be compatible. Three times the right answer was to remove one of them and write 30 lines of code instead.
                </span>
              </li>
            </ul>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Conclusion</h2>
              <span className="flex-1" />
              {/* <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">07</span> */}
            </div>
            <p className="rv">
                Building with AI APIs in 2025-2026 is genuinely exciting. The capability is real and the developer experience has improved enormously from what I hear it used to be.
            </p>
            <p className="rv">
                But the tooling ecosystem is also moving fast enough that things break between the day documentation was written and the day you read it. Models get deprecated. Package subpaths get reorganised. Breaking version conflicts appear between packages that are supposed to work together.
            </p>
            <p className="rv">
                The single most useful habit I developed was testing each layer in isolation before debugging the whole stack. A single fetch in a test script. A SQL query run directly in the Supabase editor. Checking <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">process.env.GEMINI_API_KEY?.slice(0, 8)</span> before assuming the key is valid. Every time I skipped the isolation step, I paid for it in debug time.
            </p>
            <p className="rv">
                The other thing that helped was keeping notes. Not polished notes — just a running log of what broke and what fixed it. This blog post came directly from that log. And if any of these problems sound familiar, that&rsquo;s exactly why I wrote it down.            
            </p>
          </div>

          <footer className="mt-14">
            <div className="rv flex flex-wrap gap-2 uppercase">
              {["AI Engineering", "Debugging", "LangChain.js", "Supabase", "Vite"].map((tag) => (
                <span key={tag} className="border border-ink/15 px-2.5 py-1 font-mono text-[9.5px] tracking-[.1em] text-ink/65">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-10 flex items-center justify-between font-mono text-[11.5px] tracking-[.08em] text-ink/65">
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
