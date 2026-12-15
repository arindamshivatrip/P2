import Image from "next/image";
import { MediaCaption } from "@/components/typography/media-caption";

// Rendered from the Medium Tomahawk file with the helmet (H_*) and headform (P_*) markers.
// Positions are in the 640 x 595 image space; the third panel places the headform by lining
// up the ear midpoints and the up direction, then lays it over the cut helmet.
const W = 640;
const H = 595;

type Mark = { x: number; y: number; label: string; side?: "left" | "right"; kind: "helmet" | "head" };
type Panel = { src: string; alt: string; caption: string; marks: Mark[]; upLine?: boolean };

const ear = { x: 333, y: 387 };

const panels: Panel[] = [
  {
    src: "/images/projects/light-helmets/landmarks/lm-helmet.webp",
    alt: "The Medium Tomahawk cut in half and seen from the side, with markers at the top, the front and the ear opening",
    caption: "Helmet markers",
    marks: [
      { x: 311, y: 10, label: "Top", kind: "helmet" },
      { x: 18, y: 205, label: "Front", kind: "helmet" },
      { ...ear, label: "Ear openings", kind: "helmet" }
    ]
  },
  {
    src: "/images/projects/light-helmets/landmarks/lm-headform.webp",
    alt: "The reference headform from the side, with landmarks at the crown, the nose tip and the ear canal",
    caption: "Headform landmarks",
    marks: [
      { x: 314, y: 95, label: "Crown", kind: "head" },
      { x: 64, y: 399, label: "Nose tip", kind: "head" },
      { ...ear, label: "Ear canals", kind: "head" }
    ]
  },
  {
    src: "/images/projects/light-helmets/landmarks/lm-placement.webp",
    alt: "The headform inside the cut helmet after lining up the ears and the up direction",
    caption: "First placement",
    upLine: true,
    marks: [
      { x: 311, y: 10, label: "", kind: "helmet" },
      { x: 316, y: 95, label: "", kind: "head" },
      { ...ear, label: "Ears lined up", kind: "head" }
    ]
  }
];

function Dot({ mark }: { mark: Mark }) {
  return mark.kind === "helmet" ? (
    <circle cx={mark.x} cy={mark.y} r={9} className="fill-background stroke-accent-strong" strokeWidth={4} />
  ) : (
    <circle cx={mark.x} cy={mark.y} r={9} className="fill-accent-strong stroke-background" strokeWidth={3} />
  );
}

export function LightHelmetsLandmarks() {
  return (
    <figure className="mt-6 rounded-[0.95rem] border border-border/60 bg-surface/40 p-3 md:p-5">
      <div className="mx-auto grid max-w-sm gap-6 md:max-w-none md:grid-cols-3 md:gap-4">
        {panels.map((panel) => (
          <div key={panel.caption} className="min-w-0">
            <div className="relative">
              <Image
                src={panel.src}
                alt={panel.alt}
                width={W}
                height={H}
                sizes="(max-width: 767px) 24rem, 15rem"
                className="block h-auto w-full"
              />
              <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 size-full overflow-visible">
                {panel.upLine ? (
                  <path d={`M${ear.x},${ear.y} L311,10`} fill="none" className="stroke-accent-strong" strokeWidth={3} strokeDasharray="10 8" />
                ) : null}
                {panel.marks.map((mark) => (
                  <Dot key={`${mark.x}-${mark.y}`} mark={mark} />
                ))}
              </svg>
              {panel.marks
                .filter((mark) => mark.label)
                .map((mark) => (
                  <span
                    key={mark.label}
                    className="absolute -translate-y-1/2 whitespace-nowrap rounded-sm bg-background/90 px-1 text-[0.6875rem] font-medium leading-tight text-foreground"
                    style={{ left: `calc(${(mark.x / W) * 100}% + 0.6rem)`, top: `${(mark.y / H) * 100}%` }}
                  >
                    {mark.label}
                  </span>
                ))}
            </div>
            <p className="mt-2 text-center text-xs text-text-muted">{panel.caption}</p>
          </div>
        ))}
      </div>
      <MediaCaption as="figcaption" className="mt-4">
        Hollow dots are the helmet&apos;s markers and filled dots are the headform&apos;s. Lining up the ears and the up direction gives the first place for the head to sit.
      </MediaCaption>
    </figure>
  );
}
