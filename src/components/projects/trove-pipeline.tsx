// How Trove's AI works: capture in the cloud, then sorting, indexing and retrieval
// on the mini PC, ending in excerpts copied word for word. Static SVG; scrolls
// sideways on narrow screens.

type BoxProps = { x: number; y: number; w: number; title: string; lines: string[]; strong?: boolean };

function Box({ x, y, w, title, lines, strong = false }: BoxProps) {
  const h = 30 + lines.length * 16;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        className={strong ? "fill-accent/15 stroke-accent" : "fill-background stroke-border"}
        strokeWidth={strong ? 1.5 : 1}
      />
      <text x={x + 12} y={y + 21} className="fill-foreground" fontSize={13} fontWeight={500}>
        {title}
      </text>
      {lines.map((line, index) => (
        <text key={line} x={x + 12} y={y + 39 + index * 16} className="fill-text-muted" fontSize={11}>
          {line}
        </text>
      ))}
    </g>
  );
}

function Arrow({ d }: { d: string }) {
  return <path d={d} fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#trove-arrow)" />;
}

export function TrovePipeline() {
  return (
    <div
      role="region"
      aria-labelledby="trove-pipe-title"
      tabIndex={0}
      className="mt-6 scroll-mt-24 overflow-x-auto rounded-[0.95rem] border border-border/60 bg-surface/40 p-3 md:p-5"
    >
      <svg viewBox="0 0 840 400" className="hidden w-full min-w-[640px] md:block" role="img" aria-labelledby="trove-pipe-title trove-pipe-desc">
        <title id="trove-pipe-title">{"How Trove's AI works"}</title>
        <desc id="trove-pipe-desc">
          Posts are captured from Instagram through Muse and from X likes through Firefox, then stored on the mini PC as
          notes. A local Qwen model sorts notes into topics. Notes are split into passages and indexed by keyword and by
          embeddings. A question retrieves passages from both indexes, a local Qwen model picks which passages answer it,
          and the server checks each one before copying it word for word.
        </desc>
        <defs>
          <marker id="trove-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-text-muted" />
          </marker>
        </defs>

        <text x={20} y={26} className="fill-text-muted" fontSize={11}>Cloud</text>
        <text x={212} y={26} className="fill-text-muted" fontSize={11}>Mini PC at home</text>
        <rect x={202} y={36} width={626} height={352} rx={12} className="fill-none stroke-border" strokeDasharray="4 4" />

        <Box x={20} y={50} w={160} title="Capture" lines={["Instagram through Muse", "X likes through Firefox"]} />
        <Box x={222} y={50} w={140} title="Notes" lines={["Full text, source,", "dates, capture gaps"]} />
        <Box x={402} y={50} w={140} title="Passages" lines={["About 1,400 characters,", "exact offsets"]} />
        <Box x={582} y={50} w={226} title="Index" lines={["Keyword search (SQLite FTS5)", "Embeddings (EmbeddingGemma)"]} />

        <Box x={222} y={160} w={140} title="Sorting" lines={["Qwen 3 4B, twice", "a day, with evidence"]} />

        <Box x={20} y={280} w={160} title="Ask" lines={["A question in Trove"]} />
        <Box x={222} y={280} w={140} title="Retrieve" lines={["BM25 and vectors,", "rank fusion"]} />
        <Box x={402} y={280} w={140} title="Pick" lines={["Qwen picks which", "passages answer it"]} />
        <Box x={582} y={280} w={226} title="Verify and quote" lines={["Checked against the saved text,", "copied word for word"]} strong />

        <Arrow d="M180,82 L220,82" />
        <Arrow d="M362,82 L400,82" />
        <Arrow d="M542,82 L580,82" />
        <Arrow d="M292,112 L292,158" />
        <Arrow d="M695,112 C695,220 292,220 292,278" />
        <Arrow d="M180,304 L220,304" />
        <Arrow d="M362,304 L400,304" />
        <Arrow d="M542,304 L580,304" />
      </svg>
      <svg
        viewBox="0 0 340 778"
        className="block w-full md:hidden"
        role="img"
        aria-labelledby="trove-pipe-m-title trove-pipe-desc"
      >
        <title id="trove-pipe-m-title">{"How Trove's AI works"}</title>
        <defs>
          <marker id="trove-m-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-text-muted" />
          </marker>
        </defs>

        <text x={20} y={14} className="fill-text-muted" fontSize={11}>Cloud</text>
        <Box x={20} y={22} w={300} title="Capture" lines={["Instagram through Muse", "X likes through Firefox"]} />
        <path d="M170,84 L170,104" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#trove-m-arrow)" />

        <text x={20} y={118} className="fill-text-muted" fontSize={11}>Mini PC at home</text>
        <Box x={20} y={130} w={300} title="Notes" lines={["Full text, source,", "dates, capture gaps"]} />
        <path d="M170,192 L170,212" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#trove-m-arrow)" />
        <Box x={20} y={212} w={300} title="Passages" lines={["About 1,400 characters,", "exact offsets"]} />
        <path d="M170,274 L170,294" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#trove-m-arrow)" />
        <Box x={20} y={294} w={300} title="Index" lines={["Keyword search (SQLite FTS5)", "Embeddings (EmbeddingGemma)"]} />
        <path d="M170,356 L170,376" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#trove-m-arrow)" />
        <Box x={20} y={376} w={300} title="Sorting" lines={["Qwen 3 4B, twice", "a day, with evidence"]} />

        <Box x={20} y={470} w={300} title="Ask" lines={["A question in Trove"]} />
        <path d="M170,516 L170,536" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#trove-m-arrow)" />
        <Box x={20} y={536} w={300} title="Retrieve" lines={["BM25 and vectors,", "rank fusion"]} />
        <path d="M170,598 L170,618" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#trove-m-arrow)" />
        <Box x={20} y={618} w={300} title="Pick" lines={["Qwen picks which", "passages answer it"]} />
        <path d="M170,680 L170,700" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#trove-m-arrow)" />
        <Box x={20} y={700} w={300} title="Verify and quote" lines={["Checked against the saved text,", "copied word for word"]} strong />
      </svg>
    </div>
  );
}
