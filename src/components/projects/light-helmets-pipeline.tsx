import type { CSSProperties } from "react";

const preparation = [
  { title: "Assess the scan", detail: "Check scale, openings, and scan damage. Preserve the original files." },
  { title: "Clean the working mesh", detail: "Repair small holes and smooth the mesh into a working PLY with the real openings intact." },
  { title: "Set the helmet frame", detail: "Use Blender landmarks to record wearer left, up, front, and the ear midpoint." },
  { title: "Mark the pad stations", detail: "Paint the liner in Procreate. Read the texture back onto the Blender mesh as named faces." }
];

const evaluation = [
  { title: "Find a head pose", detail: "Search inside the fixed shell. Check clearance with Open3D and verify collisions and landmarks in Blender." },
  { title: "Measure each gap", detail: "Cast the saved station rays. Record their first hit on the head to measure the space for padding." },
  { title: "Test the pad stacks", detail: "Check which pads and shims fill the gaps and still fit after small pose changes." }
];

// Column centres for the desktop connectors. Each matches a grid below: 2fr/1fr with gap-6,
// three equal columns with gap-6, and two equal columns with gap-6.
const PREP_CENTER = "calc((100% - 1.5rem) / 3)";
const HEAD_CENTER = "calc(100% - (100% - 1.5rem) / 6)";
const EVAL_FIRST_CENTER = "calc((100% - 3rem) / 6)";
const EVAL_LAST_CENTER = "calc(100% - (100% - 3rem) / 6)";
const FAIL_CENTER = "calc((100% - 1.5rem) / 4)";
const PASS_CENTER = "calc(100% - (100% - 1.5rem) / 4)";

function ArrowHead({ style }: { style: CSSProperties }) {
  return (
    <svg
      className="absolute bottom-1 -translate-x-1/2"
      style={style}
      width="12"
      height="6"
      viewBox="0 0 12 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="m2 1 4 4 4-4" />
    </svg>
  );
}

function Connector({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2v11m-4-4 4 4 4-4" />
    </svg>
  );
}

function Stage({
  title,
  detail,
  number,
  layout,
  first = false
}: {
  title: string;
  detail: string;
  number: number;
  layout: "preparation" | "evaluation";
  first?: boolean;
}) {
  const connectorClass = layout === "evaluation"
    ? "md:left-[-1.1875rem] md:top-1/2 md:-translate-y-1/2 md:-rotate-90"
    : "";

  return (
    <li className="relative min-w-0 border-l-2 border-accent bg-surface px-3 py-2.5 sm:px-4 sm:py-3">
      {!first && (
        <Connector className={`absolute -top-5 left-3 text-text-secondary sm:left-4 ${connectorClass}`} />
      )}
      <p className="flex items-baseline gap-2 font-semibold leading-snug text-foreground">
        <span aria-hidden="true" className="tabular-nums text-text-secondary">{number}.</span>
        {title}
      </p>
      <p className="mt-1 text-body-sm leading-snug text-text-secondary">{detail}</p>
    </li>
  );
}

