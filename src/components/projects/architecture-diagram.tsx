// Daybook's architecture: devices on the left, the services on the mini PC in the
// middle, outside services on the right. Static SVG; scrolls sideways on narrow screens.

type BoxProps = { x: number; y: number; w: number; h: number; title: string; sub?: string; strong?: boolean };

function Box({ x, y, w, h, title, sub, strong = false }: BoxProps) {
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
      <text x={x + 12} y={y + (sub ? 22 : h / 2 + 5)} className="fill-foreground" fontSize={13} fontWeight={500}>
        {title}
      </text>
      {sub ? (
        <text x={x + 12} y={y + 40} className="fill-text-muted" fontSize={11}>
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Line({ d, label, lx, ly, anchor = "middle" }: { d: string; label?: string; lx?: number; ly?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <g>
      <path d={d} fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#arrow)" />
      {label ? (
        <text x={lx} y={ly} textAnchor={anchor} className="fill-text-muted" fontSize={10.5}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function ArchitectureDiagram() {
  return (
    <div
      role="region"
      aria-labelledby="daybook-arch-title"
      tabIndex={0}
      className="mt-6 scroll-mt-24 overflow-x-auto rounded-[0.95rem] border border-border/60 bg-surface/40 p-3 md:p-5"
    >
      <svg
        viewBox="0 0 840 470"
        className="hidden w-full min-w-[640px] md:block"
        role="img"
        aria-labelledby="daybook-arch-title daybook-arch-desc"
      >
        <title id="daybook-arch-title">Daybook architecture</title>
        <desc id="daybook-arch-desc">
          A laptop, a phone, the Kindle and ChatGPT or Claude connect to services on a mini PC at home: the web app and
          API, the Kindle bridge and the MCP server, which all read and write one Daybook core. The core sends reminders
          as push notifications and sends focus blocks to Google Calendar through an outbox, and imports appointments
          read-only.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-text-muted" />
          </marker>
        </defs>

        <text x={20} y={22} className="fill-text-muted" fontSize={11}>Devices</text>
        <text x={270} y={22} className="fill-text-muted" fontSize={11}>Mini PC at home</text>
        <text x={670} y={22} className="fill-text-muted" fontSize={11}>Outside services</text>

        <rect x={262} y={32} width={350} height={420} rx={12} className="fill-none stroke-border" strokeDasharray="4 4" />

        <Box x={20} y={50} w={140} h={52} title="Laptop and monitor" sub="Full app" />
        <Box x={20} y={150} w={140} h={52} title="Phone" sub="App, reminders" />
        <Box x={20} y={250} w={140} h={52} title="Kindle" sub="Glance and music" />
        <Box x={20} y={350} w={140} h={52} title="ChatGPT and Claude" sub="Over MCP" />

        <Box x={290} y={60} w={130} h={52} title="Web app and API" sub="Signed-in owner" />
        <Box x={290} y={250} w={130} h={52} title="Kindle bridge" sub="Renders frames" />
        <Box x={290} y={350} w={130} h={52} title="MCP server" sub="OAuth" />

        <rect x={455} y={130} width={140} height={150} rx={8} className="fill-accent/15 stroke-accent" strokeWidth={1.5} />
        <text x={467} y={154} className="fill-foreground" fontSize={13} fontWeight={500}>Daybook core</text>
        <text x={467} y={180} className="fill-text-muted" fontSize={11}>Tasks, sessions,</text>
        <text x={467} y={196} className="fill-text-muted" fontSize={11}>reminders, records</text>
        <text x={467} y={220} className="fill-text-muted" fontSize={11}>Every plan and revision</text>
        <text x={467} y={244} className="fill-text-muted" fontSize={11}>Versioned writes</text>
        <text x={467} y={268} className="fill-text-muted" fontSize={11}>SQLite</text>

        <Box x={455} y={350} w={140} h={52} title="Calendar outbox" sub="Retries until synced" />

        <Box x={670} y={130} w={150} h={52} title="Web Push" sub="To the phone" />
        <Box x={670} y={350} w={150} h={52} title="Google Calendar" sub="Two accounts" />

        <Line d="M160,76 L288,82" />
        <Line d="M160,176 C225,176 225,96 288,94" />
        <Line d="M160,276 L288,276" label="tap and frame ID" lx={224} ly={268} />
        <Line d="M160,376 L288,376" label="read, add, propose" lx={224} ly={368} />

        <Line d="M420,86 C437,86 437,170 453,170" />
        <Line d="M420,276 C437,276 437,240 453,240" />
        <Line d="M420,376 C440,376 440,268 453,268" />

        <Line d="M525,280 L525,348" />
        <Line d="M595,156 L668,156" label="reminders" lx={632} ly={148} />
        <Line d="M595,376 L668,376" label="focus blocks" lx={632} ly={368} />
        <Line d="M690,348 C680,300 640,262 597,258" label="appointments, read-only" lx={652} ly={312} anchor="start" />
      </svg>
      <svg
        viewBox="0 0 340 960"
        className="block w-full md:hidden"
        role="img"
        aria-labelledby="daybook-arch-m-title daybook-arch-desc"
      >
        <title id="daybook-arch-m-title">Daybook architecture</title>
        <defs>
          <marker id="daybook-arch-m-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-text-muted" />
          </marker>
        </defs>

        <text x={20} y={14} className="fill-text-muted" fontSize={11}>Devices</text>
        <Box x={20} y={22} w={300} h={52} title="Laptop and monitor" sub="Full app" />
        <Box x={20} y={84} w={300} h={52} title="Phone" sub="App, reminders" />
        <Box x={20} y={146} w={300} h={52} title="Kindle" sub="Glance and music" />
        <text x={32} y={220} className="fill-text-muted" fontSize={10.5}>tap and frame ID</text>
        <Box x={20} y={232} w={300} h={52} title="ChatGPT and Claude" sub="Over MCP" />
        <text x={32} y={306} className="fill-text-muted" fontSize={10.5}>read, add, propose</text>

        <text x={20} y={328} className="fill-text-muted" fontSize={11}>Mini PC at home</text>
        <Box x={20} y={336} w={300} h={52} title="Web app and API" sub="Signed-in owner" />
        <Box x={20} y={400} w={300} h={52} title="Kindle bridge" sub="Renders frames" />
        <Box x={20} y={464} w={300} h={52} title="MCP server" sub="OAuth" />

        <rect x={20} y={528} width={300} height={152} rx={8} className="fill-accent/15 stroke-accent" strokeWidth={1.5} />
        <text x={32} y={552} className="fill-foreground" fontSize={13} fontWeight={500}>Daybook core</text>
        <text x={32} y={578} className="fill-text-muted" fontSize={11}>Tasks, sessions,</text>
        <text x={32} y={594} className="fill-text-muted" fontSize={11}>reminders, records</text>
        <text x={32} y={618} className="fill-text-muted" fontSize={11}>Every plan and revision</text>
        <text x={32} y={642} className="fill-text-muted" fontSize={11}>Versioned writes</text>
        <text x={32} y={666} className="fill-text-muted" fontSize={11}>SQLite</text>

        <path d="M170,680 L170,700" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#daybook-arch-m-arrow)" />
        <text x={180} y={694} className="fill-text-muted" fontSize={10.5}>reminders</text>
        <Box x={20} y={700} w={300} h={52} title="Web Push" sub="To the phone" />

        <Box x={20} y={776} w={300} h={52} title="Calendar outbox" sub="Retries until synced" />
        <path d="M170,828 L170,868" fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd="url(#daybook-arch-m-arrow)" />
        <text x={180} y={852} className="fill-text-muted" fontSize={10.5}>focus blocks</text>
        <Box x={20} y={868} w={300} h={52} title="Google Calendar" sub="Two accounts" />
        <text x={20} y={948} className="fill-text-muted" fontSize={10.5}>appointments, read-only</text>
      </svg>
    </div>
  );
}
