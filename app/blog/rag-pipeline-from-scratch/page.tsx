import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/site/ScrollReveal";
import Image from "next/image";


export const metadata: Metadata = {
  title: "How I Built a RAG Pipeline from Scratch — And Everything That Broke Along the Way",
  description:
    "I went from knowing nothing about vector databases to building a full RAG pipeline with Supabase pgvector, Gemini embeddings, and LangChain.js in a few weeks.",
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

export default function RAGPipelineFromScratch() {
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
              BUILD LOG — June 2026 · RAG · Vector Databases · LangChain.js · Supabase · Gemini API · 12 MIN Read
            </p>
            <h1 className="mt-5 font-sans text-3xl font-bold leading-[1.04] tracking-[-.03em] md:text-6xl">
              <span className="mask-line">
                <span>How I Built a <em className="font-serif font-normal text-accent">RAG </em>Pipeline from</span>
              </span>
              <span className="mask-line">
                <span style={{ animationDelay: ".12s" }}>
                  Scratch— And Everything That <em className="font-serif font-normal text-accent">Broke </em> Along the Way
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/65">
              I went from knowing nothing about vector databases to building a full RAG pipeline with Supabase pgvector, Gemini embeddings, and LangChain.js in a few weeks.
              Here&apos;s exactly what happened — including all the errors I didn&apos;t see coming.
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
                &quot;The embedding is not the problem&quot; — me, 40 minutes before realising the embedding was absolutely the problem.
            </blockquote>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Background</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">01</span>
            </div>
            <p className="rv">
              When I started learning AI engineering, the concept of RAG (Retrieval-Augmented Generation) sounded impressive but abstract. An LLM that can answer questions about your documents, not just its training data? That sounded like exactly the kind of feature real products need.
            </p>
            <p>
                So I built one. Not with a tutorial project. On an actual app I was shipping — the RAG tab inside a multi-provider AI chat app I was building as part of a structured AI/fullstack curriculum. And by the time I was done, I had touched every layer of the stack — the browser, Supabase SQL, the Gemini embedding API, LangChain.js, and Railway deployment. I also hit approximately every error a person can hit.
            </p>
            <p>
                This post is the honest version of what happened.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">What RAG Actually Is</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">02</span>
            </div>
            <p className="rv">
              Before the code, here&rsquo;s the concept that finally clicked for me.
            <br />
                A standard LLM call works like this:
            </p>
<ErrorBlock>{` User: "What does our Q3 contract with Kayvee MFB say about penalties?"
LLM: "I don't have access to that contract."`}</ErrorBlock>
            <p className="rv">
                With RAG:
            </p>
<ErrorBlock>{`1. Embed the question → search vector DB for similar chunks
2. Find: "Section 4.2: Late payment incurs 2% monthly penalty..."
3. Inject into prompt → LLM generates a grounded answer`}</ErrorBlock>
            <p className="rv">The key insight is the pipeline is in two phases:</p>
            <ul className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                  <strong>Ingestion (runs once):</strong> Chunk document → embed each chunk → store vectors in database
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                  <strong>Query (runs every time):</strong> Embed the question → find nearest chunks → inject into prompt → generate answer
                </span>
              </li>
            </ul>
            <p className="rv">
                I spent the first hour confused about why these are separate. The answer is obvious in hindsight — you don&rsquo;t want to re-embed an entire document every time someone asks a question. You do the expensive work upfront.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The Supabase Setup</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">03</span>
            </div>
            <p className="rv">
                I chose Supabase pgvector because it gave me a real PostgreSQL database with vector search built in, and I could run it from the browser without a backend. The SQL setup looked clean enough:
            </p>
            <Code>{`create extension if not exists vector;

create table documents (
    id         uuid primary key default gen_random_uuid(),
    content    text not null,
    embedding  vector(768),
    metadata   jsonb default '{}',
    created_at timestamptz default now()
);

create index on documents using hnsw (embedding vector_cosine_ops);

create or replace function match_documents (
    query_embedding  vector(768),
    match_threshold  float default 0.4,
    match_count      int   default 5
)
returns table (id uuid, content text, metadata jsonb, similarity float)
language sql stable as $$
    select id, content, metadata,
    1 - (embedding <=> query_embedding) as similarity
    from documents
    where 1 - (embedding <=> query_embedding) > match_threshold
    order by embedding <=> query_embedding
    limit match_count;
$$;
`}</Code>
            <p className="rv">
                That <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">1 - (embedding {"<=>"} query_embedding)</span> 
                tripped me up for a moment. The <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">{"<=>"}</span> 
                operator returns cosine distance — where 0 means identical and 2 means completely opposite. Subtracting from 1 
                converts it to cosine similarity, where 1 means identical. Small thing, but it matters when you&apos;re setting thresholds.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The Embedding Model Saga</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">04</span>
            </div>
            <p className="rv">
                This is where things got interesting. I originally set up the pipeline using OpenAI&apos;s <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">text-embedding-3-small</span>,
                which outputs 1536 dimensions and works great. But I didn&apos;t have OpenAI credits, so I needed to switch to Gemini&apos;s free embedding API.
            </p>
            <p className="rv">
                Here is the complete history of models I tried before something worked:
            </p>
            <ul className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">text-embedding-004</span> — First attempt. Got a 404 immediately. Turns out Google deprecated this model on January 14, 2026. No warning in the docs I was reading.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">gemini-embedding-001</span> — Second attempt. 
                    The model exists but the <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/google-genai</span> package was 
                    sending it to the wrong endpoint. The package kept using <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">v1beta</span> 
                    when this model required <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">v1</span>. The error was 
                    <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">models/gemini-embedding-001 is not found for API version v1beta</span>.
                </span>
              </li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">embedding-001</span> — Third attempt. Also deprecated. Got the same 404.
                </span>
              </li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    Direct fetch to Gemini API — This is what finally worked. I stopped using the LangChain wrapper and called the API directly, exactly the way I&apos;d done for the chat streaming:
                </span>
              </li>
            </ul>
            <Code>{`async function embedTexts(texts: string[], taskType = "RETRIEVAL_DOCUMENT") {
  const embeddings = []
  for (const text of texts) {
    const res = await fetch(
      \`https://generativelanguage.googleapis.com/v1/models/gemini-embedding-001:embedContent?key=\${KEY}\`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "models/gemini-embedding-001",
          content: { parts: [{ text }] },
          taskType,
          outputDimensionality: 768,
        }),
      }
    )
    const data = await res.json()
    embeddings.push(data.embedding.values)
  }
  return embeddings
}
`}</Code>
            <p className="rv">
                The <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">taskType</span> parameter is worth understanding. Gemini lets you optimise the embedding for its purpose — <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">RETRIEVAL_DOCUMENT</span> when storing chunks, <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">RETRIEVAL_QUERY</span> when embedding the user&apos;s question. It measurably improves retrieval accuracy.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The HNSW Index Limit</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">05</span>
            </div>
            <p className="rv">
                Once embedding was working, I ran into another Supabase error:
            </p>
            <ErrorBlock>{`ERROR: 54000: column cannot have more than 2000 dimensions for hnsw index`}</ErrorBlock>
            <p className="rv">
                <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">gemini-embedding-001</span> outputs 3072 dimensions by default. Supabase&apos;s HNSW index caps at 2000. The fix was to use <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">outputDimensionality: 768</span> in the embedding call to truncate the output, and update the Supabase table to match:
            </p>
            <Code>{`drop table if exists documents;

create table documents (
    id        uuid primary key default gen_random_uuid(),
    content   text not null,
    embedding vector(768),
    metadata  jsonb default '{}',
    created_at timestamptz default now()
);
`}</Code>
            <p className="rv">
                Then switch from HNSW to ivfflat with <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">lists=1</span> for small datasets:
            </p>
            <Code>{`create index on documents
    using ivfflat (embedding vector_cosine_ops)
    with (lists = 1);
`}</Code>
            <p className="rv">
              The <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">lists</span> parameter matters. ivfflat divides vectors into clusters at index build time, then only searches the nearest clusters at query time. With only 3 chunks in my test document, <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">lists=100</span> meant every cluster was empty and my query fell into one of them, finding nothing. <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">lists=1</span> forces it to search everything — correct for small datasets.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The Similarity Threshold Problem</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">06</span>
            </div>
            <p className="rv">
                After all the above was fixed, I noticed something odd. Asking all my test questions at once returned results. Asking one question at a time returned nothing.
            </p>
            <p className="rv">
                The threshold was set to <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">0.4</span>. A short, single question like &quot;What is the late payment penalty?&quot; was producing an embedding that didn&apos;t get close enough to any chunk vector to cross that threshold. Combined text with multiple questions gave a richer embedding that matched more broadly. <br />
                The fix was straightforward — lower the threshold to <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">0.3</span>:
            </p>
            <Code>{`const { data, error } = await supabase.rpc("match_documents", {
  query_embedding: queryEmbedding,
  match_threshold: 0.3,  // was 0.4
  match_count: 4,
})
`}</Code>
            <p className="rv">
                There&apos;s no universal right answer for similarity threshold. Too high and you miss relevant chunks. Too low and you return noise. For a single short query against a small document, 0.3 was the right balance.
            </p>
            
            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Moving to LangChain</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">07</span>
            </div>
            <p className="rv">
                Once I understood the raw pipeline, I rebuilt it using LangChain.js. The point wasn&apos;t to replace what I&apos;d built — it was to understand what LangChain was doing for me.
            </p>
            <p className="rv">
                The key abstraction that clicked was the Runnable interface. Everything in LangChain — models, prompts, retrievers, parsers — implements the same <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">invoke()</span> and <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">stream()</span> interface. That means you can compose them with <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">.pipe()</span>:
            </p>
            <Code>{`const ragChain = RunnableSequence.from([
  {
    context: retriever,
    question: new RunnablePassthrough(),
  },
  prompt,
  model,
  parser,
])
`}</Code>
            <p className="rv">
                The bit that genuinely impressed me was <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">createHistoryAwareRetriever</span>. Without it, a follow-up question like &quot;what about section 3?&quot; gets passed directly to the vector search — which finds nothing because &quot;what about section 3&quot; isn&apos;t in any chunk. The history-aware retriever first asks the LLM to reformulate the question using conversation history, turning it into something searchable like &quot;what does section 3 say about payment terms?&quot; before hitting the database.
            </p>
            <Code>{`const historyAwareRetriever = await createHistoryAwareRetriever({
  llm,
  retriever: baseRetriever,
  rephrasePrompt: historyAwarePrompt,
})
`}</Code>
            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">The LangGraph Version Conflict</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">08</span>
            </div>
            <p className="rv">
                When I tried to add <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/langgraph</span> to the LangChain server for the agent feature, the server wouldn&rsquo;t start:
            </p>
            <ErrorBlock>{`Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: Package subpath './utils/uuid'
is not defined by "exports" in @langchain/core/package.json
imported from @langchain/langgraph/dist/graph/messages_reducer.js`}</ErrorBlock>
            <p className="rv">
                LangGraph v1.4 internally imports a subpath from <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/core</span> that didn&rsquo;t exist in the v0.3. npm overrides didn&rsquo;t fix it because the dependency was too deeply coupled.
            <br />
                The solution was to remove <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">@langchain/langgraph</span> entirely and implement the ReAct agent loop manually. Twenty minutes of code replaced a library that was causing days of version conflict problems:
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
                Removing a dependency and writing 40 lines of code instead of fighting version conflicts is always the right call.
            </p>

            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">What I&rsquo;d do Differently</h2>
              <span className="flex-1" />
              <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">09</span>
            </div>
            <ol className="rv ml-1 flex flex-col gap-2.5">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>Test the embedding API in isolation first</strong> before
                    wiring it into the full pipeline. A single <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">fetch()</span> call in a test script would have saved an hour.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>Check model deprecation dates</strong> before committing to any third-party API. Gemini deprecated two embedding models without much fanfare.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>Start with <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">lists=1</span> for ivfflat</strong> until the dataset is large enough to justify higher values. The general rule is <span className="bg-ink/5 px-1.5 py-0.5 font-mono text-[13px]">lists = num_rows / 10</span>.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                    <strong>Build the raw version before the abstraction.</strong> Doing the fetch calls manually first meant that when LangChain broke, I knew exactly what it was supposed to be doing.
                </span>
                </li>
            </ol>
            
            <div className="rv mt-4 flex items-baseline gap-4 border-t border-ink/15 pt-3">
              <h2 className="font-sans text-xl font-bold tracking-tight">Conclusion</h2>
              <span className="flex-1" />
              {/* <span className="font-mono text-[11px] tracking-[.12em] text-ink/55">07</span> */}
            </div>
            <p className="rv">
                RAG is not magic. It&apos;s a pipeline — document in, chunks out, chunks embedded, vectors stored, query embedded, vectors compared, chunks retrieved, chunks injected into prompt, answer generated. Once you understand each step as a discrete operation with a specific input and output, the whole thing becomes much less intimidating.
            </p>
            <p className="rv">
                The hard parts are not conceptual. They&apos;re operational — deprecated model names, dimension limits, index configuration for small datasets, similarity thresholds that need tuning. None of them are hard. They just don&apos;t appear in the introductory tutorials, which tend to show the happy path.
            </p>
            <p className="rv">
                If you&apos;re building your first RAG pipeline, expect at least one of these to bite you. Now you&rsquo;ll know what it is.
            </p>
          </div>

          <footer className="mt-14">
            <div className="rv flex flex-wrap gap-2 uppercase">
              {["RAG", "Vector Databases", "LangChain.js", "Supabase", "Gemini API"].map((tag) => (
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
