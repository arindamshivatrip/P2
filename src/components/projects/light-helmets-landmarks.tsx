import Image from "next/image";
import { MediaCaption } from "@/components/typography/media-caption";

const landmarks = [
  { label: "Crown", point: [491, 69], leader: "M491 69H540", left: "60%", top: "7.67%" },
  {
    label: "Occiput center",
    point: [810, 365],
    leader: "M810 365L770 306H744",
    left: "82.67%",
    top: "34%",
    alignEnd: true
  },
  { label: "Ear canal", point: [528, 489], leader: "M528 489L583 620H594", left: "66%", top: "68.89%" },
  { label: "Nose tip", point: [90, 544], leader: "M90 544L117 639H144", left: "16%", top: "71%" }
];

export function LightHelmetsLandmarks() {
  return (
    <figure className="mt-6 max-w-lg">
      <div className="relative isolate overflow-hidden rounded-xl bg-[#3d3f43]">
        <Image
          src="/images/projects/light-helmets/headform.webp"
          alt="Left-facing profile of the reference headform"
          width={900}
          height={900}
          sizes="(max-width: 576px) calc(100vw - 2rem), 512px"
          className="block h-auto w-full"
        />
        <svg aria-hidden="true" viewBox="0 0 900 900" className="pointer-events-none absolute inset-0 size-full">
          {landmarks.map(({ label, point, leader }) => (
            <g key={label}>
              <path d={leader} fill="none" stroke="#161616" strokeWidth={3.5} vectorEffect="non-scaling-stroke" />
              <path d={leader} fill="none" stroke="#fff" strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
              <circle
                cx={point[0]}
                cy={point[1]}
                r={8}
                fill="#ffcb8c"
                stroke="#161616"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
        </svg>
        {landmarks.map(({ label, left, top, alignEnd }) => (
          <span
            key={label}
            className={`absolute -translate-y-1/2 whitespace-nowrap rounded border border-white/30 bg-neutral-950 px-1.5 py-1 text-[0.8125rem] font-medium leading-none text-white sm:px-2 sm:text-sm${alignEnd ? " -translate-x-full" : ""}`}
            style={{ left, top }}
          >
            {label}
          </span>
        ))}
      </div>
      <MediaCaption>Reference headform in profile.</MediaCaption>
    </figure>
  );
}
