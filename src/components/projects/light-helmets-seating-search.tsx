"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MediaCaption } from "@/components/typography/media-caption";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Pose = { lateral: number; depth: number; height: number; tilt: number };

const offsets = [-1, 0, 1];
const heights = [1, 0, -1];
const sliceOrder = [0, -1, 1];
const depthLabels = ["Back", "Center", "Forward"];
const heightLabels = ["Higher", "Middle", "Lower"];
const sideLabels = ["Wearer right", "Center", "Wearer left"];
const tiltLabels = ["Nose up", "Level", "Nose down"];
const sliceSize = heights.length * offsets.length;
const assets = "/images/projects/light-helmets";
const startPose: Pose = { lateral: 0, depth: 0, height: 0, tilt: 0 };
const candidates = sliceOrder.flatMap((tilt) =>
  sliceOrder.flatMap((lateral) =>
    heights.flatMap((height) => offsets.map((depth) => ({ lateral, depth, height, tilt })))
  )
);

export function LightHelmetsSeatingSearch() {
  const reduceMotion = usePrefersReducedMotion();
  const [playback, setPlayback] = useState({ index: -1, playing: false });
  const { index, playing } = playback;
  const finished = index === candidates.length;
  const poseIndex = Math.min(index, candidates.length - 1);
  const pose = candidates[poseIndex] ?? startPose;
  const sliceStart = Math.floor(Math.max(poseIndex, 0) / sliceSize) * sliceSize;

  useEffect(() => {
    if (!playing || reduceMotion !== false) return;

    const interval = window.setInterval(() => {
      setPlayback((current) => {
        const next = Math.min(current.index + 1, candidates.length);
        return { index: next, playing: next < candidates.length };
      });
    }, 180);

    return () => window.clearInterval(interval);
  }, [playing, reduceMotion]);

  const status = finished
    ? `Preview complete · ${candidates.length} example positions`
    : playing && !reduceMotion
      ? "Stepping through combinations"
      : index < 0
        ? "Starting position"
        : reduceMotion ? "Candidate position" : "Search paused";

  const sidePose = `translate(${pose.depth * 4}%, ${-pose.height * 4}%) rotate(${pose.tilt * 8}deg)`;
  const frontPose = `translate(${pose.lateral * 5}%, ${-pose.height * 4}%)`;

  function advance() {
    if (reduceMotion) {
      const next = finished ? -1 : Math.min(index + 1, candidates.length);
      setPlayback({ index: next, playing: false });
    } else {
      setPlayback({ index: finished ? -1 : index, playing: finished || !playing });
    }
  }

  return (
    <figure className="rounded-[0.95rem] border border-border/60 bg-surface/40 p-3 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-display text-lg text-foreground">Four-axis grid search</p>
        <p className="font-body text-xs text-text-muted">Illustrated positions</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 text-center md:grid-cols-3">
        {([
          { view: "side", label: "Side view", pose: sidePose },
          { view: "front", label: "Front view", pose: frontPose }
        ] as const).map(({ view, label, pose: transform }) => (
          <div key={view} className="min-w-0">
            <div className="relative aspect-[760/673] overflow-hidden rounded-md bg-background/60">
              <Image
                alt=""
                src={`${assets}/seating-search-${view}-sk2-shell.webp`}
                fill
                sizes="(max-width: 767px) 42vw, 260px"
                className="object-contain"
              />
              <Image
                alt=""
                src={`${assets}/seating-search-${view}-sk2-head.webp`}
                fill
                sizes="(max-width: 767px) 42vw, 260px"
                className="object-contain"
                style={{ transform, transformOrigin: "50% 64%" }}
              />
              {view === "front" ? (
                <Image
                  alt=""
                  src={`${assets}/seating-search-front-sk2-mask.webp`}
                  fill
                  sizes="(max-width: 767px) 42vw, 260px"
                  className="object-contain"
                />
              ) : null}
            </div>
            <p className="mt-1 font-body text-xs text-text-secondary">{label}</p>
          </div>
        ))}
        <div className="col-span-2 mx-auto flex w-full max-w-64 flex-col justify-center font-body text-xs md:col-span-1">
          <table className="w-full table-fixed border-separate border-spacing-1">
            <caption className="mb-1 font-medium text-foreground">Height × forward/back</caption>
            <thead>
              <tr className="text-text-secondary">
                <th className="w-12"><span className="sr-only">Height</span></th>
                {depthLabels.map((label) => <th key={label} scope="col" className="font-normal">{label}</th>)}
              </tr>
            </thead>
            <tbody>
              {heightLabels.map((label, row) => (
                <tr key={label}>
                  <th scope="row" className="pr-1 text-right font-normal text-text-secondary">{label}</th>
                  {offsets.map((depth, column) => {
                    const candidateIndex = sliceStart + row * offsets.length + column;
                    const visited = candidateIndex <= poseIndex;
                    const current = candidateIndex === poseIndex || (index < 0 && row === 1 && depth === 0);

                    return (
                      <td key={depth} className="p-0">
                        <span className={`flex h-7 items-center justify-center rounded border text-sm leading-none ${
                          current ? "border-accent-strong ring-1 ring-accent-strong" : "border-border"
                        } ${visited ? "bg-surface text-foreground" : "bg-background/60"}`}>
                          {visited && <span aria-hidden="true" className="size-1.5 rounded-full bg-text-secondary" />}
                          <span className="sr-only">
                            {current ? (index < 0 ? "Starting position" : "Shown in the cutaways") : visited ? "Position sampled" : "Position not yet shown"}
                          </span>
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-text-secondary">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-text-secondary" />
            Position sampled
          </p>
          <p className="mt-2 leading-relaxed text-text-secondary">
            <span className="whitespace-nowrap">Side shift <strong className="font-semibold text-foreground">{sideLabels[pose.lateral + 1]}</strong></span>
            <span className="block">Tilt <strong className="font-semibold text-foreground">{tiltLabels[pose.tilt + 1]}</strong></span>
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
        <button
          type="button"
          onClick={advance}
          className="min-h-11 rounded-md border border-border px-3 font-body text-sm font-medium text-foreground hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
        >
          {reduceMotion
            ? finished ? "Reset search" : "Step through search"
            : playing ? "Pause search" : finished ? "Replay search" : index < 0 ? "Play search" : "Resume search"}
        </button>
        <span role="status" className="font-body text-xs text-text-secondary">{status}</span>
      </div>
      <MediaCaption>
        Each grid holds side shift and tilt fixed. The outlined cell matches the head shown in the cutaways.
        In the measured comparison, rigid-liner penetration dropped from 141 sampled points to zero.
      </MediaCaption>
    </figure>
  );
}
