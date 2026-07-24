import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/site/ScrollReveal";
import Image from "next/image";


export const metadata: Metadata = {
  title: "AI Integration for Frontend Developers — What Nobody Explains Properly",
  description:
    "If you're a frontend developer trying to add AI to your apps and you're getting confused by API formats, streaming, and provider differences — this is the post I wish existed when I started.",
};

function Code({ children }: { children: string }) {
  return (
    <pre className="bg-[#0e0e0e] text-[#e5e2e1] rounded-xl p-5 overflow-x-auto my-2 text-sm font-mono leading-relaxed">
      <code>{children}</code>
    </pre>
  )
}

export default function AIIntegrationForFrontendDevelopers() {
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
              BUILD LOG — May 2026 · AI Engineering · React · TypeScript · Anthropic · OpenAI · Frontend · 10 MIN Read
            </p>
            <h1 className="mt-5 font-sans text-3xl font-bold leading-[1.04] tracking-[-.03em] md:text-6xl">
              <span className="mask-line">
                <span>AI Integration for <em className="font-serif font-normal text-accent">Frontend</em></span>
              </span>
              <span className="mask-line">
                <span style={{ animationDelay: ".12s" }}>
                 Developers — What Nobody <em className="font-serif font-normal text-accent">Explains</em> Properly
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/65">
              If you&rsquo;re a frontend developer trying to add AI to your apps and you&rsquo;re getting confused by API formats, streaming, and provider differences — this is the post I wish existed when I started.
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
            <blockquote className="rv my-4 border-l-2 border-accent pl-6 font-serif text-2xl italic leading-snug text-ink md:text-[26px]">
                &quot;You cannot do that, Claude is not allowed to do that.&quot; — me, reading my own error
                 message after forgetting to add <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">anthropic-dangerous-direct-browser-access: true</span>
            </blockquote>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Who This Is For</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">01</span>
            </div>
            <p className="rv">
                I&apos;m a frontend developer. React, TypeScript, Tailwind — that&apos;s my world. When I started integrating AI APIs, I kept running into resources that assumed either: you already know ML, or you&apos;re a backend developer comfortable with Python and FastAPI. Neither described me.
            </p>
            <p className="rv">
                This post is for frontend developers who want to call AI APIs from their apps, stream responses in real time, handle multiple providers, and do it with TypeScript. No ML background required.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The Two Provider Formats You Need to Know</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">02</span>
            </div>
            <p className="rv">
                There are four major AI providers — <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">Anthropic (Claude)</span>,
                 <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">OpenAI (GPT)</span>, 
                 <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">Google (Gemini)</span>, and 
                 <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">xAI (Grok)</span>. 
                 I&apos;ve called all of them. Here&apos;s the thing nobody tells you upfront:
            </p>
            <p className="rv">
                <strong>Grok and Gemini both expose OpenAI-compatible endpoints.</strong> Which means you can write one stream parser and use it for three providers. You only need two implementations — one for Anthropic, one for &quot;OpenAI-compat&quot; which covers GPT, Grok, and Gemini.
            </p>
            <p className="rv">
                The differences between Anthropic and OpenAI come down to three things:
            </p>
            <h4 className="font-sans text-lg font-bold tracking-tight">1. Where the system prompt lives</h4>
            <Code>{`// Anthropic — system is a top-level field
{
  model: "claude-sonnet-4-5",
  system: "You are a helpful assistant",
  messages: [{ role: "user", content: "Hello" }]
}

// OpenAI — system lives inside messages[]
{
  model: "gpt-4o-mini";,
  messages: [
    { role: "system", content: "You are a helpful assistant" },
    { role: "user", content: "Hello" }
  ]
}`}</Code>
            <h4 className="font-sans text-lg font-bold tracking-tight">2. How streaming chunks arrive</h4>
            <p className="rv">
                Both use Server-Sent Events (SSE) over HTTP. Both send lines prefixed with 
                <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">data: </span>. 
                The difference is what&apos;s inside the data:
            </p>
            <Code>{`// Anthropic chunk shape
{
  type: "content_block_delta",
  delta: { type: "text_delta", text: "Hello" }
}
// End signal
{ type: "message_stop" }

// OpenAI chunk shape
{
  choices: [{ delta: { content: "Hello" } }]
}
// End signal — a literal string, NOT valid JSON
["[DONE]"]`}</Code>
            <p className="rv">
                That <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">[DONE]</span> 
                is important. If you call <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">JSON.parse(&quot;[DONE]&quot;)</span> 
                it throws a SyntaxError that crashes your entire stream loop. Always check for it first:
            </p>
            <Code>{`if (raw === "[DONE]") {
  onComplete()
  return
}            
const obj = JSON.parse(raw)`}</Code>
            <h4 className="font-sans text-lg font-bold tracking-tight">3. Authentication headers</h4>
            <Code>{`// Anthropic
headers: {
  "x-api-key": apiKey,
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true"  // required for browser calls
}

// OpenAI / Gemini-compat / Grok
headers: {
  "Authorization": \`Bearer \${apiKey}\`
}`}</Code>
            <p className="rv">
                That <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">anthropic-dangerous-direct-browser-access</span> header is what unlocks browser-direct calls. Without it, Anthropic rejects the request. It&apos;s not dangerous — it&apos;s just their way of making you acknowledge you understand API keys shouldn&apos;t be exposed client-side in production.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Building the Stream Parser</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">03</span>
            </div>
            <p className="rv">
                Here&apos;s the full pattern I use for streaming from any provider. It&apos;s the same SSE parsing logic regardless of which one:
            </p>
            <Code>{`async function streamFromClaude({
  system,
  userMessage,
  onChunk,
  onComplete,
  onError,
}: StreamOptions): Promise<() => void>; {
  const controller = new AbortController()

  ;(async () => {
    try {
      const response = await fetch(ANTHROPIC_API, {
        method: "POST",
        signal: controller.signal,
        headers: { /* auth headers */ },
        body: JSON.stringify({
          model: "claude-sonnet-4-5",
          max_tokens: 2048,
          system,
          messages: [{ role: "user", content: userMessage }],
          stream: true,
        }),
      })

      const reader = response.body!.getReader()
      const decoder = new TextDecoder()
      let buffer = "

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        // Decode incrementally — stream: true handles multi-byte chars
        buffer += decoder.decode(value, { stream: true })

        // Split on newlines, keep the incomplete last line in the buffer
        const lines = buffer.split("\n")
        buffer = lines.pop() ?? "

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue
          const raw = line.slice(6).trim()
          if (!raw) continue

          try {
            const obj = JSON.parse(raw)
            if (obj.type === "content_block_delta" && obj.delta?.text) {
              onChunk(obj.delta.text)
            }
            if (obj.type === "message_stop") {
              onComplete()
              return
            }
          } catch { /* skip malformed chunks */ }
        }
      }            

      onComplete()
    } catch (err) {
      if ((err as Error).name === "AbortError") return
      onError((err as Error).message)
    }
  })()

  // Return the stop function
  return () => controller.abort()
}`}</Code>
            <p className="rv">Three things worth noting here:</p>
            <ul className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">{`decoder.decode(value, { stream: true })`}</span> — the 
                    <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">stream: true</span> option handles multi-byte characters 
                    that might be split across chunks. Without it, you can get garbled text if a character like 
                    <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">₦</span> spans two chunk boundaries.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    The <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">buffer = lines.pop() ?? {`""`}</span> line 
                    is the key. SSE lines end with <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">\n</span> but the last chunk might not. 
                    Keeping the incomplete line in the buffer means the next chunk will complete it correctly.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    The stop function — returning <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">{`() => controller.abort()`}</span> 
                    lets the caller cancel the stream. Store it in a <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">useRef</span> so it persists across renders and call it in cleanup or when the user clicks a cancel button.

                </span>
              </li>
            </ul>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The Stale Closure Problem</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">04</span>
            </div>
            <p className="rv">
                This one burned me badly and I see it burn other developers too. When you&rsquo;re updating React state inside a streaming callback, you have to use the functional updater form:
            </p>
            <Code>{`// WRONG — messages is stale after the first token
onChunk: (token) => {
  setMessages(messages.map(m =>
    m.id === currentId ? { ...m, content: m.content + token } : m
  ))
}

// CORRECT — prev is always the latest state
onChunk: (token) => {
  setMessages(prev => prev.map(m =>
    m.id === currentId ? { ...m, content: m.content + token } : m
  ))
}`}</Code>
            <p className="rv">
                What happens without <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">{`prev =>`}</span>:
                 the async function captures <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">messages</span> at the time it was created. By token 50, that captured value is 50 tokens behind. You start overwriting content with stale state. The symptoms look like the response flickering or truncating randomly.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Handling Multiple Providers in One App</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">05</span>
            </div>
            <p className="rv">
             The cleanest pattern is a single configuration object and a routing function:
            </p>
            <Code>{`const PROVIDERS = {
  anthropic: {
    url: "https://api.anthropic.com/v1/messages",
    format: "anthropic",
    models: ["claude-sonnet-4-5", "claude-haiku-4-5"],
  },
  openai: {
    url: "https://api.openai.com/v1/chat/completions",
    format: "openai-compat",
    models: ["gpt-4o", "gpt-4o-mini"],
  },
  gemini: {
    url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    format: "openai-compat",
    models: ["gemini-2.5-flash", "gemini-2.5-pro"],
  },
  grok: {
    url: "https://api.x.ai/v1/chat/completions",
    format: "openai-compat",
    models: ["grok-3", "grok-3-mini"],
  },
}

function getApiFormat(provider: string) {
  return PROVIDERS[provider]?.format ?? "openai-compat"
}
`}</Code>
            <p className="rv">
                Then your streaming function checks <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">getApiFormat(provider)</span> and routes to the right parser. One file to update if a provider changes their API, one place to add a new provider.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">File Uploads and Multimodal</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">06</span>
            </div>
            <p className="rv">
                Sending an image to Claude is three steps:
            </p>
            <ol className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>Read the file as base64</strong> using <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">FileReader</span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>Strip the <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">data:image/jpeg;base64,</span> prefix</strong> 
                    You only want the raw base64
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>Send it as an image content block alongside your text</strong> 
                    with <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">source.type: &quot;base64&quot;</span>, 
                    <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">source.media_type: &quot;image/jpeg&quot;</span>, and <code>source.data</code>
                </span>
              </li>
            </ol>
            <Code>{`function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      resolve(result.split(",")[1]) // strip the data: prefix
    }
    reader.readAsDataURL(file)
  })
}

// In the messages array
const userContent = [
  {
    type: "image",
    source: {
      type: "base64",
      media_type: "image/jpeg",
      data: base64String,
    },
  },
  {
    type: "text",
    text: "What lab values can you see in this result?",
  },
]
    `}</Code>
            <p className="rv">
                The Anthropic and OpenAI formats for images differ slightly — Anthropic uses 
                <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">source.type: &quot;base64&quot;</span>, 
                OpenAI uses <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">type: &quot;image_url&quot;</span> with a data URL. Same concept, different schema. When in doubt, check the provider&rsquo;s specific documentation rather than assuming they match.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Structured Output and JSON Mode</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">07</span>
            </div>
            <p className="rv">
                Sometimes you don&rsquo;t want free text — you want a specific JSON shape you can render in your UI. The technique is:
            </p>
            <ol className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Specify the exact JSON schema in your system prompt</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Tell the model to return ONLY valid JSON</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Strip markdown fences before parsing (models often wrap JSON in <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">“```json</span> even when told not to)</span>
              </li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Validate the structure before using it</span>
              </li>
            </ol>
            <p className="rv">
                Placing the reasoning field <em>before</em> the answer in your schema is a technique worth using. Because models generate tokens left-to-right, making the model write its thinking before it commits to an answer produces more reliable outputs. This is structural chain-of-thought.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">What Belongs in a Backend</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">08</span>
            </div>
            <p className="rv">
                I built these apps with browser-direct API calls for learning. In production, that&rsquo;s wrong. The rule is simple: <strong>API keys must never reach the browser.</strong> Every call in this post should go through a backend proxy in a real app.
            </p>
            <p className="rv">
                The pattern:
            </p>
            <Code>{`Browser → your Express/Next.js API route → AI provider API`}</Code>
            <p className="rv">
                Your route holds the API key in a server environment variable. The browser only knows about your route. If you&rsquo;re building something real and multi-user, this is non-negotiable — a browser-side API key is visible in DevTools to anyone who looks.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Conclusion</h2>
              <span className="flex-1" />
              {/* <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">07</span> */}
            </div>
            <p className="rv">
                AI API integration is not as complex as it first seems. The core pattern is always the same: build the request, open an SSE stream, parse the chunks, call your state updater with each token. Once you have that working for one provider, switching to another is a matter of changing headers and the chunk parsing logic.
            </p>
            <p className="rv">
                The things that actually trip developers up are the small details — the <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">[DONE]</span> check, the stale closure in React, the decoder&rsquo;s <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">stream: true</span> option, the base64 prefix stripping. None of them are hard. They just don&rsquo;t appear in the introductory tutorials, which tend to show the happy path.
            </p>
            <p className="rv">
                Now you have the complete picture.
            </p>
          </div>

          <footer className="mt-14">
            <div className="rv flex flex-wrap gap-2 uppercase">
              {["AI Engineering", "React", "TypeScript", "Anthropic", "OpenAI", "Streaming", "Frontend"].map((tag) => (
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