export function LightHelmetsPipeline() {
  return (
    <figure className="my-6 max-w-5xl border-y border-border py-5 sm:my-8 sm:py-7">
      <figcaption className="font-display text-xl tracking-tight text-foreground">
        From two scans to a fitment candidate
      </figcaption>

      <div className="mt-5 grid min-w-0 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-6">
        <div className="min-w-0">
          <p className="mb-2 font-semibold text-foreground">Helmet interior scan</p>
          <ol className="grid gap-6" aria-label="Prepare the helmet scan">
            {preparation.map((stage, index) => (
              <Stage key={stage.title} {...stage} number={index + 1} layout="preparation" first={index === 0} />
            ))}
          </ol>
        </div>

        <div className="relative ml-[36%] min-w-0 self-end border-l-2 border-border bg-surface px-3 py-2.5 sm:px-4 sm:py-3 md:ml-0">
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[calc(-31.25%-2px)] h-[calc(100%+1rem)] border-l border-text-secondary md:hidden" />
          <p className="font-semibold leading-snug text-foreground">Head mesh</p>
          <p className="mt-1 text-body-sm leading-snug text-text-secondary">
            A reference headform or imported head scan joins the prepared helmet at seating.
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="relative h-10 text-text-secondary md:hidden">
        <svg className="block h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M16 0v17h52V0 M16 17v18" vectorEffect="non-scaling-stroke" />
        </svg>
        <ArrowHead style={{ left: "16%" }} />
      </div>

      {/* Desktop: positions follow the grid columns above and below (gap-6 = 1.5rem). */}
      <div aria-hidden="true" className="relative hidden h-10 text-text-secondary md:block">
        <span className="absolute top-0 h-1/2 border-l border-current" style={{ left: PREP_CENTER }} />
        <span className="absolute top-0 h-1/2 border-l border-current" style={{ left: HEAD_CENTER }} />
        <span className="absolute top-1/2 border-t border-current" style={{ left: EVAL_FIRST_CENTER, right: `calc(100% - ${HEAD_CENTER})` }} />
        <span className="absolute bottom-1.5 top-1/2 border-l border-current" style={{ left: EVAL_FIRST_CENTER }} />
        <ArrowHead style={{ left: EVAL_FIRST_CENTER }} />
      </div>

      <ol start={5} className="grid min-w-0 gap-6 md:grid-cols-3" aria-label="Evaluate the pose and padding">
        {evaluation.map((stage, index) => (
          <Stage key={stage.title} {...stage} number={index + 5} layout="evaluation" first={index === 0} />
        ))}
      </ol>

      <div aria-hidden="true" className="relative h-10 text-text-secondary md:hidden">
        <svg className="block h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M50 0v17" vectorEffect="non-scaling-stroke" />
          <path d="M50 17H25v18" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
          <path d="M50 17h25v18" vectorEffect="non-scaling-stroke" />
        </svg>
        <ArrowHead style={{ left: "25%" }} />
        <ArrowHead style={{ left: "75%" }} />
      </div>

      <div aria-hidden="true" className="relative hidden h-10 text-text-secondary md:block">
        <span className="absolute top-0 h-1/2 border-l border-current" style={{ left: EVAL_LAST_CENTER }} />
        <span className="absolute top-1/2 border-t border-current" style={{ left: "50%", right: `calc(100% - ${EVAL_LAST_CENTER})` }} />
        <span className="absolute top-1/2 border-t border-dashed border-current" style={{ left: FAIL_CENTER, right: "50%" }} />
        <span className="absolute bottom-1.5 top-1/2 border-l border-dashed border-current" style={{ left: FAIL_CENTER }} />
        <span className="absolute bottom-1.5 top-1/2 border-l border-current" style={{ left: PASS_CENTER }} />
        <ArrowHead style={{ left: FAIL_CENTER }} />
        <ArrowHead style={{ left: PASS_CENTER }} />
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:gap-6">
        <div className="min-w-0 border-t border-dashed border-text-secondary px-1 pt-2 sm:px-3">
          <dt className="font-semibold text-foreground"><span aria-hidden="true" className="mr-1">↶</span>Checks fail</dt>
          <dd className="mt-1 text-body-sm leading-snug text-text-secondary">
            Hold the map. Reject the pose or correct its inputs, then return to seating and measure again.
          </dd>
        </div>
        <div className="min-w-0 border-t border-accent px-1 pt-2 sm:px-3">
          <dt className="font-semibold text-foreground">Checks pass</dt>
          <dd className="mt-1 text-body-sm leading-snug text-text-secondary">
            Save the pose, gaps, and proposed pad stacks.
            <span className="mt-2 block font-medium text-foreground">Candidate fitment map for a physical trial</span>
          </dd>
        </div>
      </dl>
    </figure>
  );
}
