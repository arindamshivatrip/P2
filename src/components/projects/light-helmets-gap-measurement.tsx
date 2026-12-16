import Image from "next/image";
import { MediaCaption } from "@/components/typography/media-caption";

const panels = [
  {
    name: "measure",
    title: "Measure the gap",
    alt: "A ray starts at the helmet’s pad base and stops where it first hits the headform. A bracket shows a 20 mm gap."
  },
  {
    name: "pad-stack",
    title: "Fill the gap",
    alt: "Two blue shims sit against the same pad base. The tan full pad fills the remaining space and touches the headform."
  }
];

export function LightHelmetsGapMeasurement() {
  return (
    <figure>
      <div className="grid gap-3 md:grid-cols-2">
        {panels.map(({ name, title, alt }) => (
          <div key={name} className="min-w-0 overflow-hidden rounded-xl border border-border/60 bg-surface/40">
            <p className="px-3 py-2 font-display text-base text-foreground sm:px-4">{title}</p>
            <Image
              src={`/images/projects/light-helmets/registry-gap-${name}.webp`}
              width={960}
              height={526}
              alt={alt}
              sizes="(max-width: 767px) calc(100vw - 32px), 380px"
              className="h-auto w-full"
            />
          </div>
        ))}
      </div>
      <MediaCaption>
        In this example, two 4 mm shims leave 12 mm for the pad.
      </MediaCaption>
    </figure>
  );
}

const c11Gap = 23.4;
const c11Stacks = [
  { shims: 3, result: "Below target" },
  { shims: 4, result: "Within target" }
];

export function LightHelmetsShimComparison() {
  return (
    <figure>
      <div className="rounded-xl border border-border/60 bg-surface/40 px-3 py-3 sm:px-4">
        <p className="mb-3 text-center font-body text-xs text-text-secondary">{`${c11Gap} mm gap in both cases`}</p>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {c11Stacks.map(({ shims, result }) => {
            const fittedPad = c11Gap - shims * 4;
            const compression = (16 - fittedPad).toFixed(1);

            return (
              <div key={shims} className="min-w-0 text-center">
                <p className="mb-1.5 font-display text-base text-foreground">{`${shims} shims`}</p>
                <div
                  className="mx-auto grid h-28 max-w-40 overflow-hidden rounded-md border border-border/70"
                  style={{ gridTemplateRows: `repeat(${shims}, 4fr) minmax(0, ${fittedPad}fr)` }}
                  aria-label={`${shims} individual shims leave ${fittedPad.toFixed(1)} millimeters for the full pad`}
                  role="img"
                >
                  {Array.from({ length: shims }, (_, i) => (
                    <span key={i} className="border-b border-[#153d52] bg-[#3b83a8]" />
                  ))}
                  <span className="grid place-items-center bg-[#dfba86] text-xs font-medium text-[#3e2f22]">Full pad</span>
                </div>
                <p className="mt-2 font-body text-xs text-foreground sm:text-sm">{`${compression} mm pad compression`}</p>
                <p className="mt-0.5 font-body text-xs text-text-secondary">{result}</p>
              </div>
            );
          })}
        </div>
      </div>
      <MediaCaption>C11 uses four shims.</MediaCaption>
    </figure>
  );
}
