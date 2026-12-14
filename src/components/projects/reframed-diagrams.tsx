// Reframed: how a printed painting is recognized and placed, and how the wand
// checks a cut. Static SVGs in the same style as TrovePipeline; they scroll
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

function Arrow({ d, marker }: { d: string; marker: string }) {
  return <path d={d} fill="none" className="stroke-text-muted" strokeWidth={1} markerEnd={`url(#${marker})`} />;
}

function ArrowMarker({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" className="fill-text-muted" />
    </marker>
  );
}

function Lane({ y, h, label }: { y: number; h: number; label: string }) {
  return (
    <g>
      <text x={20} y={y - 8} className="fill-text-muted" fontSize={11}>
        {label}
      </text>
      <rect x={10} y={y} width={820} height={h} rx={12} className="fill-none stroke-border" strokeDasharray="4 4" />
    </g>
  );
}

const frameClass = "mt-6 scroll-mt-24 overflow-x-auto rounded-[0.95rem] border border-border/60 bg-surface/40 p-3 md:p-5";

export function ReframedRecognition() {
  const m = "reframed-recog-arrow";
  return (
    <div role="region" aria-labelledby="reframed-recog-title" tabIndex={0} className={frameClass}>
      <svg viewBox="0 0 840 440" className="hidden w-full min-w-[640px] md:block" role="img" aria-labelledby="reframed-recog-title reframed-recog-desc">
        <title id="reframed-recog-title">How Reframed recognizes a painting and places it</title>
        <desc id="reframed-recog-desc">
          {"At startup, each painting image is warped to several simulated viewing angles and ORB features are stored for each view. Then, on a background thread, an OpenCV plugin takes a passthrough camera frame, lifts its shadows and evens out its contrast, matches ORB features against one unlocked painting, fits a homography with RANSAC and solves the painting's pose with PnP. In Unity, the result has to pass quality and stability gates and the head has to have stayed still. The painting's corners are raycast onto the room's depth and fitted to a plane, the anchor locks, and the animated painting plays at the print's real size with its plaque."}
        </desc>
        <defs>
          <ArrowMarker id={m} />
        </defs>

        <Lane y={34} h={92} label="Once, at startup" />
        <Box x={22} y={46} w={180} title="Painting image" lines={["And the print's size", "in meters"]} />
        <Box x={244} y={46} w={226} title="Simulated views" lines={["Warped to several angles,", "ORB features for each view"]} />
        <Arrow d="M202,76 L242,76" marker={m} />

        <Lane y={160} h={112} label="Every frame, on a background thread (OpenCV plugin)" />
        <Box x={22} y={174} w={180} title="Camera frame" lines={["Passthrough, shadows", "lifted, contrast evened"]} />
        <Box x={224} y={174} w={186} title="Match" lines={["ORB features against", "one unlocked painting"]} />
        <Box x={432} y={174} w={180} title="Homography" lines={["RANSAC, then", "inlier gates"]} />
        <Box x={634} y={174} w={184} title="Pose" lines={["Planar PnP with the", "camera's intrinsics"]} />
        <Arrow d="M202,204 L222,204" marker={m} />
        <Arrow d="M410,204 L430,204" marker={m} />
        <Arrow d="M612,204 L632,204" marker={m} />
        <Arrow d="M357,108 L357,172" marker={m} />
        <text x={22} y={260} className="fill-text-muted" fontSize={11}>
          The paintings take turns, one per frame, until each one is locked.
        </text>

        <Lane y={306} h={112} label="In Unity" />
        <Box x={22} y={320} w={226} title="Gates" lines={["Enough inliers, stable over", "frames, head held still"]} />
        <Box x={290} y={320} w={250} title="Place and freeze" lines={["Corners raycast onto room depth,", "fit to a plane, anchor locks"]} />
        <Box x={582} y={320} w={236} title="The painting comes alive" lines={["Animation at the print's real", "size, with its plaque"]} strong />
        <Arrow d="M726,236 C726,290 135,270 135,318" marker={m} />
        <Arrow d="M248,350 L288,350" marker={m} />
        <Arrow d="M540,350 L580,350" marker={m} />
      </svg>
      <svg
        viewBox="0 0 340 846"
        className="block w-full md:hidden"
        role="img"
        aria-labelledby="reframed-recog-m-title reframed-recog-desc"
      >
        <title id="reframed-recog-m-title">How Reframed recognizes a painting and places it</title>
        <defs>
          <ArrowMarker id="reframed-recog-m-arrow" />
        </defs>

        <text x={20} y={14} className="fill-text-muted" fontSize={11}>Once, at startup</text>
        <Box x={20} y={22} w={300} title="Painting image" lines={["And the print's size", "in meters"]} />
        <Arrow d="M170,84 L170,104" marker="reframed-recog-m-arrow" />
        <Box x={20} y={104} w={300} title="Simulated views" lines={["Warped to several angles,", "ORB features for each view"]} />

        <text x={20} y={190} className="fill-text-muted" fontSize={11}>Every frame, on a background thread</text>
        <text x={20} y={206} className="fill-text-muted" fontSize={11}>(OpenCV plugin)</text>
        <Box x={20} y={214} w={300} title="Camera frame" lines={["Passthrough, shadows", "lifted, contrast evened"]} />
        <Arrow d="M170,276 L170,294" marker="reframed-recog-m-arrow" />
        <Box x={20} y={296} w={300} title="Match" lines={["ORB features against", "one unlocked painting"]} />
        <Arrow d="M170,358 L170,376" marker="reframed-recog-m-arrow" />
        <Box x={20} y={378} w={300} title="Homography" lines={["RANSAC, then", "inlier gates"]} />
        <Arrow d="M170,440 L170,458" marker="reframed-recog-m-arrow" />
        <Box x={20} y={460} w={300} title="Pose" lines={["Planar PnP with the", "camera's intrinsics"]} />

        <text x={20} y={546} className="fill-text-muted" fontSize={11}>The paintings take turns, one per frame,</text>
        <text x={20} y={562} className="fill-text-muted" fontSize={11}>until each one is locked.</text>

        <text x={20} y={596} className="fill-text-muted" fontSize={11}>In Unity</text>
        <Box x={20} y={606} w={300} title="Gates" lines={["Enough inliers, stable over", "frames, head held still"]} />
        <Arrow d="M170,668 L170,686" marker="reframed-recog-m-arrow" />
        <Box x={20} y={688} w={300} title="Place and freeze" lines={["Corners raycast onto room depth,", "fit to a plane, anchor locks"]} />
        <Arrow d="M170,750 L170,768" marker="reframed-recog-m-arrow" />
        <Box x={20} y={770} w={300} title="The painting comes alive" lines={["Animation at the print's real", "size, with its plaque"]} strong />
      </svg>
    </div>
  );
}

