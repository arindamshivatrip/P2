// How the scan-to-fitment pipeline runs: the helmet and the head are each prepared
// once, a search loop seats and scores every head in every helmet, and the best
// pose becomes fitment maps for an in-person fitting. Static SVG in the same style
// as the Trove and Reframed diagrams. The stacked version shows on phones and at
// 1024-1099 px, where the sidebar leaves the column too narrow for the wide one.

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

function Arrow({ d, marker }: { d: string; marker?: string }) {
  return (
    <path d={d} fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd={marker ? `url(#${marker})` : undefined} />
  );
}

function ArrowMarker({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" className="fill-text-muted" />
    </marker>
  );
}

function Lane({ y, w, h, label }: { y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <text x={20} y={y - 8} className="fill-text-muted" fontSize={11}>
        {label}
      </text>
      <rect x={10} y={y} width={w} height={h} rx={12} className="fill-none stroke-border" strokeDasharray="4 4" />
    </g>
  );
}

type Step = { title: string; short: string; lines: [string, string]; strong?: boolean };

const helmet: Step[] = [
  { title: "Assess", short: "Scale, openings and damage", lines: ["Scale, openings,", "damage"] },
  { title: "Clean", short: "Fill small holes, keep real openings", lines: ["Fill holes, keep", "real openings"] },
  { title: "Pad stations", short: "Painted in Procreate, read back as faces", lines: ["Painted in Procreate,", "read back as faces"] },
  { title: "Frame", short: "Wearer left, up, front, ear midpoint", lines: ["Wearer left, up,", "front, ear midpoint"] },
  { title: "Ray registry", short: "Inward rays on every station", lines: ["Inward rays on", "every station"] }
];

const head: Step[] = [
  { title: "Scan", short: "Ferret Pro, or a reference headform", lines: ["Ferret Pro, or a", "reference headform"] },
  { title: "Clean", short: "Holes, neck, smoothing, flattened hair", lines: ["Holes, neck, smooth,", "flatten facial hair"] },
  { title: "Landmarks", short: "Crown, ear canals, nose tip, occiput", lines: ["Crown, ear canals,", "nose tip, occiput"] }
];

const loop: Step[] = [
  { title: "Seat the head", short: "Propose a pose, reject collisions", lines: ["Propose a pose,", "reject collisions"] },
  { title: "Measure gaps", short: "First hit along each station's rays", lines: ["First hit along each", "station's rays"] },
  { title: "Score the pose", short: "Clearance, ears, eyes, balance, pad stacks", lines: ["Clearance, ears, eyes,", "balance, pad stacks"] }
];

const output: Step[] = [
  { title: "Fitment maps", short: "Pad and shims per station, a few options", lines: ["Pad and shims per", "station, a few options"] },
  { title: "Pose shift check", short: "Fails send it back to the search", lines: ["Fails send it back", "to the search"] },
  { title: "In-person fitting", short: "Candidate map, fitted on the person", lines: ["Candidate map,", "fitted on the person"], strong: true }
];

const description =
  "Each helmet shell is prepared once: the scan is assessed and cleaned, its pad stations are painted in Procreate and read back, it is put in a fixed frame, and inward measuring rays are placed on every station. Each head is prepared once too: a Ferret Pro scan or a reference headform is cleaned and marked with landmarks. Then, for every head in every helmet, a search loop seats the head, measures the gaps along the station rays and scores the pose, refining around the best poses and repeating. The best pose becomes fitment maps, which are checked against small pose shifts and then fitted on the person.";

// Phone layout: one column of single-line boxes, 64 px per step.
const COL_X = 22;
const COL_W = 286;
const COL_MID = 165;
const stepY = (start: number, index: number) => start + index * 64;

