const recordedDirections = [
  [46, 128],
  [84, 98],
  [249, 101],
  [274, 125],
  [229, 151],
  [104, 152]
];

function CaptureViews() {
  return (
    <svg
      viewBox="0 0 324 216"
      className="h-auto w-full"
      role="img"
      aria-labelledby="lh-scan-views-title lh-scan-views-desc"
    >
      <title id="lh-scan-views-title">Camera directions around the head</title>
      <desc id="lh-scan-views-desc">
        A phone moves around a headform with a marker on the forehead. Filled dots show recorded viewing directions.
        An outlined dot above the head shows a direction the operator still needs to capture.
      </desc>

      <path
        d="M46 127C46 105 98 88 160 88S274 105 274 127"
        fill="none"
        className="stroke-text-muted"
        strokeDasharray="3 5"
        opacity=".7"
      />
      <path
        d="M94 119C95 81 117 50 156 37c39 10 63 39 70 75"
        fill="none"
        className="stroke-border"
        strokeDasharray="3 5"
      />

      {/* Neutral frontal silhouette with a schematic forehead marker. */}
      <path
        d="M140 153v13l-14 8c-6 3-11 7-14 13h99c-4-6-9-10-15-13l-15-8v-13
          M123 99c-7-8-14-4-12 7l5 15c1 5 5 8 9 7
          M197 99c7-8 14-4 12 7l-5 15c-1 5-5 8-9 7"
        className="fill-surface stroke-text-secondary"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M122 95c0-24 14-43 38-43s38 19 38 43l-3 31c-1 9-6 17-13 24l-10 8
          c-6 5-17 5-24 0l-10-8c-7-7-12-15-13-24z"
        className="fill-background stroke-text-secondary"
        strokeWidth="1.4"
      />
      <path
        d="M132 107q8-4 15 0m26 0q8-4 15 0m-31 7-3 12 9 1m-13 13q10 4 20 0"
        className="fill-none stroke-text-muted"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <rect x="151" y="83" width="18" height="10" rx="1" className="fill-surface stroke-text-secondary" />

      <path
        d="M46 127c0 21 51 37 114 37s114-16 114-37"
        fill="none"
        className="stroke-text-muted"
        strokeDasharray="3 5"
      />
      <path
        d="m205 157 7 4-6 5"
        fill="none"
        className="stroke-text-muted"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {recordedDirections.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.3" className="fill-text-secondary" />
      ))}
      <path d="M162 36h21l15-12h17" fill="none" className="stroke-text-muted" />
      <circle cx="156" cy="37" r="6" className="fill-background stroke-accent-strong" strokeWidth="1.65" />
      <text x="220" y="28" className="fill-foreground" fontSize="12">Missed angle</text>

      <path d="M168 88h40l15-16h12" fill="none" className="stroke-text-muted" />
      <text x="239" y="76" className="fill-text-secondary" fontSize="12">Marker</text>

      <g transform="translate(61 137) rotate(-24)">
        <rect x="-10" y="-17" width="20" height="34" rx="4" className="fill-background stroke-text-secondary" strokeWidth="1.5" />
        <rect x="-7" y="-13" width="14" height="23" rx="1.5" className="fill-surface stroke-border" />
        <path d="M-2 13h4" className="stroke-text-secondary" strokeLinecap="round" />
      </g>
      <path d="M68 153l17 44h13" fill="none" className="stroke-text-muted" />
      <text x="102" y="201" className="fill-text-secondary" fontSize="12">Phone path</text>
      <circle cx="223" cy="197" r="3.3" className="fill-text-secondary" />
      <text x="232" y="201" className="fill-text-secondary" fontSize="12">Captured angle</text>
    </svg>
  );
}

export function LightHelmetsScanning() {
  return (
    <figure className="w-full max-w-lg rounded-xl border border-border/60 bg-surface/40 px-3 py-3 sm:px-4">
      <figcaption className="font-display text-base text-foreground">Scan coverage</figcaption>
      <CaptureViews />
    </figure>
  );
}
