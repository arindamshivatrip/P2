import Image from "next/image";
import { MediaCaption } from "@/components/typography/media-caption";

const linerImages = [
  {
    src: "/images/projects/light-helmets/lightning-xl-map-view-unpainted.webp",
    alt: "Unpainted Apache Lightning XL liner cutaway with the front at the top and the wearer’s left on the left",
    caption: "Cleaned 3D liner"
  },
  {
    src: "/images/projects/light-helmets/lightning-xl-map-view-procreate.webp",
    alt: "Matching cutaway with the pad bases painted, the front at the top and the wearer’s left on the left",
    caption: "Pad bases painted in Procreate"
  }
];

type Station = {
  name: string;
  color: string;
  x: number;
  y: number;
  angle: number;
  shape: "crown" | "forehead" | "side" | "jaw" | "rear";
  lightLabel?: boolean;
};

const shapes = {
  forehead: "M-23-6Q-23-15 0-15T23-4Q23 13 3 14H-9Q-23 13-23-6Z",
  crown: "M-18-4Q-18-14 0-14T18-4V3Q18 14 0 14T-18 3Z",
  side: "M-17-5Q-15-16-2-15Q17-14 17-2Q16 14 3 15Q-17 14-17 4Z",
  jaw: "M-20-4Q-18-19-4-19Q19-18 19-2Q16 19 1 19Q-19 18-20-4Z",
  rear: "M-18-3Q-18-15-4-15Q17-16 18-4Q20 14 1 15Q-18 16-18-3Z"
};

// Schematic spacing follows the liner regions. The colors identify the
// same stations as the Lightning XL Procreate export.
const stations: Station[] = [
  { name: "FL", color: "#00F500", x: 148, y: 83, angle: -12, shape: "forehead" },
  { name: "FR", color: "#0000FF", x: 232, y: 83, angle: 12, shape: "forehead", lightLabel: true },
  { name: "C1", color: "#FF0000", x: 190, y: 123, angle: 0, shape: "crown" },
  { name: "C2", color: "#FF23B4", x: 190, y: 166, angle: 0, shape: "crown" },
  { name: "C3", color: "#FFCD00", x: 190, y: 209, angle: 0, shape: "crown" },
  { name: "C4", color: "#0046A5", x: 190, y: 252, angle: 0, shape: "crown", lightLabel: true },
  { name: "CL1", color: "#E6A5FF", x: 128, y: 135, angle: 24, shape: "side" },
  { name: "CL2", color: "#872D5F", x: 121, y: 180, angle: 7, shape: "side", lightLabel: true },
  { name: "CL3", color: "#00B4FF", x: 131, y: 225, angle: -14, shape: "side" },
  { name: "CR1", color: "#005F00", x: 252, y: 135, angle: -24, shape: "side", lightLabel: true },
  { name: "CR2", color: "#7D3C0F", x: 259, y: 180, angle: -7, shape: "side", lightLabel: true },
  { name: "CR3", color: "#00F0BE", x: 249, y: 225, angle: 14, shape: "side" },
  { name: "JL1", color: "#FF8200", x: 58, y: 128, angle: -22, shape: "jaw" },
  { name: "JL2", color: "#28EBFF", x: 62, y: 181, angle: -14, shape: "jaw" },
  { name: "JR1", color: "#FFB478", x: 322, y: 128, angle: 22, shape: "jaw" },
  { name: "JR2", color: "#8C8200", x: 318, y: 181, angle: 14, shape: "jaw" },
  { name: "BL1", color: "#FF506E", x: 133, y: 274, angle: -21, shape: "rear" },
  { name: "BR1", color: "#AFE664", x: 247, y: 274, angle: 21, shape: "rear" },
  { name: "BL2", color: "#00736E", x: 166, y: 308, angle: -12, shape: "rear", lightLabel: true },
  { name: "BR2", color: "#A041E1", x: 214, y: 308, angle: 12, shape: "rear", lightLabel: true }
];

function StationPads() {
  return stations.map(({ name, x, y, shape, angle, color, lightLabel }) => (
    <g key={name} transform={`translate(${x} ${y})`}>
      <path
        d={shapes[shape]}
        transform={`rotate(${angle})`}
        fill={color}
        className="stroke-foreground/35"
        strokeWidth={1}
      />
      <text
        y={1}
        dominantBaseline="central"
        textAnchor="middle"
        fill={lightLabel ? "#FFFFFF" : "#080808"}
        className="font-body"
        fontSize={14}
        fontWeight={700}
      >
        {name}
      </text>
    </g>
  ));
}

export function LightHelmetsStations() {
  return (
    <figure className="mt-6 rounded-[0.95rem] border border-border/60 bg-surface/40 p-3 md:p-5">
      <ol className="mx-auto grid max-w-[34rem] grid-cols-2 gap-3 text-center sm:gap-6">
        {linerImages.map(({ src, alt, caption }) => (
          <li key={src} className="min-w-0">
            <Image
              src={src}
              alt={alt}
              width={760}
              height={800}
              sizes="(max-width: 600px) 44vw, 260px"
              className="block h-auto w-full"
            />
            <p className="mt-2 font-body text-sm font-medium text-foreground">{caption}</p>
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-4 max-w-[34rem] border-t border-border/60 pt-4">
        <p className="text-center font-body text-sm font-medium text-foreground">Flat station map</p>
        <svg
          viewBox="0 0 380 371"
          className="mx-auto mt-2 block w-full max-w-[27rem]"
          role="img"
          aria-labelledby="lh-stations-title lh-stations-desc"
        >
          <title id="lh-stations-title">Apache Lightning XL painted pad station map</title>
          <desc id="lh-stations-desc">
            Twenty labeled pads arranged by liner region in the Lightning XL paint colors.
            The front is at the top and the wearer’s left is on the left.
          </desc>
          <g className="fill-text-muted font-body" fontSize={13} textAnchor="middle">
            <text x={190} y={25}>↑ Front</text>
            <text x={190} y={354}>Back</text>
            <text x={65} y={25}>Wearer left</text>
            <text x={315} y={25}>Wearer right</text>
          </g>
          <path
            d="M190 49C119 49 78 84 78 144c0 90 44 183 112 183s112-93 112-183c0-60-41-95-112-95Z"
            className="fill-background/50 stroke-foreground/20"
          />
          <path d="M190 60V318" className="stroke-foreground/25" strokeDasharray="2 3" />
          <StationPads />
        </svg>
      </div>
      <MediaCaption as="figcaption" className="mx-auto mt-3 text-center">
        I painted each pad base in a different color, then used those colors to identify the stations.
        All three views put the front at the top and the wearer’s left on the left.
        The flat map groups the same stations by region.
      </MediaCaption>
    </figure>
  );
}