export function LightHelmetsPipeline() {
  const m = "lh-pipe-arrow";
  const mm = "lh-pipe-m-arrow";

  return (
    <div
      role="region"
      aria-labelledby="lh-pipe-title"
      tabIndex={0}
      className="mt-6 scroll-mt-24 overflow-x-auto rounded-[0.95rem] border border-border/60 bg-surface/40 p-3 md:p-5"
    >
      <svg viewBox="0 0 840 560" className="hidden w-full md:block lg:max-[1099px]:!hidden" role="img" aria-labelledby="lh-pipe-title lh-pipe-desc">
        <title id="lh-pipe-title">From two scans to a fitment candidate</title>
        <desc id="lh-pipe-desc">{description}</desc>
        <defs>
          <ArrowMarker id={m} />
        </defs>

        <Lane y={34} w={820} h={92} label="Once per helmet shell" />
        {helmet.map((step, i) => (
          <Box key={step.title} x={22 + i * 162} y={46} w={144} title={step.title} lines={step.lines} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <Arrow key={i} d={`M${166 + i * 162},76 L${182 + i * 162},76`} marker={m} />
        ))}

        <Lane y={160} w={820} h={92} label="Once per head" />
        {head.map((step, i) => (
          <Box key={step.title} x={22 + i * 162} y={172} w={144} title={step.title} lines={step.lines} />
        ))}
        <Arrow d="M166,202 L182,202" marker={m} />
        <Arrow d="M328,202 L344,202" marker={m} />

        <Arrow d="M742,108 L742,272 L256,272 L256,300" marker={m} />
        <Arrow d="M418,234 L418,272" />

        <Lane y={290} w={820} h={130} label="For every head in every helmet, repeated" />
        {loop.map((step, i) => (
          <Box key={step.title} x={184 + i * 162} y={302} w={144} title={step.title} lines={step.lines} />
        ))}
        <Arrow d="M328,332 L344,332" marker={m} />
        <Arrow d="M490,332 L506,332" marker={m} />
        <Arrow d="M580,364 C580,400 256,400 256,366" marker={m} />
        <text x={418} y={412} textAnchor="middle" className="fill-text-muted" fontSize={11}>
          Refine around the best poses and repeat
        </text>

        <Arrow d="M652,332 L742,332 L742,440 L256,440 L256,464" marker={m} />
        <text x={750} y={390} className="fill-text-muted" fontSize={11}>
          Best pose
        </text>

        <Lane y={454} w={820} h={92} label="Output" />
        {output.map((step, i) => (
          <Box key={step.title} x={184 + i * 162} y={466} w={144} title={step.title} lines={step.lines} strong={step.strong} />
        ))}
        <Arrow d="M328,496 L344,496" marker={m} />
        <Arrow d="M490,496 L506,496" marker={m} />
      </svg>

      <svg viewBox="0 0 340 1100" className="mx-auto block w-full max-w-[26rem] md:hidden lg:max-[1099px]:!block" role="img" aria-labelledby="lh-pipe-m-title lh-pipe-desc">
        <title id="lh-pipe-m-title">From two scans to a fitment candidate</title>
        <defs>
          <ArrowMarker id={mm} />
        </defs>

        <Lane y={24} w={310} h={326} label="Once per helmet shell" />
        {helmet.map((step, i) => (
          <Box key={step.title} x={COL_X} y={stepY(36, i)} w={COL_W} title={step.title} lines={[step.short]} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <Arrow key={i} d={`M${COL_MID},${stepY(36, i) + 46} L${COL_MID},${stepY(36, i) + 62}`} marker={mm} />
        ))}

        <Lane y={382} w={310} h={198} label="Once per head" />
        {head.map((step, i) => (
          <Box key={step.title} x={COL_X} y={stepY(394, i)} w={COL_W} title={step.title} lines={[step.short]} />
        ))}
        {[0, 1].map((i) => (
          <Arrow key={i} d={`M${COL_MID},${stepY(394, i) + 46} L${COL_MID},${stepY(394, i) + 62}`} marker={mm} />
        ))}

        <Arrow d="M308,315 L330,315 L330,596 L165,596" />
        <Arrow d="M165,568 L165,640" marker={mm} />

        <Lane y={630} w={310} h={218} label="Repeated for every head" />
        {loop.map((step, i) => (
          <Box key={step.title} x={COL_X} y={stepY(642, i)} w={COL_W} title={step.title} lines={[step.short]} />
        ))}
        {[0, 1].map((i) => (
          <Arrow key={i} d={`M${COL_MID},${stepY(642, i) + 46} L${COL_MID},${stepY(642, i) + 62}`} marker={mm} />
        ))}
        <text x={22} y={836} className="fill-text-muted" fontSize={11}>
          ↺ Refine around the best poses and repeat
        </text>

        <Arrow d="M308,793 L330,793 L330,868 L165,868 L165,898" marker={mm} />
        <text x={250} y={862} className="fill-text-muted" fontSize={11}>
          Best pose
        </text>

        <Lane y={888} w={310} h={198} label="Output" />
        {output.map((step, i) => (
          <Box key={step.title} x={COL_X} y={stepY(900, i)} w={COL_W} title={step.title} lines={[step.short]} strong={step.strong} />
        ))}
        {[0, 1].map((i) => (
          <Arrow key={i} d={`M${COL_MID},${stepY(900, i) + 46} L${COL_MID},${stepY(900, i) + 62}`} marker={mm} />
        ))}
      </svg>
    </div>
  );
}