export function ReframedWandCheck() {
  const m = "reframed-wand-arrow";
  return (
    <div role="region" aria-labelledby="reframed-wand-title" tabIndex={0} className={frameClass}>
      <svg viewBox="0 0 840 250" className="hidden w-full min-w-[640px] md:block" role="img" aria-labelledby="reframed-wand-title reframed-wand-desc">
        <title id="reframed-wand-title">How the wand checks a cut</title>
        <desc id="reframed-wand-desc">
          {"The scissors cut is stored as an outline in the painting's own coordinates. When the wand touches it, the outline is compared with a region marked by hand ahead of time. The cut passes if it covers at least 70 percent of the object, at least 55 percent of the cut is on the object, and it is less than 40 percent of the painting. A cut that passes turns into a 3D model of the object. A cut that fails gets a weak buzz and a note saying why, and can go in the trash."}
        </desc>
        <defs>
          <ArrowMarker id={m} />
        </defs>

        <Box x={20} y={40} w={180} title="The cut" lines={["Outline in the painting's", "own coordinates"]} />
        <Box x={234} y={40} w={176} title="Boop with the wand" lines={["Compared with a region", "marked by hand"]} />
        <Box x={444} y={32} w={180} title="Three checks" lines={["Covers 70% of the object", "55% of the cut is on it", "Under 40% of the painting"]} />
        <Box x={658} y={40} w={162} title="A 3D object" lines={["Replaces the cut,", "sparkles and a buzz"]} strong />
        <Box x={444} y={170} w={180} title="Try again" lines={["Weak buzz and a note", "saying what was off"]} />

        <Arrow d="M200,70 L232,70" marker={m} />
        <Arrow d="M410,70 L442,70" marker={m} />
        <Arrow d="M624,70 L656,70" marker={m} />
        <Arrow d="M534,110 L534,168" marker={m} />
        <text x={632} y={60} className="fill-text-muted" fontSize={10}>
          pass
        </text>
        <text x={542} y={144} className="fill-text-muted" fontSize={10}>
          fail
        </text>
      </svg>
      <svg
        viewBox="0 0 340 446"
        className="block w-full md:hidden"
        role="img"
        aria-labelledby="reframed-wand-m-title reframed-wand-desc"
      >
        <title id="reframed-wand-m-title">How the wand checks a cut</title>
        <defs>
          <ArrowMarker id="reframed-wand-m-arrow" />
        </defs>

        <Box x={20} y={10} w={300} title="The cut" lines={["Outline in the painting's", "own coordinates"]} />
        <Arrow d="M170,72 L170,92" marker="reframed-wand-m-arrow" />
        <Box x={20} y={92} w={300} title="Boop with the wand" lines={["Compared with a region", "marked by hand"]} />
        <Arrow d="M170,154 L170,174" marker="reframed-wand-m-arrow" />
        <Box x={20} y={174} w={300} title="Three checks" lines={["Covers 70% of the object", "55% of the cut is on it", "Under 40% of the painting"]} />
        <Arrow d="M170,252 L170,272" marker="reframed-wand-m-arrow" />
        <text x={180} y={266} className="fill-text-muted" fontSize={10}>
          pass
        </text>
        <Box x={20} y={272} w={300} title="A 3D object" lines={["Replaces the cut,", "sparkles and a buzz"]} strong />

        <text x={20} y={362} className="fill-text-muted" fontSize={10}>
          if it fails
        </text>
        <Box x={20} y={370} w={300} title="Try again" lines={["Weak buzz and a note", "saying what was off"]} />
      </svg>
    </div>
  );
}
